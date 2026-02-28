import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { can } from '@/lib/auth-helpers'
import TicketForm from '@/components/tickets/TicketForm'

export default async function NouveauTicketPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/login')
  }

  if (!can(session.user.role, 'CREATE_TICKET')) {
    redirect('/dashboard/tickets')
  }

  // Récupérer les développeurs pour l'assignation
  const developers = await prisma.user.findMany({
    where: { role: 'DEVELOPER', isActive: true },
    select: { id: true, name: true, email: true },
  })

  // Récupérer les clients pour la sélection (pour les admins/managers)
  const clients = await prisma.user.findMany({
    where: { role: 'CLIENT', isActive: true },
    select: { id: true, name: true, email: true, company: true },
    orderBy: { name: 'asc' },
  })

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Nouveau ticket
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Créez un nouveau ticket de support
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <TicketForm 
          developers={developers}
          clients={clients}
          currentUserId={session.user.id}
          currentUserRole={session.user.role}
        />
      </div>
    </div>
  )
}