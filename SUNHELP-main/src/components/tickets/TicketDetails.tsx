'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { format, formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import { 
  Clock, 
  User, 
  Tag, 
  AlertCircle, 
  Calendar,
  ArrowLeft,
  Edit,
  Trash2,
  Copy,
  Download,
  FileText,
  Star,
  Sun,
  Moon,
  Coffee,
  Calculator,
  ChevronDown,
  ChevronUp,
  Users,
  Briefcase,
  Paperclip
} from 'lucide-react'
import Image from 'next/image'

interface TicketDetailsProps {
  ticket: {
    id: string
    number: string
    title: string
    description: string
    status: string
    priority: string
    category: string | null
    subCategory: string | null
    estimatedTime: number | null
    actualTime: number | null
    complexity: string | null
    dayType: string | null
    hourlyRate: number | null
    price: number | null
    createdAt: Date
    updatedAt: Date
    resolvedAt: Date | null
    closedAt: Date | null
    createdBy: {
      id: string
      name: string
      email: string
      image?: string | null
    }
    client: {
      id: string
      name: string
      email: string
      company: string | null
      image?: string | null
    } | null
    assignedTo: {
      id: string
      name: string
      email: string
      image?: string | null
    } | null
    attachments?: {
      id: string
      name: string
      url: string
      size: number
    }[]
    tags?: {
      id: string
      name: string
      color: string
    }[]
    _count: {
      comments: number
      timeSessions: number
    }
  }
  currentUserId: string
  currentUserRole: string
  canEdit: boolean
  canDelete: boolean
  canAssign: boolean
  canChangeStatus: boolean
}

// Constantes pour les calculs
const COMPLEXITY_COEFFICIENTS = {
  SIMPLE: 1.0,
  MOYEN: 1.5,
  COMPLEXE: 2.0,
  TRES_COMPLEXE: 2.5
}

const DAY_TYPE_COEFFICIENTS = {
  OUVRABLE: 1.0,
  SAMEDI: 1.5,
  DIMANCHE: 2.0,
  FERIE: 2.5
}

