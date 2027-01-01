import { Suspense } from 'react';
import Link from 'next/link';
import { metadonnees } from '@/lib/seo';
import { FormulaireContact } from '@/components/contact/FormulaireContact';

export const metadata = metadonnees({
  titre: 'Nous écrire',
  description: 'Une question sur Toloba, une offre Entreprise ou API, un partenariat : écrivez-nous, nous répondons par e-mail.',
  chemin: '/contact',
});

export default function PageContact() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-20 pt-10 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Contact</p>
      <h1 className="mt-1 font-display text-4xl font-bold text-nuit-900">Nous écrire</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-nuit-800">
        Une question sur la voix de synthèse, un devis pour votre entreprise, un partenariat ou une demande de presse : laissez-nous un message, nous répondons par e-mail.
        Pour les intégrations, la <Link href="/voix-de-synthese/api" className="font-bold text-teal-700 underline">documentation de l’API</Link> répond déjà à beaucoup de questions.
      </p>
      <div className="mt-8">
        <Suspense fallback={null}>
          <FormulaireContact />
        </Suspense>
      </div>
    </main>
  );
}
