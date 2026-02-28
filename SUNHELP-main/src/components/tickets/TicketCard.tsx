'use client'

import { TicketWithRelations } from '@/types/ticket'
import Link from 'next/link'
import { 
  MessageCircle, 
  Clock, 
  User,
  MoreHorizontal,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  PauseCircle,
  XCircle,
  Eye,
  Edit
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'

interface TicketCardProps {
  ticket: TicketWithRelations
  variant?: 'default' | 'compact'
}

// Configuration des statuts
const statusConfig: Record<string, { label: string; bg: string; text: string; icon: any }> = {
  NEW: { label: 'Nouveau', bg: 'bg-blue-100', text: 'text-blue-700', icon: AlertCircle },
  ASSIGNED: { label: 'Assigné', bg: 'bg-purple-100', text: 'text-purple-700', icon: User },
  IN_PROGRESS: { label: 'En cours', bg: 'bg-yellow-100', text: 'text-yellow-700', icon: RefreshCw },
  PENDING: { label: 'En attente', bg: 'bg-orange-100', text: 'text-orange-700', icon: PauseCircle },
  RESOLVED: { label: 'Résolu', bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
  CLOSED: { label: 'Fermé', bg: 'bg-gray-100', text: 'text-gray-700', icon: XCircle },
  REOPENED: { label: 'Réouvert', bg: 'bg-red-100', text: 'text-red-700', icon: AlertCircle },
}

// Configuration des priorités
const priorityConfig: Record<string, { label: string; color: string }> = {
  LOW: { label: 'Basse', color: 'text-gray-600' },
  MEDIUM: { label: 'Moyenne', color: 'text-blue-600' },
  HIGH: { label: 'Haute', color: 'text-orange-600' },
  URGENT: { label: 'Urgente', color: 'text-red-600' },
  CRITICAL: { label: 'Critique', color: 'text-red-700 font-semibold' },
}

// Fonction pour obtenir le nom du client
const getClientName = (ticket: TicketWithRelations): string => {
  if (ticket.client) {
    return ticket.client.name
  }
  return ticket.createdBy.name
}

// Fonction pour obtenir la société du client (UNIQUEMENT depuis client, pas createdBy)
const getClientCompany = (ticket: TicketWithRelations): string | null => {
  // Seul le client explicite peut avoir une company
  if (ticket.client?.company) {
    return ticket.client.company
  }
  return null
}

// Fonction pour obtenir l'initiale
const getInitial = (name: string): string => {
  return name.charAt(0).toUpperCase()
}

// Fonction pour obtenir une couleur d'avatar basée sur le nom
const getAvatarColor = (name: string): string => {
  const colors = ['blue', 'purple', 'green', 'yellow', 'orange', 'red', 'pink', 'indigo']
  const index = name.length % colors.length
  return colors[index]
}

export default function TicketCard({ ticket, variant = 'default' }: TicketCardProps) {
  const StatusIcon = statusConfig[ticket.status]?.icon || AlertCircle
  const statusInfo = statusConfig[ticket.status] || statusConfig.NEW
  const priorityInfo = priorityConfig[ticket.priority] || priorityConfig.MEDIUM
  const clientName = getClientName(ticket)
  const clientInitial = getInitial(clientName)
  const avatarColor = getAvatarColor(clientName)
  const clientCompany = getClientCompany(ticket)

  // Récupérer les compteurs
  const commentsCount = ticket._count?.comments ?? 0
  const timeSessionsCount = ticket._count?.timeSessions ?? 0
  const timeAgo = formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true, locale: fr })

  // Formatage du temps
  const formatTime = (minutes: number): string => {
    if (!minutes) return '0h'
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h${mins > 0 ? `${mins}` : ''}` : `${mins}min`
  }

  // Version compacte
  if (variant === 'compact') {
    return (
      <tr className="hover:bg-gray-50 transition-colors">
        <td className="px-6 py-4">
          <Link href={`/dashboard/tickets/${ticket.id}`} className="block">
            <div className="font-medium text-gray-900">{ticket.title}</div>
            <div className="text-xs text-gray-400 mt-1">{ticket.number}</div>
          </Link>
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 bg-${avatarColor}-100 rounded-full flex items-center justify-center text-xs font-medium text-${avatarColor}-700`}>
              {clientInitial}
            </div>
            <span className="text-sm text-gray-700">{clientName}</span>
          </div>
        </td>
        <td className="px-6 py-4">
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusInfo.bg} ${statusInfo.text}`}>
            <StatusIcon className="w-3 h-3" />
            {statusInfo.label}
          </span>
        </td>
        <td className="px-6 py-4">
          <span className={`text-sm ${priorityInfo.color}`}>
            {priorityInfo.label}
          </span>
        </td>
        <td className="px-6 py-4">
          {ticket.assignedTo ? (
            <span className="text-sm text-gray-700">{ticket.assignedTo.name}</span>
          ) : (
            <span className="text-sm text-gray-400 italic">Non assigné</span>
          )}
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            {commentsCount > 0 && (
              <span className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3" />
                {commentsCount}
              </span>
            )}
          </div>
          <div className="text-xs text-gray-400 mt-1">{timeAgo}</div>
        </td>
        <td className="px-6 py-4">
          <button className="p-1 hover:bg-gray-100 rounded-lg">
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </button>
        </td>
      </tr>
    )
  }

  // Version carte par défaut
  return (
    <div className="group p-4 bg-gray-50 rounded-lg hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-200">
      {/* En-tête */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 bg-${avatarColor}-100 rounded flex items-center justify-center text-sm font-medium text-${avatarColor}-700`}>
            {clientInitial}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-500">{ticket.number}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${statusInfo.bg} ${statusInfo.text} flex items-center gap-1`}>
                <StatusIcon className="w-3 h-3" />
                {statusInfo.label}
              </span>
            </div>
          </div>
        </div>
        <span className="text-xs text-gray-400">{timeAgo}</span>
      </div>

      {/* Contenu principal */}
      <Link href={`/dashboard/tickets/${ticket.id}`} className="block mb-3">
        <h3 className="text-base font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-1 mb-1">
          {ticket.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2">
          {ticket.description}
        </p>
      </Link>

      {/* Informations complémentaires */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <span className="text-gray-700 line-clamp-1">{clientName}</span>
          {clientCompany && (
            <span className="text-xs text-gray-500">({clientCompany})</span>
          )}
          <span className={`text-xs font-medium ${priorityInfo.color}`}>
            • {priorityInfo.label}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {ticket.assignedTo ? (
            <div className="flex items-center gap-1 text-gray-500" title={ticket.assignedTo.name}>
              <User className="w-3 h-3" />
              <span>{ticket.assignedTo.name.split(' ')[0]}</span>
            </div>
          ) : (
            <span className="text-gray-400">Non assigné</span>
          )}
          
          {ticket.actualTime ? (
            <div className="flex items-center gap-1 text-gray-500">
              <Clock className="w-3 h-3" />
              <span>{formatTime(ticket.actualTime)}</span>
            </div>
          ) : ticket.estimatedTime ? (
            <div className="flex items-center gap-1 text-gray-400">
              <Clock className="w-3 h-3" />
              <span>{formatTime(ticket.estimatedTime)}</span>
            </div>
          ) : null}

          {commentsCount > 0 && (
            <div className="flex items-center gap-1 text-gray-500">
              <MessageCircle className="w-3 h-3" />
              <span>{commentsCount}</span>
            </div>
          )}

          {/* Actions rapides */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
            <Link href={`/dashboard/tickets/${ticket.id}`} className="p-1 hover:bg-gray-200 rounded">
              <Eye className="w-3 h-3 text-gray-500" />
            </Link>
            <Link href={`/dashboard/tickets/${ticket.id}/edit`} className="p-1 hover:bg-gray-200 rounded">
              <Edit className="w-3 h-3 text-gray-500" />
            </Link>
          </div>
        </div>
      </div>

      {/* Barre de progression si temps estimé */}
      {ticket.estimatedTime && ticket.estimatedTime > 0 && (
        <div className="mt-3">
          <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full"
              style={{ 
                width: `${Math.min((ticket.actualTime || 0) / ticket.estimatedTime * 100, 100)}%` 
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}