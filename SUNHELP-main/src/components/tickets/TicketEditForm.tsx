'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ticketSchema } from '@/lib/validations/ticket'
import { 
  AlertCircle, 
  Save, 
  ArrowLeft,
  AlertTriangle,
  Flame,
  Clock,
  CheckCircle2 
} from 'lucide-react'
import { z } from 'zod'

// Type pour les données du formulaire
type FormData = z.infer<typeof ticketSchema>

interface TicketEditFormProps {
  ticket: {
    id: string
    number: string
    title: string
    description: string
    priority: string
    clientId: string | null
    category: string | null
    subCategory: string | null
    estimatedTime: number | null
    assignedToId: string | null
    complexity: string | null
    dayType: string | null
    hourlyRate: number | null
    price: number | null
    status: string
  }
  developers: { id: string; name: string; email: string }[]
  clients: { id: string; name: string; email: string; company: string | null }[]
  currentUserId: string
  currentUserRole: string
}

// Configuration des catégories
const categories = [
  {
    id: 'sales',
    name: 'Sales & Services',
    subCategories: ['Devis', 'Commande', 'Facturation', 'Contrat', 'Support client']
  },
  {
    id: 'technique',
    name: 'Technique',
    subCategories: ['API', 'Base de données', 'Serveur', 'Performance', 'Bug', 'Installation']
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    subCategories: ['Réseau', 'Sécurité', 'Cloud', 'Sauvegarde', 'Monitoring']
  },
  {
    id: 'fonctionnel',
    name: 'Fonctionnel',
    subCategories: ['Nouvelle fonctionnalité', 'Amélioration', 'Interface', 'Ergonomie']
  },
  {
    id: 'incident',
    name: 'Incident',
    subCategories: ['Critique', 'Bloquant', 'Mineur', 'Sécurité']
  }
]

// Configuration des priorités
const priorityConfig = {
  LOW: { 
    label: 'Basse', 
    color: 'bg-gray-100 text-gray-700 border-gray-200',
    icon: <CheckCircle2 className="w-4 h-4" />,
    sla: '72h'
  },
  MEDIUM: { 
    label: 'Moyenne', 
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: <Clock className="w-4 h-4" />,
    sla: '48h'
  },
  HIGH: { 
    label: 'Haute', 
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    icon: <AlertCircle className="w-4 h-4" />,
    sla: '24h'
  },
  URGENT: { 
    label: 'Urgente', 
    color: 'bg-red-100 text-red-700 border-red-200',
    icon: <AlertTriangle className="w-4 h-4" />,
    sla: '4h'
  },
  CRITICAL: { 
    label: 'Critique', 
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: <Flame className="w-4 h-4" />,
    sla: '1h'
  }
}

