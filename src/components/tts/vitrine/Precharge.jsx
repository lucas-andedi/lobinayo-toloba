'use client';

// Precharge les sons d'une section, sans gaspiller les donnees du visiteur :
//  - immediat (haut de page) : le premier son seulement, une fois la page posee ;
//  - le reste de la section : quand la souris la survole, ou apres un premier
//    toucher (ou le clavier) dedans. Faire defiler la page ne telecharge rien.
// Invisible : il ecoute la section qui le contient.

import { useEffect, useRef } from 'react';
import { precharger } from '@/lib/tts/version-sons';

export function Precharge({ sources, immediat = false }) {
  const ref = useRef(null);
  const cle = sources.join('|');
  useEffect(() => {
    let t;
    let t2;
    const premier = () => { t = setTimeout(() => precharger(sources.slice(0, 1)), 300); };
    if (immediat && sources.length) {
      if (document.readyState === 'complete') premier();
      else window.addEventListener('load', premier, { once: true });
    }
    const el = ref.current?.parentElement;
    const fin = () => {
      el?.removeEventListener('pointerover', souris);
      el?.removeEventListener('click', geste, true);
      el?.removeEventListener('focusin', geste);
    };
    function tout(delai) { fin(); t2 = setTimeout(() => precharger(sources), delai); }
    function souris(e) { if (e.pointerType === 'mouse') tout(0); }
    // Apres un toucher, le son touche part d'abord ; les autres suivent.
    function geste() { tout(1500); }
    if (el) {
      el.addEventListener('pointerover', souris);
      el.addEventListener('click', geste, true);
      el.addEventListener('focusin', geste);
    }
    return () => { fin(); clearTimeout(t); clearTimeout(t2); window.removeEventListener('load', premier); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, immediat]);
  return <span ref={ref} aria-hidden="true" className="hidden" />;
}
