import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { metadonnees } from '@/lib/seo';

// La documentation de l'API vit dans public/docs/toloba-api.md : une seule source, lue ici au
// moment de la construction, et téléchargeable telle quelle par les développeurs et leurs agents.
const SOURCE = fs.readFileSync(path.join(process.cwd(), 'public/docs/toloba-api.md'), 'utf8');

export const metadata = metadonnees({
  titre: 'API Toloba : documentation d’intégration',
  description: 'Intégrer la voix de synthèse, la traduction, les chatbots et la transcription en lingala, kiswahili, kikongo ya leta, tshiluba et français : authentification, tarifs, limites, erreurs et scénarios complets.',
  chemin: '/voix-de-synthese/api',
});

// ------------------------------------------------------------------ rendu Markdown (sous-ensemble)
const ancre = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/`/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function enLigne(texte, cle = 'x') {
  const morceaux = [];
  const motif = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))|(<https?:\/\/[^>]+>)/g;
  let dernier = 0;
  let m;
  let i = 0;
  while ((m = motif.exec(texte))) {
    if (m.index > dernier) morceaux.push(texte.slice(dernier, m.index));
    const k = `${cle}-${i++}`;
    const t = m[0];
    if (m[1]) morceaux.push(<code key={k} className="rounded-md bg-nuit-50 px-1.5 py-0.5 font-mono text-[0.9em] text-nuit-900">{t.slice(1, -1)}</code>);
    else if (m[2]) morceaux.push(<strong key={k} className="font-semibold text-nuit-900">{enLigne(t.slice(2, -2), k)}</strong>);
    else if (m[3]) {
      const [, libelle, url] = t.match(/\[([^\]]+)\]\(([^)]+)\)/);
      morceaux.push(<a key={k} href={url} className="font-semibold text-brique-600 underline underline-offset-2">{libelle}</a>);
    } else {
      const url = t.slice(1, -1);
      morceaux.push(<a key={k} href={url} className="break-all font-semibold text-brique-600 underline underline-offset-2">{url.replace(/^https:\/\//, '')}</a>);
    }
    dernier = m.index + t.length;
  }
  if (dernier < texte.length) morceaux.push(texte.slice(dernier));
  return morceaux;
}

const cellules = (ligne) => ligne.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

function blocs(source) {
  const lignes = source.split('\n');
  const sortie = [];
  let i = 0;
  while (i < lignes.length) {
    const l = lignes[i];
    if (l.startsWith('```')) {
      const langue = l.slice(3).trim();
      const code = [];
      i += 1;
      while (i < lignes.length && !lignes[i].startsWith('```')) code.push(lignes[i++]);
      i += 1;
      sortie.push({ type: 'code', langue, texte: code.join('\n') });
    } else if (/^#{1,4} /.test(l)) {
      const niveau = l.match(/^#+/)[0].length;
      sortie.push({ type: 'titre', niveau, texte: l.slice(niveau + 1).trim() });
      i += 1;
    } else if (l.startsWith('|')) {
      const t = [];
      while (i < lignes.length && lignes[i].startsWith('|')) t.push(lignes[i++]);
      const [entete, , ...corps] = t;
      sortie.push({ type: 'tableau', entete: cellules(entete), lignes: corps.map(cellules) });
    } else if (/^(- |\d+\. )/.test(l)) {
      const ordonnee = /^\d+\. /.test(l);
      const items = [];
      while (i < lignes.length && /^(- |\d+\. )/.test(lignes[i])) items.push(lignes[i++].replace(/^(- |\d+\. )/, ''));
      sortie.push({ type: 'liste', ordonnee, items });
    } else if (l.trim()) {
      const p = [];
      while (i < lignes.length && lignes[i].trim() && !/^(#|```|\||- |\d+\. )/.test(lignes[i])) p.push(lignes[i++]);
      sortie.push({ type: 'paragraphe', texte: p.join(' ') });
    } else {
      i += 1;
    }
  }
  return sortie;
}

const TOUS = blocs(SOURCE);
const TITRE = TOUS.find((b) => b.type === 'titre' && b.niveau === 1)?.texte || 'API Toloba';
const CONTENU = TOUS.filter((b) => !(b.type === 'titre' && b.niveau === 1));
const SOMMAIRE = CONTENU.filter((b) => b.type === 'titre' && b.niveau === 2).map((b) => ({ id: ancre(b.texte), texte: b.texte }));

function Bloc({ b, k }) {
  if (b.type === 'titre') {
    const id = ancre(b.texte);
    if (b.niveau === 2) return <h2 id={id} className="scroll-mt-24 pt-10 font-display text-2xl font-bold text-nuit-900 sm:text-3xl">{enLigne(b.texte, k)}</h2>;
    if (b.niveau === 3) return <h3 id={id} className="scroll-mt-24 pt-6 font-display text-xl font-bold text-nuit-900">{enLigne(b.texte, k)}</h3>;
    return <h4 id={id} className="scroll-mt-24 pt-4 font-mono text-base font-bold text-nuit-900">{enLigne(b.texte, k)}</h4>;
  }
  if (b.type === 'code') {
    return (
      <pre className="overflow-x-auto rounded-2xl bg-nuit-900 p-4 text-[13px] leading-relaxed text-creme">
        {b.langue && <span className="mb-2 block font-sans text-xs font-bold uppercase tracking-wider text-creme/60">{b.langue === 'js' ? 'Node.js' : b.langue}</span>}
        <code>{b.texte}</code>
      </pre>
    );
  }
  if (b.type === 'tableau') {
    const vide = b.entete.every((c) => !c);
    return (
      <div className="overflow-x-auto rounded-2xl bg-paper ring-1 ring-nuit-900/10">
        <table className="w-full text-left text-sm">
          {!vide && (
            <thead className="bg-nuit-50 text-nuit-900">
              <tr>{b.entete.map((c, i) => <th key={i} scope="col" className="px-4 py-2.5 font-semibold">{enLigne(c, `${k}-h${i}`)}</th>)}</tr>
            </thead>
          )}
          <tbody className="divide-y divide-nuit-900/5">
            {b.lignes.map((l, r) => (
              <tr key={r} className="align-top">
                {l.map((c, i) => <td key={i} className={`px-4 py-2.5 text-nuit-700 ${i === 0 ? 'whitespace-nowrap' : ''}`}>{enLigne(c, `${k}-${r}-${i}`)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (b.type === 'liste') {
    const Balise = b.ordonnee ? 'ol' : 'ul';
    return (
      <Balise className={`space-y-1.5 pl-5 text-nuit-700 ${b.ordonnee ? 'list-decimal' : 'list-disc'}`}>
        {b.items.map((t, i) => <li key={i}>{enLigne(t, `${k}-${i}`)}</li>)}
      </Balise>
    );
  }
  return <p className="leading-relaxed text-nuit-700">{enLigne(b.texte, k)}</p>;
}

export default function PageApiToloba() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wider text-brique-600"><Link href="/" className="hover:underline">Toloba TTS</Link> · Développeurs</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-nuit-900 sm:text-4xl">{TITRE.replace(/^API Toloba : /, 'API Toloba, ')}</h1>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/voix-de-synthese/studio#api" className="inline-flex min-h-[44px] items-center rounded-full bg-nuit-900 px-5 font-semibold text-creme hover:bg-nuit-800">Obtenir une clé</Link>
          <a href="/docs/toloba-api.md" download className="inline-flex min-h-[44px] items-center rounded-full bg-nuit-50 px-5 font-semibold text-nuit-900 hover:bg-nuit-100">Télécharger en Markdown</a>
          <a href="/contact?sujet=entreprise" className="inline-flex min-h-[44px] items-center rounded-full bg-nuit-50 px-5 font-semibold text-nuit-900 hover:bg-nuit-100">Nous écrire</a>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav aria-label="Sommaire" className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-2xl bg-nuit-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-nuit-700">Sommaire</p>
            <ol className="mt-2 space-y-1 text-sm">
              {SOMMAIRE.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="block rounded-lg px-2 py-1 text-nuit-800 hover:bg-paper hover:text-nuit-900">{s.texte}</a></li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="min-w-0 space-y-4">
          {CONTENU.map((b, i) => <Bloc key={i} b={b} k={`b${i}`} />)}
        </article>
      </div>
    </main>
  );
}
