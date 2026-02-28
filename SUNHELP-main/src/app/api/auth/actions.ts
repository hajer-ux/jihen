'use server'

import { prisma } from '@/lib/prisma'
import { 
  hashPassword, 
  generateToken, 
  hashToken, 
  addPasswordToHistory, 
  checkPasswordHistory,
  createAuditLog 
} from '@/lib/security'
import { 
  registerSchema, 
  forgotPasswordSchema, 
  resetPasswordSchema,
  verifyEmailSchema,
  changePasswordSchema
} from '@/lib/validations/auth'
import { 
  sendEmail, 
  getVerifyEmailTemplate, 
  getResetPasswordEmailTemplate, 
  getPasswordChangedEmailTemplate,
  getWelcomeEmailTemplate 
} from '@/lib/email'
import { Role } from '@/types/roles'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

/**
 * Inscription d'un nouvel utilisateur
 */
export async function register(formData: FormData) {
  try {
    const rawData = {
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
      phone: formData.get('phone'),
      company: formData.get('company'),
      role: formData.get('role') || Role.CLIENT,
    }

    const data = registerSchema.parse(rawData)

    // Vérifier si l'email existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    })

    if (existingUser) {
      return { success: false, error: 'Cet email est déjà utilisé' }
    }

    // Hasher le mot de passe
    const hashedPassword = await hashPassword(data.password)

    // Créer l'utilisateur avec le rôle
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        phone: data.phone,
        company: data.company,
        role: data.role as Role,
        emailVerified: null,
        isActive: true,
      },
    })

    // Ajouter à l'historique des mots de passe
    await addPasswordToHistory(user.id, hashedPassword)

    // Créer token de vérification
    const token = generateToken()
    const hashedToken = hashToken(token)

    await prisma.verificationToken.create({
      data: {
        identifier: user.email,
        token: hashedToken,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h
      },
    })
