import Link from 'next/link'
import { AlertCircle } from 'lucide-react'

export default function TicketNotFound() {
  return (
    <div className="max-w-3xl mx-auto text-center py-12">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Ticket non trouvé
        </h1>
        <p className="text-gray-500 mb-6">
          Le ticket que vous recherchez n'existe pas ou a été supprimé.
        </p>
        <Link
          href="/dashboard/tickets"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Retour aux tickets
        </Link>
      </div>
    </div>
  )
}