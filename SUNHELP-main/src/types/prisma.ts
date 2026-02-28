// src/types/prisma.ts
import { Prisma } from '@prisma/client'

// Types personnalisés pour les modèles non générés
export interface AuditLog {
  id: string
  userId: string | null
  action: string
  entity: string | null
  entityId: string | null
  details: any | null
  ipAddress: string | null
  userAgent: string | null
  createdAt: Date
  user?: any
}

// Si vous avez d'autres modèles avec problèmes, ajoutez-les ici
export interface PasswordHistory {
  id: string
  userId: string
  password: string
  createdAt: Date
  user?: any
}

export interface PasswordReset {
  id: string
  userId: string
  token: string
  expires: Date
  used: boolean
  createdAt: Date
  user?: any
}

// Types pour les opérations de création
export type CreateAuditLogInput = {
  userId?: string
  action: string
  entity?: string
  entityId?: string
  details?: any
  ipAddress?: string
  userAgent?: string
}