'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import RideCard from '@/components/RideCard'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

const mockResults = [
  {
    id: '1',
    driverName: 'Maria A.',
    driverInitials: 'MA',
    driverRating: 4.9,
    driverReviews: 127,
    origin: 'São Paulo, SP — Tietê',
    destination: 'Rio de Janeiro, RJ — Novo Rio',
    date: '23 Mai, 08:00',
    price: 45,
    seats: 3,
    color: 'green' as const,
  },
  {
    id: '2',
    driverName: 'João S.',
    driverInitials: 'JS',
    driverRating: 4.7,
    driverReviews: 89,
    origin: 'São Paulo, SP — Paulista',
    destination: 'Rio de Janeiro, RJ — Centro',
    date: '24 Mai, 07:30',
    price: 55,
    seats: 2,
    color: 'amber' as const,
  },
  {
    id: '3',
    driverName: 'Ana L.',
    driverInitials: 'AL',
    driverRating: 5.0,
    driverReviews: 203,
    origin: 'São Paulo, SP — Consolação',
    destination: 'Rio de Janeiro, RJ — Copacabana',
    date: '24 Mai, 09:00',
    price: 50,
    seats: 4,
    color: 'purple' as const,
  },
]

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
  const date = searchParams.get('date') || '2026-05-24'

  const [sortBy, setSortBy] = useState('best')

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
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg border">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-800">{date}</span>
            </div>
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
                <span className="font-semibold text-gray-900">{mockResults.length} caronas</span> encontradas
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

            {mockResults.map((ride) => (
              <RideCard key={ride.id} {...ride} />
            ))}
          </div>

          {/* Map */}
          <div className="lg:col-span-2">
            <div className="sticky top-32">
              <MapView
                center={[-23.5505, -46.6333]}
                markers={[
                  { position: [-23.5505, -46.6333], label: 'São Paulo' },
                  { position: [-22.9068, -43.1729], label: 'Rio de Janeiro' },
                ]}
              />

              {/* Route Summary */}
              <div className="mt-4 bg-white rounded-xl shadow-sm p-4 border">
                <h4 className="font-semibold text-gray-900 mb-3 font-display">Resumo da rota</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Distância</span>
                    <span className="font-medium">430 km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Tempo estimado</span>
                    <span className="font-medium">5h 30min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Preço médio</span>
                    <span className="font-medium text-primary-500">R$ 50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Caronas disponíveis</span>
                    <span className="font-medium">{mockResults.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
