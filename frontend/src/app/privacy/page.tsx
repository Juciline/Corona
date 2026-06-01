import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 font-display mb-8">Política de Privacidade</h1>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
          <p><em>Última atualização: maio de 2026</em></p>

          <h2 className="text-xl font-semibold text-gray-900">1. Dados Coletados</h2>
          <p>Coletamos: nome, e-mail, telefone, CPF, foto de perfil, dados do veículo (motoristas) e CNH (motoristas).</p>

          <h2 className="text-xl font-semibold text-gray-900">2. Uso dos Dados</h2>
          <p>Seus dados são usados para: conectar motoristas e passageiros, processar pagamentos, enviar notificações sobre viagens e melhorar a plataforma.</p>

          <h2 className="text-xl font-semibold text-gray-900">3. Compartilhamento</h2>
          <p>Compartilhamos dados com: Stripe (pagamentos), provedores de e-mail e autoridades legais quando exigido por lei.</p>

          <h2 className="text-xl font-semibold text-gray-900">4. Segurança</h2>
          <p>Utilizamos criptografia, senhas hasheadas com bcrypt e conexões HTTPS para proteger seus dados.</p>

          <h2 className="text-xl font-semibold text-gray-900">5. Seus Direitos (LGPD)</h2>
          <p>Você pode: acessar seus dados, corrigir informações, solicitar exclusão da conta e revogar consentimentos.</p>

          <h2 className="text-xl font-semibold text-gray-900">6. Cookies</h2>
          <p>Utilizamos cookies essenciais para autenticação e funcionalidade da plataforma.</p>

          <h2 className="text-xl font-semibold text-gray-900">7. Contato</h2>
          <p>Para exercer seus direitos ou tirar dúvidas: privacidade@caronashare.com</p>
        </div>
      </div>
      <Footer />
    </>
  )
}
