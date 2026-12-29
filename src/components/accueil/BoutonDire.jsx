'use client';

// Un petit haut-parleur rond : il dit un mot ou une phrase des lecons.
// Le son est telecharge des que le bouton approche de l'ecran, ou au survol.

import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { precharger, son } from '@/lib/tts/version-sons';
import { Precharge } from '@/components/tts/vitrine/Precharge';

export function BoutonDire({ src, texte, className = '' }) {
  const [dit, setDit] = useState(false);
  const a = useRef(null);
  useEffect(() => () => a.current?.pause(), []);
  if (!src) return null;
  const dire = () => {
    a.current?.pause();
    const x = new Audio(son(src));
    a.current = x;
    x.onended = () => setDit(false);
    x.onpause = () => setDit(false);
    x.onerror = () => setDit(false);
    setDit(true);
    x.play().catch(() => setDit(false));
  };
  return (
    <>
      <Precharge sources={[src]} />
      <button
        type="button"
        onClick={dire}
        onPointerEnter={() => precharger([src], { prioritaire: true })}
        onTouchStart={() => precharger([src], { prioritaire: true })}
        aria-label={`Écouter : ${texte}`}
        className={`grid h-11 w-11 place-items-center rounded-full bg-creme text-nuit-900 shadow-soft transition hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 ${className}`}
      >
        {dit ? <span className="onde-mini" aria-hidden><i /><i /><i /></span> : <Volume2 className="h-5 w-5" aria-hidden />}
      </button>
    </>
  );
}
