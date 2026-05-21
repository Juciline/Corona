'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Hero() {
  const router = useRouter()
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (origin) params.set('origin', origin)
    if (destination) params.set('destination', destination)
    if (date) params.set('date', date)
    router.push(`/search?${params.toString()}`)
  }

  return (
    <section className="relative bg-gradient-to-br from-primary-500 to-primary-700 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-secondary-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6 font-display">
              Viaje junto,<br />
              <span className="text-secondary-300">gaste menos.</span>
            </h1>
            <p className="text-lg text-green-100 mb-8 max-w-md">
              Encontre caronas seguras e econômicas para qualquer destino.
              Conecte-se com motoristas verificados e viaje com tranquilidade.
            </p>

            {/* Search Box */}
            <form onSubmit={handleSearch} className="bg-white rounded-2xl p-6 shadow-xl">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Saindo de</label>
                  <input
                    type="text"
                    placeholder="Cidade de origem"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-lg text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Indo para</label>
                  <input
                    type="text"
                    placeholder="Cidade de destino"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-lg text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Data</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-lg text-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Passageiros</label>
                  <select className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-lg text-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option>1 pessoa</option>
                    <option>2 pessoas</option>
                    <option>3 pessoas</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                  >
                    Buscar Caronas
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Stats */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-secondary-300 font-mono">12.5K+</p>
                <p className="text-green-100 mt-1">Usuários ativos</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-secondary-300 font-mono">45K+</p>
                <p className="text-green-100 mt-1">Caronas realizadas</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-secondary-300 font-mono">R$2.1M</p>
                <p className="text-green-100 mt-1">Economizados</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-secondary-300 font-mono">4.8</p>
                <p className="text-green-100 mt-1">Avaliação média</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
