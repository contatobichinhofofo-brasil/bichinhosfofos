import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça o Bichinhos Fofos, um portal sobre pets, gatos, cachorros, filhotes e raças.",
};

export default function Sobre() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Sobre o Bichinhos Fofos
          </h1>

          <p className="text-lg md:text-xl max-w-2xl">
            Um portal criado para quem ama pets e quer aprender mais sobre gatos,
            cachorros, filhotes, raças e cuidados do dia a dia.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 space-y-6">
          <p>
            O Bichinhos Fofos nasceu com o objetivo de compartilhar informações
            úteis, simples e confiáveis sobre o universo dos animais de estimação.
          </p>

          <p>
            Aqui você encontrará conteúdos sobre gatos, cachorros, filhotes,
            raças, comportamento, alimentação, saúde, curiosidades e dicas para
            melhorar a convivência com seu pet.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            Nossa missão
          </h2>

          <p>
            Nossa missão é ajudar tutores e amantes de animais a encontrarem
            informações práticas para cuidar melhor dos seus bichinhos, sempre
            com carinho, responsabilidade e respeito ao bem-estar animal.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            O que você encontra aqui
          </h2>

          <p>
            Publicamos conteúdos educativos sobre cuidados básicos, raças de
            pets, comportamento animal, alimentação, curiosidades e temas
            importantes para quem deseja oferecer mais qualidade de vida aos seus
            animais.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            Aviso importante
          </h2>

          <p>
            Os conteúdos do Bichinhos Fofos têm finalidade informativa e não
            substituem a orientação de um médico veterinário. Em caso de dúvidas
            sobre saúde, alimentação ou comportamento do seu pet, consulte sempre
            um profissional qualificado.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            Nosso compromisso
          </h2>

          <p>
            Buscamos produzir conteúdos claros, acessíveis e úteis para todos os
            leitores, mantendo o respeito pelos animais e incentivando a posse
            responsável.
          </p>
        </div>
      </section>
    </main>
  );
}