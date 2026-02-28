// src/types/roles.ts
export enum Role {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  DEVELOPER = 'DEVELOPER',
  CLIENT = 'CLIENT',
  ACCOUNTANT = 'ACCOUNTANT'
}

// Type guard pour vérifier si une valeur est un Role valide
export function isValidRole(role: string): role is Role {
  return Object.values(Role).includes(role as Role);
}

// Pour les cas où vous avez besoin du type union
export type RoleType = `${Role}`;