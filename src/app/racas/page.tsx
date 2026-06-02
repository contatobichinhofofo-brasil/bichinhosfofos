import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Raças",
  description:
    "Conheça raças de gatos e cachorros, características, temperamento, porte e cuidados.",
};

export default function Racas() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <section className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Raças
          </h1>

          <p className="text-lg md:text-xl max-w-3xl">
            Conheça as principais raças de gatos e cachorros, suas
            características, temperamento e cuidados especiais.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
          Explore as Raças
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/racas/gatos"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🐱</span>

            <h3 className="text-xl font-bold mb-2 text-gray-900">
              Raças de Gatos
            </h3>

            <p className="text-gray-700">
              Persa, Siamês, Maine Coon, Bengal, Ragdoll e outras raças felinas.
            </p>
          </Link>

          <Link
            href="/racas/cachorros"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🐶</span>

            <h3 className="text-xl font-bold mb-2 text-gray-900">
              Raças de Cachorros
            </h3>

            <p className="text-gray-700">
              Shih Tzu, Poodle, Golden Retriever, Labrador, Pinscher e muito mais.
            </p>
          </Link>

          <Link
            href="/racas/pequenas"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🐾</span>

            <h3 className="text-xl font-bold mb-2 text-gray-900">
              Raças Pequenas
            </h3>

            <p className="text-gray-700">
              Pets ideais para apartamentos, casas pequenas e tutores iniciantes.
            </p>
          </Link>

          <Link
            href="/racas/grandes"
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <span className="text-4xl block mb-4">🦮</span>

            <h3 className="text-xl font-bold mb-2 text-gray-900">
              Raças Grandes
            </h3>

            <p className="text-gray-700">
              Cães e gatos de grande porte, energia, espaço e cuidados especiais.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}