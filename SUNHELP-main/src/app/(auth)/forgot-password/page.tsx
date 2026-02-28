// src/app/forgot-password/page.tsx
import Link from 'next/link'
import { Metadata } from 'next'
import { Mail, ArrowLeft, Shield } from 'lucide-react'
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm'

export const metadata: Metadata = {
  title: 'Mot de passe oublié - SUNHELP',
  description: 'Réinitialisez votre mot de passe SUNHELP',
}

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow animation-delay-2000"></div>
      </div>

      {/* Header avec retour */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link 
          href="/login" 
          className="absolute -top-16 left-0 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Retour à la connexion
        </Link>

        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg shadow-blue-500/25 flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Mot de passe oublié ?
        </h2>
        
        <p className="mt-2 text-center text-sm text-gray-600 max-w-sm mx-auto">
          Pas d'inquiétude ! Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
        </p>
      </div>

      {/* Formulaire */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
          
          {/* Info email */}
          <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3">
            <div className="flex-shrink-0">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Comment ça fonctionne ?</p>
              <p className="text-blue-600/80">
                Vous recevrez un email avec un lien sécurisé valable 1 heure. 
                Cliquez sur ce lien pour choisir un nouveau mot de passe.
              </p>
            </div>
          </div>

          <ForgotPasswordForm />

          {/* Sécurité */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <Shield className="w-4 h-4" />
              <span>Vos données sont protégées par un chiffrement de bout en bout</span>
            </div>
          </div>

          {/* Liens supplémentaires */}
          <div className="mt-4 text-center text-sm">
            <span className="text-gray-600">Vous n'avez pas de compte ?</span>{' '}
            <Link 
              href="/register" 
              className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
            >
              Créez-en un gratuitement
            </Link>
          </div>
        </div>

        {/* Support */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Besoin d'aide ?{' '}
            <Link href="/contact" className="text-blue-600 hover:text-blue-500 font-medium">
              Contactez le support
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
