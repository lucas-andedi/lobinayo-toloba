// Toloba. Les MOTIFS des pagnes (wax) et des tissus.
//
// Inspire des motifs de Lobinayo Learning (magellan/avatar/motifs.jsx), en
// plus gros et plus francs : un pagne se reconnait de loin. Chaque motif est
// un <pattern> pose PAR-DESSUS la couleur de fond de la piece. Motifs
// stylises, jamais la copie d'un tissu signe.

/* eslint-disable react/no-unknown-property */

export const MOTIFS = ['cercles', 'feuilles', 'losanges', 'eventails', 'points'];

function Contenu({ motif, c1, c2 }) {
  switch (motif) {
    case 'cercles':
      return (
        <>
          <circle cx="8" cy="8" r="5" fill="none" stroke={c1} strokeWidth="2.2" />
          <circle cx="8" cy="8" r="1.8" fill={c2} />
          <circle cx="0" cy="0" r="2.4" fill={c2} />
          <circle cx="16" cy="16" r="2.4" fill={c2} />
          <circle cx="16" cy="0" r="2.4" fill={c2} />
          <circle cx="0" cy="16" r="2.4" fill={c2} />
        </>
      );
    case 'feuilles':
      return (
        <>
          <path d="M2 14C2 7 7 2 14 2C14 9 9 14 2 14Z" fill={c1} />
          <path d="M3.5 12.5L12.5 3.5" stroke={c2} strokeWidth="1.1" />
          <circle cx="14" cy="14" r="1.6" fill={c2} />
        </>
      );
    case 'losanges':
      return (
        <>
          <path d="M8 1.5L14.5 8L8 14.5L1.5 8Z" fill={c1} />
          <path d="M8 5L11 8L8 11L5 8Z" fill={c2} />
          <path d="M0 0h2v2H0zM14 14h2v2h-2zM14 0h2v2h-2zM0 14h2v2H0z" fill={c2} />
        </>
      );
    case 'eventails':
      return (
        <>
          <path d="M0 16A8 8 0 0 1 16 16Z" fill={c1} />
          <path d="M3.5 16A4.5 4.5 0 0 1 12.5 16Z" fill={c2} />
          <path d="M-8 8A8 8 0 0 1 8 8Z" fill={c1} opacity="0.55" />
          <path d="M8 8A8 8 0 0 1 24 8Z" fill={c1} opacity="0.55" />
        </>
      );
    default:
      return (
        <>
          <circle cx="4" cy="4" r="3" fill={c1} />
          <circle cx="12" cy="12" r="3" fill={c1} />
          <circle cx="12" cy="4" r="1.3" fill={c2} />
          <circle cx="4" cy="12" r="1.3" fill={c2} />
        </>
      );
  }
}

/**
 * Le <pattern> d'un pagne : `c1` la couleur du motif, `c2` l'accent.
 * `echelle` : taille de la tuile (1 = 16 unites).
 */
export function Motif({ id, motif, c1, c2, echelle = 1 }) {
  return (
    <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform={echelle !== 1 ? `scale(${echelle})` : undefined}>
      <Contenu motif={motif} c1={c1} c2={c2} />
    </pattern>
  );
}

/** Une etoffe : la forme en couleur pleine, puis le motif par-dessus. */
export function Etoffe({ d, couleur, motif }) {
  return (
    <>
      <path d={d} fill={couleur} />
      {motif ? <path d={d} fill={`url(#${motif})`} /> : null}
    </>
  );
}
