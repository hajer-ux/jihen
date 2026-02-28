import { Role } from '@prisma/client'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  image?: string | null
  phone?: string | null
  company?: string | null
  emailVerified?: Date | null
  twoFactorEnabled?: boolean
  isActive?: boolean
  lastLoginAt?: Date | null
  createdAt?: Date
  updatedAt?: Date
}

export interface Session {
  user: User
  expires: string
}

export interface AuthResponse {
  success: boolean
  error?: string
  data?: any
}

export interface PasswordStrength {
  score: number // 0-4
  feedback: {
    warning?: string
    suggestions: string[]
  }
  isValid: boolean
  hasMinLength: boolean
  hasUpperCase: boolean
  hasLowerCase: boolean
  hasNumber: boolean
  hasSymbol: boolean
}