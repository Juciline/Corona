import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-8 5h4m4.5-3.5L17 12h-1.5M5 12H3m2.5 0l1.5-3.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white font-display">CaronaShare</span>
            </div>
            <p className="text-sm">Conectando pessoas, economizando recursos.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Plataforma</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/search" className="hover:text-white">Buscar Carona</Link></li>
              <li><Link href="/offer" className="hover:text-white">Oferecer Carona</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white">Como Funciona</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Segurança</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/verification" className="hover:text-white">Verificação</Link></li>
              <li><Link href="/insurance" className="hover:text-white">Seguro</Link></li>
              <li><Link href="/report" className="hover:text-white">Denúncias</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/terms" className="hover:text-white">Termos de Uso</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacidade</Link></li>
              <li><Link href="/lgpd" className="hover:text-white">LGPD</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
