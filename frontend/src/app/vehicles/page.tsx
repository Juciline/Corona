'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import { api } from '@/lib/api'
import { useAuthStore } from '@/lib/store'

export default function VehiclesPage() {
  const { token } = useAuthStore()
  const [vehicles, setVehicles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ brand: '', model: '', year: '', color: '', plate: '', capacity: '4' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!token) return
    api.vehicles.list(token).then((data: any) => setVehicles(data)).catch(() => {}).finally(() => setLoading(false))
  }, [token])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token) return
    setSaving(true)
    setError('')
    try {
      const vehicle = await api.vehicles.create(token, {
        ...formData,
        year: Number(formData.year),
        capacity: Number(formData.capacity),
      })
      setVehicles([...vehicles, vehicle])
      setShowForm(false)
      setFormData({ brand: '', model: '', year: '', color: '', plate: '', capacity: '4' })
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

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
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-6 border mb-6">
            <h2 className="text-lg font-semibold font-display mb-4">Cadastrar Veículo</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Marca</label>
                <input type="text" placeholder="Toyota" value={formData.brand} onChange={e => setFormData({ ...formData, brand: e.target.value })} required className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
                <input type="text" placeholder="Corolla" value={formData.model} onChange={e => setFormData({ ...formData, model: e.target.value })} required className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ano</label>
                <input type="number" placeholder="2023" value={formData.year} onChange={e => setFormData({ ...formData, year: e.target.value })} required className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cor</label>
                <input type="text" placeholder="Prata" value={formData.color} onChange={e => setFormData({ ...formData, color: e.target.value })} required className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Placa</label>
                <input type="text" placeholder="ABC1D23" value={formData.plate} onChange={e => setFormData({ ...formData, plate: e.target.value })} required className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Capacidade</label>
                <select value={formData.capacity} onChange={e => setFormData({ ...formData, capacity: e.target.value })} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500">
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} passageiros</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-50">Cancelar</button>
              <button type="submit" disabled={saving} className="flex-1 bg-primary-500 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50">
                {saving ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="space-y-4">
            {[1,2].map(i => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-5 border animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {vehicles.length === 0 && (
              <div className="text-center py-16 text-gray-500">
                <p>Nenhum veículo cadastrado</p>
                <button onClick={() => setShowForm(true)} className="text-primary-500 font-medium hover:underline mt-2">Cadastrar veículo</button>
              </div>
            )}
            {vehicles.map((v: any) => (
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
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${v.isActive ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {v.isActive ? 'Ativo' : 'Inativo'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
