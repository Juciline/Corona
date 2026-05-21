import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CaronaShare - Viaje junto, gaste menos',
  description: 'Encontre caronas seguras e econômicas para qualquer destino',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  )
}
