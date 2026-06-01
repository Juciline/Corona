import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 font-display mb-8">Termos de Uso</h1>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
          <p><em>Última atualização: maio de 2026</em></p>

          <h2 className="text-xl font-semibold text-gray-900">1. Aceitação dos Termos</h2>
          <p>Ao utilizar o CaronaShare, você concorda com estes Termos de Uso. Se não concordar, não utilize a plataforma.</p>

          <h2 className="text-xl font-semibold text-gray-900">2. Descrição do Serviço</h2>
          <p>O CaronaShare é uma plataforma que conecta motoristas e passageiros para compartilhamento de viagens. Não somos uma empresa de transporte — facilitamos a conexão entre usuários.</p>

          <h2 className="text-xl font-semibold text-gray-900">3. Cadastro</h2>
          <p>Para utilizar a plataforma, você deve fornecer informações verdadeiras e manter seu cadastro atualizado. Motoristas devem possuir CNH válida e documento do veículo.</p>

          <h2 className="text-xl font-semibold text-gray-900">4. Pagamentos</h2>
          <p>Os pagamentos são processados via Stripe. O CaronaShare cobra uma taxa de 10% sobre o valor de cada viagem. Reembolsos seguem a política de cancelamento.</p>

          <h2 className="text-xl font-semibold text-gray-900">5. Responsabilidades</h2>
          <p>Cada usuário é responsável por suas ações na plataforma. O CaronaShare não se responsabiliza por eventos durante as viagens.</p>

          <h2 className="text-xl font-semibold text-gray-900">6. Cancelamento</h2>
          <p>Viagens podem ser canceladas pelo motorista até 2 horas antes da partida. Passageiros podem cancelar solicitações pendentes a qualquer momento.</p>

          <h2 className="text-xl font-semibold text-gray-900">7. Contato</h2>
          <p>Dúvidas? Entre em contato via suporte@caronashare.com</p>
        </div>
      </div>
      <Footer />
    </>
  )
}