export default function TicketEditForm({ 
  ticket,
  developers,
  clients,
  currentUserId,
  currentUserRole 
}: TicketEditFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedPriority, setSelectedPriority] = useState(ticket.priority as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' | 'CRITICAL')

  const isAdminOrManager = ['ADMIN', 'MANAGER'].includes(currentUserRole)
  const isDeveloper = currentUserRole === 'DEVELOPER'
  const isClient = currentUserRole === 'CLIENT'

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(ticketSchema) as any,
    defaultValues: {
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority as any,
      clientId: ticket.clientId || undefined,
      category: ticket.category || undefined,
      subCategory: ticket.subCategory || undefined,
      estimatedTime: ticket.estimatedTime || undefined,
      assignedToId: ticket.assignedToId || undefined,
      complexity: ticket.complexity as any || undefined,
      dayType: ticket.dayType as any || undefined,
      hourlyRate: ticket.hourlyRate || undefined,
      price: ticket.price || undefined,
    },
  })

  const selectedCategory = watch('category')

  const onSubmit = async (data: FormData) => {
    if (!isDirty) {
      router.back()
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Préparer les données pour l'API
      const ticketData = {
        ...data,
        clientId: isClient ? currentUserId : data.clientId,
      }

      const response = await fetch(`/api/tickets/${ticket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticketData),
      })

      const result = await response.json()

      if (response.ok) {
        router.push(`/dashboard/tickets/${ticket.id}`)
        router.refresh()
      } else {
        setError(result.error || 'Une erreur est survenue')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setError('Une erreur est survenue lors de la modification du ticket')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Bouton retour avec numéro */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
        >
          <div className="p-2 rounded-full hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="text-sm font-medium">Retour</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Ticket</span>
          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-mono">
            {ticket.number}
          </span>
        </div>
      </div>

      {/* Message d'erreur */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Client - visible seulement pour ADMIN/MANAGER */}
      {isAdminOrManager && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Client <span className="text-red-500">*</span>
          </label>
          <select
            {...register('clientId')}
            className={`w-full px-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.clientId ? 'border-red-300' : 'border-gray-200'
            }`}
          >
            <option value="">Sélectionner un client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name} {client.company ? `- ${client.company}` : ''}
              </option>
            ))}
          </select>
          {errors.clientId && (
            <p className="mt-1.5 text-sm text-red-600">{errors.clientId.message}</p>
          )}
        </div>
      )}

      {/* Champ caché pour le clientId si l'utilisateur est un client */}
      {isClient && (
        <input type="hidden" {...register('clientId')} value={currentUserId} />
      )}

      {/* Catégorie */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Catégorie <span className="text-red-500">*</span>
        </label>
        <select
          {...register('category')}
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Sélectionner une catégorie</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="mt-1.5 text-sm text-red-600">{errors.category.message}</p>
        )}
      </div>

      {/* Sous-catégorie - affichée seulement si une catégorie est sélectionnée */}
      {selectedCategory && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Sous-catégorie
          </label>
          <select
            {...register('subCategory')}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Sélectionner une sous-catégorie (optionnel)</option>
            {categories
              .find(c => c.name === selectedCategory)
              ?.subCategories.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
          </select>
        </div>
      )}

      {/* Sujet */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Sujet <span className="text-red-500">*</span>
        </label>
        <input
          {...register('title')}
          type="text"
          className={`w-full px-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.title ? 'border-red-300' : 'border-gray-200'
          }`}
          placeholder="Résumé court et descriptif du problème"
        />
        {errors.title && (
          <p className="mt-1.5 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          {...register('description')}
          rows={6}
          className={`w-full px-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.description ? 'border-red-300' : 'border-gray-200'
          }`}
          placeholder="Décrivez le problème en détail..."
        />
        {errors.description && (
          <p className="mt-1.5 text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      {/* Priorité avec badges visuels */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Priorité <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          {(Object.keys(priorityConfig) as Array<keyof typeof priorityConfig>).map((key) => {
            const priority = priorityConfig[key]
            const isSelected = selectedPriority === key
            
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSelectedPriority(key)
                  setValue('priority', key)
                }}
                className={`p-3 rounded-lg border-2 transition-all ${
                  isSelected 
                    ? `${priority.color} border-blue-500 shadow-md` 
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {priority.icon}
                  <span className="font-medium">{priority.label}</span>
                </div>
                <div className="text-xs text-gray-500">
                  SLA: {priority.sla}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Grille pour les champs supplémentaires */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Complexité
          </label>
          <select
            {...register('complexity')}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
          >
            <option value="">Non définie</option>
            <option value="SIMPLE">Simple</option>
            <option value="MOYEN">Moyen</option>
            <option value="COMPLEXE">Complexe</option>
            <option value="TRES_COMPLEXE">Très complexe</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Type de journée
          </label>
          <select
            {...register('dayType')}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
          >
            <option value="">Non défini</option>
            <option value="OUVRABLE">Ouvrable</option>
            <option value="SAMEDI">Samedi</option>
            <option value="DIMANCHE">Dimanche</option>
            <option value="FERIE">Férié</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Estimation (minutes)
          </label>
          <input
            {...register('estimatedTime', { valueAsNumber: true })}
            type="number"
            min="0"
            step="15"
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
            placeholder="120"
          />
        </div>

        {/* Assignation - visible pour ADMIN/MANAGER */}
        {isAdminOrManager && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Assigner à
            </label>
            <select
              {...register('assignedToId')}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
            >
              <option value="">Non assigné</option>
              {developers.map((dev) => (
                <option key={dev.id} value={dev.id}>
                  {dev.name} {dev.id === currentUserId ? '(Moi)' : ''}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Tarification - visible pour ADMIN/MANAGER/DEVELOPER */}
      {(isAdminOrManager || isDeveloper) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Tarif horaire (€)
            </label>
            <input
              {...register('hourlyRate', { valueAsNumber: true })}
              type="number"
              min="0"
              step="5"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
              placeholder="50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Prix fixe (€)
            </label>
            <input
              {...register('price', { valueAsNumber: true })}
              type="number"
              min="0"
              step="10"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
              placeholder="500"
            />
          </div>
        </div>
      )}

      {/* Boutons d'action */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Annuler
        </button>
        <button
          type="submit"
          disabled={isLoading || !isDirty}
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Enregistrement...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Enregistrer
            </>
          )}
        </button>
      </div>
    </form>
  )
}