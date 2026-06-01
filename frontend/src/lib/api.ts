const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

interface FetchOptions extends RequestInit {
  token?: string
}

async function fetchApi<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { token, ...fetchOptions } = options

  const headers: Record<string, string> = {
    ...((options.headers as Record<string, string>) || {}),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const isFormData = fetchOptions.body instanceof FormData
  if (!isFormData) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Erro desconhecido' }))
    throw new Error(error.message || `HTTP ${response.status}`)
  }

  return response.json()
}

export const api = {
  auth: {
    register: (data: any) => fetchApi('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (data: any) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    refresh: (refreshToken: string) => fetchApi('/auth/refresh', { method: 'POST', body: JSON.stringify({ refreshToken }) }),
    forgotPassword: (email: string) => fetchApi('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
    resetPassword: (token: string, password: string) => fetchApi('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) }),
  },
  users: {
    getMe: (token: string) => fetchApi('/users/me', { token }),
    update: (token: string, data: any) => fetchApi('/users/me', { method: 'PATCH', token, body: JSON.stringify(data) }),
    getById: (id: string) => fetchApi(`/users/${id}`),
    getMyTrips: (token: string) => fetchApi('/users/me/trips', { token }),
    uploadDocument: (token: string, formData: FormData) =>
      fetchApi('/users/me/document', { method: 'POST', token, body: formData }),
  },
  vehicles: {
    list: (token: string) => fetchApi('/vehicles', { token }),
    create: (token: string, data: any) => fetchApi('/vehicles', { method: 'POST', token, body: JSON.stringify(data) }),
  },
  rides: {
    list: (params?: Record<string, string>) => {
      const query = params ? `?${new URLSearchParams(params)}` : ''
      return fetchApi(`/rides${query}`)
    },
    getById: (id: string) => fetchApi(`/rides/${id}`),
    create: (token: string, data: any) => fetchApi('/rides', { method: 'POST', token, body: JSON.stringify(data) }),
    cancel: (token: string, id: string, reason: string) =>
      fetchApi(`/rides/${id}/cancel`, { method: 'POST', token, body: JSON.stringify({ reason }) }),
    start: (token: string, id: string) => fetchApi(`/rides/${id}/start`, { method: 'POST', token }),
    complete: (token: string, id: string) => fetchApi(`/rides/${id}/complete`, { method: 'POST', token }),
    getMine: (token: string) => fetchApi('/rides/mine', { token }),
    getRequests: (token: string, id: string) => fetchApi(`/rides/${id}/requests`, { token }),
    request: (token: string, id: string, data: any) =>
      fetchApi(`/rides/${id}/requests`, { method: 'POST', token, body: JSON.stringify(data) }),
    acceptRequest: (token: string, rideId: string, requestId: string) =>
      fetchApi(`/rides/${rideId}/requests/${requestId}/accept`, { method: 'POST', token }),
    rejectRequest: (token: string, rideId: string, requestId: string, reason?: string) =>
      fetchApi(`/rides/${rideId}/requests/${requestId}/reject`, { method: 'POST', token, body: JSON.stringify({ reason }) }),
  },
  matching: {
    search: (data: any) => fetchApi('/matching/search', { method: 'POST', body: JSON.stringify(data) }),
  },
  payments: {
    createIntent: (token: string, rideRequestId: string) =>
      fetchApi(`/payments/${rideRequestId}/create-intent`, { method: 'POST', token }),
  },
  reviews: {
    create: (token: string, rideId: string, data: any) =>
      fetchApi(`/rides/${rideId}/reviews`, { method: 'POST', token, body: JSON.stringify(data) }),
    getByUser: (userId: string) => fetchApi(`/users/${userId}/reviews`),
  },
  notifications: {
    list: (token: string, unreadOnly?: boolean) =>
      fetchApi(`/notifications${unreadOnly ? '?unreadOnly=true' : ''}`, { token }),
    markAsRead: (token: string, id: string) =>
      fetchApi(`/notifications/${id}/read`, { method: 'POST', token }),
    markAllAsRead: (token: string) =>
      fetchApi('/notifications/read-all', { method: 'POST', token }),
  },
}
