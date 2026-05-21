'use client'

import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import StarRating from '@/components/StarRating'
import RideCard from '@/components/RideCard'

const mockProfile = {
  id: 'd1',
  name: 'Maria A.',
  initials: 'MA',
  bio: 'Motorista experiente, adoro viajar e conhecer gente nova. Carro sempre limpo e com ar condicionado.',
  rating: 4.9,
  totalReviews: 127,
  totalRides: 340,
  totalTrips: 89,
  isVerified: true,
  memberSince: 'Março 2024',
}

const mockReviews = [
  { id: '1', author: 'João S.', rating: 5, comment: 'Ótima viagem! Maria é muito cuidadosa no volante.', date: '20 Mai 2026' },
  { id: '2', author: 'Ana L.', rating: 5, comment: 'Carro limpo, pontual, super recomendo!', date: '18 Mai 2026' },
  { id: '3', author: 'Pedro M.', rating: 4, comment: 'Boa viagem, só um pouco atrasada.', date: '15 Mai 2026' },
]

export default function ProfilePage() {
  const params = useParams()

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border text-center">
              <div className="w-24 h-24 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center font-bold text-3xl mx-auto mb-4">
                {mockProfile.initials}
              </div>
              <h1 className="text-2xl font-bold text-gray-900 font-display">{mockProfile.name}</h1>
              <div className="flex items-center justify-center gap-1 mt-2">
                <StarRating rating={mockProfile.rating} />
                <span className="text-gray-600">{mockProfile.rating} ({mockProfile.totalReviews})</span>
              </div>
              {mockProfile.isVerified && (
                <span className="inline-flex items-center gap-1 mt-3 px-3 py-1 bg-primary-50 text-primary-500 rounded-full text-sm font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  Verificado
                </span>
              )}
              <p className="text-gray-500 text-sm mt-4">Membro desde {mockProfile.memberSince}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h3 className="font-semibold text-gray-900 mb-4 font-display">Estatísticas</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-primary-50 rounded-xl">
                  <p className="text-2xl font-bold text-primary-500 font-mono">{mockProfile.totalRides}</p>
                  <p className="text-xs text-gray-500">Como motorista</p>
                </div>
                <div className="text-center p-3 bg-secondary-50 rounded-xl">
                  <p className="text-2xl font-bold text-secondary-600 font-mono">{mockProfile.totalTrips}</p>
                  <p className="text-xs text-gray-500">Como passageiro</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h3 className="font-semibold text-gray-900 mb-3 font-display">Sobre</h3>
              <p className="text-gray-600 text-sm">{mockProfile.bio}</p>
            </div>
          </div>

          {/* Reviews */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h2 className="text-xl font-semibold font-display mb-6">Avaliações ({mockProfile.totalReviews})</h2>
              <div className="space-y-4">
                {mockReviews.map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                          {review.author.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-medium text-gray-900">{review.author}</span>
                      </div>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                    <p className="text-gray-600 text-sm mt-2">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
