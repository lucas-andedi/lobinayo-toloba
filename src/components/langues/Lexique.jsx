'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';

import { normaliser } from '@/lib/langues/exercices';
import { Riche } from './Fiche';
import { BoutonVoix, FournisseurVoix } from './Voix';

const NATURES = [['', 'Tout'], ['nom', 'Noms'], ['verbe', 'Verbes'], ['adjectif', 'Adjectifs'], ['expression', 'Expressions'], ['nombre', 'Nombres']];

/** Les mots du cours, cherchables dans les deux sens. */
export function Lexique({ langue, mots, audios }) {
  const [q, setQ] = useState('');
  const [nature, setNature] = useState('');
  const liste = useMemo(() => {
    const n = normaliser(q);
    return mots
      .filter((m) => !nature || m.nature === nature)
      .filter((m) => !n || [m.mot, m.fr, ...(m.autresFr ?? []), m.pluriel].some((x) => x && normaliser(x).includes(n)))
      .sort((a, b) => a.mot.localeCompare(b.mot, 'fr'));
  }, [mots, q, nature]);

  return (
    <FournisseurVoix audios={audios}>
      <div className="sticky top-16 z-10 -mx-4 bg-creme/95 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0">
        <label className="relative block">
          <span className="sr-only">Chercher un mot</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ardoise" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Un mot en français ou en ${langue.nom.toLowerCase()}`}
            className="min-h-[52px] w-full rounded-2xl border-2 border-nuit-900/10 bg-paper pl-12 pr-4 text-lg focus:border-teal-500 focus:outline-none"
          />
        </label>
        <div className="mt-3 flex gap-2 overflow-x-auto" role="radiogroup" aria-label="Genre de mot">
          {NATURES.map(([v, l]) => (
            <button key={v} type="button" role="radio" aria-checked={nature === v} onClick={() => setNature(v)} className={`min-h-[40px] shrink-0 rounded-full px-4 text-sm font-semibold ${nature === v ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-ardoise" aria-live="polite">{liste.length} mot{liste.length > 1 ? 's' : ''}</p>
      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {liste.map((m) => (
          <li key={m.id} className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/10">
            <div className="flex items-start gap-3">
              <BoutonVoix texte={m.mot} lent={false} />
              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold text-nuit-900">{m.mot}{m.pluriel && <span className="font-normal text-ardoise"> · pluriel {m.pluriel}</span>}</p>
                <p className="text-nuit-800">{[m.fr, ...(m.autresFr ?? [])].join(', ')}</p>
                <p className="mt-1 text-xs text-ardoise">{m.nature}{m.classe ? ` · classe ${m.classe}` : ''}{m.lecon ? <> · <Link href={`/${langue.cle}/lecon/${m.lecon.id}`} className="font-semibold text-teal-700">{m.lecon.titre}</Link></> : null}</p>
                {m.exemple && <p className="mt-2 text-sm"><strong className="text-nuit-900">{m.exemple.texte}</strong> <span className="text-ardoise">{m.exemple.fr}</span></p>}
                {m.note && <p className="mt-1 text-sm text-nuit-700"><Riche texte={m.note} /></p>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </FournisseurVoix>
  );
}
