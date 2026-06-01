import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function LGPDPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 font-display mb-8">LGPD - Lei Geral de Proteção de Dados</h1>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
          <p>O CaronaShare está em conformidade com a Lei nº 13.709/2018 (LGPD).</p>

          <h2 className="text-xl font-semibold text-gray-900">Controlador dos Dados</h2>
          <p>O CaronaShare é o controlador dos dados pessoais coletados na plataforma.</p>

          <h2 className="text-xl font-semibold text-gray-900">Base Legal para Tratamento</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Execução de contrato (prestação do serviço de carona)</li>
            <li>Consentimento (dados opcionais como bio e foto)</li>
            <li>Legítimo interesse (melhoria da plataforma)</li>
            <li>Obrigação legal (dados fiscais)</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900">Seus Direitos</h2>
          <p>Conforme a LGPD, você tem direito a:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Confirmação da existência de tratamento</li>
            <li>Acesso aos seus dados</li>
            <li>Correção de dados incompletos ou desatualizados</li>
            <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
            <li>Portabilidade dos dados</li>
            <li>Eliminação dos dados tratados com consentimento</li>
            <li>Informação sobre compartilhamento de dados</li>
            <li>Revogação do consentimento</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900">Retenção de Dados</h2>
          <p>Seus dados são mantidos enquanto sua conta estiver ativa. Após exclusão, dados são removidos em até 30 dias, exceto quando retenção legal é obrigatória.</p>

          <h2 className="text-xl font-semibold text-gray-900">Contato do DPO</h2>
          <p>Para exercer seus direitos: dpo@caronashare.com</p>
        </div>
      </div>
      <Footer />
    </>
  )
}
