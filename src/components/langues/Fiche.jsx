import { Lightbulb } from 'lucide-react';

/**
 * Un texte du cours, avec deux marques seulement : **gras** et *italique*.
 * (Les auteurs s'en servent pour montrer un prefixe ou un mot dans la phrase.)
 */
export function Riche({ texte }) {
  const morceaux = String(texte ?? '').split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return morceaux.map((m, i) => {
    if (m.startsWith('**') && m.endsWith('**')) return <strong key={i} className="font-bold text-nuit-900">{m.slice(2, -2)}</strong>;
    if (m.startsWith('*') && m.endsWith('*') && m.length > 2) return <em key={i}>{m.slice(1, -1)}</em>;
    return m;
  });
}

/** Des paragraphes separes par une ligne vide. */
export function Paragraphes({ texte, className = '' }) {
  return String(texte ?? '')
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p, i) => (
      <p key={i} className={className}>
        <Riche texte={p} />
      </p>
    ));
}

/**
 * Une fiche de grammaire : texte, tableaux, exemples, astuces.
 * Voix : composant de bouton facultatif (seulement dans les pages clientes).
 */
export function FicheGrammaire({ fiche, Voix = null, couleur = '#0C2A3A' }) {
  return (
    <div className="space-y-5">
      {fiche.blocs.map((b, i) => {
        if (b.type === 'texte') return <div key={i} className="space-y-3 text-[1.05rem] leading-relaxed text-nuit-800"><Paragraphes texte={b.texte} /></div>;
        if (b.type === 'astuce') {
          return (
            <aside key={i} className="flex gap-3 rounded-2xl bg-or-50 p-4 ring-1 ring-or-200">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-or-600" aria-hidden />
              <div className="space-y-2 leading-relaxed text-nuit-800"><Paragraphes texte={b.texte} /></div>
            </aside>
          );
        }
        if (b.type === 'tableau') {
          return (
            <div key={i} className="overflow-x-auto rounded-2xl ring-1 ring-nuit-900/10">
              <table className="w-full min-w-[280px] border-collapse bg-paper text-left text-[0.98rem]">
                <thead>
                  <tr style={{ background: couleur }} className="text-creme">
                    {b.entetes.map((e, k) => <th key={k} scope="col" className="px-3 py-2.5 font-semibold">{e}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {b.lignes.map((l, k) => (
                    <tr key={k} className="border-t border-nuit-900/10 odd:bg-creme/50">
                      {l.map((c, j) => <td key={j} className={`px-3 py-2 ${j === 0 ? 'text-ardoise' : 'font-semibold text-nuit-900'}`}><Riche texte={c} /></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.type === 'exemples') {
          return (
            <ul key={i} className="space-y-2">
              {b.exemples.map((x, k) => (
                <li key={k} className="flex items-start gap-3 rounded-2xl bg-paper p-3 ring-1 ring-nuit-900/10">
                  {Voix && <Voix texte={x.texte} lent={false} />}
                  <span className="min-w-0">
                    <span className="block font-semibold text-nuit-900"><Riche texte={x.texte} /></span>
                    <span className="block text-ardoise"><Riche texte={x.fr} /></span>
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        return null;
      })}
    </div>
  );
}
