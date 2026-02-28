import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { 
  comparePassword, 
  hashPassword, 
  checkPasswordHistory, 
  addPasswordToHistory,
  createAuditLog 
} from '@/lib/security'
import { changePasswordSchema } from '@/lib/validations/auth'
import { sendEmail, getPasswordChangedEmailTemplate } from '@/lib/email'
import { z } from 'zod'

export async function POST(req: NextRequest) {
  try {
    // Vérifier l'authentification
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Non authentifié' },
        { status: 401 }
      )
    }

    // Parser le corps de la requête
    let body
    try {
      body = await req.json()
    } catch (e) {
      return NextResponse.json(
        { success: false, error: 'Format de requête invalide' },
        { status: 400 }
      )
    }

    // Valider les données avec Zod
    let data
    try {
      data = changePasswordSchema.parse(body)
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Méthode compatible avec toutes les versions de Zod
        const formattedErrors = (error as any).errors?.map((err: any) => ({
          path: err.path?.join('.') || '',
          message: err.message || 'Erreur de validation'
        })) || []
        
        return NextResponse.json(
          { 
            success: false, 
            error: 'Données invalides',
            details: formattedErrors
          },
          { status: 400 }
        )
      }
      throw error
    }

    // Récupérer l'utilisateur
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Utilisateur non trouvé' },
        { status: 404 }
      )
    }

    // Vérifier le mot de passe actuel
    const isValid = await comparePassword(data.currentPassword, user.password)
    if (!isValid) {
      // Journaliser la tentative échouée
      await createAuditLog({
        userId: user.id,
        action: 'CHANGE_PASSWORD_FAILED',
        entity: 'User',
        entityId: user.id,
        details: { reason: 'Mot de passe actuel incorrect' },
        ipAddress: getClientIp(req),
        userAgent: req.headers.get('user-agent') || undefined,
      })

      return NextResponse.json(
        { success: false, error: 'Mot de passe actuel incorrect' },
        { status: 400 }
      )
    }

    // Vérifier l'historique des mots de passe
    const isNewPassword = await checkPasswordHistory(user.id, data.newPassword)
    if (!isNewPassword) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Ce mot de passe a déjà été utilisé récemment. Veuillez en choisir un différent.' 
        },
        { status: 400 }
      )
    }

    // Hasher le nouveau mot de passe
    const hashedPassword = await hashPassword(data.newPassword)

    // Mettre à jour l'utilisateur
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    })

    // Ajouter à l'historique
    await addPasswordToHistory(user.id, hashedPassword)

    // Envoyer l'email de confirmation
    await sendEmailConfirmation(user.email)

    // Journaliser le succès
    await createAuditLog({
      userId: user.id,
      action: 'CHANGE_PASSWORD_SUCCESS',
      entity: 'User',
      entityId: user.id,
      ipAddress: getClientIp(req),
      userAgent: req.headers.get('user-agent') || undefined,
    })

    return NextResponse.json({ 
      success: true, 
      message: 'Mot de passe modifié avec succès' 
    })

  } catch (error: any) {
    console.error('Change password error:', error)
    
    // Journaliser l'erreur serveur
    await logServerError(error, req)

    return NextResponse.json(
      { 
        success: false, 
        error: process.env.NODE_ENV === 'development' 
          ? error.message 
          : 'Une erreur est survenue lors du changement de mot de passe'
      },
      { status: 500 }
    )
  }
}

// Fonction utilitaire pour récupérer l'IP du client
function getClientIp(req: NextRequest): string | undefined {
  const forwardedFor = req.headers.get('x-forwarded-for')
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim()
  }
  
  const realIp = req.headers.get('x-real-ip')
  if (realIp) {
    return realIp
  }
  
  return undefined
}

// Fonction utilitaire pour envoyer l'email de confirmation
async function sendEmailConfirmation(email: string) {
  if (process.env.NODE_ENV === 'production') {
    try {
      const emailTemplate = getPasswordChangedEmailTemplate()
      await sendEmail({
        to: email,
        subject: emailTemplate.subject,
        html: emailTemplate.html,
      })
    } catch (emailError) {
      console.error('Erreur envoi email confirmation:', emailError)
      // Ne pas bloquer la réponse si l'email échoue
    }
  } else {
    console.log(`[DEV] Email de confirmation non envoyé à ${email}`)
  }
}

// Fonction utilitaire pour journaliser les erreurs serveur
async function logServerError(error: any, req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (session?.user?.id) {
      await createAuditLog({
        userId: session.user.id,
        action: 'CHANGE_PASSWORD_ERROR',
        entity: 'User',
        entityId: session.user.id,
        details: { error: error.message },
        ipAddress: getClientIp(req),
        userAgent: req.headers.get('user-agent') || undefined,
      })
    }
  } catch (logError) {
    console.error('Erreur lors de la journalisation:', logError)
  }
}