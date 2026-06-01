'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import StarRating from '@/components/StarRating'
import { api } from '@/lib/api'
import { useAuthStore } from '@/lib/store'

type Tab = 'my-rides' | 'my-trips' | 'requests'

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
  const { token, user } = useAuthStore()
  const [tab, setTab] = useState<Tab>('my-rides')
  const [myRides, setMyRides] = useState<any[]>([])
  const [myTrips, setMyTrips] = useState<any[]>([])
  const [requests, setRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) return
    setLoading(true)
    Promise.all([
      api.rides.getMine(token).catch(() => [] as any[]),
      api.users.getMyTrips(token).catch(() => [] as any[]),
    ]).then(([rides, trips]) => {
      const ridesList = rides as any[]
      const tripsList = trips as any[]
      setMyRides(ridesList)
      setMyTrips(tripsList)
      const allRequests = ridesList.flatMap((r: any) =>
        (r.requests || []).map((req: any) => ({ ...req, ride: r }))
      )
      setRequests(allRequests)
    }).finally(() => setLoading(false))
  }, [token])

  const handleAccept = async (rideId: string, requestId: string) => {
    if (!token) return
    try {
      await api.rides.acceptRequest(token, rideId, requestId)
      setRequests(requests.map(r => r.id === requestId ? { ...r, status: 'ACCEPTED' } : r))
    } catch {}
  }

  const handleReject = async (rideId: string, requestId: string) => {
    if (!token) return
    try {
      await api.rides.rejectRequest(token, rideId, requestId)
      setRequests(requests.map(r => r.id === requestId ? { ...r, status: 'REJECTED' } : r))
    } catch {}
  }

  const pendingCount = requests.filter(r => r.status === 'PENDING').length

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

        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
          {([
            { key: 'my-rides' as Tab, label: 'Minhas Caronas', count: myRides.length },
            { key: 'my-trips' as Tab, label: 'Minhas Viagens', count: myTrips.length },
            { key: 'requests' as Tab, label: 'Solicitações', count: pendingCount },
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

        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-5 border animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-2/3 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {tab === 'my-rides' && (
              <div className="space-y-4">
                {myRides.length === 0 && (
                  <div className="text-center py-16 text-gray-500">
                    <p>Nenhuma carona oferecida ainda</p>
                    <Link href="/offer" className="text-primary-500 font-medium hover:underline mt-2 inline-block">Oferecer carona</Link>
                  </div>
                )}
                {myRides.map((ride: any) => (
                  <div key={ride.id} className="bg-white rounded-xl shadow-sm p-5 border flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-primary-500" />
                        <div className="w-0.5 h-6 bg-gray-300" />
                        <div className="w-3 h-3 rounded-full bg-secondary-500" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{ride.originName}</p>
                        <p className="text-sm text-gray-500">{ride.destinationName}</p>
                        <p className="text-xs text-gray-400 mt-1">{new Date(ride.departureTime).toLocaleDateString('pt-BR')} • {ride.availableSeats} vagas</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[ride.status]}`}>
                        {statusLabels[ride.status]}
                      </span>
                      <span className="px-3 py-1 bg-secondary-50 text-secondary-600 rounded-full text-xs font-medium">
                        {ride.requests?.length || 0} solicitações
                      </span>
                      <Link href={`/ride/${ride.id}`} className="text-primary-500 text-sm font-medium hover:underline">Ver →</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'my-trips' && (
              <div className="space-y-4">
                {myTrips.length === 0 && (
                  <div className="text-center py-16 text-gray-500">
                    <p>Nenhuma viagem como passageiro</p>
                    <Link href="/search" className="text-primary-500 font-medium hover:underline mt-2 inline-block">Buscar caronas</Link>
                  </div>
                )}
                {myTrips.map((trip: any) => (
                  <div key={trip.id} className="bg-white rounded-xl shadow-sm p-5 border flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-primary-500" />
                        <div className="w-0.5 h-6 bg-gray-300" />
                        <div className="w-3 h-3 rounded-full bg-secondary-500" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{trip.ride?.originName}</p>
                        <p className="text-sm text-gray-500">{trip.ride?.destinationName}</p>
                        <p className="text-xs text-gray-400 mt-1">{new Date(trip.ride?.departureTime).toLocaleDateString('pt-BR')} • Motorista: {trip.ride?.driver?.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-primary-500 font-mono">$ {trip.amount}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[trip.status]}`}>
                        {statusLabels[trip.status]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'requests' && (
              <div className="space-y-4">
                {requests.length === 0 && (
                  <div className="text-center py-16 text-gray-500">
                    <p>Nenhuma solicitação pendente</p>
                  </div>
                )}
                {requests.map((req: any) => (
                  <div key={req.id} className="bg-white rounded-xl shadow-sm p-5 border flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm text-gray-600">
                        {req.passenger?.name?.split(' ').map((n: string) => n[0]).join('') || '??'}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{req.passenger?.name}</p>
                        <p className="text-sm text-gray-500">{req.ride?.originName} → {req.ride?.destinationName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[req.status]}`}>
                        {statusLabels[req.status]}
                      </span>
                      {req.status === 'PENDING' && (
                        <>
                          <button onClick={() => handleAccept(req.rideId, req.id)} className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
                            Aceitar
                          </button>
                          <button onClick={() => handleReject(req.rideId, req.id)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
                            Rejeitar
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
