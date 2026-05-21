'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'

export default function ReviewPage() {
  const params = useParams()
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const target = { id: 'd1', name: 'Maria A.', initials: 'MA', role: 'Motorista' }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <>
        <Navbar />
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 font-display mb-2">Avaliação enviada!</h2>
            <p className="text-gray-500 mb-6">Obrigado por contribuir com a comunidade</p>
            <Link href="/dashboard" className="bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700">
              Voltar ao Painel
            </Link>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 font-display mb-2">Avaliar Viagem</h1>
        <p className="text-gray-500 mb-8">Como foi sua experiência?</p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 border">
          {/* Target */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b">
            <div className="w-14 h-14 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center font-bold text-xl">
              {target.initials}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{target.name}</h3>
              <p className="text-sm text-gray-500">{target.role}</p>
            </div>
          </div>

          {/* Stars */}
          <div className="text-center mb-8">
            <p className="text-sm font-medium text-gray-700 mb-3">Nota</p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <svg
                    className={`w-10 h-10 ${
                      star <= (hoveredRating || rating)
                        ? 'text-secondary-500 fill-current'
                        : 'text-gray-300'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              {rating === 1 ? 'Péssimo' : rating === 2 ? 'Ruim' : rating === 3 ? 'Razoável' : rating === 4 ? 'Bom' : rating === 5 ? 'Excelente' : ''}
            </p>
          </div>

          {/* Comment */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Comentário (opcional)</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Conte como foi a viagem..."
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
              rows={4}
            />
          </div>

          <button
            type="submit"
            disabled={rating === 0}
            className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Enviar Avaliação
          </button>
        </form>
      </div>
    </>
  )
}
