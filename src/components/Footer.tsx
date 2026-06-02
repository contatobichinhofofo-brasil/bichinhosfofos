import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-auto text-black">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-wrap gap-6 mb-4">
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
          <Link href="/termos-de-uso">Termos de Uso</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/politica-de-cookies">Política de Cookies</Link>
        </div>

        <p className="text-sm text-gray-700">
          © {new Date().getFullYear()} Bichinhos Fofos. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}