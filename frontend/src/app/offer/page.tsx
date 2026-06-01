'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { api } from '@/lib/api'
import { useAuthStore } from '@/lib/store'

export default function OfferRidePage() {
  const router = useRouter()
  const { token, isAuthenticated } = useAuthStore()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [vehicles, setVehicles] = useState<any[]>([])
  const [formData, setFormData] = useState({
    originName: '', originLat: -23.5505, originLng: -46.6333,
    destinationName: '', destinationLat: -22.9068, destinationLng: -43.1729,
    departureTime: '', availableSeats: 1, pricePerSeat: 0,
    vehicleId: '', description: '',
  })

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login')
      return
    }
    if (token) {
      api.vehicles.list(token).then((data: any) => {
        setVehicles(data)
        if (data.length > 0) setFormData(prev => ({ ...prev, vehicleId: data[0].id }))
      }).catch(() => {})
    }
  }, [token, isAuthenticated, router])

  const handleSubmit = async () => {
    if (!token) return
    setLoading(true)
    setError('')
    try {
      await api.rides.create(token, {
        originName: formData.originName,
        originLat: formData.originLat,
        originLng: formData.originLng,
        destinationName: formData.destinationName,
        destinationLat: formData.destinationLat,
        destinationLng: formData.destinationLng,
        departureTime: formData.departureTime,
        availableSeats: Number(formData.availableSeats),
        pricePerSeat: Number(formData.pricePerSeat),
        vehicleId: formData.vehicleId,
        description: formData.description || undefined,
      })
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Erro ao criar carona')
    } finally {
      setLoading(false)
    }
  }

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 font-display mb-2">Oferecer Carona</h1>
        <p className="text-gray-500 mb-8">Preencha os dados da sua viagem</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-6">
            {error}
          </div>
        )}

        {/* Progress */}
        <div className="flex items-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${step >= s ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>{s}</div>
              <span className={`text-sm font-medium ${step >= s ? 'text-gray-900' : 'text-gray-400'}`}>
                {s === 1 ? 'Rota' : s === 2 ? 'Detalhes' : 'Revisão'}
              </span>
              {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-primary-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8 border">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold font-display">Rota da Viagem</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Origem</label>
                <input
                  type="text"
                  placeholder="Cidade de origem"
                  value={formData.originName}
                  onChange={(e) => setFormData({ ...formData, originName: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
                <input
                  type="text"
                  placeholder="Cidade de destino"
                  value={formData.destinationName}
                  onChange={(e) => setFormData({ ...formData, destinationName: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <button
                onClick={() => {
                  if (!formData.originName || !formData.destinationName) {
                    setError('Preencha origem e destino')
                    return
                  }
                  setError('')
                  setStep(2)
                }}
                className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700"
              >
                Próximo
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold font-display">Detalhes da Viagem</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data e hora</label>
                  <input
                    type="datetime-local"
                    value={formData.departureTime}
                    onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Vagas</label>
                  <select
                    value={formData.availableSeats}
                    onChange={(e) => setFormData({ ...formData, availableSeats: Number(e.target.value) })}
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? 'vaga' : 'vagas'}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preço por passageiro ($)</label>
                <input
                  type="number"
                  min="5"
                  step="0.50"
                  placeholder="45.00"
                  value={formData.pricePerSeat || ''}
                  onChange={(e) => setFormData({ ...formData, pricePerSeat: Number(e.target.value) })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Veículo</label>
                <select
                  value={formData.vehicleId}
                  onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  {vehicles.length === 0 && <option>Nenhum veículo cadastrado</option>}
                  {vehicles.map((v: any) => (
                    <option key={v.id} value={v.id}>{v.brand} {v.model} - {v.plate}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                <textarea
                  placeholder="Ex: Carro com ar, parada para café..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  rows={3}
                />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50">Voltar</button>
                <button
                  onClick={() => {
                    if (!formData.departureTime || !formData.pricePerSeat || !formData.vehicleId) {
                      setError('Preencha todos os campos obrigatórios')
                      return
                    }
                    setError('')
                    setStep(3)
                  }}
                  className="flex-1 bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700"
                >
                  Próximo
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold font-display">Revisão</h2>
              <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Rota</span>
                  <span className="font-medium">{formData.originName} → {formData.destinationName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Data</span>
                  <span className="font-medium">
                    {formData.departureTime ? new Date(formData.departureTime).toLocaleString('pt-BR') : '-'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Vagas</span>
                  <span className="font-medium">{formData.availableSeats}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Preço</span>
                  <span className="font-medium text-primary-500">$ {formData.pricePerSeat.toFixed(2)}</span>
                </div>
                {formData.description && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Obs</span>
                    <span className="font-medium">{formData.description}</span>
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50">Voltar</button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
                >
                  {loading ? 'Publicando...' : 'Publicar Carona'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
