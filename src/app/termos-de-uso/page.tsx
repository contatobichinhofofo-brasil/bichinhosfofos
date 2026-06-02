import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso do site Bichinhos Fofos.",
};

export default function TermosDeUso() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Topo */}
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Termos de Uso
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Regras e condições para utilização do portal Bichinhos Fofos.
          </p>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 space-y-6">

          <p>
            Ao acessar e utilizar o site Bichinhos Fofos, você concorda com
            estes Termos de Uso. Caso não concorde com qualquer parte destes
            termos, recomendamos que não utilize nosso conteúdo.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">1. Aceitação dos Termos</h2>
          <p>
            O acesso ao site implica na aceitação integral destes Termos de Uso
            e da nossa Política de Privacidade.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">2. Finalidade do Site</h2>
          <p>
            O Bichinhos Fofos é um portal informativo dedicado a conteúdos
            sobre pets, incluindo gatos, cachorros, filhotes, raças,
            alimentação, saúde, comportamento e curiosidades.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">3. Uso Permitido</h2>
          <p>
            O usuário deve utilizar o site de forma ética, responsável e
            em conformidade com a legislação vigente, abstendo-se de atividades
            que possam prejudicar o funcionamento da plataforma ou terceiros.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">4. Propriedade Intelectual</h2>
          <p>
            Todo o conteúdo do site, incluindo textos, imagens, logotipos e
            gráficos, é protegido por leis de propriedade intelectual e não
            pode ser reproduzido sem autorização.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">5. Limitação de Responsabilidade</h2>
          <p>
            Embora nos esforcemos para manter as informações atualizadas e
            corretas, não garantimos que todo o conteúdo esteja livre de erros
            ou desatualizações. O uso das informações é de inteira responsabilidade
            do usuário.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">6. Links Externos</h2>
          <p>
            O site pode conter links para páginas de terceiros. Não nos
            responsabilizamos pelo conteúdo ou políticas de sites externos.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">7. Publicidade e AdSense</h2>
          <p>
            O Bichinhos Fofos pode exibir anúncios, incluindo Google AdSense.
            A exibição destes anúncios não implica recomendação ou
            responsabilidade sobre produtos ou serviços anunciados.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">8. Alterações dos Termos</h2>
          <p>
            Reservamo-nos o direito de modificar estes Termos de Uso a qualquer
            momento sem aviso prévio. Recomendamos a revisão periódica desta
            página.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">9. Legislação Aplicável</h2>
          <p>
            Estes Termos de Uso são regidos pela legislação brasileira vigente.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">10. Contato</h2>
          <p>
            Em caso de dúvidas sobre estes Termos de Uso, utilize nossa página
            de contato.
          </p>

        </div>
      </section>
    </main>
  );
}