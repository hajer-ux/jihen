
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import { prisma } from './prisma'
import { AuditLog, CreateAuditLogInput } from '@/types/prisma'

// ==================== CONSTANTES ====================
const SALT_ROUNDS = 12
const MAX_LOGIN_ATTEMPTS = 5
const LOCK_TIME = 15 * 60 * 1000 // 15 minutes

// Cache pour la protection brute force (en mémoire)
const loginAttempts = new Map<string, { count: number; lockedUntil?: number }>()

// ==================== HASHAGE ====================

/**
 * Hash un mot de passe avec bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

/**
 * Compare un mot de passe avec son hash
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

// ==================== GÉNÉRATION DE TOKENS ====================

/**
 * Génère un token aléatoire sécurisé (32 bytes → 64 caractères hex)
 */
export function generateToken(): string {
  return crypto.randomBytes(32).toString('hex')
}

/**
 * Génère un code OTP à 6 chiffres
 */
export function generateOTP(): string {
  return crypto.randomInt(100000, 999999).toString()
}

/**
 * Hash un token avec SHA-256 (pour stockage sécurisé)
 */
export function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex')
}

// ==================== PROTECTION BRUTE FORCE ====================

/**
 * Vérifie si une adresse email est temporairement bloquée
 * @returns true si autorisé, false si bloqué
 */
export function checkBruteForce(email: string): boolean {
  const attempts = loginAttempts.get(email)
  
  // Si bloqué et toujours dans la période de lock
  if (attempts?.lockedUntil && attempts.lockedUntil > Date.now()) {
    return false // Compte verrouillé
  }
  
  // Si la période de lock est dépassée, on débloque
  if (attempts?.lockedUntil && attempts.lockedUntil <= Date.now()) {
    loginAttempts.delete(email)
  }
  
  return true
}

/**
 * Enregistre une tentative de connexion échouée
 */
export function recordFailedAttempt(email: string): void {
  const attempts = loginAttempts.get(email) || { count: 0 }
  attempts.count += 1
  
  if (attempts.count >= MAX_LOGIN_ATTEMPTS) {
    attempts.lockedUntil = Date.now() + LOCK_TIME
  }
  
  loginAttempts.set(email, attempts)
}

/**
 * Réinitialise le compteur de tentatives pour un email
 */
export function resetLoginAttempts(email: string): void {
  loginAttempts.delete(email)
}

/**
 * Valide si une tentative de connexion est autorisée
 * Utilisé dans auth.ts pour une meilleure lisibilité
 */
export function validateLoginAttempt(email: string): { 
  allowed: boolean; 
  message?: string;
  remainingAttempts?: number;
} {
  const attempts = loginAttempts.get(email)
  
  if (attempts?.lockedUntil && attempts.lockedUntil > Date.now()) {
    const minutesLeft = Math.ceil((attempts.lockedUntil - Date.now()) / 60000)
    return {
      allowed: false,
      message: `Trop de tentatives. Réessayez dans ${minutesLeft} minute${minutesLeft > 1 ? 's' : ''}.`
    }
  }
  
  const remaining = attempts ? MAX_LOGIN_ATTEMPTS - attempts.count : MAX_LOGIN_ATTEMPTS
  
  return { 
    allowed: true,
    remainingAttempts: remaining
  }
}

// ==================== HISTORIQUE DES MOTS DE PASSE ====================

/**
 * Vérifie si un mot de passe a déjà été utilisé récemment
 */
export async function checkPasswordHistory(userId: string, newPassword: string): Promise<boolean> {
  const history = await prisma.passwordHistory.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: 5,
  })

  for (const entry of history) {
    if (await bcrypt.compare(newPassword, entry.password)) {
      return false // Mot de passe déjà utilisé
    }
  }

  return true
}

/**
 * Ajoute un mot de passe à l'historique et garde seulement les 5 derniers
 */
export async function addPasswordToHistory(userId: string, password: string): Promise<void> {
  await prisma.passwordHistory.create({
    data: {
      userId,
      password,
    },
  })

  // Garder seulement les 5 derniers
  const oldEntries = await prisma.passwordHistory.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    skip: 5,
  })

  for (const entry of oldEntries) {
    await prisma.passwordHistory.delete({ where: { id: entry.id } })
  }
}

// ==================== JOURNAL D'AUDIT ====================

/**
 * Crée une entrée dans le journal d'audit
 */
export async function createAuditLog(data: CreateAuditLogInput): Promise<AuditLog> {
  const log = await prisma.auditLog.create({
    data: {
      userId: data.userId,
      action: data.action,
      entity: data.entity,
      entityId: data.entityId,
      details: data.details ? JSON.parse(JSON.stringify(data.details)) : null,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
    },
    include: {
      user: true
    }
  })
  
  return {
    id: log.id,
    userId: log.userId,
    action: log.action,
    entity: log.entity,
    entityId: log.entityId,
    details: log.details,
    ipAddress: log.ipAddress,
    userAgent: log.userAgent,
    createdAt: log.createdAt,
    user: log.user
  } as AuditLog
}

/**
 * Journalise une connexion réussie (helper)
 */
export async function logSuccessfulLogin(
  userId: string, 
  ipAddress?: string, 
  userAgent?: string
): Promise<void> {
  await createAuditLog({
    userId,
    action: 'LOGIN_SUCCESS',
    entity: 'User',
    entityId: userId,
    ipAddress,
    userAgent,
  })
}

/**
 * Journalise une tentative de connexion échouée (helper)
 */
export async function logFailedLogin(
  email: string,
  ipAddress?: string,
  userAgent?: string
): Promise<void> {
  await createAuditLog({
    action: 'LOGIN_FAILURE',
    details: { email },
    ipAddress,
    userAgent,
  })
}

/**
 * Journalise une déconnexion (helper)
 */
export async function logLogout(userId: string): Promise<void> {
  await createAuditLog({
    userId,
    action: 'LOGOUT',
    entity: 'User',
    entityId: userId,
  })
}

// ==================== NETTOYAGE DES DONNÉES ====================

/**
 * Supprime les informations sensibles d'un objet utilisateur
 */
export function sanitizeUser(user: any) {
  if (!user) return null
  
  const { password, twoFactorSecret, ...safeUser } = user
  return safeUser
}