/** Les credits du dictionnaire : la licence CC BY-SA demande d'attribuer et de lier. */
export function Credits({ credits = [] }) {
  if (!credits.length) return null;
  return (
    <section className="mt-10 rounded-2xl bg-sable/40 p-4 text-sm text-nuit-800" aria-label="Sources du dictionnaire">
      <h2 className="text-xs font-bold uppercase tracking-wider text-ardoise">Sources</h2>
      <ul className="mt-2 space-y-1.5">
        {credits.map((c) => (
          <li key={c.source}>
            {c.texte}{' '}
            {c.lien && <a href={c.lien} rel="noopener noreferrer license" className="font-semibold underline">{c.licence}</a>}
          </li>
        ))}
        <li>Les mots du cours sont écrits par l’équipe Toloba.</li>
      </ul>
    </section>
  );
}
