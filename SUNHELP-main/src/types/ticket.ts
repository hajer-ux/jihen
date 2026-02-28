import { Ticket, Comment, TimeSession, User } from '@prisma/client'

// Type principal pour un ticket avec ses relations
export interface TicketWithRelations extends Ticket {
  createdBy: {
    id: string
    name: string
    email: string
  }
  assignedTo?: {
    id: string
    name: string
    email: string
  } | null
  client?: {
    id: string
    name: string
    company: string | null
    email: string
  } | null
  comments?: (Comment & {
    user: {
      id: string
      name: string
      email: string
    }
  })[]
  timeSessions?: (TimeSession & {
    user: {
      id: string
      name: string
    }
  })[]
  _count?: {
    comments: number
    timeSessions: number
    attachments?: number
  }
}

// Types pour les statuts et priorités (en accord avec votre schéma Prisma)
export type TicketStatus = 'NEW' | 'ASSIGNED' | 'IN_PROGRESS' | 'PENDING' | 'RESOLVED' | 'CLOSED' | 'REOPENED'
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' | 'CRITICAL'
export type TicketComplexity = 'SIMPLE' | 'MEDIUM' | 'COMPLEX' | 'VERY_COMPLEX'
export type TicketDayType = 'WEEKDAY' | 'WEEKEND' | 'HOLIDAY'

// Interface pour les données du formulaire de création
export interface TicketFormData {
  title: string
  description: string
  priority: TicketPriority
  category?: string
  subCategory?: string
  estimatedTime?: number
  assignedToId?: string
  clientId?: string
}

// Interface pour les filtres de recherche
export interface TicketFilters {
  status?: TicketStatus[]
  priority?: TicketPriority[]
  assignedToId?: string
  clientId?: string
  search?: string
  dateFrom?: Date
  dateTo?: Date
  page?: number
  limit?: number
}

// Interface pour les statistiques des tickets
export interface TicketStats {
  total: number
  byStatus: Record<TicketStatus, number>
  byPriority: Record<TicketPriority, number>
  averageResolutionTime: number // en heures
  satisfactionRate?: number
}

// Interface pour les commentaires
export interface CommentWithUser extends Comment {
  user: {
    id: string
    name: string
    email: string
    image?: string | null
  }
}

// Interface pour les sessions de temps
export interface TimeSessionWithUser extends TimeSession {
  user: {
    id: string
    name: string
  }
}

// Configuration des statuts avec leurs couleurs et libellés
export const STATUS_CONFIG: Record<TicketStatus, { label: string; color: string }> = {
  NEW: { label: 'Nouveau', color: 'bg-blue-100 text-blue-700' },
  ASSIGNED: { label: 'Assigné', color: 'bg-purple-100 text-purple-700' },
  IN_PROGRESS: { label: 'En cours', color: 'bg-yellow-100 text-yellow-700' },
  PENDING: { label: 'En attente', color: 'bg-orange-100 text-orange-700' },
  RESOLVED: { label: 'Résolu', color: 'bg-green-100 text-green-700' },
  CLOSED: { label: 'Fermé', color: 'bg-gray-100 text-gray-700' },
  REOPENED: { label: 'Réouvert', color: 'bg-red-100 text-red-700' },
}

// Configuration des priorités avec leurs couleurs
export const PRIORITY_CONFIG: Record<TicketPriority, { label: string; color: string }> = {
  LOW: { label: 'Basse', color: 'text-gray-600' },
  MEDIUM: { label: 'Moyenne', color: 'text-blue-600' },
  HIGH: { label: 'Haute', color: 'text-orange-600' },
  URGENT: { label: 'Urgente', color: 'text-red-600 font-semibold' },
  CRITICAL: { label: 'Critique', color: 'text-red-700 font-bold' },
}