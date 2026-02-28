'use client'

import { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Star,
  Target,
  Zap,
  Award,
  BarChart3,
  Activity,
  ThumbsUp,
  MessageSquare,
  Calendar,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'

interface Metric {
  label: string
  value: string
  target: string
  progress: number
  trend: 'up' | 'down' | 'stable'
  change: string
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'yellow'
  icon: React.ReactNode
  details?: { label: string; value: string }[]
}

const metricsData: Metric[] = [
  {
    label: 'Temps de réponse moyen',
    value: '2.5h',
    target: '4h',
    progress: 62,
    trend: 'down',
    change: '-15%',
    color: 'blue',
    icon: <Clock className="w-4 h-4" />,
    details: [
      { label: 'Moyenne équipe', value: '2.5h' },
      { label: 'Meilleur', value: '1.2h' },
      { label: 'Plus lent', value: '4.8h' },
    ],
  },
  {
    label: 'Taux de résolution',
    value: '94%',
    target: '90%',
    progress: 94,
    trend: 'up',
    change: '+5%',
    color: 'green',
    icon: <CheckCircle className="w-4 h-4" />,
    details: [
      { label: 'Résolus aujourd\'hui', value: '24' },
      { label: 'En attente', value: '8' },
      { label: 'Taux succès', value: '94%' },
    ],
  },
  {
    label: 'Satisfaction client',
    value: '4.8/5',
    target: '4.5',
    progress: 96,
    trend: 'up',
    change: '+0.3',
    color: 'purple',
    icon: <Star className="w-4 h-4" />,
    details: [
      { label: 'Notes 5 étoiles', value: '82%' },
      { label: 'Notes 4 étoiles', value: '12%' },
      { label: 'Notes ≤ 3', value: '6%' },
    ],
  },
  {
    label: 'Respect des SLA',
    value: '98%',
    target: '95%',
    progress: 98,
    trend: 'up',
    change: '+2%',
    color: 'orange',
    icon: <Target className="w-4 h-4" />,
    details: [
      { label: 'SLA critique', value: '100%' },
      { label: 'SLA haute', value: '98%' },
      { label: 'SLA normale', value: '97%' },
    ],
  },
]

const teamMetrics = [
  { name: 'Jean D.', tickets: 24, satisfaction: 98, time: '2.1h', status: 'online' },
  { name: 'Marie M.', tickets: 18, satisfaction: 96, time: '2.8h', status: 'online' },
  { name: 'Pierre D.', tickets: 21, satisfaction: 94, time: '3.2h', status: 'busy' },
  { name: 'Sophie B.', tickets: 15, satisfaction: 99, time: '1.9h', status: 'online' },
  { name: 'Lucas P.', tickets: 12, satisfaction: 92, time: '3.5h', status: 'offline' },
]

const colorClasses = {
  blue: 'bg-blue-600',
  green: 'bg-green-600',
  purple: 'bg-purple-600',
  orange: 'bg-orange-600',
  red: 'bg-red-600',
  yellow: 'bg-yellow-600',
}

const trendColors = {
  up: 'text-green-600 bg-green-100',
  down: 'text-red-600 bg-red-100',
  stable: 'text-gray-600 bg-gray-100',
}

export default function PerformanceMetrics() {
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const [expandedMetric, setExpandedMetric] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      {/* Sélecteur de période */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-700">Métriques clés</h3>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setSelectedPeriod('day')}
            className={`px-2 py-1 text-xs rounded-md transition-colors ${
              selectedPeriod === 'day' ? 'bg-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Jour
          </button>
          <button
            onClick={() => setSelectedPeriod('week')}
            className={`px-2 py-1 text-xs rounded-md transition-colors ${
              selectedPeriod === 'week' ? 'bg-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Semaine
          </button>
          <button
            onClick={() => setSelectedPeriod('month')}
            className={`px-2 py-1 text-xs rounded-md transition-colors ${
              selectedPeriod === 'month' ? 'bg-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Mois
          </button>
        </div>
      </div>

      {/* Métriques principales */}
      <div className="space-y-4">
        {metricsData.map((metric, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg ${metric.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                    metric.color === 'green' ? 'bg-green-50 text-green-600' :
                    metric.color === 'purple' ? 'bg-purple-50 text-purple-600' :
                    metric.color === 'orange' ? 'bg-orange-50 text-orange-600' :
                    'bg-gray-50 text-gray-600'
                  }`}>
                  {metric.icon}
                </div>
                <span className="text-sm text-gray-600">{metric.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-gray-900">{metric.value}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full flex items-center gap-0.5 ${
                  trendColors[metric.trend]
                }`}>
                  {metric.trend === 'up' && <ArrowUp className="w-3 h-3" />}
                  {metric.trend === 'down' && <ArrowDown className="w-3 h-3" />}
                  {metric.change}
                </span>
              </div>
            </div>

            {/* Barre de progression */}
            <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`absolute left-0 top-0 h-full ${colorClasses[metric.color]} rounded-full transition-all duration-500`}
                style={{ width: `${metric.progress}%` }}
              />
            </div>

            {/* Cible */}
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Objectif: {metric.target}</span>
              <button
                onClick={() => setExpandedMetric(expandedMetric === index ? null : index)}
                className="text-blue-600 hover:text-blue-700"
              >
                {expandedMetric === index ? 'Moins' : 'Détails'}
              </button>
            </div>

            {/* Détails supplémentaires */}
            {expandedMetric === index && metric.details && (
              <div className="mt-2 p-3 bg-gray-50 rounded-lg text-xs space-y-2">
                {metric.details.map((detail, i) => (
                  <div key={i} className="flex justify-between">
                    <span className="text-gray-600">{detail.label}</span>
                    <span className="font-medium text-gray-900">{detail.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2 text-blue-600 mb-1">
            <Activity className="w-4 h-4" />
            <span className="text-xs font-medium">Tickets/jour</span>
          </div>
          <p className="text-xl font-bold text-gray-900">24</p>
          <p className="text-xs text-gray-500">Moyenne sur 7j</p>
        </div>

        <div className="p-3 bg-green-50 rounded-lg">
          <div className="flex items-center gap-2 text-green-600 mb-1">
            <ThumbsUp className="w-4 h-4" />
            <span className="text-xs font-medium">Satisfaction</span>
          </div>
          <p className="text-xl font-bold text-gray-900">94%</p>
          <p className="text-xs text-gray-500">+5% vs mois dernier</p>
        </div>

        <div className="p-3 bg-purple-50 rounded-lg">
          <div className="flex items-center gap-2 text-purple-600 mb-1">
            <Users className="w-4 h-4" />
            <span className="text-xs font-medium">Équipe active</span>
          </div>
          <p className="text-xl font-bold text-gray-900">8/12</p>
          <p className="text-xs text-gray-500">4 en ligne</p>
        </div>

        <div className="p-3 bg-orange-50 rounded-lg">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <MessageSquare className="w-4 h-4" />
            <span className="text-xs font-medium">Feedback</span>
          </div>
          <p className="text-xl font-bold text-gray-900">128</p>
          <p className="text-xs text-gray-500">Ce mois</p>
        </div>
      </div>

      {/* Performance de l'équipe */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-gray-700">Performance équipe</h4>
          <BarChart3 className="w-4 h-4 text-gray-400" />
        </div>
        <div className="space-y-2">
          {teamMetrics.map((member, index) => (
            <div key={index} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  member.status === 'online' ? 'bg-green-500' :
                  member.status === 'busy' ? 'bg-orange-500' : 'bg-gray-300'
                }`} />
                <span className="text-gray-700">{member.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-600">{member.tickets} tickets</span>
                <span className="text-gray-600">{member.time}</span>
                <span className="text-green-600">{member.satisfaction}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Résumé SLA */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>SLA critique: 100%</span>
          <span>SLA haute: 98%</span>
          <span>SLA normale: 97%</span>
        </div>
      </div>
    </div>
  )
}