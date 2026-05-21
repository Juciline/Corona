import Link from 'next/link'
import StarRating from './StarRating'

interface RideCardProps {
  id: string
  driverName: string
  driverInitials: string
  driverRating: number
  driverReviews: number
  origin: string
  destination: string
  date: string
  price: number
  seats: number
  color?: 'green' | 'amber' | 'purple'
}

export default function RideCard({
  id,
  driverName,
  driverInitials,
  driverRating,
  driverReviews,
  origin,
  destination,
  date,
  price,
  seats,
  color = 'green',
}: RideCardProps) {
  const colorClasses = {
    green: 'bg-primary-50 text-primary-500',
    amber: 'bg-secondary-50 text-secondary-600',
    purple: 'bg-purple-50 text-purple-600',
  }

  return (
    <Link href={`/ride/${id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 cursor-pointer">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-12 h-12 rounded-full ${colorClasses[color]} flex items-center justify-center font-bold text-lg`}>
            {driverInitials}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{driverName}</h3>
            <div className="flex items-center gap-1">
              <StarRating rating={driverRating} size="sm" />
              <span className="text-sm text-gray-600">{driverRating} ({driverReviews})</span>
            </div>
          </div>
          <span className="ml-auto text-2xl font-bold text-primary-500 font-mono">
            R$ {price}
          </span>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-primary-500" />
            <div className="w-0.5 h-8 bg-gray-300" />
            <div className="w-3 h-3 rounded-full bg-secondary-500" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-900">{origin}</p>
            <p className="text-sm text-gray-500 mt-3">{destination}</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
          <span>{date}</span>
          <span className="text-primary-500 font-medium">{seats} vagas</span>
        </div>
      </div>
    </Link>
  )
}
