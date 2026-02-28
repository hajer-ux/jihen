'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import {
  Home,
  Ticket,
  Users,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Bell,
  User,
  HelpCircle,
  CreditCard,
  Clock,
  CheckCircle,
  TrendingUp,
  Download,
  Plus,
  Shield,
  Building,
  Euro,
  UserCircle,
  Settings as SettingsIcon,
  LogOut as LogOutIcon,
} from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
  user: {
    id: string
    name: string
    email: string
    role: string
    image?: string | null
  }
}

const menuItems = {
  ADMIN: [
    { name: 'Dashboard', href: '/dashboard', icon: Home, exact: true },
    { name: 'Tickets', href: '/dashboard/tickets', icon: Ticket, badge: 12 },
    { name: 'Clients', href: '/dashboard/clients', icon: Building },
    { name: 'Développeurs', href: '/dashboard/developpeurs', icon: Users },
    { name: 'Facturation', href: '/dashboard/facturation', icon: Euro, badge: '3 en retard' },
    { name: 'Rapports', href: '/dashboard/rapports', icon: BarChart3 },
    { name: 'Analytics', href: '/dashboard/analytics', icon: TrendingUp },
    { name: 'Administration', href: '/dashboard/admin', icon: Shield },
  ],
  MANAGER: [
    { name: 'Dashboard', href: '/dashboard', icon: Home, exact: true },
    { name: 'Tickets', href: '/dashboard/tickets', icon: Ticket, badge: 8 },
    { name: 'Clients', href: '/dashboard/clients', icon: Building },
    { name: 'Équipe', href: '/dashboard/equipe', icon: Users },
    { name: 'Rapports', href: '/dashboard/rapports', icon: BarChart3 },
    { name: 'Performance', href: '/dashboard/performance', icon: TrendingUp },
  ],
  DEVELOPER: [
    { name: 'Dashboard', href: '/dashboard', icon: Home, exact: true },
    { name: 'Mes tickets', href: '/dashboard/mes-tickets', icon: Ticket, badge: 5 },
    { name: 'En cours', href: '/dashboard/en-cours', icon: Clock, badge: 3 },
    { name: 'Terminés', href: '/dashboard/termines', icon: CheckCircle },
  ],
  CLIENT: [
    { name: 'Dashboard', href: '/dashboard', icon: Home, exact: true },
    { name: 'Mes tickets', href: '/dashboard/mes-tickets', icon: Ticket, badge: 2 },
    { name: 'Nouveau ticket', href: '/dashboard/nouveau-ticket', icon: Plus },
    { name: 'Factures', href: '/dashboard/factures', icon: FileText, badge: '1 impayée' },
    { name: 'Historique', href: '/dashboard/historique', icon: Clock },
  ],
  ACCOUNTANT: [
    { name: 'Dashboard', href: '/dashboard', icon: Home, exact: true },
    { name: 'Factures', href: '/dashboard/factures', icon: FileText, badge: 8 },
    { name: 'Paiements', href: '/dashboard/paiements', icon: CreditCard, badge: '3 en retard' },
    { name: 'Clients', href: '/dashboard/clients', icon: Building },
    { name: 'Rapports financiers', href: '/dashboard/rapports', icon: BarChart3 },
    { name: 'Export', href: '/dashboard/export', icon: Download },
  ],
}

// Badge de rôle avec couleur
const RoleBadge = ({ role }: { role: string }) => {
  const colors = {
    ADMIN: 'bg-purple-100 text-purple-700',
    MANAGER: 'bg-blue-100 text-blue-700',
    DEVELOPER: 'bg-green-100 text-green-700',
    ACCOUNTANT: 'bg-orange-100 text-orange-700',
    CLIENT: 'bg-gray-100 text-gray-700',
  }
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${colors[role as keyof typeof colors] || colors.CLIENT}`}>
      {role}
    </span>
  )
}

export default function DashboardLayout({ children, user }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const pathname = usePathname()

  const menu = menuItems[user.role as keyof typeof menuItems] || menuItems.CLIENT

  const handleLogout = async () => {
    await signOut({ redirect: true, callbackUrl: '/login' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 bg-white shadow-xl transform transition-all duration-300 ease-in-out
        ${sidebarOpen ? 'w-64' : 'w-20'}
        lg:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            {sidebarOpen && (
              <span className="font-bold text-lg text-gray-900 whitespace-nowrap">SUNHELP</span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:block p-1 text-gray-400 hover:text-gray-600"
          >
            {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>

        {/* User info - version compacte ou complète selon sidebarOpen */}
        <div className="p-4 border-b border-gray-200">
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                {user.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 mt-1">
                  <RoleBadge role={user.role} />
                </p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                {user.name?.charAt(0) || 'U'}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {menu.map((item) => {
              const isActive = item.exact 
                ? pathname === item.href 
                : pathname.startsWith(item.href)
              
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-3 py-2 rounded-lg transition-colors relative group
                      ${isActive 
                        ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700' 
                        : 'text-gray-700 hover:bg-gray-100'
                      }
                      ${!sidebarOpen && 'justify-center'}
                    `}
                    title={!sidebarOpen ? item.name : undefined}
                  >
                    <item.icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'} flex-shrink-0`} />
                    {sidebarOpen && (
                      <>
                        <span className="flex-1 text-sm font-medium">{item.name}</span>
                        {item.badge && (
                          <span className={`
                            px-2 py-0.5 text-xs font-medium rounded-full
                            ${typeof item.badge === 'number' 
                              ? 'bg-red-100 text-red-700' 
                              : 'bg-yellow-100 text-yellow-700'
                            }
                          `}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {!sidebarOpen && item.badge && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {typeof item.badge === 'number' ? item.badge : '!'}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer avec déconnexion */}
        <div className="p-4 border-t border-gray-200">
          {sidebarOpen ? (
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors group"
            >
              <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="flex-1 text-left font-medium">Déconnexion</span>
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full flex justify-center p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Déconnexion"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className={`
        transition-all duration-300
        ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}
      `}>
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-end h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative group">
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Notifications
                </span>
              </div>

              {/* Help */}
              <div className="relative group">
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                  <HelpCircle className="w-5 h-5" />
                </button>
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Aide
                </span>
              </div>

              {/* User menu with profile and settings */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.name?.charAt(0) || 'U'}
                  </div>
                </button>

                {/* Dropdown menu */}
                {userMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <Link
                        href="/dashboard/profil"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <UserCircle className="w-4 h-4" />
                        Mon profil
                      </Link>
                      <Link
                        href="/dashboard/parametres"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <SettingsIcon className="w-4 h-4" />
                        Paramètres
                      </Link>
                      <hr className="my-1 border-gray-100" />
                      <button
                        onClick={() => {
                          setUserMenuOpen(false)
                          handleLogout()
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOutIcon className="w-4 h-4" />
                        Déconnexion
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}