import Link from "next/link"
import { 
  ArrowRight, 
  Clock,  
  Users, 
  CheckCircle, 
  Ticket,
  DollarSign,
  Smartphone,
  Globe,
  Server,
  FileText,
  Sparkles,
  Rocket,
  Cloud,
  Code,
  PlayCircle,
  Wifi,
  WifiOff,
  Download,
  Bell,
  QrCode,
  Camera,
  Battery,
  Home as HomeIcon,
  User as UserIcon,
  Star as StarIcon
} from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SUNHELP
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
                Fonctionnalités
              </Link>
              <Link href="#mobile" className="text-gray-600 hover:text-gray-900 transition-colors">
                Application mobile
              </Link>
              <Link href="#solution" className="text-gray-600 hover:text-gray-900 transition-colors">
                Solution
              </Link>
              <Link href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Link 
                href="/login" 
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Connexion
              </Link>
              <Link 
                href="/register" 
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Essai gratuit
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Éléments de fond */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-8 shadow-lg shadow-blue-500/25">
                <Rocket className="w-4 h-4" />
                <span>Solution IT nouvelle génération</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Gérez votre support IT avec{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  intelligence 
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                SUNHELP est une plateforme complète de gestion de tickets et facturation pour les équipes IT. 
                Suivez le temps passé, la complexité des interventions et générez automatiquement des factures détaillées.
                Accessible partout grâce à notre application mobile progressive (PWA).
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link 
                  href="/register" 
                  className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
                >
                  Commencer l'essai gratuit
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  href="#demo" 
                  className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <PlayCircle className="w-5 h-5" />
                  Voir la démo
                </Link>
              </div>

              {/* Statistiques */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Clients satisfaits</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">50k+</div>
                  <div className="text-sm text-gray-600">Tickets résolus</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">99.9%</div>
                  <div className="text-sm text-gray-600">Disponibilité</div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 border-2 border-white shadow-lg" />
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-bold text-gray-900">+50 entreprises IT</span> nous font confiance
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-500">Dashboard SUNHELP</span>
                </div>
                
                {/* Dashboard Preview */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <div className="font-medium">Ticket #SP-2024</div>
                        <div className="text-sm text-gray-500">Problème d'accès API</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Haute priorité</span>
                          <span className="text-xs text-gray-400">Timer: 2h 30m</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm block mb-1">En cours</span>
                      <span className="text-xs font-medium text-purple-600">Weekend (x1.5)</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">Ticket #SP-2023</div>
                        <div className="text-sm text-gray-500">Mise à jour serveur</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">Complexe (x2.0)</span>
                          <span className="text-xs text-gray-400">Terminé</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm block mb-1">Résolu</span>
                      <span className="text-xs font-medium text-gray-600">450€</span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm opacity-90">Facturation du mois</span>
                      <span className="text-2xl font-bold">2,450€</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs opacity-90">
                      <span>12 tickets résolus</span>
                      <span className="text-right">32h de travail</span>
                    </div>
                    <div className="mt-3 w-full bg-white/20 rounded-full h-1.5">
                      <div className="w-3/4 bg-white rounded-full h-1.5"></div>
                    </div>
                  </div>

                  {/* Indicateur PWA */}
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-2">
                    <Smartphone className="w-4 h-4" />
                    <span>Disponible hors-ligne • Installation mobile</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Application Mobile (NOUVELLE SECTION) */}
      <section id="mobile" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Une application mobile conçue pour les équipes terrain
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Accédez à SUNHELP partout, même sans connexion internet, grâce à notre Progressive Web App
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Download className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Installation en 1 clic</h3>
                  <p className="text-gray-600">Ajoutez SUNHELP à votre écran d'accueil comme une application native. Pas de passage par les stores.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <WifiOff className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Mode hors-ligne</h3>
                  <p className="text-gray-600">Consultez vos tickets, créez des demandes et démarrez des timers même sans connexion. Synchronisation automatique au retour du réseau.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Bell className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Notifications push</h3>
                  <p className="text-gray-600">Recevez des alertes en temps réel pour les nouveaux tickets, changements de statut et rappels importants.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <QrCode className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Scan de QR Code</h3>
                  <p className="text-gray-600">Suivez vos tickets rapidement en scannant leur QR code unique depuis l'application mobile.</p>
                </div>
              </div>
            </div>

            {/* Mockup d'application mobile */}
            <div className="relative">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="bg-white rounded-2xl shadow-xl p-4 max-w-sm mx-auto">
                  {/* Notch du téléphone */}
                  <div className="w-20 h-5 bg-gray-900 rounded-full mx-auto mb-4"></div>
                  
                  {/* Écran de l'application */}
                  <div className="space-y-4">
                    {/* Header de l'app */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold">S</span>
                        </div>
                        <span className="font-semibold">SUNHELP Mobile</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wifi className="w-4 h-4 text-green-500" />
                        <Battery className="w-4 h-4 text-gray-600" />
                      </div>
                    </div>

                    {/* Mode hors-ligne */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 flex items-center gap-2">
                      <WifiOff className="w-4 h-4 text-yellow-600" />
                      <span className="text-xs text-yellow-700">Mode hors-ligne actif</span>
                      <span className="text-xs text-yellow-600 ml-auto">3 tickets en cache</span>
                    </div>

                    {/* Liste des tickets */}
                    <div className="space-y-2">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-sm">Ticket #SP-2024</span>
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">En cours</span>
                        </div>
                        <p className="text-xs text-gray-600">Problème d'accès API</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-xs text-gray-400">Timer: 2h 30m</span>
                          <span className="text-xs font-medium text-purple-600">Weekend x1.5</span>
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-sm">Ticket #SP-2023</span>
                          <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">Résolu</span>
                        </div>
                        <p className="text-xs text-gray-600">Mise à jour serveur</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-xs text-gray-400">Terminé</span>
                          <span className="text-xs font-medium text-gray-600">150€</span>
                        </div>
                      </div>
                    </div>

                    {/* QR Code pour installation */}
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-8 h-8 text-blue-600" />
                        <div>
                          <p className="text-xs font-medium">Installer l'application</p>
                          <p className="text-xs text-gray-500">Scannez pour installer</p>
                        </div>
                      </div>
                      <Camera className="w-4 h-4 text-gray-400" />
                    </div>

                    {/* Barre de navigation mobile */}
                    <div className="flex items-center justify-around pt-2 border-t border-gray-100">
                      <HomeIcon className="w-5 h-5 text-blue-600" />
                      <Ticket className="w-5 h-5 text-gray-400" />
                      <Bell className="w-5 h-5 text-gray-400" />
                      <UserIcon className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Témoignages */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8">Ce que disent nos utilisateurs</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full"></div>
                  <div>
                    <p className="font-semibold">Thomas Martin</p>
                    <p className="text-sm text-gray-500">Tech Lead</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-3">"L'application mobile nous permet de gérer les urgences même quand nous sommes hors du bureau. Le mode hors-ligne est un vrai plus !"</p>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((i) => (
                    <StarIcon key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-full"></div>
                  <div>
                    <p className="font-semibold">Sophie Dubois</p>
                    <p className="text-sm text-gray-500">Support Manager</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-3">"Les notifications push nous permettent de réagir instantanément aux tickets urgents. Un vrai gain de réactivité !"</p>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((i) => (
                    <StarIcon key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Description IT */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Une solution IT complète pour les équipes techniques
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              SUNHELP automatise la gestion de vos tickets, le suivi du temps et la facturation pour optimiser votre productivité.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Infrastructure IT</h3>
              <p className="text-gray-600">
                Gestion centralisée des incidents, demandes d'assistance et problèmes techniques pour toute votre infrastructure.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Développement</h3>
              <p className="text-gray-600">
                Suivi des bugs, demandes d'évolution et correctifs avec estimation précise du temps de développement.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4">
                <Cloud className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cloud & SaaS</h3>
              <p className="text-gray-600">
                Support pour applications cloud, SaaS et services hébergés avec monitoring et alertes en temps réel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Solution */}
      <section id="solution" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Une solution pensée pour les équipes IT
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Développée avec Next.js 16+ et PWA pour une expérience utilisateur optimale sur tous les appareils.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Ticket className="w-6 h-6 text-blue-600" />,
                title: "Gestion des tickets",
                description: "Suivi en temps réel des demandes clients avec numéro unique et QR code.",
                feature: "7 statuts de progression"
              },
              {
                icon: <Clock className="w-6 h-6 text-purple-600" />,
                title: "Tracking automatique",
                description: "Timer intégré avec pause/reprise. Sauvegarde automatique toutes les 30 secondes.",
                feature: "Saisie manuelle possible"
              },
              {
                icon: <DollarSign className="w-6 h-6 text-green-600" />,
                title: "Tarification dynamique",
                description: "Coefficients selon complexité (1.0 à 2.5) et type de jour (weekend x1.5, férié x1.8).",
                feature: "Prix = Durée × Tarif × Coeff"
              },
              {
                icon: <Users className="w-6 h-6 text-orange-600" />,
                title: "Gestion des intervenants",
                description: "Assignation aux développeurs selon disponibilité, compétences et charge de travail.",
                feature: "Dashboard personnalisé"
              },
              {
                icon: <FileText className="w-6 h-6 text-red-600" />,
                title: "Facturation automatisée",
                description: "Génération automatique des factures mensuelles détaillées avec statuts de paiement.",
                feature: "Export PDF, relances"
              },
              {
                icon: <Smartphone className="w-6 h-6 text-indigo-600" />,
                title: "Progressive Web App",
                description: "Installation sur écran d'accueil, mode offline, synchronisation automatique.",
                feature: "Notifications push"
              }
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-3">{feature.description}</p>
                <p className="text-sm text-blue-600 font-medium flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  {feature.feature}
                </p>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="mt-12 text-center">
            <Link 
              href="/register" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
            >
              Commencer l'essai gratuit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-sm text-gray-500 mt-4">
              Sans engagement • Annulation à tout moment
            </p>
          </div>
        </div>
      </section>

      {/* Section Contact */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Prêt à passer au mobile ?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Testez SUNHELP gratuitement sur tous vos appareils
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register" 
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Télécharger l'application
            </Link>
            <Link 
              href="/contact" 
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Contacter un expert
            </Link>
          </div>
          <div className="flex items-center justify-center gap-4 mt-8 text-sm text-white/80">
            <span>✓ Installation en 1 clic</span>
            <span>✓ Sans carte bancaire</span>
            <span>✓ Configuration 5min</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <span className="font-bold text-xl">SUNHELP</span>
              </div>
              <p className="text-sm text-gray-600">
                Application mobile de gestion de tickets et facturation pour équipes IT
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#features" className="hover:text-gray-900">Fonctionnalités</Link></li>
                <li><Link href="#mobile" className="hover:text-gray-900">Application mobile</Link></li>
                <li><Link href="#solution" className="hover:text-gray-900">Solution</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/about" className="hover:text-gray-900">À propos</Link></li>
                <li><Link href="/contact" className="hover:text-gray-900">Contact</Link></li>
                <li><Link href="/support" className="hover:text-gray-900">Support</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Télécharger</h4>
              <div className="space-y-2">
                <Link href="/register" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                  <Smartphone className="w-4 h-4" />
                  Version mobile
                </Link>
                <Link href="/register" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                  <Globe className="w-4 h-4" />
                  Version Web
                </Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-12 pt-8 text-center text-sm text-gray-600">
            © {new Date().getFullYear()} SUNHELP. Tous droits réservés. Version 1.0
          </div>
        </div>
      </footer>
    </div>
  )
}