export default function TicketDetails({ 
  ticket, 
  currentUserId,
  currentUserRole,
  canEdit,
  canDelete,
  canAssign,
  canChangeStatus
}: TicketDetailsProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showPriceDetails, setShowPriceDetails] = useState(false)
  const [actualTime, setActualTime] = useState(ticket.actualTime || 0)

  // Simuler un timer en temps réel (à remplacer par vos vraies données)
  useEffect(() => {
    if (ticket.status === 'IN_PROGRESS') {
      const interval = setInterval(() => {
        setActualTime(prev => prev + 60) // +1 minute toutes les minutes
      }, 60000)
      return () => clearInterval(interval)
    }
  }, [ticket.status])

  // Fonction pour copier le numéro de ticket
  const copyTicketNumber = () => {
    navigator.clipboard.writeText(ticket.number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Fonction pour obtenir la couleur de la priorité
  const getPriorityColor = (priority: string) => {
    const colors = {
      LOW: 'bg-gray-100 text-gray-800 border-gray-200',
      MEDIUM: 'bg-blue-100 text-blue-800 border-blue-200',
      HIGH: 'bg-orange-100 text-orange-800 border-orange-200',
      URGENT: 'bg-red-100 text-red-800 border-red-200',
      CRITICAL: 'bg-purple-100 text-purple-800 border-purple-200'
    }
    return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  // Fonction pour obtenir la couleur du statut
  const getStatusColor = (status: string) => {
    const colors = {
      NEW: 'bg-blue-100 text-blue-800 border-blue-200',
      IN_PROGRESS: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      RESOLVED: 'bg-green-100 text-green-800 border-green-200',
      CLOSED: 'bg-gray-100 text-gray-800 border-gray-200',
      REOPENED: 'bg-purple-100 text-purple-800 border-purple-200'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  // Fonction pour obtenir l'icône de priorité
  const getPriorityIcon = (priority: string) => {
    const icons = {
      LOW: <AlertCircle className="w-4 h-4" />,
      MEDIUM: <AlertCircle className="w-4 h-4" />,
      HIGH: <AlertCircle className="w-4 h-4" />,
      URGENT: <AlertCircle className="w-4 h-4" />,
      CRITICAL: <AlertCircle className="w-4 h-4" />
    }
    return icons[priority as keyof typeof icons] || <AlertCircle className="w-4 h-4" />
  }

  // Fonction pour formater la priorité en français
  const formatPriority = (priority: string) => {
    const priorities = {
      LOW: 'Basse',
      MEDIUM: 'Moyenne',
      HIGH: 'Haute',
      URGENT: 'Urgente',
      CRITICAL: 'Critique'
    }
    return priorities[priority as keyof typeof priorities] || priority
  }

  // Fonction pour formater le statut en français
  const formatStatus = (status: string) => {
    const statuses = {
      NEW: 'Nouveau',
      IN_PROGRESS: 'En cours',
      RESOLVED: 'Résolu',
      CLOSED: 'Fermé',
      REOPENED: 'Réouvert'
    }
    return statuses[status as keyof typeof statuses] || status
  }

  // Fonction pour formater la complexité
  const formatComplexity = (complexity: string | null) => {
    if (!complexity) return 'Non définie'
    const complexities = {
      SIMPLE: 'Simple',
      MOYEN: 'Moyen',
      COMPLEXE: 'Complexe',
      TRES_COMPLEXE: 'Très complexe'
    }
    return complexities[complexity as keyof typeof complexities] || complexity
  }

  // Fonction pour obtenir l'icône du type de journée
  const getDayTypeIcon = (dayType: string | null) => {
    if (!dayType) return <Sun className="w-4 h-4" />
    const icons = {
      OUVRABLE: <Sun className="w-4 h-4 text-yellow-500" />,
      SAMEDI: <Coffee className="w-4 h-4 text-blue-500" />,
      DIMANCHE: <Moon className="w-4 h-4 text-indigo-500" />,
      FERIE: <Star className="w-4 h-4 text-red-500" />
    }
    return icons[dayType as keyof typeof icons] || <Sun className="w-4 h-4" />
  }

  // Fonction pour formater le type de journée
  const formatDayType = (dayType: string | null) => {
    if (!dayType) return 'Non défini'
    const dayTypes = {
      OUVRABLE: 'Ouvrable',
      SAMEDI: 'Samedi',
      DIMANCHE: 'Dimanche',
      FERIE: 'Férié'
    }
    return dayTypes[dayType as keyof typeof dayTypes] || dayType
  }

  // Calculs de tarification
  const durationInHours = actualTime ? actualTime / 60 : 0
  const hourlyRate = ticket.hourlyRate || 50 // Tarif par défaut si non défini
  const complexityCoeff = ticket.complexity 
    ? COMPLEXITY_COEFFICIENTS[ticket.complexity as keyof typeof COMPLEXITY_COEFFICIENTS] 
    : 1.0
  const dayTypeCoeff = ticket.dayType 
    ? DAY_TYPE_COEFFICIENTS[ticket.dayType as keyof typeof DAY_TYPE_COEFFICIENTS] 
    : 1.0
  const calculatedPrice = durationInHours * hourlyRate * complexityCoeff * dayTypeCoeff

  // Fonction pour supprimer le ticket
  const handleDelete = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/tickets/${ticket.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        router.push('/dashboard/tickets')
        router.refresh()
      } else {
        const data = await response.json()
        alert(data.error || 'Erreur lors de la suppression')
      }
    } catch (error) {
      console.error('Error deleting ticket:', error)
      alert('Une erreur est survenue')
    } finally {
      setIsLoading(false)
      setShowDeleteConfirm(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Modal de confirmation de suppression */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md">
            <h3 className="text-lg font-semibold mb-4">Confirmer la suppression</h3>
            <p className="text-gray-600 mb-6">
              Êtes-vous sûr de vouloir supprimer ce ticket ? Cette action est irréversible.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={handleDelete}
                disabled={isLoading}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {isLoading ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* En-tête du ticket */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Barre d'actions */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>
          <div className="flex items-center gap-2">
            {canEdit && (
              <button
                onClick={() => router.push(`/dashboard/tickets/${ticket.id}/edit`)}
                className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Edit className="w-4 h-4" />
                Modifier
              </button>
            )}
            {canDelete && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </button>
            )}
          </div>
        </div>

        {/* En-tête principal avec numéro de ticket */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-gray-900 font-mono">
                  {ticket.number}
                </h1>
                <button
                  onClick={copyTicketNumber}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Copier le numéro"
                >
                  <Copy className="w-5 h-5" />
                  {copied && (
                    <span className="absolute mt-1 text-xs text-green-600">Copié!</span>
                  )}
                </button>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`px-3 py-1.5 text-sm font-medium rounded-full border ${getStatusColor(ticket.status)}`}>
                  {formatStatus(ticket.status)}
                </span>
                <span className={`px-3 py-1.5 text-sm font-medium rounded-full border ${getPriorityColor(ticket.priority)} flex items-center gap-1`}>
                  {getPriorityIcon(ticket.priority)}
                  {formatPriority(ticket.priority)}
                </span>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Créé {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true, locale: fr })}
                </span>
              </div>
            </div>
          </div>

          {/* Métriques rapides */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {/* Client */}
            {ticket.client && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  {ticket.client.image ? (
                    <Image 
                      src={ticket.client.image} 
                      alt={ticket.client.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  ) : (
                    <Users className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div>
                  <p className="text-xs text-gray-500">Client</p>
                  <p className="font-medium">{ticket.client.name}</p>
                  <p className="text-xs text-gray-500">{ticket.client.company || 'Particulier'}</p>
                </div>
              </div>
            )}

            {/* Développeur assigné */}
            {ticket.assignedTo ? (
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  {ticket.assignedTo.image ? (
                    <Image 
                      src={ticket.assignedTo.image} 
                      alt={ticket.assignedTo.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  ) : (
                    <Briefcase className="w-5 h-5 text-green-600" />
                  )}
                </div>
                <div>
                  <p className="text-xs text-gray-500">Assigné à</p>
                  <p className="font-medium">{ticket.assignedTo.name}</p>
                  <p className="text-xs text-gray-500">Développeur</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Assigné à</p>
                  <p className="font-medium text-gray-500">Non assigné</p>
                </div>
              </div>
            )}

            {/* Temps écoulé */}
            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Temps écoulé</p>
                <p className="font-medium">
                  {Math.floor(actualTime / 60)}h {actualTime % 60}min
                </p>
                <p className="text-xs text-gray-500">depuis création</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section principale */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">{ticket.title}</h2>
          
          <div className="prose max-w-none mb-6">
            <p className="text-gray-600 whitespace-pre-wrap">{ticket.description}</p>
          </div>

          {/* Catégorie et tags */}
          <div className="flex flex-wrap gap-4 items-center">
            {(ticket.category || ticket.subCategory) && (
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-gray-400" />
                <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
                  {ticket.category}
                  {ticket.subCategory && ` / ${ticket.subCategory}`}
                </span>
              </div>
            )}

            {/* Tags personnalisés */}
            {ticket.tags && ticket.tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                {ticket.tags.map(tag => (
                  <span
                    key={tag.id}
                    className="px-3 py-1 text-sm rounded-full"
                    style={{ backgroundColor: tag.color + '20', color: tag.color }}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Pièces jointes */}
          {ticket.attachments && ticket.attachments.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Paperclip className="w-4 h-4" />
                Pièces jointes ({ticket.attachments.length})
              </h3>
              <div className="space-y-2">
                {ticket.attachments.map(file => (
                  <a
                    key={file.id}
                    href={file.url}
                    download
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-700">{file.name}</span>
                      <span className="text-xs text-gray-500">
                        ({Math.round(file.size / 1024)} Ko)
                      </span>
                    </div>
                    <Download className="w-4 h-4 text-gray-400" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section temps et tarification */}
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Temps et tarification</h3>
            <button
              onClick={() => setShowPriceDetails(!showPriceDetails)}
              className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <Calculator className="w-4 h-4" />
              Détails du calcul
              {showPriceDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Colonne gauche - Temps */}
            <div className="space-y-4">
              {/* Durée estimée avec slider */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Durée estimée</span>
                  <span className="text-sm font-medium">
                    {ticket.estimatedTime ? (
                      <>
                        {Math.floor(ticket.estimatedTime / 60)}h {ticket.estimatedTime % 60}min
                      </>
                    ) : 'Non définie'}
                  </span>
                </div>
                {ticket.estimatedTime && (
                  <div className="relative pt-1">
                    <div className="overflow-hidden h-2 text-xs flex rounded bg-gray-200">
                      <div
                        style={{ width: `${Math.min((actualTime / ticket.estimatedTime) * 100, 100)}%` }}
                        className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                          actualTime > ticket.estimatedTime ? 'bg-red-500' : 'bg-blue-500'
                        }`}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Durée réelle (auto-calculée) */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Durée réelle</span>
                <span className="text-lg font-semibold">
                  {Math.floor(actualTime / 60)}h {actualTime % 60}min
                </span>
              </div>

              {/* Complexité (sélection visuelle) */}
              {ticket.complexity && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Complexité</span>
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-8 h-2 rounded-full ${
                          i < (COMPLEXITY_COEFFICIENTS[ticket.complexity as keyof typeof COMPLEXITY_COEFFICIENTS] * 2)
                            ? 'bg-blue-500'
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm font-medium">
                      {formatComplexity(ticket.complexity)}
                    </span>
                  </div>
                </div>
              )}

              {/* Type de jour (auto-détecté) */}
              {ticket.dayType && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Type de journée</span>
                  <div className="flex items-center gap-2">
                    {getDayTypeIcon(ticket.dayType)}
                    <span className="text-sm font-medium">
                      {formatDayType(ticket.dayType)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Colonne droite - Tarification */}
            <div className="space-y-4">
              {/* Tarif horaire */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Tarif horaire</span>
                <span className="text-sm font-medium">{hourlyRate}€ / heure</span>
              </div>

              {/* Coefficients appliqués */}
              {showPriceDetails && (
                <div className="space-y-2 p-3 bg-white rounded-lg border border-gray-200">
                  <p className="text-xs font-medium text-gray-500 mb-2">Coefficients appliqués</p>
                  <div className="flex justify-between text-sm">
                    <span>Complexité ({formatComplexity(ticket.complexity)})</span>
                    <span className="font-mono">× {complexityCoeff}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Type de jour ({formatDayType(ticket.dayType)})</span>
                    <span className="font-mono">× {dayTypeCoeff}</span>
                  </div>
                </div>
              )}

              {/* Prix calculé */}
              <div className="bg-white p-4 rounded-lg border-2 border-blue-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Prix total</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {calculatedPrice.toFixed(2)}€
                  </span>
                </div>
                
                {/* Formule visible */}
                {showPriceDetails && (
                  <div className="text-xs text-gray-500 mt-2 pt-2 border-t border-gray-100">
                    <p className="font-mono">
                      {durationInHours.toFixed(1)}h × {hourlyRate}€ × {complexityCoeff} × {dayTypeCoeff} = {calculatedPrice.toFixed(2)}€
                    </p>
                    <p className="mt-1">
                      Durée × Tarif horaire × Coeff. complexité × Coeff. jour
                    </p>
                  </div>
                )}
              </div>

              {/* Prix unitaire */}
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>Prix unitaire (par heure)</span>
                <span>{(hourlyRate * complexityCoeff * dayTypeCoeff).toFixed(2)}€ / heure</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pied de page avec métriques */}
        <div className="p-4 bg-gray-50 flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <span>📝 {ticket._count.comments} commentaires</span>
            <span>⏱️ {ticket._count.timeSessions} sessions de temps</span>
          </div>
          <div>
            Dernière mise à jour: {format(new Date(ticket.updatedAt), 'dd/MM/yyyy HH:mm', { locale: fr })}
          </div>
        </div>
      </div>
    </div>
  )
}