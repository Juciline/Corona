'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import StarRating from '@/components/StarRating'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

const mockRide = {
  id: '1',
  driver: {
    id: 'd1',
    name: 'Maria A.',
    initials: 'MA',
    rating: 4.9,
    reviews: 127,
    trips: 340,
    verified: true,
    phone: '11999887766',
  },
  vehicle: { brand: 'Toyota', model: 'Corolla', year: 2023, color: 'Prata', plate: 'ABC1D23' },
  originName: 'São Paulo, SP — Tietê',
  originLat: -23.5265,
  originLng: -46.6235,
  destinationName: 'Rio de Janeiro, RJ — Novo Rio',
  destinationLat: -22.9100,
  destinationLng: -43.1650,
  departureTime: '24 Mai 2026, 08:00',
  availableSeats: 3,
  pricePerSeat: 45,
  description: 'Viagem tranquila, carro com ar condicionado. Parada rápida em Resende para café.',
  status: 'SCHEDULED',
}

export default function RideDetailPage() {
  const params = useParams()
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [requestData, setRequestData] = useState({ pickup: '', dropoff: '', message: '' })

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Route Header */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-primary-500" />
                  <div className="w-0.5 h-12 bg-gray-300" />
                  <div className="w-4 h-4 rounded-full bg-secondary-500" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-gray-900">{mockRide.originName}</p>
                  <p className="text-sm text-gray-500 mt-4">{mockRide.destinationName}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary-500 font-mono">R$ {mockRide.pricePerSeat}</p>
                  <p className="text-sm text-gray-500">por pessoa</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  {mockRide.departureTime}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  {mockRide.availableSeats} vagas disponíveis
                </span>
              </div>

              {mockRide.description && (
                <p className="mt-4 text-gray-600 border-t pt-4">{mockRide.description}</p>
              )}
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h2 className="text-lg font-semibold mb-4 font-display">Rota</h2>
              <MapView
                center={[-23.2, -44.9]}
                markers={[
                  { position: [mockRide.originLat, mockRide.originLng], label: 'Origem' },
                  { position: [mockRide.destinationLat, mockRide.destinationLng], label: 'Destino' },
                ]}
                route={[
                  [mockRide.originLat, mockRide.originLng],
                  [mockRide.destinationLat, mockRide.destinationLng],
                ]}
              />
            </div>

            {/* Vehicle */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h2 className="text-lg font-semibold mb-4 font-display">Veículo</h2>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-8 5h4m4.5-3.5L17 12h-1.5M5 12H3m2.5 0l1.5-3.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{mockRide.vehicle.brand} {mockRide.vehicle.model}</p>
                  <p className="text-sm text-gray-500">{mockRide.vehicle.color} • {mockRide.vehicle.year} • {mockRide.vehicle.plate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Driver Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center font-bold text-xl">
                  {mockRide.driver.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{mockRide.driver.name}</h3>
                  <div className="flex items-center gap-1">
                    <StarRating rating={mockRide.driver.rating} size="sm" />
                    <span className="text-sm text-gray-600">{mockRide.driver.rating} ({mockRide.driver.reviews})</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p>{mockRide.driver.trips} viagens realizadas</p>
                {mockRide.driver.verified && (
                  <p className="flex items-center gap-1 text-primary-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    Motorista verificado
                  </p>
                )}
              </div>
              <Link href={`/profile/${mockRide.driver.id}`} className="text-primary-500 text-sm font-medium hover:underline">
                Ver perfil completo →
              </Link>
            </div>

            {/* Request Button */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <button
                onClick={() => setShowRequestForm(!showRequestForm)}
                className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Solicitar Carona
              </button>

              {showRequestForm && (
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ponto de embarque</label>
                    <input
                      type="text"
                      placeholder="Ex: Tietê, São Paulo"
                      value={requestData.pickup}
                      onChange={(e) => setRequestData({ ...requestData, pickup: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ponto de desembarque</label>
                    <input
                      type="text"
                      placeholder="Ex: Novo Rio, Rio de Janeiro"
                      value={requestData.dropoff}
                      onChange={(e) => setRequestData({ ...requestData, dropoff: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem (opcional)</label>
                    <textarea
                      placeholder="Olá, gostaria de uma vaga..."
                      value={requestData.message}
                      onChange={(e) => setRequestData({ ...requestData, message: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                      rows={3}
                    />
                  </div>
                  <button className="w-full bg-primary-500 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    Confirmar Solicitação
                  </button>
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h3 className="font-semibold text-gray-900 mb-3 font-display">Detalhes do preço</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Preço por passageiro</span><span className="font-medium">R$ {mockRide.pricePerSeat}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Taxa da plataforma</span><span className="font-medium">R$ {(mockRide.pricePerSeat * 0.1).toFixed(2)}</span></div>
                <div className="border-t pt-2 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary-500">R$ {mockRide.pricePerSeat.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
