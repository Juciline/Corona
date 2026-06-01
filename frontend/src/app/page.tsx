'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import RideCard from '@/components/RideCard'
import HowItWorks from '@/components/HowItWorks'
import Footer from '@/components/Footer'
import { api } from '@/lib/api'

interface RideCardData {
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
  color: 'green' | 'amber' | 'purple'
}

export default function Home() {
  const [rides, setRides] = useState<RideCardData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const data = await api.rides.list() as any[]
        const colors: Array<'green' | 'amber' | 'purple'> = ['green', 'amber', 'purple']
        const mapped: RideCardData[] = data.slice(0, 3).map((ride: any, i: number) => ({
          id: ride.id,
          driverName: ride.driver?.name || 'Motorista',
          driverInitials: (ride.driver?.name || 'M').split(' ').map((n: string) => n[0]).join('').slice(0, 2),
          driverRating: ride.driver?.averageRating || 0,
          driverReviews: 0,
          origin: ride.originName,
          destination: ride.destinationName,
          date: new Date(ride.departureTime).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
          price: ride.pricePerSeat,
          seats: ride.availableSeats,
          color: colors[i % 3],
        }))
        setRides(mapped)
      } catch {
        // Keep empty if API fails
      } finally {
        setLoading(false)
      }
    }
    fetchRides()
  }, [])

  return (
    <>
      <Navbar />
      <Hero />

      {/* Popular Rides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 font-display">Caronas populares</h2>
            <p className="text-gray-500 mt-1">As viagens mais procuradas da semana</p>
          </div>
          <a href="/search" className="text-primary-500 font-semibold hover:underline">
            Ver todas →
          </a>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : rides.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rides.map((ride) => (
              <RideCard key={ride.id} {...ride} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center">
            <p className="text-gray-500">Nenhuma carona disponível no momento</p>
          </div>
        )}
      </section>

      <HowItWorks />
      <Footer />
    </>
  )
}
