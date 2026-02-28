import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { can } from '@/lib/auth-helpers'
import { ticketSchema } from '@/lib/validations/ticket'
import { createAuditLog } from '@/lib/security'
import { z } from 'zod'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    if (!can(session.user.role, 'CREATE_TICKET')) {
      return NextResponse.json(
        { error: 'Non autorisé' },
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

    // Vérifier que clientId est présent
    if (!clientId) {
      return NextResponse.json(
        { error: 'Le client est requis' },
        { status: 400 }
      )
    }

    // Générer un numéro de ticket unique
    const year = new Date().getFullYear()
    const count = await prisma.ticket.count({
      where: {
        createdAt: {
          gte: new Date(year, 0, 1),
          lt: new Date(year + 1, 0, 1),
        },
      },
    })
    const number = `SP-${(count + 1).toString().padStart(4, '0')}`

    // Vérifier que tous les champs requis sont présents
    if (!data.title || !data.description || !data.priority || !data.category) {
      return NextResponse.json(
        { error: 'Champs requis manquants' },
        { status: 400 }
      )
    }

    // Créer le ticket avec TOUS les champs
    const ticket = await prisma.ticket.create({
      data: {
        number,
        title: data.title,
        description: data.description,
        priority: data.priority,
        category: data.category,
        subCategory: data.subCategory || null,
        estimatedTime: data.estimatedTime || null,
        status: 'NEW',
        createdById: session.user.id,
        clientId: clientId,
        assignedToId: data.assignedToId || null,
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
        }
      }
    })


    // Audit log
    await createAuditLog({
      userId: session.user.id,
      action: 'CREATE_TICKET',
      entity: 'Ticket',
      entityId: ticket.id,
      details: { 
        title: ticket.title, 
        number: ticket.number,
        priority: ticket.priority 
      },
    })

    return NextResponse.json(ticket, { status: 201 })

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
      { 
        error: 'Erreur serveur'
      },
      { status: 500 }
    )
  }
}