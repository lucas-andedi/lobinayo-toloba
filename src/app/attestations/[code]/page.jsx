import Link from 'next/link';
import { CheckCircle2, XCircle } from 'lucide-react';

import { api } from '@/lib/api';
import { metadonnees } from '@/lib/seo';

// La page de verification d'une attestation : le minimum. Le nom porte, ce
// qui a ete accompli (et le detail : lecons, unites, note de l'examen), la
// date. Rien d'autre du compte (ni e-mail, ni profil). Retiree par son
// titulaire : on le dit, sans le nom. Jamais indexee (robots noindex).
export const dynamic = 'force-dynamic';

export function generateMetadata({ params }) {
  return metadonnees({
    titre: 'Vérifier une attestation',
    description: 'Vérifier une attestation délivrée par Toloba.',
    chemin: `/attestations/${encodeURIComponent(params.code)}`,
    robots: { index: false, follow: false },
  });
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const date = (iso) => {
  const d = new Date(iso);
  return `${d.getUTCDate() === 1 ? '1er' : d.getUTCDate()} ${MOIS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

const majuscule = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1).replace(/\.$/, '');

async function charger(code) {
  try {
    const r = await api(`/attestations/verifier/${encodeURIComponent(code)}`, { cache: 'no-store' });
    return r?.data ?? null;
  } catch {
    return null;
  }
}

export default async function PageVerification({ params }) {
  const a = await charger(params.code);
  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-16 pt-10 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Vérification</p>
      <h1 className="mt-1 font-display text-3xl font-bold text-nuit-900">Attestation {a?.code || String(params.code).toUpperCase()}</h1>
      {a?.valide ? (
        <div className="mt-6 rounded-3xl bg-teal-50 p-6">
          <p className="flex items-center gap-2 font-bold text-nuit-900">
            <CheckCircle2 className="h-5 w-5 text-teal-700" aria-hidden />
            Cette attestation est authentique.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-nuit-800">
            <strong>{a.nom}</strong> a terminé {a.intitule}, le {date(a.accompliLe)}.
          </p>
          {a.detail ? <p className="mt-2 text-nuit-700">{majuscule(a.detail)}.</p> : null}
          <p className="mt-3 text-sm text-ardoise">Délivrée par {a.site === 'toloba' ? 'Toloba, par Lobinayo' : 'Lobinayo Learning'}.</p>
        </div>
      ) : a ? (
        // Retiree : ni nom ni detail, seulement le fait (le serveur renvoie nom: null).
        <div className="mt-6 rounded-3xl bg-sable/60 p-6">
          <p className="flex items-center gap-2 font-bold text-nuit-900">
            <XCircle className="h-5 w-5 text-brique-600" aria-hidden />
            Cette attestation a été retirée par son titulaire.
          </p>
          <p className="mt-2 text-nuit-700">Elle n’a plus de valeur. Le nom qu’elle portait n’est plus affiché.</p>
        </div>
      ) : (
        <div className="mt-6 rounded-3xl bg-sable/60 p-6">
          <p className="font-bold text-nuit-900">Aucune attestation ne porte ce code.</p>
          <p className="mt-2 text-nuit-700">Vérifie qu’il est recopié en entier, avec ses douze caractères : par exemple K7QM-2XPA-9RTD.</p>
        </div>
      )}
      <p className="mt-8"><Link href="/" className="font-semibold text-teal-800 underline underline-offset-2">Toloba, apprendre les langues du Congo</Link></p>
    </main>
  );
}