/*
    // Envoyer email de vérification
    const verifyEmailTemplate = getVerifyEmailTemplate(token)
    await sendEmail({
      to: user.email,
      subject: verifyEmailTemplate.subject,
      html: verifyEmailTemplate.html,
    })

    // Email de bienvenue personnalisé selon le rôle
    const welcomeTemplate = getWelcomeEmailTemplate(user.name)
    await sendEmail({
      to: user.email,
      subject: welcomeTemplate.subject,
      html: welcomeTemplate.html,
    })
*/
    // Audit log
    await createAuditLog({
      userId: user.id,
      action: 'REGISTER',
      entity: 'User',
      entityId: user.id,
      details: { 
        role: user.role,
        email: user.email,
        company: user.company 
      },
    })

    return { 
      success: true, 
      message: 'Inscription réussie. Vérifiez votre email.',
      role: user.role 
    }
  } catch (error: any) {
    console.error('Registration error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Demande de réinitialisation de mot de passe
 */
export async function forgotPassword(formData: FormData) {
  try {
    const rawData = {
      email: formData.get('email'),
    }

    const data = forgotPasswordSchema.parse(rawData)

    const user = await prisma.user.findUnique({
      where: { email: data.email },
    })

    // Anti-énumération : toujours retourner succès même si l'utilisateur n'existe pas
    if (!user) {
      return { success: true, message: 'Si un compte existe, un email a été envoyé.' }
    }

    // Désactiver les anciens tokens
    await prisma.passwordReset.updateMany({
      where: { userId: user.id, used: false },
      data: { used: true },
    })

    // Créer nouveau token
    const token = generateToken()
    const hashedToken = hashToken(token)

    await prisma.passwordReset.create({
      data: {
        userId: user.id,
        token: hashedToken,
        expires: new Date(Date.now() + 60 * 60 * 1000), // 1h
      },
    })

    // Envoyer email
    const emailTemplate = getResetPasswordEmailTemplate(token)
    await sendEmail({
      to: user.email,
      subject: emailTemplate.subject,
      html: emailTemplate.html,
    })

    // Audit log
    await createAuditLog({
      userId: user.id,
      action: 'FORGOT_PASSWORD',
      entity: 'User',
      entityId: user.id,
      details: { email: user.email },
    })

    return { success: true, message: 'Email de réinitialisation envoyé.' }
  } catch (error: any) {
    console.error('Forgot password error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Réinitialisation du mot de passe avec token
 */
export async function resetPassword(formData: FormData) {
  try {
    const rawData = {
      token: formData.get('token'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
    }

    const data = resetPasswordSchema.parse(rawData)
    const hashedToken = hashToken(data.token)

    const resetRequest = await prisma.passwordReset.findFirst({
      where: {
        token: hashedToken,
        used: false,
        expires: { gt: new Date() },
      },
      include: { user: true },
    })

    if (!resetRequest) {
      return { success: false, error: 'Token invalide ou expiré' }
    }

    // Vérifier historique des mots de passe
    const isNewPassword = await checkPasswordHistory(resetRequest.userId, data.password)
    if (!isNewPassword) {
      return { 
        success: false, 
        error: 'Ce mot de passe a déjà été utilisé récemment. Choisissez un mot de passe différent.' 
      }
    }

    // Hasher nouveau mot de passe
    const hashedPassword = await hashPassword(data.password)

    // Mettre à jour utilisateur
    await prisma.user.update({
      where: { id: resetRequest.userId },
      data: { password: hashedPassword },
    })

    // Ajouter à l'historique
    await addPasswordToHistory(resetRequest.userId, hashedPassword)

    // Marquer token comme utilisé
    await prisma.passwordReset.update({
      where: { id: resetRequest.id },
      data: { used: true },
    })

    // Envoyer confirmation email
    const emailTemplate = getPasswordChangedEmailTemplate()
    await sendEmail({
      to: resetRequest.user.email,
      subject: emailTemplate.subject,
      html: emailTemplate.html,
    })

    // Audit log
    await createAuditLog({
      userId: resetRequest.userId,
      action: 'RESET_PASSWORD',
      entity: 'User',
      entityId: resetRequest.userId,
      details: { email: resetRequest.user.email },
    })

    return { success: true, message: 'Mot de passe réinitialisé avec succès.' }
  } catch (error: any) {
    console.error('Reset password error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Vérification d'email
 */
export async function verifyEmail(formData: FormData) {
  try {
    const rawData = {
      token: formData.get('token'),
    }

    const data = verifyEmailSchema.parse(rawData)
    const hashedToken = hashToken(data.token)

    const verificationToken = await prisma.verificationToken.findFirst({
      where: {
        token: hashedToken,
        expires: { gt: new Date() },
      },
    })

    if (!verificationToken) {
      return { success: false, error: 'Token invalide ou expiré' }
    }

    // Mettre à jour utilisateur
    await prisma.user.update({
      where: { email: verificationToken.identifier },
      data: { emailVerified: new Date() },
    })

    // Supprimer token
    await prisma.verificationToken.delete({
      where: { token: hashedToken },
    })

    // Audit log
    const user = await prisma.user.findUnique({
      where: { email: verificationToken.identifier },
    })

    if (user) {
      await createAuditLog({
        userId: user.id,
        action: 'VERIFY_EMAIL',
        entity: 'User',
        entityId: user.id,
        details: { email: user.email },
      })
    }

    return { success: true, message: 'Email vérifié avec succès.' }
  } catch (error: any) {
    console.error('Verify email error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Changement de mot de passe (utilisateur connecté)
 */
export async function changePassword(formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return { success: false, error: 'Non authentifié' }
    }

    const rawData = {
      currentPassword: formData.get('currentPassword'),
      newPassword: formData.get('newPassword'),
      confirmPassword: formData.get('confirmPassword'),
    }

    const data = changePasswordSchema.parse(rawData)

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return { success: false, error: 'Utilisateur non trouvé' }
    }

   

    // Vérifier historique
    const isNewPassword = await checkPasswordHistory(user.id, data.newPassword)
    if (!isNewPassword) {
      return { 
        success: false, 
        error: 'Ce mot de passe a déjà été utilisé récemment' 
      }
    }

    // Hasher nouveau mot de passe
    const hashedPassword = await hashPassword(data.newPassword)

    // Mettre à jour
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    })

    // Ajouter à l'historique
    await addPasswordToHistory(user.id, hashedPassword)

    // Envoyer confirmation email
    const emailTemplate = getPasswordChangedEmailTemplate()
    await sendEmail({
      to: user.email,
      subject: emailTemplate.subject,
      html: emailTemplate.html,
    })

    // Audit log
    await createAuditLog({
      userId: user.id,
      action: 'CHANGE_PASSWORD',
      entity: 'User',
      entityId: user.id,
    })

    return { success: true, message: 'Mot de passe modifié avec succès.' }
  } catch (error: any) {
    console.error('Change password error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Renvoyer l'email de vérification
 */
export async function resendVerificationEmail(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return { success: false, error: 'Utilisateur non trouvé' }
    }

    if (user.emailVerified) {
      return { success: false, error: 'Email déjà vérifié' }
    }

    // Supprimer les anciens tokens
    await prisma.verificationToken.deleteMany({
      where: { identifier: email },
    })

    // Créer nouveau token
    const token = generateToken()
    const hashedToken = hashToken(token)

    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token: hashedToken,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    })

    // Envoyer email
    const emailTemplate = getVerifyEmailTemplate(token)
    await sendEmail({
      to: email,
      subject: emailTemplate.subject,
      html: emailTemplate.html,
    })

    // Audit log
    await createAuditLog({
      userId: user.id,
      action: 'RESEND_VERIFICATION',
      entity: 'User',
      entityId: user.id,
    })

    return { success: true, message: 'Email de vérification renvoyé.' }
  } catch (error: any) {
    console.error('Resend verification error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Vérifier si un email est disponible
 */
export async function checkEmailAvailability(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    })

    return { 
      available: !user,
      message: user ? 'Email déjà utilisé' : 'Email disponible'
    }
  } catch (error: any) {
    console.error('Check email error:', error)
    return { available: false, error: error.message }
  }
}