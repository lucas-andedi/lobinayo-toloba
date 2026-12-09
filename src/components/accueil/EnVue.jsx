'use client';

// Met en pause les animations d'un bloc tant qu'il n'est pas a l'ecran
// (globals.css : [data-vu='non']). Une animation qui tourne hors de la vue
// coute quand meme au telephone, et se sent au defilement.

import { useEffect, useRef, useState } from 'react';

export function EnVue({ as: Tag = 'div', children, ...props }) {
  const ref = useRef(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVu(true);
      return undefined;
    }
    const o = new IntersectionObserver(([e]) => setVu(e.isIntersecting), { rootMargin: '80px 0px' });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-vu={vu ? 'oui' : 'non'} {...props}>
      {children}
    </Tag>
  );
}
