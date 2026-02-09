import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project V | Verkoop zelf, met zekerheid",
  description:
    "Project V is een transactioneel decision-support platform voor particuliere verkopers in Vlaanderen."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl-BE">
      <body className="min-h-screen">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
          <header className="flex flex-wrap items-center justify-between gap-4 pb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                Project V
              </p>
              <h1 className="text-2xl font-semibold">Vlaanderen verkoopt slim</h1>
            </div>
            <nav className="flex items-center gap-4 text-sm text-slate-600">
              <a className="hover:text-slate-900" href="/cases">
                Dossiers
              </a>
              <a className="hover:text-slate-900" href="/cases/new">
                Nieuw dossier
              </a>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="pt-10 text-xs text-slate-500">
            Decision-support platform voor particuliere verkopers in Vlaanderen. Geen commissies,
            vaste fees per dossier.
          </footer>
        </div>
      </body>
    </html>
  );
}
