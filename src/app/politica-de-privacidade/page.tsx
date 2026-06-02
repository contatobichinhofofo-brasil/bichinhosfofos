import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de Privacidade do site Bichinhos Fofos.",
};

export default function PoliticaDePrivacidade() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Política de Privacidade
          </h1>

          <p className="text-lg md:text-xl max-w-2xl">
            Entenda como o Bichinhos Fofos coleta, utiliza e protege as
            informações dos visitantes.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 space-y-6">
          <p>
            A sua privacidade é importante para nós. Esta Política de
            Privacidade explica como o site Bichinhos Fofos coleta, utiliza e
            protege as informações dos visitantes.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            1. Informações que coletamos
          </h2>

          <p>
            Podemos coletar informações fornecidas voluntariamente pelos
            usuários, como nome, e-mail ou mensagens enviadas por formulários de
            contato. Também podemos coletar dados de navegação, como páginas
            acessadas, tempo de visita, tipo de dispositivo e navegador.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            2. Uso das informações
          </h2>

          <p>
            As informações coletadas podem ser utilizadas para melhorar a
            experiência do usuário, responder mensagens, analisar o desempenho do
            site, produzir conteúdos mais relevantes e manter a segurança da
            plataforma.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            3. Cookies
          </h2>

          <p>
            O Bichinhos Fofos pode utilizar cookies para melhorar a navegação,
            personalizar conteúdo, analisar estatísticas de acesso e exibir
            anúncios relevantes.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            4. Google AdSense e publicidade
          </h2>

          <p>
            Nosso site pode exibir anúncios fornecidos por redes de publicidade,
            como o Google AdSense. Essas empresas podem utilizar cookies para
            exibir anúncios personalizados com base nas visitas anteriores do
            usuário a este e a outros sites.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            5. Links de terceiros
          </h2>

          <p>
            O site pode conter links para páginas externas. O Bichinhos Fofos
            não se responsabiliza pelas práticas de privacidade, conteúdos ou
            políticas de sites de terceiros.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            6. Proteção dos dados
          </h2>

          <p>
            Adotamos medidas razoáveis para proteger as informações dos usuários.
            No entanto, nenhum método de transmissão ou armazenamento na internet
            é totalmente seguro.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            7. Alterações nesta política
          </h2>

          <p>
            Esta Política de Privacidade pode ser atualizada a qualquer momento.
            Recomendamos que os usuários revisem esta página periodicamente.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            8. Contato
          </h2>

          <p>
            Em caso de dúvidas sobre esta Política de Privacidade, entre em
            contato conosco através da página de contato do Bichinhos Fofos.
          </p>
        </div>
      </section>
    </main>
  );
}