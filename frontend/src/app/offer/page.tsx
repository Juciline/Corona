'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

export default function OfferRidePage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    originName: '', originLat: 0, originLng: 0,
    destinationName: '', destinationLat: 0, destinationLng: 0,
    departureTime: '', availableSeats: 1, pricePerSeat: 0,
    vehicleId: '', description: '', isRecurring: false,
    recurringDays: [] as number[],
  })

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 font-display mb-2">Oferecer Carona</h1>
        <p className="text-gray-500 mb-8">Preencha os dados da sua viagem</p>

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
                <input type="text" placeholder="Cidade de origem" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
                <input type="text" placeholder="Cidade de destino" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
              <div className="h-[300px] rounded-xl overflow-hidden">
                <MapView center={[-15.7801, -47.9292]} zoom={4} />
              </div>
              <button onClick={() => setStep(2)} className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700">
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
                  <input type="datetime-local" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Vagas</label>
                  <select className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500">
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? 'vaga' : 'vagas'}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preço por passageiro (R$)</label>
                <input type="number" min="5" step="0.50" placeholder="45.00" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Veículo</label>
                <select className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500">
                  <option>Selecionar veículo...</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                <textarea placeholder="Ex: Carro com ar, parada para café..." className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500" rows={3} />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="recurring" className="rounded text-primary-500 focus:ring-primary-500" />
                <label htmlFor="recurring" className="text-sm text-gray-700">Carona recorrente</label>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50">Voltar</button>
                <button onClick={() => setStep(3)} className="flex-1 bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700">Próximo</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold font-display">Revisão</h2>
              <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                <div className="flex justify-between"><span className="text-gray-500">Rota</span><span className="font-medium">São Paulo → Rio de Janeiro</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Data</span><span className="font-medium">24/05/2026 08:00</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Vagas</span><span className="font-medium">4</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Preço</span><span className="font-medium text-primary-500">R$ 45,00</span></div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50">Voltar</button>
                <button className="flex-1 bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700">Publicar Carona</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
