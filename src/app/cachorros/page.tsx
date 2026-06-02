import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cachorros - Bichinhos Fofos",
  description:
    "Explore subcategorias de Cachorros: Alimentação, Cuidados, Saúde e Comportamento.",
};

export default function Cachorros() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Banner */}
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cachorros</h1>
          <p className="text-lg md:text-xl max-w-3xl">
            Guias completos sobre cuidados, alimentação, saúde e comportamento dos cães.
          </p>
        </div>
      </section>

      {/* Subcategorias */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Explore os Assuntos</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Alimentação */}
          <Link
            href="/cachorros/alimentacao"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🥣</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Alimentação</h3>
            <p className="text-gray-700">
              Rações, alimentação natural, petiscos e cuidados com a dieta do cachorro.
            </p>
          </Link>

          {/* Cuidados */}
          <Link
            href="/cachorros/cuidados"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🏠</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Cuidados</h3>
            <p className="text-gray-700">
              Banho, higiene, escovação, passeios e bem-estar do cão.
            </p>
          </Link>

          {/* Saúde */}
          <Link
            href="/cachorros/saude"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">❤️</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Saúde</h3>
            <p className="text-gray-700">
              Vacinas, vermifugação, prevenção de doenças e cuidados veterinários.
            </p>
          </Link>

          {/* Comportamento */}
          <Link
            href="/cachorros/comportamento"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🐶</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Comportamento</h3>
            <p className="text-gray-700">
              Treinamento, socialização, latidos, hábitos e comportamento dos cães.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}