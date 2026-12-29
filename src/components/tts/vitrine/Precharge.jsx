'use client';

// Precharge les sons d'une section en arriere-plan : ceux du haut de page des
// que la page est posee (immediat), les autres quand la section approche de
// l'ecran. Invisible.

import { useEffect, useRef } from 'react';
import { precharger } from '@/lib/tts/version-sons';

export function Precharge({ sources, immediat = false, marge = '900px 0px' }) {
  const ref = useRef(null);
  const cle = sources.join('|');
  useEffect(() => {
    // Toujours apres le chargement de la page ; le haut de page passe en premier.
    let t;
    const apres = () => { t = setTimeout(() => precharger(sources), immediat ? 300 : 1200); };
    const go = () => {
      if (document.readyState === 'complete') apres();
      else window.addEventListener('load', apres, { once: true });
    };
    if (immediat) {
      go();
      return () => { clearTimeout(t); window.removeEventListener('load', apres); };
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const o = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) {
        go();
        o.disconnect();
      }
    }, { rootMargin: marge });
    o.observe(el);
    return () => { o.disconnect(); clearTimeout(t); window.removeEventListener('load', apres); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, immediat, marge]);
  return <span ref={ref} aria-hidden="true" className="block h-0 w-0" />;
}
