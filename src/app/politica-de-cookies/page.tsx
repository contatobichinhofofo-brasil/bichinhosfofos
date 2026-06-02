import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Política de Cookies do site Bichinhos Fofos.",
};

export default function PoliticaDeCookies() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Topo */}
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Política de Cookies
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Saiba como o Bichinhos Fofos utiliza cookies para melhorar sua experiência.
          </p>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 space-y-6">

          <p>
            Utilizamos cookies e tecnologias similares para melhorar a navegação,
            personalizar conteúdos e anúncios, fornecer funcionalidades de redes sociais
            e analisar o tráfego do site.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">1. O que são cookies</h2>
          <p>
            Cookies são pequenos arquivos de texto armazenados no seu dispositivo
            que permitem reconhecer suas preferências e melhorar sua experiência
            em visitas futuras.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">2. Cookies que utilizamos</h2>
          <p>
            - Cookies essenciais: necessários para o funcionamento do site.<br/>
            - Cookies de desempenho: ajudam a analisar como os visitantes utilizam o site.<br/>
            - Cookies de funcionalidade: lembram suas preferências e configurações.<br/>
            - Cookies de publicidade: exibem anúncios personalizados, incluindo Google AdSense.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">3. Consentimento</h2>
          <p>
            Ao continuar navegando no site, você concorda com a utilização de cookies
            conforme descrito nesta política. Você pode alterar as configurações de cookies
            no seu navegador a qualquer momento.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">4. Links de terceiros</h2>
          <p>
            Nosso site pode conter links para sites externos. Não somos responsáveis pelas
            práticas de cookies desses sites.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">5. Alterações</h2>
          <p>
            Esta Política de Cookies pode ser atualizada periodicamente. Recomendamos consultar
            esta página regularmente.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">6. Contato</h2>
          <p>
            Dúvidas sobre esta Política de Cookies podem ser enviadas através da
            página de contato do Bichinhos Fofos.
          </p>

        </div>
      </section>
    </main>
  );
}