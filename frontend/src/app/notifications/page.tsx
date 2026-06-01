'use client'

import { useState, useEffect, useCallback } from 'react'
import Navbar from '@/components/Navbar'
import { api } from '@/lib/api'
import { useAuthStore, useNotificationStore } from '@/lib/store'

const typeIcons: Record<string, { icon: string; color: string }> = {
  RIDE_REQUEST: { icon: '🚗', color: 'bg-blue-50 text-blue-600' },
  REQUEST_ACCEPTED: { icon: '✅', color: 'bg-green-50 text-green-600' },
  REQUEST_REJECTED: { icon: '❌', color: 'bg-red-50 text-red-600' },
  RIDE_CANCELLED: { icon: '🚫', color: 'bg-red-50 text-red-600' },
  RIDE_REMINDER: { icon: '⏰', color: 'bg-yellow-50 text-yellow-600' },
  PAYMENT_RECEIVED: { icon: '💰', color: 'bg-green-50 text-green-600' },
  REVIEW_RECEIVED: { icon: '⭐', color: 'bg-secondary-50 text-secondary-600' },
  DOCUMENT_STATUS: { icon: '📄', color: 'bg-gray-50 text-gray-600' },
  SYSTEM: { icon: '🔔', color: 'bg-gray-50 text-gray-600' },
}

export default function NotificationsPage() {
  const { token } = useAuthStore()
  const { setUnreadCount } = useNotificationStore()
  const [notifications, setNotifications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const loadNotifications = useCallback(async () => {
    if (!token) return
    try {
      const data = await api.notifications.list(token) as any[]
      setNotifications(data)
      setUnreadCount(data.filter((n: any) => !n.read).length)
    } catch {} finally {
      setLoading(false)
    }
  }, [token, setUnreadCount])

  useEffect(() => {
    loadNotifications()
  }, [loadNotifications])

  const markAsRead = async (id: string) => {
    if (!token) return
    try {
      await api.notifications.markAsRead(token, id)
      setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
      setUnreadCount(notifications.filter(n => !n.read).length - 1)
    } catch {}
  }

  const markAllAsRead = async () => {
    if (!token) return
    try {
      await api.notifications.markAllAsRead(token)
      setNotifications(notifications.map(n => ({ ...n, read: true })))
      setUnreadCount(0)
    } catch {}
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-display">Notificações</h1>
            <p className="text-gray-500 mt-1">{unreadCount} não lidas</p>
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllAsRead} className="text-primary-500 font-medium text-sm hover:underline">
              Marcar todas como lidas
            </button>
          )}
        </div>

        {loading ? (
          <div className="space-y-2">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white rounded-xl p-4 border animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-2/3 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map((n: any) => {
              const { icon, color } = typeIcons[n.type] || typeIcons.SYSTEM
              return (
                <div
                  key={n.id}
                  onClick={() => markAsRead(n.id)}
                  className={`bg-white rounded-xl p-4 border cursor-pointer transition-all hover:shadow-sm ${!n.read ? 'border-l-4 border-l-primary-500' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-lg flex-shrink-0`}>
                      {icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-medium ${!n.read ? 'text-gray-900' : 'text-gray-600'}`}>{n.title}</h3>
                        <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                          {new Date(n.createdAt).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      <p className={`text-sm mt-0.5 ${!n.read ? 'text-gray-700' : 'text-gray-400'}`}>{n.message}</p>
                    </div>
                    {!n.read && (
                      <div className="w-2.5 h-2.5 rounded-full bg-primary-500 flex-shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {!loading && notifications.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            </div>
            <p className="text-gray-500">Nenhuma notificação</p>
          </div>
        )}
      </div>
    </>
  )
}
