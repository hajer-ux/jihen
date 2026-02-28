'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { forgotPasswordSchema, ForgotPasswordInput } from '@/lib/validations/auth'
import { forgotPassword } from '@/app/api/auth/actions'

export default function ForgotPasswordForm() {
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = async (data: ForgotPasswordInput) => {
    setIsLoading(true)
    setError('')
    setSubmittedEmail(data.email)

    try {
      const formData = new FormData()
      formData.append('email', data.email)

      const result = await forgotPassword(formData)

      if (result.success) {
        setSuccess(true)
      } else {
        setError(result.error || 'Une erreur est survenue')
      }
    } catch (error) {
      setError('Une erreur est survenue')
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center py-12 px-4">
        <div className="relative mx-auto w-24 h-24 mb-6">
          {/* Cercle de fond */}
          <div className="absolute inset-0 bg-green-100 rounded-full opacity-20"></div>
          
          {/* Cercle principal */}
          <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-xl shadow-green-500/30">
            <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Email envoyé !
        </h3>
        <p className="text-gray-600 mb-4">
          Nous avons envoyé un lien de réinitialisation à :
        </p>
        <p className="font-medium text-blue-600 bg-blue-50 py-3 px-4 rounded-lg inline-block mb-6">
          {submittedEmail}
        </p>
        
        <div className="bg-blue-50 rounded-lg p-4 text-left space-y-2 mb-6">
          <p className="text-sm font-medium text-blue-800">
            Prochaines étapes :
          </p>
          <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
            <li>Cliquez sur le lien dans l'email</li>
            <li>Choisissez un nouveau mot de passe sécurisé</li>
            <li>Connectez-vous avec votre nouveau mot de passe</li>
          </ul>
        </div>

        <div className="space-y-3">
          <Link
            href="/login"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3.5 px-4 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25 inline-block text-center"
          >
            Retour à la connexion
          </Link>
          
          <button
            onClick={() => setSuccess(false)}
            className="w-full text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Essayer une autre adresse
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {/* Message d'erreur */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Champ email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
          Adresse email <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <input
            {...register('email')}
            type="email"
            autoComplete="email"
            className={`w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              errors.email ? 'border-red-300 focus:ring-red-500' : 'border-gray-200'
            }`}
            placeholder="vous@exemple.com"
            disabled={isLoading}
          />
        </div>
        {errors.email && (
          <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Bouton d'envoi */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3.5 px-4 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Envoi en cours...</span>
          </span>
        ) : (
          <span>Envoyer le lien</span>
        )}
      </button>

      {/* Lien retour */}
      <div className="text-center pt-2">
        <Link 
          href="/login" 
          className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          ← Retour à la connexion
        </Link>
      </div>

      {/* Sécurité supplémentaire */}
      <p className="text-xs text-center text-gray-400 pt-4">
        Nous ne partagerons jamais votre email
      </p>
    </form>
  )
}