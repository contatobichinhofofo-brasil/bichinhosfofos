import React from "react";

type ArticleLayoutProps = {
  title: string;
  children: React.ReactNode;
};

export default function ArticleLayout({
  title,
  children,
}: ArticleLayoutProps) {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 px-6 py-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">{title}</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 space-y-6">
        {children}
      </div>
    </main>
  );
}