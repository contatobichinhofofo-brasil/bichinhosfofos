import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Isenção de responsabilidade do site Bichinhos Fofos.",
};

export default function Disclaimer() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Topo */}
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Disclaimer / Isenção de Responsabilidade
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Informações e conteúdos do site Bichinhos Fofos.
          </p>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 space-y-6">
          
          <p>
            Todo o conteúdo do Bichinhos Fofos é fornecido apenas para fins
            informativos. Embora nos esforcemos para manter as informações
            corretas e atualizadas, não garantimos a precisão, integridade ou
            aplicabilidade dos conteúdos.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            1. Informações gerais
          </h2>
          <p>
            Os artigos sobre gatos, cachorros, filhotes, raças, saúde e
            alimentação são baseados em pesquisas e experiência geral, mas não
            substituem orientação profissional veterinária.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            2. Limitação de responsabilidade
          </h2>
          <p>
            O Bichinhos Fofos não se responsabiliza por quaisquer danos,
            prejuízos ou consequências decorrentes da utilização das informações
            presentes no site, incluindo tratamentos, alimentação ou cuidados
            com animais.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            3. Links externos
          </h2>
          <p>
            O site pode conter links para sites de terceiros. Não nos responsabilizamos
            pelo conteúdo, política de privacidade ou práticas desses sites externos.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            4. Publicidade e AdSense
          </h2>
          <p>
            Alguns conteúdos podem ser monetizados com anúncios, incluindo Google
            AdSense. A exibição desses anúncios não implica recomendação ou
            responsabilidade sobre produtos ou serviços anunciados.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            5. Alterações
          </h2>
          <p>
            O conteúdo do site e este Disclaimer podem ser alterados a qualquer
            momento sem aviso prévio. Recomendamos consultar esta página
            periodicamente.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            6. Contato
          </h2>
          <p>
            Dúvidas sobre este Disclaimer podem ser enviadas através da página
            de contato do Bichinhos Fofos.
          </p>
        </div>
      </section>
    </main>
  );
}