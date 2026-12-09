'use client';

import { useProgression } from './useProgression';

/** « 3 leçons sur 40 » sur la carte d'une langue, une fois l'appareil lu. */
export function Avancee({ langue, total }) {
  const { etat } = useProgression();
  if (!etat) return <span className="block h-5" aria-hidden />;
  const faites = Object.keys(etat.lecons).filter((k) => k.startsWith(`${langue}/`)).length;
  return (
    <span className="block">
      <span className="block h-2 overflow-hidden rounded-full bg-black/15" aria-hidden>
        <span className="block h-full rounded-full bg-creme" style={{ width: `${Math.round((faites / total) * 100)}%` }} />
      </span>
      <span className="mt-1.5 block text-sm text-creme/85">{faites ? `${faites} leçon${faites > 1 ? 's' : ''} sur ${total}` : 'Pas encore commencé'}</span>
    </span>
  );
}
