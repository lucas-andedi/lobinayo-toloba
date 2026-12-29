import Link from 'next/link';

export const metadata = { title: 'Hors connexion', robots: { index: false } };

export default function HorsLigne() {
  return (
    <main className="mx-auto max-w-xl px-5 py-16 text-center">
      <p className="font-display text-3xl font-bold text-nuit-900">Pas de connexion pour l’instant</p>
      <p className="mt-3 leading-relaxed text-nuit-700">
        Les pages et les sons que tu as déjà ouverts restent disponibles : ta révision, tes mots, les leçons déjà faites.
        Le reste reviendra avec le réseau.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/moi" className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A]">Mon parcours</Link>
        <Link href="/apprendre" className="inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 font-bold text-nuit-900 ring-2 ring-nuit-900/15">Accueil</Link>
      </div>
    </main>
  );
}
