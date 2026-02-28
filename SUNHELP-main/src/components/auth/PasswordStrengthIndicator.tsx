'use client'

interface PasswordStrengthIndicatorProps {
  password: string
}

export default function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
  // Si password est undefined ou null, on ne montre rien
  if (!password) return null

  const getStrength = () => {
    let score = 0
    
    if (password.length >= 8) score++
    if (password.length >= 12) score++
    if (/[A-Z]/.test(password)) score++
    if (/[a-z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++

    if (score <= 2) return { score, label: 'Faible', color: 'bg-red-500' }
    if (score <= 4) return { score, label: 'Moyen', color: 'bg-yellow-500' }
    if (score <= 6) return { score, label: 'Fort', color: 'bg-green-500' }
    return { score, label: 'Très fort', color: 'bg-green-600' }
  }

  const strength = getStrength()
  const percentage = (strength.score / 6) * 100

  return (
    <div className="mt-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-600">Force du mot de passe:</span>
        <span className="text-xs font-medium" style={{ color: strength.color.replace('bg-', 'text-') }}>
          {strength.label}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${strength.color} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  )
}