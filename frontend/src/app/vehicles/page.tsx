'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'

const mockVehicles = [
  { id: 'v1', brand: 'Toyota', model: 'Corolla', year: 2023, color: 'Prata', plate: 'ABC1D23', capacity: 4, isActive: true },
  { id: 'v2', brand: 'Honda', model: 'Civic', year: 2022, color: 'Preto', plate: 'XYZ9K88', capacity: 4, isActive: true },
]

export default function VehiclesPage() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ brand: '', model: '', year: '', color: '', plate: '', capacity: '' })

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-display">Meus Veículos</h1>
            <p className="text-gray-500 mt-1">Gerencie os veículos das suas caronas</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-700"
          >
            + Novo Veículo
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-sm p-6 border mb-6">
            <h2 className="text-lg font-semibold font-display mb-4">Cadastrar Veículo</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Marca</label>
                <input type="text" placeholder="Toyota" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
                <input type="text" placeholder="Corolla" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ano</label>
                <input type="number" placeholder="2023" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cor</label>
                <input type="text" placeholder="Prata" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Placa</label>
                <input type="text" placeholder="ABC1D23" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Capacidade</label>
                <select className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500">
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} passageiros</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-50">Cancelar</button>
              <button className="flex-1 bg-primary-500 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700">Salvar</button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {mockVehicles.map((v) => (
            <div key={v.id} className="bg-white rounded-xl shadow-sm p-5 border flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-8 5h4m4.5-3.5L17 12h-1.5M5 12H3m2.5 0l1.5-3.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{v.brand} {v.model}</p>
                  <p className="text-sm text-gray-500">{v.color} • {v.year} • {v.plate} • {v.capacity} lugares</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${v.isActive ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {v.isActive ? 'Ativo' : 'Inativo'}
                </span>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
