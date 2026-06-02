export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-r from-orange-400 to-pink-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">
            Bichinhos Fofos 🐱🐶
          </h1>

          <p className="text-xl max-w-2xl">
            Descubra tudo sobre gatos, cachorros, filhotes,
            raças, alimentação, saúde e curiosidades dos
            animais mais fofos do mundo.
          </p>
        </div>
      </section>

      {/* Categorias */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">
          Categorias Populares
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-bold mb-2">
              🐱 Gatos
            </h3>

            <p>
              Conheça as melhores raças, cuidados,
              curiosidades e dicas para felinos.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-bold mb-2">
              🐶 Cachorros
            </h3>

            <p>
              Guias completos sobre raças,
              alimentação e comportamento.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-bold mb-2">
              🍼 Filhotes
            </h3>

            <p>
              Aprenda tudo sobre os primeiros
              meses de vida dos pets.
            </p>
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold mb-8">
          Artigos em Destaque
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <article className="bg-white rounded-2xl shadow overflow-hidden">
            <div className="h-48 bg-orange-200"></div>

            <div className="p-5">
              <h3 className="font-bold text-xl mb-2">
                10 Raças de Gatos Mais Carinhosas
              </h3>

              <p>
                Descubra quais felinos adoram companhia
                e carinho dos tutores.
              </p>
            </div>
          </article>

          <article className="bg-white rounded-2xl shadow overflow-hidden">
            <div className="h-48 bg-blue-200"></div>

            <div className="p-5">
              <h3 className="font-bold text-xl mb-2">
                Como Cuidar de um Filhote
              </h3>

              <p>
                Dicas essenciais para os primeiros
                meses do seu pet.
              </p>
            </div>
          </article>

          <article className="bg-white rounded-2xl shadow overflow-hidden">
            <div className="h-48 bg-green-200"></div>

            <div className="p-5">
              <h3 className="font-bold text-xl mb-2">
                Melhores Rações em 2026
              </h3>

              <p>
                Comparativo das principais opções
                disponíveis no mercado.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}