'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import StarRating from '@/components/StarRating'

type Tab = 'my-rides' | 'my-trips' | 'requests'

const mockMyRides = [
  { id: '1', origin: 'São Paulo, SP', destination: 'Campinas, SP', date: '25 Mai, 08:00', seats: 3, requests: 2, status: 'SCHEDULED' },
  { id: '2', origin: 'São Paulo, SP', destination: 'Rio de Janeiro, RJ', date: '28 Mai, 06:00', seats: 4, requests: 5, status: 'SCHEDULED' },
]

const mockMyTrips = [
  { id: '3', driver: 'João S.', origin: 'Campinas, SP', destination: 'São Paulo, SP', date: '22 Mai, 18:00', price: 45, status: 'COMPLETED' },
  { id: '4', driver: 'Ana L.', origin: 'São Paulo, SP', destination: 'Santos, SP', date: '26 Mai, 09:00', price: 35, status: 'ACCEPTED' },
]

const mockRequests = [
  { id: 'r1', passenger: 'Pedro M.', ride: 'SP → Campinas', date: '25 Mai', status: 'PENDING' },
  { id: 'r2', passenger: 'Lucia F.', ride: 'SP → Campinas', date: '25 Mai', status: 'PENDING' },
  { id: 'r3', passenger: 'Carlos R.', ride: 'SP → RJ', date: '28 Mai', status: 'ACCEPTED' },
]

const statusColors: Record<string, string> = {
  SCHEDULED: 'bg-blue-50 text-blue-700',
  IN_PROGRESS: 'bg-yellow-50 text-yellow-700',
  COMPLETED: 'bg-green-50 text-green-700',
  CANCELLED: 'bg-red-50 text-red-700',
  ACCEPTED: 'bg-green-50 text-green-700',
  PENDING: 'bg-yellow-50 text-yellow-700',
  REJECTED: 'bg-red-50 text-red-700',
}

const statusLabels: Record<string, string> = {
  SCHEDULED: 'Agendada',
  IN_PROGRESS: 'Em andamento',
  COMPLETED: 'Concluída',
  CANCELLED: 'Cancelada',
  ACCEPTED: 'Aceita',
  PENDING: 'Pendente',
  REJECTED: 'Rejeitada',
}

export default function DashboardPage() {
  const [tab, setTab] = useState<Tab>('my-rides')

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-display">Meu Painel</h1>
            <p className="text-gray-500 mt-1">Gerencie suas caronas e viagens</p>
          </div>
          <Link href="/offer" className="bg-primary-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            + Oferecer Carona
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
          {([
            { key: 'my-rides' as Tab, label: 'Minhas Caronas', count: mockMyRides.length },
            { key: 'my-trips' as Tab, label: 'Minhas Viagens', count: mockMyTrips.length },
            { key: 'requests' as Tab, label: 'Solicitações', count: mockRequests.filter(r => r.status === 'PENDING').length },
          ]).map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors ${tab === key ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {label} {count > 0 && <span className="ml-1 px-1.5 py-0.5 bg-primary-50 text-primary-500 rounded-full text-xs">{count}</span>}
            </button>
          ))}
        </div>

        {/* My Rides (as driver) */}
        {tab === 'my-rides' && (
          <div className="space-y-4">
            {mockMyRides.map((ride) => (
              <div key={ride.id} className="bg-white rounded-xl shadow-sm p-5 border flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary-500" />
                    <div className="w-0.5 h-6 bg-gray-300" />
                    <div className="w-3 h-3 rounded-full bg-secondary-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{ride.origin}</p>
                    <p className="text-sm text-gray-500">{ride.destination}</p>
                    <p className="text-xs text-gray-400 mt-1">{ride.date} • {ride.seats} vagas</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[ride.status]}`}>
                    {statusLabels[ride.status]}
                  </span>
                  <span className="px-3 py-1 bg-secondary-50 text-secondary-600 rounded-full text-xs font-medium">
                    {ride.requests} solicitações
                  </span>
                  <Link href={`/ride/${ride.id}`} className="text-primary-500 text-sm font-medium hover:underline">Ver →</Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* My Trips (as passenger) */}
        {tab === 'my-trips' && (
          <div className="space-y-4">
            {mockMyTrips.map((trip) => (
              <div key={trip.id} className="bg-white rounded-xl shadow-sm p-5 border flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary-500" />
                    <div className="w-0.5 h-6 bg-gray-300" />
                    <div className="w-3 h-3 rounded-full bg-secondary-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{trip.origin}</p>
                    <p className="text-sm text-gray-500">{trip.destination}</p>
                    <p className="text-xs text-gray-400 mt-1">{trip.date} • Motorista: {trip.driver}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-primary-500 font-mono">R$ {trip.price}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[trip.status]}`}>
                    {statusLabels[trip.status]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Requests (as driver) */}
        {tab === 'requests' && (
          <div className="space-y-4">
            {mockRequests.map((req) => (
              <div key={req.id} className="bg-white rounded-xl shadow-sm p-5 border flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm text-gray-600">
                    {req.passenger.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{req.passenger}</p>
                    <p className="text-sm text-gray-500">{req.ride} • {req.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[req.status]}`}>
                    {statusLabels[req.status]}
                  </span>
                  {req.status === 'PENDING' && (
                    <>
                      <button className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
                        Aceitar
                      </button>
                      <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
                        Rejeitar
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
