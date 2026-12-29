'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Loader2, Search } from 'lucide-react';

import { normaliser } from '@/lib/langues/exercices';
import { suivre } from '@/lib/suivi';

const VARIETES = { kituba: 'kikongo ya leta', kikongo: 'kikongo', 'les deux': 'les deux variétés' };
export function Variete({ v }) {
  return <span className="ml-2 rounded-md bg-sable px-1.5 py-0.5 text-[11px] font-bold text-nuit-800">{VARIETES[v] ?? v}</span>;
}

/**
 * La recherche dans le dictionnaire, dans les deux sens. Le fichier n'est
 * telecharge qu'au premier caractere tape : celui qui feuillette par lettre ne
 * paie pas les donnees de la recherche.
 */
export function RechercheDico({ langue }) {
  const [q, setQ] = useState('');
  // ?q=mot : arrivee depuis la lecture « touche un mot ».
  useEffect(() => { const d = new URLSearchParams(window.location.search).get('q'); if (d) setQ(d); }, []);
  const [donnees, setDonnees] = useState(null);
  const [etat, setEtat] = useState('repos');
  const demande = useRef(false);

  useEffect(() => {
    if (!q || demande.current) return;
    demande.current = true;
    setEtat('charge');
    fetch(`/dictionnaires/${langue.cle}`)
      .then((r) => r.json())
      .then((d) => {
        setDonnees(d.e.map((x) => ({ x, mot: normaliser(x[0]).replace(/^-+/, ''), sens: normaliser(x[1]), std: x[6] ? normaliser(x[6]).replace(/^-+/, '') : '' })));
        setEtat('pret');
      })
      .catch(() => setEtat('echec'));
  }, [q, langue.cle]);

  // La recherche n'est notee qu'une fois la frappe arretee (800 ms) : on compte
  // les mots cherches, pas chaque lettre.
  useEffect(() => {
    const mot = q.trim().toLowerCase().slice(0, 60);
    if (mot.length < 2) return undefined;
    const t = setTimeout(() => suivre('dico', { l: langue.cle, k: mot }), 800);
    return () => clearTimeout(t);
  }, [q, langue.cle]);

  const resultats = useMemo(() => {
    const n = normaliser(q).replace(/^-+/, '');
    if (!n || !donnees) return [];
    // Un verbe tape a l'infinitif (kolinga, kusoma, kudia) retrouve son radical (-linga, -soma, -dia).
    const radical = /^(ko|ku|kw)[a-z]{2,}/.test(n) ? n.replace(/^(ko|ku|kw)/, '') : null;
    const score = (d) => {
      if (d.mot === n) return 0;
      if (radical && d.mot === radical) return 0;
      // Un mot tape dans la forme est-africaine (chakula) trouve celle du programme (cakula).
      if (d.std && (d.std === n || (radical && d.std === radical))) return 0;
      if (d.sens.split(' ; ').includes(n) || new RegExp(`(^|[ ,;])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([ ,;]|$)`).test(d.sens)) return 1;
      if (d.mot.startsWith(n) || (d.std && d.std.startsWith(n))) return 2;
      if (d.mot.includes(n)) return 3;
      if (d.sens.includes(n)) return 4;
      return 9;
    };
    return donnees
      .map((d) => [score(d), d])
      .filter(([s]) => s < 9)
      .sort((a, b) => a[0] - b[0] || a[1].mot.length - b[1].mot.length)
      .slice(0, 60)
      .map(([, d]) => d.x);
  }, [q, donnees]);

  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Chercher dans le dictionnaire</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ardoise" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Un mot en français ou en ${langue.nom.toLowerCase()}`}
          className="min-h-[56px] w-full rounded-2xl border-2 border-nuit-900/10 bg-paper pl-12 pr-4 text-lg shadow-soft focus:border-teal-500 focus:outline-none"
        />
      </label>
      {etat === 'charge' && <p className="mt-3 flex items-center gap-2 text-sm text-ardoise"><Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> Chargement du dictionnaire…</p>}
      {etat === 'echec' && <p className="mt-3 text-sm font-semibold text-brique-600">Le dictionnaire n’a pas pu se charger. Vérifie ta connexion.</p>}
      {q && etat === 'pret' && (
        <div aria-live="polite">
          <p className="mt-3 text-sm text-ardoise">{resultats.length ? `${resultats.length}${resultats.length === 60 ? '+' : ''} résultat${resultats.length > 1 ? 's' : ''}` : 'Aucun mot trouvé. Essaie une autre orthographe.'}</p>
          <ul className="mt-3 divide-y divide-nuit-900/10 rounded-2xl bg-paper ring-1 ring-nuit-900/10">
            {resultats.map(([mot, sens, nature, source, lecon, variete]) => (
              <li key={`${mot}-${variete}`} className="px-4 py-3">
                <p><strong className="text-lg text-nuit-900">{mot}</strong>{nature && <span className="ml-2 text-xs text-ardoise">{nature}</span>}{variete && <Variete v={variete} />}</p>
                <p className="text-nuit-800">{sens}</p>
                {source === 'c' && lecon && <Link href={`/${langue.cle}/lecon/${lecon}`} className="text-xs font-semibold text-teal-700">Dans le cours</Link>}
                {source === 't' && <span className="text-xs text-ardoise">sens traduit de l’anglais</span>}
                {source === 'p' && <span className="text-xs text-ardoise">manuels du programme national</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
