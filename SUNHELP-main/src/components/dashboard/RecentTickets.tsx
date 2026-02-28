'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Ticket,
  Clock,
  User,
  MessageCircle,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Eye,
  Edit,
  Archive,
} from 'lucide-react'

// Données simulées
const ticketsData = [
  {
    id: 'SP-2024-001',
    title: 'Problème de connexion API',
    client: 'TechCorp SAS',
    status: 'EN_COURS',
    priority: 'HAUTE',
    assignee: 'Jean Dupont',
    time: '2h 30m',
    comments: 3,
    createdAt: '2024-02-20T10:30:00',
    avatar: 'T',
    color: 'blue',
  },
  {
    id: 'SP-2024-002',
    title: 'Mise à jour serveur de production',
    client: 'StartupXYZ',
    status: 'RESOLU',
    priority: 'MOYENNE',
    assignee: 'Marie Martin',
    time: '1h 15m',
    comments: 1,
    createdAt: '2024-02-20T09:15:00',
    avatar: 'S',
    color: 'green',
  },
  {
    id: 'SP-2024-003',
    title: 'Bug interface utilisateur - Bouton non réactif',
    client: 'DesignStudio',
    status: 'NOUVEAU',
    priority: 'BASSE',
    assignee: null,
    time: '0h',
    comments: 0,
    createdAt: '2024-02-20T11:45:00',
    avatar: 'D',
    color: 'yellow',
  },
  {
    id: 'SP-2024-004',
    title: 'Demande de nouvelle fonctionnalité - Export PDF',
    client: 'BigCorp Ltd',
    status: 'EN_ATTENTE',
    priority: 'NORMALE',
    assignee: 'Pierre Durand',
    time: '4h 45m',
    comments: 5,
    createdAt: '2024-02-19T14:20:00',
    avatar: 'B',
    color: 'orange',
  },
  {
    id: 'SP-2024-005',
    title: 'Incident sécurité - Tentative de connexion suspecte',
    client: 'BankSecure',
    status: 'URGENT',
    priority: 'CRITIQUE',
    assignee: 'Sophie Bernard',
    time: '1h 20m',
    comments: 8,
    createdAt: '2024-02-20T08:10:00',
    avatar: 'B',
    color: 'red',
  },
  {
    id: 'SP-2024-006',
    title: 'Installation plugin WordPress',
    client: 'AgencyWeb',
    status: 'EN_COURS',
    priority: 'MOYENNE',
    assignee: 'Lucas Petit',
    time: '3h 00m',
    comments: 2,
    createdAt: '2024-02-19T16:30:00',
    avatar: 'A',
    color: 'blue',
  },
  {
    id: 'SP-2024-007',
    title: 'Problème de performance base de données',
    client: 'EcomPlus',
    status: 'EN_COURS',
    priority: 'HAUTE',
    assignee: 'Emma Bernard',
    time: '5h 20m',
    comments: 4,
    createdAt: '2024-02-19T11:10:00',
    avatar: 'E',
    color: 'purple',
  },
]

const statusConfig = {
  'NOUVEAU': { label: 'Nouveau', bg: 'bg-blue-100', text: 'text-blue-700', icon: <Ticket className="w-3 h-3" /> },
  'EN_COURS': { label: 'En cours', bg: 'bg-yellow-100', text: 'text-yellow-700', icon: <RefreshCw className="w-3 h-3" /> },
  'EN_ATTENTE': { label: 'En attente', bg: 'bg-orange-100', text: 'text-orange-700', icon: <Clock className="w-3 h-3" /> },
  'RESOLU': { label: 'Résolu', bg: 'bg-green-100', text: 'text-green-700', icon: <CheckCircle className="w-3 h-3" /> },
  'URGENT': { label: 'Urgent', bg: 'bg-red-100', text: 'text-red-700', icon: <AlertCircle className="w-3 h-3" /> },
  'FERME': { label: 'Fermé', bg: 'bg-gray-100', text: 'text-gray-700', icon: <Archive className="w-3 h-3" /> },
}

