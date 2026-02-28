// src/lib/auth-helpers.ts
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from './auth'

// Définir les rôles (à synchroniser avec votre schéma Prisma)
export enum Role {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  DEVELOPER = 'DEVELOPER',
  CLIENT = 'CLIENT',
  ACCOUNTANT = 'ACCOUNTANT'
}

// Définir un type pour les permissions
export type Permission = 
  | 'CREATE_TICKET'
  | 'VIEW_ALL_TICKETS'
  | 'VIEW_OWN_TICKETS'
  | 'ASSIGN_DEVELOPER'
  | 'UPDATE_TICKET_STATUS'
  | 'MODIFY_PRICE'
  | 'VIEW_PRICE_DETAILS'
  | 'GENERATE_INVOICE'
  | 'VIEW_ALL_INVOICES'
  | 'VIEW_OWN_INVOICES'
  | 'VIEW_REPORTS'
  | 'MANAGE_USERS'
  | 'MANAGE_SYSTEM'
  | 'EDIT_ALL_TICKETS'           // ← Virgule ajoutée
  | 'EDIT_OWN_TICKETS'            // ← Virgule ajoutée
  | 'DELETE_ALL_TICKETS'          // ← Virgule ajoutée
  | 'DELETE_OWN_TICKETS'          // ← Virgule ajoutée
  | 'ASSIGN_TICKET'               // ← Virgule ajoutée
  | 'CHANGE_TICKET_STATUS'        // ← Virgule ajoutée

// Définir l'interface pour PERMISSIONS
interface PermissionsMap {
  CREATE_TICKET: Role[]
  VIEW_ALL_TICKETS: Role[]
  VIEW_OWN_TICKETS: Role[]
  ASSIGN_DEVELOPER: Role[]
  UPDATE_TICKET_STATUS: Role[]
  MODIFY_PRICE: Role[]
  VIEW_PRICE_DETAILS: Role[]
  GENERATE_INVOICE: Role[]
  VIEW_ALL_INVOICES: Role[]
  VIEW_OWN_INVOICES: Role[]
  VIEW_REPORTS: Role[]
  MANAGE_USERS: Role[]
  MANAGE_SYSTEM: Role[]
  EDIT_ALL_TICKETS: Role[]        // ← Ajouté
  EDIT_OWN_TICKETS: Role[]        // ← Ajouté
  DELETE_ALL_TICKETS: Role[]      // ← Ajouté
  DELETE_OWN_TICKETS: Role[]      // ← Ajouté
  ASSIGN_TICKET: Role[]           // ← Ajouté
  CHANGE_TICKET_STATUS: Role[]    // ← Ajouté
}

export const PERMISSIONS: PermissionsMap = {
  // Tickets de base
  CREATE_TICKET: [Role.ADMIN, Role.MANAGER, Role.DEVELOPER, Role.CLIENT],
  VIEW_ALL_TICKETS: [Role.ADMIN, Role.MANAGER, Role.ACCOUNTANT],
  VIEW_OWN_TICKETS: [Role.CLIENT, Role.DEVELOPER],
  
  // Assignation et statut
  ASSIGN_DEVELOPER: [Role.MANAGER, Role.ADMIN],
  UPDATE_TICKET_STATUS: [Role.DEVELOPER, Role.MANAGER, Role.ADMIN],
  
  // Nouvelles permissions pour les tickets
  EDIT_ALL_TICKETS: [Role.ADMIN, Role.MANAGER],
  EDIT_OWN_TICKETS: [Role.CLIENT, Role.DEVELOPER],
  DELETE_ALL_TICKETS: [Role.ADMIN],
  DELETE_OWN_TICKETS: [Role.CLIENT],
  ASSIGN_TICKET: [Role.MANAGER, Role.ADMIN],
  CHANGE_TICKET_STATUS: [Role.DEVELOPER, Role.MANAGER, Role.ADMIN],
  
  // Prix
  MODIFY_PRICE: [Role.MANAGER, Role.ADMIN],
  VIEW_PRICE_DETAILS: [Role.ADMIN, Role.MANAGER, Role.ACCOUNTANT, Role.CLIENT],
  
  // Factures
  GENERATE_INVOICE: [Role.ACCOUNTANT, Role.ADMIN],
  VIEW_ALL_INVOICES: [Role.ACCOUNTANT, Role.ADMIN, Role.MANAGER],
  VIEW_OWN_INVOICES: [Role.CLIENT],
  
  // Rapports
  VIEW_REPORTS: [Role.ADMIN, Role.MANAGER, Role.ACCOUNTANT],
  
  // Utilisateurs
  MANAGE_USERS: [Role.ADMIN],
  
  // Paramètres système
  MANAGE_SYSTEM: [Role.ADMIN],
}

export async function getCurrentUser() {
  const session = await getServerSession(authOptions)
  return session?.user
}

export async function requireAuth(redirectTo = '/login') {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect(redirectTo)
  }
  
  return user
}

export async function requireRole(allowedRoles: Role[], redirectTo = '/dashboard') {
  const user = await requireAuth()
  
  if (!allowedRoles.includes(user.role as Role)) {
    redirect(redirectTo)
  }
  
  return user
}

export function hasRole(userRole: Role, allowedRoles: Role[]): boolean {
  return allowedRoles.includes(userRole)
}

export function can(userRole: Role, permission: Permission): boolean {
  return PERMISSIONS[permission].includes(userRole)
}