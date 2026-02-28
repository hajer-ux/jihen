'use client'

import { TicketWithRelations } from '@/types/ticket'
import TicketCard from './TicketCard'
import { TicketIcon, Filter } from 'lucide-react'
import { useState } from 'react'

interface TicketListProps {
  tickets: TicketWithRelations[]
  showFilters?: boolean
}

export default function TicketList({ tickets, showFilters = false }: TicketListProps) {
  const [filter, setFilter] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Filtrer les tickets si nécessaire
  const filteredTickets = showFilters 
    ? tickets.filter(ticket => {
        if (filter === 'all') return true
        if (filter === 'urgent') return ['URGENT', 'CRITICAL'].includes(ticket.priority)
        if (filter === 'in_progress') return ticket.status === 'IN_PROGRESS'
        if (filter === 'new') return ticket.status === 'NEW'
        if (filter === 'assigned') return !!ticket.assignedTo
        if (filter === 'unassigned') return !ticket.assignedTo
        return true
      })
    : tickets

  if (filteredTickets.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
            <TicketIcon className="w-8 h-8 text-gray-400" />
          </div>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Aucun ticket trouvé
        </h3>
        <p className="text-sm text-gray-500">
          Commencez par créer un nouveau ticket ou ajustez vos filtres.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Barre d'outils (filtres et vue) */}
      {showFilters && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filtres :</span>
              <div className="flex items-center gap-2">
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
                  onClick={() => setFilter('urgent')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    filter === 'urgent' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  Urgent
                </button>
                <button
                  onClick={() => setFilter('in_progress')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    filter === 'in_progress' 
                      ? 'bg-yellow-500 text-white' 
                      : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                  }`}
                >
                  En cours
                </button>
                <button
                  onClick={() => setFilter('new')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    filter === 'new' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                  }`}
                >
                  Nouveau
                </button>
                <button
                  onClick={() => setFilter('assigned')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    filter === 'assigned' 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                  }`}
                >
                  Assignés
                </button>
                <button
                  onClick={() => setFilter('unassigned')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    filter === 'unassigned' 
                      ? 'bg-gray-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Non assignés
                </button>
              </div>
            </div>

            {/* Sélecteur de vue */}
            <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
                title="Vue cartes"
              >
                <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                  <div className="bg-gray-600 rounded-sm" />
                  <div className="bg-gray-600 rounded-sm" />
                  <div className="bg-gray-600 rounded-sm" />
                  <div className="bg-gray-600 rounded-sm" />
                </div>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
                title="Vue liste"
              >
                <div className="w-4 h-4 flex flex-col gap-0.5">
                  <div className="h-1 bg-gray-600 rounded-full" />
                  <div className="h-1 bg-gray-600 rounded-full" />
                  <div className="h-1 bg-gray-600 rounded-full" />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Liste des tickets en mode carte */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      ) : (
        /* Mode liste compact */
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ticket
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priorité
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assigné à
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Activité
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTickets.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} variant="compact" />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pied de liste */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>
          {filteredTickets.length} ticket{filteredTickets.length > 1 ? 's' : ''} affiché{filteredTickets.length > 1 ? 's' : ''}
        </span>
        {showFilters && filter !== 'all' && (
          <button
            onClick={() => setFilter('all')}
            className="text-blue-600 hover:text-blue-700 text-xs"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>
    </div>
  )
}