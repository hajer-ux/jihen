import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string
  subject: string
  html: string
}) {
  const from = `"SUNHELP" <${process.env.SMTP_FROM || 'noreply@sunhelp.com'}>`

  await transporter.sendMail({
    from,
    to,
    subject,
    html,
  })
}

export function getVerifyEmailTemplate(token: string): { subject: string; html: string } {
  const url = `${process.env.NEXTAUTH_URL}/verify-email?token=${token}`
  
  return {
    subject: 'Vérifiez votre adresse email - SUNHELP',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; padding: 12px 30px; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>SUNHELP</h1>
              <p>Plateforme de Gestion de Tickets</p>
            </div>
            <div class="content">
              <h2>Vérification d'email</h2>
              <p>Bonjour,</p>
              <p>Merci de vous être inscrit sur SUNHELP. Pour activer votre compte, veuillez vérifier votre adresse email en cliquant sur le bouton ci-dessous :</p>
              <p style="text-align: center;">
                <a href="${url}" class="button">Vérifier mon email</a>
              </p>
              <p>Ou copiez ce lien dans votre navigateur :</p>
              <p>${url}</p>
              <p>Ce lien est valable 24 heures.</p>
              <p>Si vous n'avez pas créé de compte sur SUNHELP, ignorez cet email.</p>
            </div>
            <div class="footer">
              <p>&copy; 2024 SUNHELP. Tous droits réservés.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}

export function getResetPasswordEmailTemplate(token: string): { subject: string; html: string } {
  const url = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`
  
  return {
    subject: 'Réinitialisation de mot de passe - SUNHELP',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; padding: 12px 30px; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>SUNHELP</h1>
              <p>Plateforme de Gestion de Tickets</p>
            </div>
            <div class="content">
              <h2>Réinitialisation de mot de passe</h2>
              <p>Bonjour,</p>
              <p>Vous avez demandé la réinitialisation de votre mot de passe SUNHELP. Cliquez sur le bouton ci-dessous pour définir un nouveau mot de passe :</p>
              <p style="text-align: center;">
                <a href="${url}" class="button">Réinitialiser mon mot de passe</a>
              </p>
              <p>Ou copiez ce lien dans votre navigateur :</p>
              <p>${url}</p>
              <p>Ce lien est valable 1 heure.</p>
              <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email et votre mot de passe restera inchangé.</p>
            </div>
            <div class="footer">
              <p>&copy; 2024 SUNHELP. Tous droits réservés.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}

export function getPasswordChangedEmailTemplate(): { subject: string; html: string } {
  return {
    subject: 'Mot de passe modifié - SUNHELP',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>SUNHELP</h1>
              <p>Plateforme de Gestion de Tickets</p>
            </div>
            <div class="content">
              <h2>Mot de passe modifié avec succès</h2>
              <p>Bonjour,</p>
              <p>Votre mot de passe SUNHELP a été modifié avec succès.</p>
              <p>Si vous n'êtes pas à l'origine de cette modification, veuillez contacter immédiatement notre support à support@sunhelp.com.</p>
            </div>
            <div class="footer">
              <p>&copy; 2024 SUNHELP. Tous droits réservés.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}

export function getWelcomeEmailTemplate(name: string): { subject: string; html: string } {
  return {
    subject: 'Bienvenue sur SUNHELP !',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; padding: 12px 30px; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>SUNHELP</h1>
              <p>Plateforme de Gestion de Tickets</p>
            </div>
            <div class="content">
              <h2>Bienvenue ${name} !</h2>
              <p>Nous sommes ravis de vous compter parmi nos utilisateurs.</p>
              <p>Avec SUNHELP, vous pouvez :</p>
              <ul>
                <li>Créer et suivre vos tickets de support</li>
                <li>Consulter l'historique de vos interventions</li>
                <li>Télécharger vos factures</li>
                <li>Recevoir des notifications en temps réel</li>
              </ul>
              <p style="text-align: center;">
                <a href="${process.env.NEXTAUTH_URL}/dashboard" class="button">Accéder à mon dashboard</a>
              </p>
            </div>
            <div class="footer">
              <p>&copy; 2024 SUNHELP. Tous droits réservés.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}