import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { can } from '@/lib/auth-helpers'
import { TicketWithRelations } from '@/types/ticket'
import TicketList from '@/components/tickets/TicketList'
import { Plus } from 'lucide-react'

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/login')
  }

  // Pagination
  const page = parseInt(searchParams.page as string) || 1
  const limit = parseInt(searchParams.limit as string) || 10
  const skip = (page - 1) * limit

  // Construire la clause where en fonction des permissions
  let whereClause: any = {}

  // Restrictions selon les permissions de l'utilisateur
  if (!can(session.user.role, 'VIEW_ALL_TICKETS')) {
    const accessFilters: any[] = [
      { createdById: session.user.id },
      { assignedToId: session.user.id },
    ]
    
    // Les clients peuvent voir leurs tickets via clientId
    if (session.user.role === 'CLIENT') {
      accessFilters.push({ clientId: session.user.id })
    }
    
    whereClause.OR = accessFilters
  }

  // Récupérer les tickets avec pagination
  const tickets = await prisma.ticket.findMany({
    where: whereClause,
    include: {
      createdBy: {
        select: { id: true, name: true, email: true, role: true, company: true },
      },
      client: {
        select: { id: true, name: true, email: true, company: true },
      },
      assignedTo: {
        select: { id: true, name: true, email: true },
      },
      _count: {
        select: {
          comments: true,
          timeSessions: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    skip,
    take: limit,
  })

  // Compter le nombre total de tickets pour la pagination
  const totalCount = await prisma.ticket.count({
    where: whereClause,
  })

  // Calculer les statistiques par statut
  const ticketsWithStatus = await prisma.ticket.groupBy({
    by: ['status'],
    where: whereClause,
    _count: true,
  })

  const statsByStatus = ticketsWithStatus.reduce((acc, curr) => {
    acc[curr.status] = curr._count
    return acc
  }, {} as Record<string, number>)

  // Vérifier si l'utilisateur peut créer des tickets
  const canCreateTicket = can(session.user.role, 'CREATE_TICKET')

  // Calculer le nombre total de pages
  const totalPages = Math.ceil(totalCount / limit)

  return (
    <div className="space-y-6">
      {/* En-tête de la page */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez l'ensemble des tickets de support
          </p>
        </div>
        
        {/* Statistiques rapides */}
        <div className="flex items-center gap-4 text-sm bg-white px-4 py-2 rounded-lg border border-gray-200">
          <div className="text-center">
            <span className="block font-semibold text-gray-900">{totalCount}</span>
            <span className="text-gray-500 text-xs">Total</span>
          </div>
          <div className="w-px h-8 bg-gray-200"></div>
          <div className="text-center">
            <span className="block font-semibold text-yellow-600">{statsByStatus['IN_PROGRESS'] || 0}</span>
            <span className="text-gray-500 text-xs">En cours</span>
          </div>
          <div className="w-px h-8 bg-gray-200"></div>
          <div className="text-center">
            <span className="block font-semibold text-green-600">{statsByStatus['RESOLVED'] || 0}</span>
            <span className="text-gray-500 text-xs">Résolus</span>
          </div>
        </div>

        {canCreateTicket && (
          <Link
            href="/dashboard/tickets/nouveau"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
          >
            <Plus className="w-4 h-4" />
            Nouveau ticket
          </Link>
        )}
      </div>

      {/* Liste des tickets */}
      {tickets.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Aucun ticket trouvé
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            {canCreateTicket ? (
              <>Commencez par créer un nouveau ticket.</>
            ) : (
              <>Aucun ticket n'est disponible pour le moment.</>
            )}
          </p>
          {canCreateTicket && (
            <Link
              href="/dashboard/tickets/nouveau"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Créer un ticket
            </Link>
          )}
        </div>
      ) : (
        <>
          <TicketList tickets={tickets as TicketWithRelations[]} />
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <Link
                href={`/dashboard/tickets?page=${Math.max(1, page - 1)}&limit=${limit}`}
                className={`px-3 py-1 rounded border ${
                  page <= 1 
                    ? 'border-gray-200 text-gray-400 pointer-events-none' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
                aria-disabled={page <= 1}
              >
                Précédent
              </Link>
              
              <span className="px-3 py-1 text-sm text-gray-700">
                Page {page} sur {totalPages}
              </span>
              
              <Link
                href={`/dashboard/tickets?page=${Math.min(totalPages, page + 1)}&limit=${limit}`}
                className={`px-3 py-1 rounded border ${
                  page >= totalPages 
                    ? 'border-gray-200 text-gray-400 pointer-events-none' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
                aria-disabled={page >= totalPages}
              >
                Suivant
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  )
}