import { notFound } from 'next/navigation';

import credits from '@/lib/langues/credits.json';

// Masquee (Lucas, 01/01/2027) : les sources sont envoyees personnellement a qui les demande.
const MASQUEE = true;

export const metadata = {
  title: 'Crédits',
  description: 'Les auteurs, linguistes et ouvrages sur lesquels s’appuient les cours de Toloba.',
  alternates: { canonical: '/credits' },
  robots: { index: false, follow: false },
};

export default function PageCredits() {
  if (MASQUEE) notFound();
  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-16 pt-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-nuit-900">Crédits</h1>
      <p className="mt-4 text-lg text-nuit-700">{credits.intro}</p>
      {credits.groupes.map((g) => (
        <section key={g.titre} className="mt-10">
          <h2 className="font-display text-2xl font-bold text-nuit-900">{g.titre}</h2>
          <ul className="mt-4 space-y-3">
            {g.ouvrages.map((o) => (
              <li key={o.auteur + o.titre} className="rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
                <p className="font-bold text-nuit-900">{o.auteur}</p>
                <p className="text-nuit-700">
                  <cite>{o.titre}</cite>
                  {o.details ? `, ${o.details}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
