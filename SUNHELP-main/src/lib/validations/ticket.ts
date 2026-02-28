import { z } from 'zod'

export const ticketSchema = z.object({
  title: z.string().min(1, 'Le titre est requis').max(255),
  description: z.string().min(1, 'La description est requise'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT', 'CRITICAL']).default('MEDIUM'),
  clientId: z.string().optional(), 
  category: z.string().optional(),
  subCategory: z.string().optional(),
  estimatedTime: z.number().int().positive().optional(),
  assignedToId: z.string().optional(),
  complexity: z.enum(['SIMPLE', 'MOYEN', 'COMPLEXE', 'TRES_COMPLEXE']).optional(),
  dayType: z.enum(['OUVRABLE', 'SAMEDI', 'DIMANCHE', 'FERIE']).optional(),
  hourlyRate: z.number().positive().optional(),
  price: z.number().positive().optional(),
})

export type TicketInput = z.infer<typeof ticketSchema>