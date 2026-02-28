
import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { prisma } from './prisma'
import { 
  comparePassword,
  validateLoginAttempt,
  recordFailedAttempt,
  resetLoginAttempts,
  logSuccessfulLogin,
  logFailedLogin,
  logLogout,
  sanitizeUser
} from './security'
import { loginSchema } from './validations/auth'
import { Role } from '@/types/roles'

// ==================== EXTENSION DES TYPES ====================

declare module 'next-auth' {
  interface User {
    id: string
    name: string
    email: string
    role: Role
    company?: string | null
    phone?: string | null
    image?: string | null
  }
  
  interface Session {
    user: {
      id: string
      name: string
      email: string
      role: Role
      company?: string | null
      phone?: string | null
      image?: string | null
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: Role
    company?: string | null
    phone?: string | null
  }
}

// ==================== FONCTIONS UTILITAIRES ====================

/**
 * Récupère l'adresse IP du client
 */
function getClientIp(req: any): string {
  try {
    const forwardedFor = req.headers?.['x-forwarded-for']
    if (forwardedFor) {
      return Array.isArray(forwardedFor) 
        ? forwardedFor[0] 
        : forwardedFor.split(',')[0].trim()
    }
    
    const realIp = req.headers?.['x-real-ip']
    if (realIp) {
      return Array.isArray(realIp) ? realIp[0] : realIp
    }
    
    return 'unknown'
  } catch {
    return 'unknown'
  }
}

/**
 * Récupère le user agent du client
 */
function getUserAgent(req: any): string {
  try {
    const ua = req.headers?.['user-agent']
    return ua ? (Array.isArray(ua) ? ua[0] : ua) : 'unknown'
  } catch {
    return 'unknown'
  }
}

/**
 * Met à jour les informations de dernière connexion
 */
async function updateLastLogin(userId: string, ipAddress: string) {
  await prisma.user.update({
    where: { id: userId },
    data: {
      lastLoginAt: new Date(),
      lastLoginIP: ipAddress,
    },
  })
}

// ==================== CONFIGURATION PRINCIPALE ====================

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  
  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60, // 7 jours
  },
  
  pages: {
    signIn: '/login',
    error: '/login',
    verifyRequest: '/verify-email',
    newUser: '/dashboard',
  },
  
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Mot de passe', type: 'password' },
      },
      
      async authorize(credentials, req) {
        try {
          // 1. Validation des entrées avec Zod
          const { email, password } = loginSchema.parse(credentials)

          // 2. Vérification brute force
          const { allowed, message } = validateLoginAttempt(email)
          if (!allowed) {
            throw new Error(message)
          }

          // 3. Recherche de l'utilisateur
          const user = await prisma.user.findUnique({
            where: { email },
          })

          if (!user || !user.password) {
            recordFailedAttempt(email)
            await logFailedLogin(email, getClientIp(req), getUserAgent(req))
            throw new Error('Email ou mot de passe incorrect')
          }

          // 4. Vérification du compte actif
          if (!user.isActive) {
            throw new Error('Compte désactivé. Contactez le support.')
          }

          // 5. Vérification du mot de passe
          const isValid = await comparePassword(password, user.password)
          if (!isValid) {
            recordFailedAttempt(email)
            await logFailedLogin(email, getClientIp(req), getUserAgent(req))
            throw new Error('Email ou mot de passe incorrect')
          }

          // 6. Succès : réinitialisation et journalisation
          resetLoginAttempts(email)
          
          const ipAddress = getClientIp(req)
          const userAgent = getUserAgent(req)
          
          await Promise.all([
            updateLastLogin(user.id, ipAddress),
            logSuccessfulLogin(user.id, ipAddress, userAgent)
          ])

          // 7. Retour de l'utilisateur (sans données sensibles)
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role as Role,
            company: user.company,
            phone: user.phone,
            image: user.image,
          }
          
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      },
    }),
  ],
  
  callbacks: {
    // Callback JWT : ajoute les données utilisateur au token
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
        token.company = user.company
        token.phone = user.phone
      }
      return token
    },
    
    // Callback Session : transfère les données du token à la session
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id
        session.user.role = token.role
        session.user.company = token.company
        session.user.phone = token.phone
        session.user.name = session.user.name || ''
        session.user.email = session.user.email || ''
      }
      return session
    },
  },
  
  events: {
    // Événement de déconnexion
    async signOut({ token }) {
      if (token?.id) {
        await logLogout(token.id as string)
      }
    },
  },
}