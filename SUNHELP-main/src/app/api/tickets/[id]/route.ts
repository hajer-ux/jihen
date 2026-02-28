import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { can } from '@/lib/auth-helpers'
import { ticketSchema } from '@/lib/validations/ticket'
import { createAuditLog } from '@/lib/security'
import { z } from 'zod'

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    // Récupérer le ticket existant
    const existingTicket = await prisma.ticket.findUnique({
      where: { id },
      select: { 
        id: true,
        createdById: true,
        clientId: true,
        number: true 
      }
    })

    if (!existingTicket) {
      return NextResponse.json(
        { error: 'Ticket non trouvé' },
        { status: 404 }
      )
    }

    // Vérifier les permissions
    const canEditAll = can(session.user.role, 'EDIT_ALL_TICKETS')
    const canEditOwn = can(session.user.role, 'EDIT_OWN_TICKETS')
    const isCreator = existingTicket.createdById === session.user.id

    if (!canEditAll && !(canEditOwn && isCreator)) {
      return NextResponse.json(
        { error: 'Non autorisé à modifier ce ticket' },
        { status: 403 }
      )
    }

    const body = await req.json()

    // Valider les données
    const data = ticketSchema.parse(body)

    // Déterminer le clientId
    let clientId = data.clientId
    if (session.user.role === 'CLIENT') {
      clientId = session.user.id
    }

    // Mettre à jour le ticket
    const ticket = await prisma.ticket.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        priority: data.priority,
        category: data.category,
        subCategory: data.subCategory || null,
        estimatedTime: data.estimatedTime || null,
        assignedToId: data.assignedToId || null,
        clientId: clientId,
        complexity: data.complexity || null,
        dayType: data.dayType || null,
        hourlyRate: data.hourlyRate || null,
        price: data.price || null,
      },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true }
        },
        client: {
          select: { id: true, name: true, email: true, company: true }
        },
        assignedTo: {
          select: { id: true, name: true, email: true }
        }
      }
    })


    // Audit log
    await createAuditLog({
      userId: session.user.id,
      action: 'UPDATE_TICKET',
      entity: 'Ticket',
      entityId: ticket.id,
      details: { 
        title: ticket.title,
        number: ticket.number
      },
    })

    return NextResponse.json(ticket)

  } catch (error) {

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Données invalides', 
          details: error.issues.map(issue => ({
            path: issue.path.join('.'),
            message: issue.message
          }))
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}