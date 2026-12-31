import { Suspense } from 'react';
import Link from 'next/link';

import { languesOuvertes } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { Traducteur } from '@/components/traduire/Traducteur';

export const metadata = metadonnees({
  titre: 'Traducteur français, lingala, kiswahili, kikongo ya leta, tshiluba',
  description:
    'Traduis une phrase du français vers le lingala, le kiswahili, le kikongo ya leta ou le tshiluba, et entre ces langues. Le dictionnaire et les phrases du cours de Toloba passent en premier ; chacun peut proposer une meilleure traduction.',
  chemin: '/traduire',
});

export default function PageTraduire() {
  const ouvertes = languesOuvertes().map((c) => c.langue);
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pt-10">
      <h1 className="font-display text-3xl font-bold text-nuit-900 sm:text-4xl">Traducteur</h1>
      <p className="mt-2 max-w-2xl text-nuit-700">
        Du français vers les quatre langues nationales, et d’une langue à l’autre. Toloba cherche d’abord dans son cours et son dictionnaire, puis demande à la machine.{' '}
        <Link prefetch={false} href="/traduire/progres" className="font-bold text-brique-600 underline-offset-4 hover:underline">Voir ses progrès</Link>
      </p>
      <div className="mt-6">
        <Suspense fallback={<div className="min-h-[20rem] rounded-3xl bg-paper shadow-card ring-1 ring-nuit-900/5" aria-hidden />}>
          <Traducteur ouvertes={ouvertes} />
        </Suspense>
      </div>
    </main>
  );
}
