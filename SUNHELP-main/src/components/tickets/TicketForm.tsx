'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ticketSchema } from '@/lib/validations/ticket'
import { 
  AlertCircle, 
  Send, 
  Upload, 
  X, 
  FileText, 
  Image as ImageIcon,
  AlertTriangle,
  Flame,
  Clock,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react'
import Image from 'next/image'

// Types pour les fichiers uploadés
interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  url: string
  preview?: string
}

// Type pour les données du formulaire
type FormData = {
  title: string
  description: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' | 'CRITICAL'
  clientId: string
  category: string
  subCategory?: string
  estimatedTime?: number
  assignedToId?: string
  complexity?: 'SIMPLE' | 'MOYEN' | 'COMPLEXE' | 'TRES_COMPLEXE'
  dayType?: 'OUVRABLE' | 'SAMEDI' | 'DIMANCHE' | 'FERIE'
  hourlyRate?: number
  price?: number
}

interface TicketFormProps {
  developers: { id: string; name: string; email: string }[]
  clients: { id: string; name: string; email: string; company: string | null }[]
  currentUserId: string
  currentUserRole: string
}

// Configuration des catégories et sous-catégories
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

// Configuration des priorités avec badges visuels
const priorityConfig = {
  LOW: { 
    label: 'Basse', 
    color: 'bg-gray-100 text-gray-700 border-gray-200',
    icon: <CheckCircle2 className="w-4 h-4" />,
    sla: '72h',
    description: 'Tâche mineure, sans impact urgent'
  },
  MEDIUM: { 
    label: 'Moyenne', 
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: <Clock className="w-4 h-4" />,
    sla: '48h',
    description: 'Problème standard à traiter rapidement'
  },
  HIGH: { 
    label: 'Haute', 
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    icon: <AlertCircle className="w-4 h-4" />,
    sla: '24h',
    description: 'Problème important nécessitant attention'
  },
  URGENT: { 
    label: 'Urgente', 
    color: 'bg-red-100 text-red-700 border-red-200',
    icon: <AlertTriangle className="w-4 h-4" />,
    sla: '4h',
    description: 'Problème critique impactant la production'
  },
  CRITICAL: { 
    label: 'Critique', 
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: <Flame className="w-4 h-4" />,
    sla: '1h',
    description: 'Situation d\'urgence absolue'
  }
}

export default function TicketForm({ 
  developers,
  clients,
  currentUserId,
  currentUserRole 
}: TicketFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [dragging, setDragging] = useState(false)
  const [selectedPriority, setSelectedPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' | 'CRITICAL'>('MEDIUM')
  const [selectedCategory, setSelectedCategory] = useState<string>('')

  const isAdminOrManager = ['ADMIN', 'MANAGER'].includes(currentUserRole)
  const isDeveloper = currentUserRole === 'DEVELOPER'
  const isClient = currentUserRole === 'CLIENT'

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(ticketSchema) as any,
    defaultValues: {
      priority: 'MEDIUM',
      clientId: isClient ? currentUserId : undefined,
    },
  })

  // Surveiller la catégorie sélectionnée pour les sous-catégories
  const selectedCategoryValue = watch('category')

  // Gestion du drag & drop
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragging(false)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragging(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    handleFiles(droppedFiles)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      handleFiles(selectedFiles)
    }
  }, [])

  const handleFiles = async (newFiles: File[]) => {
    const maxSize = 10 * 1024 * 1024
    const validFiles = newFiles.filter(file => file.size <= maxSize)

    if (validFiles.length !== newFiles.length) {
      setError('Certains fichiers dépassent la limite de 10MB')
    }

    const processedFiles = await Promise.all(
      validFiles.map(async (file) => {
        const id = Math.random().toString(36).substring(7)
        
        let preview = undefined
        if (file.type.startsWith('image/')) {
          preview = URL.createObjectURL(file)
        }

        return {
          id,
          name: file.name,
          size: file.size,
          type: file.type,
          url: URL.createObjectURL(file),
          preview,
        }
      })
    )

    setFiles(prev => [...prev, ...processedFiles])
  }

  const removeFile = (id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id)
      if (file?.preview) {
        URL.revokeObjectURL(file.preview)
      }
      return prev.filter(f => f.id !== id)
    })
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    setError('')

    try {
      const ticketData = {
        ...data,
        priority: data.priority,
        clientId: isClient ? currentUserId : data.clientId,
        attachments: files.map(f => ({
          name: f.name,
          size: f.size,
          type: f.type,
        })),
      }

      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticketData),
      })

      const result = await response.json()

      if (response.ok) {
        router.push(`/dashboard/tickets/${result.id}`)
        router.refresh()
      } else {
        setError(result.error || 'Une erreur est survenue')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setError('Une erreur est survenue lors de la création du ticket')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Bouton de retour */}
      <div className="flex items-center justify-between mb-4">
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
        
        <div className="text-xs text-gray-400">
          {isLoading ? 'En cours...' : 'Nouveau ticket'}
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

      {/* Client */}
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

      {/* Catégorie */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Catégorie <span className="text-red-500">*</span>
        </label>
        <select
          {...register('category')}
          onChange={(e) => {
            setSelectedCategory(e.target.value)
            setValue('subCategory', '')
          }}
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

      {/* Sous-catégorie */}
      {selectedCategoryValue && (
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
              .find(c => c.name === selectedCategoryValue)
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
          placeholder="Décrivez votre problème en détail..."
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
        <p className="mt-2 text-xs text-gray-500">
          {priorityConfig[selectedPriority]?.description}
        </p>
      </div>

      {/* Pièces jointes avec drag & drop */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Pièces jointes
        </label>
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-6 transition-colors ${
            dragging 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
            accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
          />
          <label
            htmlFor="file-upload"
            className="cursor-pointer flex flex-col items-center"
          >
            <Upload className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-700">
              Cliquez pour uploader ou glissez-déposez
            </span>
            <span className="text-xs text-gray-500 mt-1">
              Images, PDF, documents (max 10MB par fichier)
            </span>
          </label>
        </div>

        {/* Liste des fichiers */}
        {files.length > 0 && (
          <div className="mt-4 space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                {file.preview ? (
                  <div className="relative w-10 h-10">
                    <Image
                      src={file.preview}
                      alt={file.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                    {file.type.startsWith('image/') ? (
                      <ImageIcon className="w-5 h-5 text-gray-500" />
                    ) : (
                      <FileText className="w-5 h-5 text-gray-500" />
                    )}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(file.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(file.id)}
                  className="p-1 hover:bg-gray-200 rounded"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Champs additionnels */}
      <div className="border-t border-gray-200 pt-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Informations complémentaires</h3>
        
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

          {/* Assignation */}
          {(isAdminOrManager || isDeveloper) && (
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
      </div>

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
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Création...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Créer le ticket
            </>
          )}
        </button>
      </div>
    </form>
  )
}