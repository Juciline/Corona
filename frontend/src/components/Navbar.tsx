'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuthStore } from '@/lib/store'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuthStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const loggedIn = mounted && isAuthenticated()

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-8 5h4m4.5-3.5L17 12h-1.5M5 12H3m2.5 0l1.5-3.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-primary-500 font-display">CaronaShare</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/search" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">
              Buscar
            </Link>
            <Link href="/offer" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">
              Oferecer
            </Link>
            {loggedIn && (
              <>
                <Link href="/dashboard" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">
                  Painel
                </Link>
                <Link href="/vehicles" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">
                  Veículos
                </Link>
                <Link href="/notifications" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">
                  Notificações
                </Link>
              </>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {loggedIn ? (
              <>
                <Link href={`/profile/${user?.id}`} className="text-gray-600 hover:text-primary-500 font-medium px-4 py-2">
                  {user?.name}
                </Link>
                <button onClick={logout} className="text-gray-600 hover:text-red-500 font-medium px-4 py-2">
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-600 hover:text-primary-500 font-medium px-4 py-2">
                  Entrar
                </Link>
                <Link href="/register" className="bg-primary-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  Cadastrar
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-3">
              <Link href="/search" className="text-gray-600 hover:text-primary-500 font-medium py-2">Buscar</Link>
              <Link href="/offer" className="text-gray-600 hover:text-primary-500 font-medium py-2">Oferecer</Link>
              {loggedIn ? (
                <>
                  <Link href="/dashboard" className="text-gray-600 hover:text-primary-500 font-medium py-2">Painel</Link>
                  <Link href="/vehicles" className="text-gray-600 hover:text-primary-500 font-medium py-2">Veículos</Link>
                  <Link href="/notifications" className="text-gray-600 hover:text-primary-500 font-medium py-2">Notificações</Link>
                  <Link href={`/profile/${user?.id}`} className="text-gray-600 hover:text-primary-500 font-medium py-2">Perfil</Link>
                  <button onClick={logout} className="text-left text-red-500 font-medium py-2">Sair</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-600 hover:text-primary-500 font-medium py-2">Entrar</Link>
                  <Link href="/register" className="text-gray-600 hover:text-primary-500 font-medium py-2">Cadastrar</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
