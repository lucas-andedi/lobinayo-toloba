'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Snail, Volume2 } from 'lucide-react';
import { langueDuChemin, suivre } from '@/lib/suivi';

/**
 * LA VOIX. Les enregistrements d'une page arrivent en une table
 * { texte: adresse } (lib/langues/index.js, audiosPour). Un texte sans
 * enregistrement n'a pas de bouton : on ne fait jamais semblant.
 *
 * La lecture lente passe par playbackRate (la hauteur de la voix est gardee
 * par le navigateur) : pas besoin d'un second fichier par phrase.
 */
const Contexte = createContext({ aVoix: () => false, aVenir: () => false, jouer: () => {}, enCours: null });

export function FournisseurVoix({ audios = {}, children }) {
  const lecteur = useRef(null);
  const [enCours, setEnCours] = useState(null);

  const jouer = useCallback(
    (texte, { lent = false } = {}) => {
      const url = audios[texte];
      if (!url) return false;
      try {
        lecteur.current?.pause();
        const a = new Audio(url);
        a.playbackRate = lent ? 0.7 : 1;
        a.preservesPitch = true;
        a.onended = () => setEnCours(null);
        a.onerror = () => setEnCours(null);
        a.onpause = () => setEnCours(null);
        lecteur.current = a;
        setEnCours(texte);
        a.play().catch(() => setEnCours(null));
        return true;
      } catch {
        return false;
      }
    },
    [audios],
  );

  useEffect(() => () => lecteur.current?.pause(), []);

  const valeur = useMemo(() => ({ aVoix: (t) => Boolean(audios[t]), aVenir: (t) => audios[t] === null, jouer, enCours }), [audios, jouer, enCours]);
  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

export const useVoix = () => useContext(Contexte);

/** Le bouton haut-parleur (et, a cote, la tortue de la lecture lente). */
export function BoutonVoix({ texte, taille = 'normal', lent = true, clair = false }) {
  const { aVoix, aVenir, jouer, enCours } = useVoix();
  if (!aVoix(texte)) {
    // La voix existe mais repasse au controle : on le dit, sans faux bouton.
    return aVenir(texte) ? (
      <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${clair ? 'bg-creme/10 text-creme/70' : 'bg-sable/60 text-ardoise'}`} title="La voix de ce texte est en préparation">
        <Volume2 className="h-3.5 w-3.5 opacity-60" aria-hidden /> son à venir
      </span>
    ) : null;
  }
  const grand = taille === 'grand';
  const base = `inline-flex shrink-0 items-center justify-center rounded-2xl transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none ${
    clair ? 'bg-creme/15 text-creme hover:bg-creme/25' : 'bg-teal-500 text-white shadow-[0_3px_0_#0E6B5A] hover:bg-teal-400 active:translate-y-[2px] active:shadow-none'
  }`;
  return (
    <span className="inline-flex items-center gap-2">
      <button type="button" onClick={() => { suivre('ecoute', { l: langueDuChemin(window.location.pathname), k: texte }); jouer(texte); }} className={`${base} ${grand ? 'h-16 w-16' : 'h-11 w-11'}`} aria-label={`Écouter : ${texte}`}>
        <Volume2 className={`${grand ? 'h-8 w-8' : 'h-5 w-5'} ${enCours === texte ? 'animate-pulse motion-reduce:animate-none' : ''}`} aria-hidden />
      </button>
      {lent && (
        <button type="button" onClick={() => { suivre('ecoute', { l: langueDuChemin(window.location.pathname), k: texte, n: 1 }); jouer(texte, { lent: true }); }} className={`${base} ${grand ? 'h-12 w-12' : 'h-9 w-9'}`} aria-label={`Écouter lentement : ${texte}`}>
          <Snail className={grand ? 'h-6 w-6' : 'h-4 w-4'} aria-hidden />
        </button>
      )}
    </span>
  );
}
