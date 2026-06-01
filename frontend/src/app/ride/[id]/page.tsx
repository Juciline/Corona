'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import StarRating from '@/components/StarRating'
import { api } from '@/lib/api'
import { useAuthStore } from '@/lib/store'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

export default function RideDetailPage() {
  const params = useParams()
  const { token, user } = useAuthStore()
  const [ride, setRide] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [requestData, setRequestData] = useState({ pickupName: '', dropoffName: '', message: '' })
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (!params.id) return
    api.rides.getById(params.id as string)
      .then(setRide)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [params.id])

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token || !ride) return
    setSending(true)
    setError('')
    try {
      await api.rides.request(token, ride.id, {
        pickupName: requestData.pickupName,
        pickupLat: ride.originLat,
        pickupLng: ride.originLng,
        dropoffName: requestData.dropoffName,
        dropoffLat: ride.destinationLat,
        dropoffLng: ride.destinationLng,
        message: requestData.message,
      })
      setSuccess(true)
      setShowRequestForm(false)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-6" />
          <div className="h-64 bg-gray-200 rounded-xl mb-6" />
        </div>
      </>
    )
  }

  if (!ride) {
    return (
      <>
        <Navbar />
        <div className="text-center py-16">
          <p className="text-gray-500">Carona não encontrada</p>
          <Link href="/search" className="text-primary-500 font-medium hover:underline mt-2 inline-block">Buscar caronas</Link>
        </div>
      </>
    )
  }

  const driverName = ride.driver?.name || 'Motorista'
  const driverInitials = driverName.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-primary-500" />
                  <div className="w-0.5 h-12 bg-gray-300" />
                  <div className="w-4 h-4 rounded-full bg-secondary-500" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-gray-900">{ride.originName}</p>
                  <p className="text-sm text-gray-500 mt-4">{ride.destinationName}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary-500 font-mono">$ {ride.pricePerSeat}</p>
                  <p className="text-sm text-gray-500">por pessoa</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  {new Date(ride.departureTime).toLocaleString('pt-BR')}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  {ride.availableSeats} vagas disponíveis
                </span>
              </div>

              {ride.description && (
                <p className="mt-4 text-gray-600 border-t pt-4">{ride.description}</p>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h2 className="text-lg font-semibold mb-4 font-display">Rota</h2>
              <MapView
                center={[(ride.originLat + ride.destinationLat) / 2, (ride.originLng + ride.destinationLng) / 2]}
                markers={[
                  { position: [ride.originLat, ride.originLng], label: 'Origem' },
                  { position: [ride.destinationLat, ride.destinationLng], label: 'Destino' },
                ]}
                route={[
                  [ride.originLat, ride.originLng],
                  [ride.destinationLat, ride.destinationLng],
                ]}
              />
            </div>

            {ride.vehicle && (
              <div className="bg-white rounded-2xl shadow-sm p-6 border">
                <h2 className="text-lg font-semibold mb-4 font-display">Veículo</h2>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-8 5h4m4.5-3.5L17 12h-1.5M5 12H3m2.5 0l1.5-3.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{ride.vehicle.brand} {ride.vehicle.model}</p>
                    <p className="text-sm text-gray-500">{ride.vehicle.color} • {ride.vehicle.year} • {ride.vehicle.plate}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <div className="flex items-center gap-4 mb-4">
                <Link href={`/profile/${ride.driver?.id}`}>
                  <div className="w-14 h-14 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center font-bold text-xl">
                    {driverInitials}
                  </div>
                </Link>
                <div>
                  <Link href={`/profile/${ride.driver?.id}`}>
                    <h3 className="font-semibold text-gray-900 hover:underline">{driverName}</h3>
                  </Link>
                  <div className="flex items-center gap-1">
                    <StarRating rating={ride.driver?.averageRating || 0} size="sm" />
                    <span className="text-sm text-gray-600">{ride.driver?.averageRating?.toFixed(1)} ({ride.driver?.totalReviews})</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p>{ride.driver?.totalRides || 0} viagens realizadas</p>
                {ride.driver?.isVerified && (
                  <p className="flex items-center gap-1 text-primary-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    Motorista verificado
                  </p>
                )}
              </div>
              <Link href={`/profile/${ride.driver?.id}`} className="text-primary-500 text-sm font-medium hover:underline">
                Ver perfil completo →
              </Link>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              {success ? (
                <div className="text-center py-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="font-medium text-gray-900">Solicitação enviada!</p>
                  <p className="text-sm text-gray-500 mt-1">Aguardando resposta do motorista</p>
                </div>
              ) : (
                <>
                  {token ? (
                    <button
                      onClick={() => setShowRequestForm(!showRequestForm)}
                      className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                    >
                      Solicitar Carona
                    </button>
                  ) : (
                    <Link href="/login" className="block w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-center">
                      Faça login para solicitar
                    </Link>
                  )}

                  {showRequestForm && (
                    <form onSubmit={handleRequest} className="mt-4 space-y-4">
                      {error && <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ponto de embarque</label>
                        <input
                          type="text" placeholder="Ex: Tietê, São Paulo" value={requestData.pickupName}
                          onChange={(e) => setRequestData({ ...requestData, pickupName: e.target.value })}
                          className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ponto de desembarque</label>
                        <input
                          type="text" placeholder="Ex: Novo Rio, Rio de Janeiro" value={requestData.dropoffName}
                          onChange={(e) => setRequestData({ ...requestData, dropoffName: e.target.value })}
                          className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem (opcional)</label>
                        <textarea
                          placeholder="Olá, gostaria de uma vaga..." value={requestData.message}
                          onChange={(e) => setRequestData({ ...requestData, message: e.target.value })}
                          className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" rows={3}
                        />
                      </div>
                      <button type="submit" disabled={sending}
                        className="w-full bg-primary-500 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50"
                      >
                        {sending ? 'Enviando...' : 'Confirmar Solicitação'}
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h3 className="font-semibold text-gray-900 mb-3 font-display">Detalhes do preço</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Preço por passageiro</span><span className="font-medium">$ {ride.pricePerSeat}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Taxa da plataforma</span><span className="font-medium">$ {(ride.pricePerSeat * 0.1).toFixed(2)}</span></div>
                <div className="border-t pt-2 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary-500">$ {ride.pricePerSeat.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
