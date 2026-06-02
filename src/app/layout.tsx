import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bichinhosfofos.com"),

  title: {
    default: "Bichinhos Fofos",
    template: "%s | Bichinhos Fofos",
  },

  description:
    "Portal completo sobre gatos, cachorros, filhotes, raças, alimentação, saúde, comportamento e curiosidades do mundo pet.",

  keywords: [
    "gatos",
    "cachorros",
    "filhotes",
    "raças de gatos",
    "raças de cachorros",
    "cuidados com pets",
    "alimentação pet",
    "saúde animal",
    "bichinhos fofos",
  ],

  authors: [
    {
      name: "Bichinhos Fofos",
    },
  ],

  openGraph: {
    title: "Bichinhos Fofos",
    description:
      "Portal completo sobre gatos, cachorros, filhotes e cuidados com pets.",
    siteName: "Bichinhos Fofos",
    locale: "pt_BR",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}