const priorityColors = {
  'BASSE': 'text-gray-600',
  'NORMALE': 'text-blue-600',
  'MOYENNE': 'text-yellow-600',
  'HAUTE': 'text-orange-600',
  'CRITIQUE': 'text-red-600 font-semibold',
}

export default function RecentTickets() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filteredTickets = ticketsData.filter(ticket => {
    if (filter !== 'all' && ticket.status !== filter) return false
    if (search && !ticket.title.toLowerCase().includes(search.toLowerCase()) && 
        !ticket.client.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMins = Math.floor(diffMs / (1000 * 60))
    
    if (diffHrs < 1) return `${diffMins} min`
    if (diffHrs < 24) return `${diffHrs}h`
    return `${Math.floor(diffHrs / 24)}j`
  }

  return (
    <div className="space-y-4">
      {/* Filtres */}
      <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 text-xs rounded-full transition-colors ${
            filter === 'all' 
              ? 'bg-gray-900 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Tous
        </button>
        <button
          onClick={() => setFilter('URGENT')}
          className={`px-3 py-1 text-xs rounded-full transition-colors ${
            filter === 'URGENT' 
              ? 'bg-red-500 text-white' 
              : 'bg-red-50 text-red-700 hover:bg-red-100'
          }`}
        >
          Urgent
        </button>
        <button
          onClick={() => setFilter('EN_COURS')}
          className={`px-3 py-1 text-xs rounded-full transition-colors ${
            filter === 'EN_COURS' 
              ? 'bg-yellow-500 text-white' 
              : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
          }`}
        >
          En cours
        </button>
        <button
          onClick={() => setFilter('NOUVEAU')}
          className={`px-3 py-1 text-xs rounded-full transition-colors ${
            filter === 'NOUVEAU' 
              ? 'bg-blue-500 text-white' 
              : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
          }`}
        >
          Nouveau
        </button>
      </div>

      {/* Liste des tickets */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
        {filteredTickets.map((ticket) => {
          const status = statusConfig[ticket.status as keyof typeof statusConfig]
          const timeAgo = getTimeAgo(ticket.createdAt)

          return (
            <div
              key={ticket.id}
              className="group p-4 bg-gray-50 rounded-lg hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-200"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 bg-${ticket.color}-100 rounded flex items-center justify-center text-xs font-medium text-${ticket.color}-700`}>
                    {ticket.avatar}
                  </div>
                  <span className="text-xs font-medium text-gray-500">{ticket.id}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${status.bg} ${status.text} flex items-center gap-1`}>
                    {status.icon}
                    {status.label}
                  </span>
                </div>
                <span className="text-xs text-gray-400">{timeAgo}</span>
              </div>

              <Link href={`/tickets/${ticket.id}`} className="block mb-2">
                <h3 className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">
                  {ticket.title}
                </h3>
              </Link>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-gray-600">{ticket.client}</span>
                  <span className={`${priorityColors[ticket.priority as keyof typeof priorityColors]}`}>
                    {ticket.priority}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {ticket.assignee ? (
                    <div className="flex items-center gap-1 text-gray-500">
                      <User className="w-3 h-3" />
                      <span>{ticket.assignee.split(' ')[0]}</span>
                    </div>
                  ) : (
                    <span className="text-gray-400">Non assigné</span>
                  )}
                  
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{ticket.time}</span>
                  </div>

                  {ticket.comments > 0 && (
                    <div className="flex items-center gap-1 text-gray-500">
                      <MessageCircle className="w-3 h-3" />
                      <span>{ticket.comments}</span>
                    </div>
                  )}

                  {/* Actions rapides */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Eye className="w-3 h-3 text-gray-500" />
                    </button>
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Edit className="w-3 h-3 text-gray-500" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pied de tableau */}
      <div className="flex items-center justify-between pt-2 text-xs text-gray-500 border-t border-gray-100">
        <span>{filteredTickets.length} tickets affichés</span>
        <Link href="/tickets" className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
          Voir tous les tickets
          <span className="text-lg leading-none">→</span>
        </Link>
      </div>
    </div>
  )
}