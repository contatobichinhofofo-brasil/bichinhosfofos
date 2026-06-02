import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale conosco através do site Bichinhos Fofos.",
};

export default function Contato() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Topo */}
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contato
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Entre em contato com a equipe do Bichinhos Fofos.
          </p>
        </div>
      </section>

      {/* Formulário */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 space-y-6">

          <p>
            Use o formulário abaixo para enviar dúvidas, sugestões ou mensagens
            sobre conteúdos do Bichinhos Fofos.
          </p>

          <form className="space-y-6">
            <div>
              <label className="block mb-2 font-semibold" htmlFor="nome">
                Nome
              </label>
              <input
                type="text"
                id="nome"
                name="nome"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Seu nome"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold" htmlFor="email">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold" htmlFor="mensagem">
                Mensagem
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows={6}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Escreva sua mensagem"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Enviar
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-4">
            Respondemos o mais breve possível. Todos os dados enviados são tratados de acordo com nossa Política de Privacidade.
          </p>

        </div>
      </section>
    </main>
  );
}