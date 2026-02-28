// src/app/dashboard/tickets/[id]/page.tsx
import { getServerSession } from 'next-auth'
import { redirect, notFound } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { can } from '@/lib/auth-helpers'
import TicketDetails from '@/components/tickets/TicketDetails'

// Pour Next.js 16, params est une Promise
interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function TicketDetailPage({ params }: PageProps) {
  try {
    // Attendre la résolution de params
    const { id } = await params

    // Vérification stricte
    if (!id || typeof id !== 'string') {
      console.error('ID invalide:', id)
      redirect('/dashboard/tickets')
    }

    const session = await getServerSession(authOptions)

    if (!session?.user) {
      redirect('/login')
    }

    // Récupérer le ticket avec toutes ses relations
    const ticket = await prisma.ticket.findUnique({
      where: { 
        id: id  // Maintenant id est défini
      },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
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
    })

    if (!ticket) {
      notFound()
    }

    // Vérifier les permissions d'accès
    const canViewAll = can(session.user.role, 'VIEW_ALL_TICKETS')
    const isCreator = ticket.createdById === session.user.id
    const isClient = ticket.clientId === session.user.id
    const isAssigned = ticket.assignedToId === session.user.id

    if (!canViewAll && !isCreator && !isClient && !isAssigned) {
      redirect('/dashboard/tickets')
    }

    // Déterminer les permissions pour les actions
    const canEdit = 
      can(session.user.role, 'EDIT_ALL_TICKETS') || 
      (can(session.user.role, 'EDIT_OWN_TICKETS') && isCreator)

    const canDelete = 
      can(session.user.role, 'DELETE_ALL_TICKETS') || 
      (can(session.user.role, 'DELETE_OWN_TICKETS') && isCreator)

    const canAssign = 
      can(session.user.role, 'ASSIGN_TICKET') && 
      ['ADMIN', 'MANAGER'].includes(session.user.role)

    const canChangeStatus = 
      can(session.user.role, 'CHANGE_TICKET_STATUS') || 
      isAssigned || 
      isCreator

    return (
      <div className="max-w-4xl mx-auto">
        <TicketDetails 
          ticket={ticket}
          currentUserId={session.user.id}
          currentUserRole={session.user.role}
          canEdit={canEdit}
          canDelete={canDelete}
          canAssign={canAssign}
          canChangeStatus={canChangeStatus}
        />
      </div>
    )
  } catch (error) {
    console.error('Erreur dans la page ticket:', error)
    redirect('/dashboard/tickets')
  }
}