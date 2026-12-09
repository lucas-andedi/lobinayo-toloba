'use client';

// Fait monter doucement un bloc quand il entre dans l'ecran. Visible d'emblee
// sans JavaScript et pour qui a demande moins d'animations.

import { useEffect, useRef, useState } from 'react';

export function Revele({ children, className = '', delai = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [etat, setEtat] = useState('visible');
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return undefined;
    setEtat('cache');
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setEtat('entre');
        o.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${className} ${etat === 'cache' ? 'opacity-0 translate-y-6' : ''} ${etat === 'entre' ? 'animate-fade-up' : ''}`} style={delai ? { animationDelay: `${delai}ms` } : undefined}>
      {children}
    </Tag>
  );
}
