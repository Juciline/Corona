'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import RideCard from '@/components/RideCard'
import dynamic from 'next/dynamic'
import { api } from '@/lib/api'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

interface RideResult {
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

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <SearchContent />
    </Suspense>
  )
}

function SearchContent() {
  const searchParams = useSearchParams()
  const origin = searchParams.get('origin') || 'São Paulo'
  const destination = searchParams.get('destination') || 'Rio de Janeiro'
  const date = searchParams.get('date') || ''

  const [results, setResults] = useState<RideResult[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('best')

  useEffect(() => {
    const fetchRides = async () => {
      setLoading(true)
      try {
        const params: Record<string, string> = {}
        if (date) params.date = date
        const rides = await api.rides.list(params) as any[]

        const colors: Array<'green' | 'amber' | 'purple'> = ['green', 'amber', 'purple']
        const mapped: RideResult[] = rides.map((ride: any, i: number) => ({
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

        setResults(mapped)
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }
    fetchRides()
  }, [date])

  const sorted = [...results].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price
    if (sortBy === 'rating') return b.driverRating - a.driverRating
    return 0
  })

  return (
    <>
      <Navbar />

      {/* Search Bar */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg border">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span className="text-gray-800 font-medium">{origin}</span>
            </div>
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg border">
              <svg className="w-4 h-4 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span className="text-gray-800 font-medium">{destination}</span>
            </div>
            {date && (
              <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg border">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-800">{date}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Results List */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">
                {loading ? (
                  'Buscando caronas...'
                ) : (
                  <><span className="font-semibold text-gray-900">{sorted.length} caronas</span> encontradas</>
                )}
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
              >
                <option value="best">Melhor resultado</option>
                <option value="price">Menor preço</option>
                <option value="rating">Melhor avaliação</option>
              </select>
            </div>

            {loading ? (
              <div className="space-y-4">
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
            ) : sorted.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <p className="text-gray-500 text-lg">Nenhuma carona encontrada</p>
                <p className="text-gray-400 mt-2">Tente buscar em outra data ou rota</p>
              </div>
            ) : (
              sorted.map((ride) => (
                <RideCard key={ride.id} {...ride} />
              ))
            )}
          </div>

          {/* Map */}
          <div className="lg:col-span-2">
            <div className="sticky top-32">
              <MapView
                center={[-23.5505, -46.6333]}
                markers={[
                  { position: [-23.5505, -46.6333], label: origin },
                  { position: [-22.9068, -43.1729], label: destination },
                ]}
              />

              {/* Route Summary */}
              <div className="mt-4 bg-white rounded-xl shadow-sm p-4 border">
                <h4 className="font-semibold text-gray-900 mb-3 font-display">Resumo da rota</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Caronas disponíveis</span>
                    <span className="font-medium">{loading ? '...' : sorted.length}</span>
                  </div>
                  {sorted.length > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Preço médio</span>
                        <span className="font-medium text-primary-500">
                          $ {Math.round(sorted.reduce((s, r) => s + r.price, 0) / sorted.length)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Mais barato</span>
                        <span className="font-medium text-primary-500">
                          $ {Math.min(...sorted.map(r => r.price))}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
