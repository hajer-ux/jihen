// src/app/dashboard/tickets/[id]/edit/page.tsx
import { getServerSession } from 'next-auth'
import { redirect, notFound } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { can } from '@/lib/auth-helpers'
import TicketEditForm from '@/components/tickets/TicketEditForm'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function EditTicketPage({ params }: PageProps) {
  try {
    const { id } = await params

    if (!id) {
      redirect('/dashboard/tickets')
    }

    const session = await getServerSession(authOptions)

    if (!session?.user) {
      redirect('/login')
    }

    // Récupérer le ticket avec toutes les informations
    const ticket = await prisma.ticket.findUnique({
      where: { id },
      select: {
        id: true,
        number: true,
        title: true,
        description: true,
        priority: true,
        clientId: true,
        category: true,
        subCategory: true,
        estimatedTime: true,
        assignedToId: true,
        complexity: true,
        dayType: true,
        hourlyRate: true,
        price: true,
        createdById: true,
        status: true,
      },
    })

    if (!ticket) {
      notFound()
    }

    // Vérifier les permissions d'édition
    const canEditAll = can(session.user.role, 'EDIT_ALL_TICKETS')
    const canEditOwn = can(session.user.role, 'EDIT_OWN_TICKETS')
    const isCreator = ticket.createdById === session.user.id

    if (!canEditAll && !(canEditOwn && isCreator)) {
      redirect(`/dashboard/tickets/${id}`)
    }

    // Récupérer les développeurs pour l'assignation
    const developers = await prisma.user.findMany({
      where: { role: 'DEVELOPER', isActive: true },
      select: { id: true, name: true, email: true },
      orderBy: { name: 'asc' },
    })

    // Récupérer les clients pour la sélection
    const clients = await prisma.user.findMany({
      where: { role: 'CLIENT', isActive: true },
      select: { id: true, name: true, email: true, company: true },
      orderBy: { name: 'asc' },
    })

    return (
      <div className="max-w-4xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-semibold text-gray-900">
              Modifier le ticket
            </h1>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-mono">
              {ticket.number}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              ticket.status === 'NEW' ? 'bg-blue-100 text-blue-700' :
              ticket.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-700' :
              ticket.status === 'RESOLVED' ? 'bg-green-100 text-green-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {ticket.status}
            </span>
          </div>
          <p className="text-sm text-gray-500">
            Modifiez les informations du ticket
          </p>
        </div>

        {/* Formulaire d'édition */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <TicketEditForm 
            ticket={ticket}
            developers={developers}
            clients={clients}
            currentUserId={session.user.id}
            currentUserRole={session.user.role}
          />
        </div>
      </div>
    )
  } catch (error) {
    console.error('Erreur:', error)
    redirect('/dashboard/tickets')
  }
}