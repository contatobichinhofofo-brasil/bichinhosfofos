"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b bg-white text-black">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          🐱 Bichinhos Fofos
        </Link>

        <nav className="hidden md:flex gap-6">
          <Link href="/gatos" className="font-medium">Gatos</Link>
          <Link href="/cachorros" className="font-medium">Cachorros</Link>
          <Link href="/racas" className="font-medium">Raças</Link>
          <Link href="/filhotes" className="font-medium">Filhotes</Link>
          <Link href="/sobre" className="font-medium">Sobre</Link>
          <Link href="/contato" className="font-medium">Contato</Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl font-bold"
          aria-label="Abrir menu"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-white border-t px-6 py-4 space-y-4">
          <Link href="/gatos" className="block font-medium" onClick={() => setMenuOpen(false)}>
            Gatos
          </Link>

          <Link href="/cachorros" className="block font-medium" onClick={() => setMenuOpen(false)}>
            Cachorros
          </Link>

          <Link href="/racas" className="block font-medium" onClick={() => setMenuOpen(false)}>
            Raças
          </Link>

          <Link href="/filhotes" className="block font-medium" onClick={() => setMenuOpen(false)}>
            Filhotes
          </Link>

          <Link href="/sobre" className="block font-medium" onClick={() => setMenuOpen(false)}>
            Sobre
          </Link>

          <Link href="/contato" className="block font-medium" onClick={() => setMenuOpen(false)}>
            Contato
          </Link>
        </nav>
      )}
    </header>
  );
}