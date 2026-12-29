'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import { normaliser } from '@/lib/langues/exercices';
import { ajouterMot } from '@/lib/langues/pratique';
import { ecrire, lire } from '@/lib/langues/progression';
import { langueDuChemin } from '@/lib/suivi';

const index = new Map(); // langue -> Promise<{forme: [mot, sens, id]}>
function indexDe(langue) {
  if (!index.has(langue)) index.set(langue, fetch(`/${langue}/mots.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
  return index.get(langue);
}

/** Cherche un mot : forme exacte, puis sans prefixe de classe courant (ba-, mi-, ma-, li-, ki-, vi-...). */
function chercher(idx, brut) {
  const k = normaliser(brut).replace(/[^a-z']/g, '');
  if (!k) return null;
  if (idx[k]) return idx[k];
  for (const p of ['ba', 'mi', 'ma', 'li', 'ki', 'vi', 'bi', 'mu', 'wa', 'n', 'm']) {
    if (k.startsWith(p) && idx[k.slice(p.length)]) return idx[k.slice(p.length)];
  }
  return null;
}

/**
 * LIRE EN TOUCHANT. Chaque mot du texte se touche : son sens s'affiche, et
 * un mot du cours peut entrer dans « Mes mots ». L'index arrive au premier
 * toucher (un fichier statique par langue), pas avant.
 */
export function TexteTouchable({ texte, className = '' }) {
  const [ouvert, setOuvert] = useState(null); // { i, trouve, mot }
  const [ajoute, setAjoute] = useState(false);
  const boite = useRef(null);
  useEffect(() => {
    if (!ouvert) return undefined;
    const fermer = (e) => { if (!boite.current?.contains(e.target)) setOuvert(null); };
    document.addEventListener('pointerdown', fermer);
    return () => document.removeEventListener('pointerdown', fermer);
  }, [ouvert]);
  const morceaux = String(texte).split(/(\s+)/);
  const langue = typeof window !== 'undefined' ? langueDuChemin(window.location.pathname) : null;
  const toucher = async (ev, i, mot) => {
    ev.stopPropagation();
    if (!langue) return;
    setAjoute(false);
    const idx = await indexDe(langue);
    setOuvert({ i, mot, trouve: chercher(idx, mot) });
  };
  return (
    <span ref={boite} className={`relative ${className}`} lang="x-cible">
      {morceaux.map((m, i) => (/^\s+$/.test(m) || !m ? m : (
        <span key={i} className="relative inline">
          <span role="button" tabIndex={0} onClick={(e) => toucher(e, i, m)} onKeyDown={(e) => { if (e.key === 'Enter') toucher(e, i, m); }}
            className={`cursor-pointer rounded decoration-dotted decoration-2 underline-offset-4 hover:underline ${ouvert?.i === i ? 'bg-or-200/70 text-nuit-900' : ''}`}>{m}</span>
          {ouvert?.i === i && (
            <span role="tooltip" className="absolute left-0 top-full z-30 mt-1 block w-60 rounded-2xl bg-nuit-900 p-3 text-left font-sans text-sm font-normal leading-snug text-creme shadow-card">
              {ouvert.trouve ? (
                <>
                  <span className="block font-display text-base font-bold">{ouvert.trouve[0]}</span>
                  <span className="block text-creme/85">{ouvert.trouve[1]}</span>
                  {ouvert.trouve[2] && (
                    <button type="button" onClick={(e) => { e.stopPropagation(); ecrire(ajouterMot(lire(), langue, ouvert.trouve[2])); setAjoute(true); }} className="mt-2 rounded-full bg-or-400 px-3 py-1 text-xs font-bold text-nuit-900">
                      {ajoute ? 'Dans mes mots' : '+ Mes mots'}
                    </button>
                  )}
                </>
              ) : (
                <>
                  <span className="block">Pas trouvé tel quel (forme conjuguée ou accordée ?).</span>
                  <Link href={`/${langue}/dictionnaire?q=${encodeURIComponent(normaliser(ouvert.mot).replace(/[^a-z' -]/g, ''))}`} className="mt-1 inline-block font-bold text-or-300 underline">Chercher au dictionnaire</Link>
                </>
              )}
            </span>
          )}
        </span>
      )))}
    </span>
  );
}
