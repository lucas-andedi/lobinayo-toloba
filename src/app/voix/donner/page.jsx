import { leconsAPlat, lireCours } from '@/lib/langues';
import { metadonnees } from '@/lib/seo';
import { DonnerSaVoix } from '@/components/voix/DonnerSaVoix';

export const metadata = metadonnees({
  titre: 'Donner sa voix à sa langue',
  description: 'Lisez à voix haute des phrases en lingala, kiswahili, kikongo ya leta ou tshiluba, ou écoutez celles des autres pour les valider : chaque voix aide Toloba à comprendre nos langues.',
  chemin: '/voix/donner',
});

const LANGUES = ['lingala', 'kiswahili', 'kikongo', 'tshiluba'];

// Les phrases du cours, relues : de 2 a 14 mots, sans doublon.
function phrases(cle) {
  const cours = lireCours(cle);
  if (!cours) return [];
  const vues = new Set();
  const r = [];
  for (const l of leconsAPlat(cours)) {
    for (const p of [...(l.phrases ?? []), ...(l.scene?.echange ?? [])]) {
      const t = String(p.texte || '').trim();
      const n = t.split(/\s+/).length;
      if (n < 2 || n > 14 || vues.has(t)) continue;
      vues.add(t);
      r.push({ texte: t, fr: p.fr || '' });
    }
  }
  return r;
}

export default function PageDonnerSaVoix() {
  const corpus = Object.fromEntries(LANGUES.map((l) => [l, phrases(l)]));
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <DonnerSaVoix phrases={corpus} />
    </main>
  );
}
