import Navbar from '@/components/Navbar'
import HowItWorks from '@/components/HowItWorks'
import Footer from '@/components/Footer'

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 font-display text-center mb-4">
          Como funciona o CaronaShare
        </h1>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
          Viajar nunca foi tão fácil. Encontre caronas ou ofereça vagas em poucos passos.
        </p>

        <HowItWorks />

        <div className="mt-16 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-display mb-4">Para passageiros</h2>
            <div className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Busque sua viagem</h3>
                  <p className="text-gray-600">Informe origem, destino e data. Veja todas as caronas disponíveis com preços e avaliações.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Solicite uma vaga</h3>
                  <p className="text-gray-600">Escolha a carona ideal e solicite uma vaga. O motorista receberá sua notificação.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Pague e viaje</h3>
                  <p className="text-gray-600">Após aceita a solicitação, efetue o pagamento seguro pela plataforma e aproveite a viagem.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-display mb-4">Para motoristas</h2>
            <div className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-secondary-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Cadastre sua carona</h3>
                  <p className="text-gray-600">Informe rota, horário, veículo e preço por passageiro. Caronas recorrentes são geradas automaticamente.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-secondary-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Gerencie solicitações</h3>
                  <p className="text-gray-600">Receba notificações de novas solicitações. Aceite ou rejeite passageiros com um toque.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-secondary-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Receba o pagamento</h3>
                  <p className="text-gray-600">O pagamento é processado automaticamente após a conclusão da viagem, menos a taxa de 10% da plataforma.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 font-display mb-4">Segurança</h2>
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Verificação de CNH para motoristas
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Avaliações bidirecionais após cada viagem
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Pagamento seguro via Stripe
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Acompanhamento em tempo real da rota
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  )
}
