import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Filhotes - Bichinhos Fofos",
  description:
    "Guia completo sobre filhotes de gatos e cachorros, cuidados, alimentação e desenvolvimento.",
};

export default function Filhotes() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Banner */}
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Filhotes</h1>
          <p className="text-lg md:text-xl max-w-3xl">
            Aprenda tudo sobre os primeiros meses de vida dos pets, alimentação, cuidados e socialização.
          </p>
        </div>
      </section>

      {/* Subcategorias / subnichos */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Explore os Assuntos</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Filhotes Gatos */}
          <Link
            href="/filhotes/gatos"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🐱</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Filhotes de Gatos</h3>
            <p className="text-gray-700">
              Primeiros meses, alimentação, vacinas e cuidados com gatos filhotes.
            </p>
          </Link>

          {/* Filhotes Cachorros */}
          <Link
            href="/filhotes/cachorros"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🐶</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Filhotes de Cachorros</h3>
            <p className="text-gray-700">
              Alimentação, higiene, socialização e desenvolvimento de cães filhotes.
            </p>
          </Link>

          {/* Filhotes Pequenos */}
          <Link
            href="/filhotes/pequenos"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🐾</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Filhotes Pequenos</h3>
            <p className="text-gray-700">
              Raças pequenas de filhotes, alimentação e cuidados ideais.
            </p>
          </Link>

          {/* Filhotes Grandes */}
          <Link
            href="/filhotes/grandes"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🦮</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Filhotes Grandes</h3>
            <p className="text-gray-700">
              Raças grandes de filhotes, cuidados com espaço, alimentação e treinamento.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}