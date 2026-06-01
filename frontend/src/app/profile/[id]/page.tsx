'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import StarRating from '@/components/StarRating'
import { api } from '@/lib/api'

export default function ProfilePage() {
  const params = useParams()
  const [profile, setProfile] = useState<any>(null)
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!params.id) return
    const id = params.id as string
    Promise.all([
      api.users.getById(id),
      api.reviews.getByUser(id).catch(() => []),
    ]).then(([user, reviewsData]: [any, any]) => {
      setProfile(user)
      setReviews(reviewsData)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [params.id])

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm p-6 border">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4" />
                <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto" />
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm p-6 border">
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
                <div className="h-20 bg-gray-200 rounded" />
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  if (!profile) {
    return (
      <>
        <Navbar />
        <div className="text-center py-16 text-gray-500">Usuário não encontrado</div>
      </>
    )
  }

  const initials = profile.name?.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase() || '??'

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border text-center">
              <div className="w-24 h-24 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center font-bold text-3xl mx-auto mb-4">
                {initials}
              </div>
              <h1 className="text-2xl font-bold text-gray-900 font-display">{profile.name}</h1>
              <div className="flex items-center justify-center gap-1 mt-2">
                <StarRating rating={profile.averageRating || 0} />
                <span className="text-gray-600">{profile.averageRating?.toFixed(1)} ({profile.totalReviews})</span>
              </div>
              {profile.isVerified && (
                <span className="inline-flex items-center gap-1 mt-3 px-3 py-1 bg-primary-50 text-primary-500 rounded-full text-sm font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  Verificado
                </span>
              )}
              <p className="text-gray-500 text-sm mt-4">Membro desde {new Date(profile.createdAt).toLocaleDateString('pt-BR', { year: 'numeric', month: 'long' })}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h3 className="font-semibold text-gray-900 mb-4 font-display">Estatísticas</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-primary-50 rounded-xl">
                  <p className="text-2xl font-bold text-primary-500 font-mono">{profile.totalRides}</p>
                  <p className="text-xs text-gray-500">Como motorista</p>
                </div>
                <div className="text-center p-3 bg-secondary-50 rounded-xl">
                  <p className="text-2xl font-bold text-secondary-600 font-mono">{profile.totalTrips}</p>
                  <p className="text-xs text-gray-500">Como passageiro</p>
                </div>
              </div>
            </div>

            {profile.bio && (
              <div className="bg-white rounded-2xl shadow-sm p-6 border">
                <h3 className="font-semibold text-gray-900 mb-3 font-display">Sobre</h3>
                <p className="text-gray-600 text-sm">{profile.bio}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border">
              <h2 className="text-xl font-semibold font-display mb-6">Avaliações ({reviews.length})</h2>
              {reviews.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Nenhuma avaliação ainda</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review: any) => (
                    <div key={review.id} className="border-b pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                            {review.author?.name?.split(' ').map((n: string) => n[0]).join('') || '??'}
                          </div>
                          <span className="font-medium text-gray-900">{review.author?.name}</span>
                        </div>
                        <span className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString('pt-BR')}</span>
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                      {review.comment && <p className="text-gray-600 text-sm mt-2">{review.comment}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
