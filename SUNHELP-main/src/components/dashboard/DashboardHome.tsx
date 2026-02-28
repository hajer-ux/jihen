'use client'

import {
  Ticket,
  Clock,
  DollarSign,
  Users,
  CheckCircle,
  AlertCircle,
  Calendar,
  Star,
  FileText,
  Activity,
  Building,  
} from 'lucide-react'
import StatsCard from './StatsCard'
import RecentTickets from './RecentTickets'
import PerformanceMetrics from './PerformanceMetrics'

interface DashboardHomeProps {
  user: {
    id: string
    name: string
    email: string
    role: string
  }
}

export default function DashboardHome({ user }: DashboardHomeProps) {
  // Contenu différent selon le rôle
  const renderContent = () => {
    switch (user.role) {
      case 'ADMIN':
        return <AdminDashboard />
      case 'MANAGER':
        return <ManagerDashboard />
      case 'DEVELOPER':
        return <DeveloperDashboard />
      case 'CLIENT':
        return <ClientDashboard />
      case 'ACCOUNTANT':
        return <AccountantDashboard />
      default:
        return <ClientDashboard />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header avec titre dynamique */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Bonjour, {user.name} 
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Voici ce qui se passe aujourd'hui
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          {new Date().toLocaleDateString('fr-FR', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Contenu spécifique au rôle */}
      {renderContent()}
    </div>
  )
}

// Dashboard Admin
function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Tickets ouverts"
          value="24"
          change="+12%"
          trend="up"
          icon={<Ticket className="w-6 h-6" />}
          color="blue"
          subtitle="8 urgents"
        />
        <StatsCard
          title="CA mensuel"
          value="45 230 €"
          change="+23%"
          trend="up"
          icon={<DollarSign className="w-6 h-6" />}
          color="green"
        />
        <StatsCard
          title="Développeurs"
          value="12"
          change="+2"
          trend="up"
          icon={<Users className="w-6 h-6" />}
          color="purple"
          subtitle="5 en ligne"
        />
        <StatsCard
          title="Satisfaction"
          value="94%"
          change="+5%"
          trend="up"
          icon={<Star className="w-6 h-6" />}
          color="orange"
        />
      </div>

      {/* Graphiques et tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Activité récente</h2>
          <RecentTickets />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Performance</h2>
          <PerformanceMetrics />
        </div>
      </div>
    </div>
  )
}

// Dashboard Manager
function ManagerDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Tickets équipe" value="45" change="+8%" trend="up" icon={<Ticket className="w-6 h-6" />} color="blue" />
        <StatsCard title="Délai moyen" value="2.5h" change="-15%" trend="down" icon={<Clock className="w-6 h-6" />} color="green" />
        <StatsCard title="Tickets résolus" value="32" change="+5%" trend="up" icon={<CheckCircle className="w-6 h-6" />} color="green" />
        <StatsCard title="SLA respecté" value="98%" change="+2%" trend="up" icon={<Activity className="w-6 h-6" />} color="purple" />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold mb-4">Tickets de l'équipe</h2>
        <RecentTickets />
      </div>
    </div>
  )
}

// Dashboard Développeur
function DeveloperDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Mes tickets" value="5" change="+2" trend="up" icon={<Ticket className="w-6 h-6" />} color="blue" />
        <StatsCard title="En cours" value="3" change="-1" trend="down" icon={<Clock className="w-6 h-6" />} color="orange" />
        <StatsCard title="Terminés" value="12" change="+4" trend="up" icon={<CheckCircle className="w-6 h-6" />} color="green" />
        <StatsCard title="Temps travaillé" value="32h" change="+5h" trend="up" icon={<Activity className="w-6 h-6" />} color="purple" />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold mb-4">Mes tickets en cours</h2>
        <RecentTickets />
      </div>
    </div>
  )
}

// Dashboard Client
function ClientDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Mes tickets" value="8" change="+3" trend="up" icon={<Ticket className="w-6 h-6" />} color="blue" />
        <StatsCard title="En attente" value="2" change="-1" trend="down" icon={<Clock className="w-6 h-6" />} color="orange" />
        <StatsCard title="Résolus" value="6" change="+2" trend="up" icon={<CheckCircle className="w-6 h-6" />} color="green" />
        <StatsCard title="Factures" value="2" change="1 impayée" trend="neutral" icon={<FileText className="w-6 h-6" />} color="red" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Mes tickets récents</h2>
          <RecentTickets />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Dernières factures</h2>
          {/* Liste des factures */}
        </div>
      </div>
    </div>
  )
}

// Dashboard Comptable
function AccountantDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="CA mensuel" value="45 230 €" change="+12%" trend="up" icon={<DollarSign className="w-6 h-6" />} color="green" />
        <StatsCard title="Factures" value="28" change="+5" trend="up" icon={<FileText className="w-6 h-6" />} color="blue" />
        <StatsCard title="Impayés" value="3 280 €" change="-8%" trend="down" icon={<AlertCircle className="w-6 h-6" />} color="red" />
        <StatsCard title="Clients" value="24" change="+2" trend="up" icon={<Building className="w-6 h-6" />} color="purple" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Factures en attente</h2>
          {/* Liste des factures */}
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Paiements récents</h2>
          {/* Liste des paiements */}
        </div>
      </div>
    </div>
  )
}