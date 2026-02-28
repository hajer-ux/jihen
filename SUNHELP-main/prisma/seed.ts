import { PrismaClient, Role } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Début du seeding...')

  // Nettoyer la base de données (optionnel, à utiliser avec précaution)
  // await cleanDatabase()

  // 1. Créer les utilisateurs
  console.log('Création des utilisateurs...')
  
  const hashedPassword = await bcrypt.hash('Password123!', 10)

  // Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@sunhelp.com' },
    update: {},
    create: {
      name: 'Admin Système',
      email: 'admin@sunhelp.com',
      password: hashedPassword,
      role: Role.ADMIN,
      phone: '+33123456789',
      company: 'SunHelp',
      isActive: true,
    },
  })

  // Managers
  const manager1 = await prisma.user.upsert({
    where: { email: 'manager.tech@sunhelp.com' },
    update: {},
    create: {
      name: 'Pierre Manager',
      email: 'manager.tech@sunhelp.com',
      password: hashedPassword,
      role: Role.MANAGER,
      phone: '+33123456790',
      company: 'SunHelp',
      isActive: true,
    },
  })

  const manager2 = await prisma.user.upsert({
    where: { email: 'sophie.manager@sunhelp.com' },
    update: {},
    create: {
      name: 'Sophie Martin',
      email: 'sophie.manager@sunhelp.com',
      password: hashedPassword,
      role: Role.MANAGER,
      phone: '+33123456791',
      company: 'SunHelp',
      isActive: true,
    },
  })

  // Développeurs
  const dev1 = await prisma.user.upsert({
    where: { email: 'jean.dev@sunhelp.com' },
    update: {},
    create: {
      name: 'Jean Dupont',
      email: 'jean.dev@sunhelp.com',
      password: hashedPassword,
      role: Role.DEVELOPER,
      phone: '+33123456792',
      company: 'SunHelp',
      isActive: true,
    },
  })

  const dev2 = await prisma.user.upsert({
    where: { email: 'marie.tech@sunhelp.com' },
    update: {},
    create: {
      name: 'Marie Laurent',
      email: 'marie.tech@sunhelp.com',
      password: hashedPassword,
      role: Role.DEVELOPER,
      phone: '+33123456793',
      company: 'SunHelp',
      isActive: true,
    },
  })

  const dev3 = await prisma.user.upsert({
    where: { email: 'lucas.dev@sunhelp.com' },
    update: {},
    create: {
      name: 'Lucas Petit',
      email: 'lucas.dev@sunhelp.com',
      password: hashedPassword,
      role: Role.DEVELOPER,
      phone: '+33123456794',
      isActive: true,
    },
  })

  // Clients
  const client1 = await prisma.user.upsert({
    where: { email: 'contact@techcorp.com' },
    update: {},
    create: {
      name: 'Thomas Bernard',
      email: 'contact@techcorp.com',
      password: hashedPassword,
      role: Role.CLIENT,
      phone: '+33123456795',
      company: 'TechCorp SAS',
      isActive: true,
    },
  })

  const client2 = await prisma.user.upsert({
    where: { email: 'direction@startupxyz.fr' },
    update: {},
    create: {
      name: 'Julie Robert',
      email: 'direction@startupxyz.fr',
      password: hashedPassword,
      role: Role.CLIENT,
      phone: '+33123456796',
      company: 'StartupXYZ',
      isActive: true,
    },
  })

  const client3 = await prisma.user.upsert({
    where: { email: 'support@designstudio.com' },
    update: {},
    create: {
      name: 'Alex Moreau',
      email: 'support@designstudio.com',
      password: hashedPassword,
      role: Role.CLIENT,
      phone: '+33123456797',
      company: 'DesignStudio',
      isActive: true,
    },
  })

  const client4 = await prisma.user.upsert({
    where: { email: 'contact@bigcorp.com' },
    update: {},
    create: {
      name: 'Claire Dubois',
      email: 'contact@bigcorp.com',
      password: hashedPassword,
      role: Role.CLIENT,
      phone: '+33123456798',
      company: 'BigCorp Ltd',
      isActive: true,
    },
  })

  // Comptable
  const accountant = await prisma.user.upsert({
    where: { email: 'compta@sunhelp.com' },
    update: {},
    create: {
      name: 'Isabelle Compta',
      email: 'compta@sunhelp.com',
      password: hashedPassword,
      role: Role.ACCOUNTANT,
      phone: '+33123456799',
      company: 'SunHelp',
      isActive: true,
    },
  })

  console.log('Utilisateurs créés')

  // 2. Créer des tickets
  console.log('Création des tickets...')

  // Tickets pour TechCorp
  const ticket1 = await prisma.ticket.create({
    data: {
      number: `SP-${String(1).padStart(4, '0')}`,
      title: 'Problème de connexion API',
      description: 'Impossible de se connecter à l\'API REST depuis ce matin. Les appels retournent une erreur 503.',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      category: 'Technique',
      subCategory: 'API',
      estimatedTime: 120,
      actualTime: 45,
      complexity: 'MOYEN',
      dayType: 'OUVRABLE',
      hourlyRate: 65,
      price: 130,
      createdById: client1.id,
      clientId: client1.id,
      assignedToId: dev1.id,
    },
  })

  const ticket2 = await prisma.ticket.create({
    data: {
      number: `SP-${String(2).padStart(4, '0')}`,
      title: 'Mise à jour serveur de production',
      description: 'Besoin de mettre à jour les serveurs de production vers la dernière version LTS.',
      status: 'RESOLVED',
      priority: 'MEDIUM',
      category: 'Infrastructure',
      subCategory: 'Serveur',
      estimatedTime: 180,
      actualTime: 150,
      complexity: 'COMPLEXE',
      dayType: 'SAMEDI',
      hourlyRate: 75,
      price: 187.5,
      createdById: client1.id,
      clientId: client1.id,
      assignedToId: dev2.id,
      resolvedAt: new Date('2025-02-19T16:30:00'),
    },
  })

  // Tickets pour StartupXYZ
  const ticket3 = await prisma.ticket.create({
    data: {
      number: `SP-${String(3).padStart(4, '0')}`,
      title: 'Bug interface utilisateur - Bouton non réactif',
      description: 'Le bouton de validation sur le formulaire d\'inscription ne répond pas au clic.',
      status: 'NEW',
      priority: 'LOW',
      category: 'Fonctionnel',
      subCategory: 'Interface',
      estimatedTime: 60,
      complexity: 'SIMPLE',
      dayType: 'OUVRABLE',
      createdById: client2.id,
      clientId: client2.id,
    },
  })

  const ticket4 = await prisma.ticket.create({
    data: {
      number: `SP-${String(4).padStart(4, '0')}`,
      title: 'Demande de nouvelle fonctionnalité - Export PDF',
      description: 'Nous aurions besoin d\'une fonctionnalité d\'export des rapports au format PDF.',
      status: 'PENDING',
      priority: 'MEDIUM',
      category: 'Fonctionnel',
      subCategory: 'Nouvelle fonctionnalité',
      estimatedTime: 240,
      complexity: 'COMPLEXE',
      dayType: 'OUVRABLE',
      hourlyRate: 60,
      createdById: client2.id,
      clientId: client2.id,
      assignedToId: dev3.id,
    },
  })

  // Tickets pour DesignStudio
  const ticket5 = await prisma.ticket.create({
    data: {
      number: `SP-${String(5).padStart(4, '0')}`,
      title: 'Incident sécurité - Tentative de connexion suspecte',
      description: 'Détection de multiples tentatives de connexion échouées sur le compte administrateur.',
      status: 'URGENT',
      priority: 'CRITICAL',
      category: 'Incident',
      subCategory: 'Sécurité',
      estimatedTime: 90,
      actualTime: 30,
      complexity: 'COMPLEXE',
      dayType: 'DIMANCHE',
      hourlyRate: 85,
      price: 212.5,
      createdById: client3.id,
      clientId: client3.id,
      assignedToId: dev1.id,
    },
  })

  // Tickets pour BigCorp
  const ticket6 = await prisma.ticket.create({
    data: {
      number: `SP-${String(6).padStart(4, '0')}`,
      title: 'Installation plugin WordPress',
      description: 'Besoin d\'aide pour installer et configurer un plugin e-commerce sur WordPress.',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      category: 'Sales & Services',
      subCategory: 'Installation',
      estimatedTime: 180,
      actualTime: 90,
      complexity: 'MOYEN',
      dayType: 'OUVRABLE',
      hourlyRate: 55,
      price: 82.5,
      createdById: client4.id,
      clientId: client4.id,
      assignedToId: dev2.id,
    },
  })

  const ticket7 = await prisma.ticket.create({
    data: {
      number: `SP-${String(7).padStart(4, '0')}`,
      title: 'Problème de performance base de données',
      description: 'La base de données est très lente sur les requêtes complexes depuis quelques jours.',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      category: 'Technique',
      subCategory: 'Base de données',
      estimatedTime: 300,
      actualTime: 120,
      complexity: 'TRES_COMPLEXE',
      dayType: 'OUVRABLE',
      hourlyRate: 80,
      price: 160,
      createdById: client4.id,
      clientId: client4.id,
      assignedToId: dev3.id,
    },
  })

  console.log('Tickets créés')

  // 3. Créer des commentaires
  console.log('Création des commentaires...')

  await prisma.comment.createMany({
    data: [
      {
        content: 'Je viens de redémarrer les services, mais le problème persiste.',
        ticketId: ticket1.id,
        userId: client1.id,
        isInternal: false,
      },
      {
        content: "Je regarde les logs, il y a une erreur de connexion à la base de données.",
        ticketId: ticket1.id,
        userId: dev1.id,
        isInternal: true,
      },
      {
        content: 'La mise à jour est terminée, tout est opérationnel.',
        ticketId: ticket2.id,
        userId: dev2.id,
        isInternal: false,
      },
      {
        content: "Merci pour l'intervention rapide !",
        ticketId: ticket2.id,
        userId: client1.id,
        isInternal: false,
      },
      {
        content: 'Je pense que ce ticket peut être priorisé, le client est impatient.',
        ticketId: ticket4.id,
        userId: manager1.id,
        isInternal: true,
      },
      {
        content: "J'ai identifié la source de l'attaque, je bloque les IPs concernées.",
        ticketId: ticket5.id,
        userId: dev1.id,
        isInternal: true,
      },
    ],
  })

  console.log('Commentaires créés')

  // 4. Créer des sessions de temps
  console.log('Création des sessions de temps...')

  await prisma.timeSession.createMany({
    data: [
      {
        ticketId: ticket1.id,
        userId: dev1.id,
        startTime: new Date('2025-02-20T09:00:00'),
        endTime: new Date('2025-02-20T10:30:00'),
        duration: 90,
        note: 'Analyse des logs et debug',
      },
      {
        ticketId: ticket1.id,
        userId: dev1.id,
        startTime: new Date('2025-02-20T14:00:00'),
        endTime: new Date('2025-02-20T15:15:00'),
        duration: 75,
        note: 'Correction du bug',
      },
      {
        ticketId: ticket2.id,
        userId: dev2.id,
        startTime: new Date('2025-02-19T13:00:00'),
        endTime: new Date('2025-02-19T15:30:00'),
        duration: 150,
        note: 'Mise à jour serveur',
      },
      {
        ticketId: ticket5.id,
        userId: dev1.id,
        startTime: new Date('2025-02-20T08:30:00'),
        endTime: new Date('2025-02-20T09:00:00'),
        duration: 30,
        note: 'Blocage des IPs suspectes',
      },
      {
        ticketId: ticket6.id,
        userId: dev2.id,
        startTime: new Date('2025-02-20T10:00:00'),
        endTime: new Date('2025-02-20T11:30:00'),
        duration: 90,
        note: 'Installation plugin WordPress',
      },
      {
        ticketId: ticket7.id,
        userId: dev3.id,
        startTime: new Date('2025-02-20T09:30:00'),
        endTime: new Date('2025-02-20T11:30:00'),
        duration: 120,
        note: 'Analyse des performances DB',
      },
    ],
  })

  console.log('Sessions de temps créées')

  // 5. Créer des factures
  console.log('Création des factures...')

  const invoice1 = await prisma.invoice.create({
    data: {
      number: `INV-2025-${String(1).padStart(4, '0')}`,
      clientId: client1.id,
      developerId: dev1.id,
      status: 'PAID',
      amount: 187.5,
      tax: 20,
      total: 225,
      dueDate: new Date('2025-03-19'),
      issuedAt: new Date('2025-02-19'),
      paidAt: new Date('2025-02-20'),
      notes: 'Facture pour mise à jour serveur',
    },
  })

  const invoice2 = await prisma.invoice.create({
    data: {
      number: `INV-${String(2).padStart(4, '0')}`,
      clientId: client3.id,
      developerId: dev1.id,
      status: 'SENT',
      amount: 212.5,
      tax: 20,
      total: 255,
      dueDate: new Date('2025-03-20'),
      issuedAt: new Date('2025-02-20'),
      notes: 'Facture pour intervention sécurité',
    },
  })

  // Lier les tickets aux factures
  await prisma.ticket.update({
    where: { id: ticket2.id },
    data: { invoiceId: invoice1.id },
  })

  await prisma.ticket.update({
    where: { id: ticket5.id },
    data: { invoiceId: invoice2.id },
  })

  console.log('Factures créées')

  // 6. Créer des audits logs
  console.log('Création des logs d\'audit...')

  await prisma.auditLog.createMany({
    data: [
      {
        userId: client1.id,
        action: 'CREATE_TICKET',
        entity: 'Ticket',
        entityId: ticket1.id,
        details: { title: ticket1.title, number: ticket1.number },
        createdAt: new Date('2025-02-20T08:30:00'),
      },
      {
        userId: dev1.id,
        action: 'ASSIGN_TICKET',
        entity: 'Ticket',
        entityId: ticket1.id,
        details: { assignedTo: dev1.name },
        createdAt: new Date('2025-02-20T08:35:00'),
      },
      {
        userId: dev1.id,
        action: 'ADD_COMMENT',
        entity: 'Ticket',
        entityId: ticket1.id,
        details: { comment: 'Commentaire interne' },
        createdAt: new Date('2025-02-20T09:15:00'),
      },
      {
        userId: admin.id,
        action: 'CREATE_USER',
        entity: 'User',
        entityId: dev3.id,
        details: { name: dev3.name, email: dev3.email },
        createdAt: new Date('2025-02-15T10:00:00'),
      },
    ],
  })

  console.log('Logs d\'audit créés')

  // 7. Créer des sessions (pour NextAuth)
  console.log('Création des sessions...')

  // Note: Les sessions sont généralement gérées par NextAuth automatiquement
  // Mais vous pouvez en créer si nécessaire

  console.log('Seeding terminé avec succès !')
  console.log(`
 Récapitulatif :
-  Utilisateurs : 9 (1 admin, 2 managers, 3 dev, 3 clients, 1 comptable)
-  Tickets : 7
-  Commentaires : 6
-  Sessions de temps : 6
-  Factures : 2
-  Logs d'audit : 4
  `)

  // Afficher les identifiants de test
  console.log(`
Identifiants de test (mot de passe pour tous : Password123!) :
- Admin: admin@sunhelp.com
- Manager: manager.tech@sunhelp.com
- Développeur: jean.dev@sunhelp.com
- Client: contact@techcorp.com
- Comptable: compta@sunhelp.com
  `)
}

async function cleanDatabase() {
  console.log('Nettoyage de la base de données...')
  
  // Supprimer dans l'ordre inverse des dépendances
  await prisma.auditLog.deleteMany()
  await prisma.timeSession.deleteMany()
  await prisma.comment.deleteMany()
  await prisma.ticket.updateMany({ data: { invoiceId: null } })
  await prisma.invoice.deleteMany()
  await prisma.ticket.deleteMany()
  await prisma.session.deleteMany()
  await prisma.account.deleteMany()
  await prisma.user.deleteMany()
  await prisma.passwordReset.deleteMany()
  await prisma.passwordHistory.deleteMany()
  await prisma.verificationToken.deleteMany()
  
  console.log('Base de données nettoyée')
}

main()
  .catch((e) => {
    console.error('Erreur lors du seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })