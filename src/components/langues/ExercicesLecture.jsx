'use client';

import { TexteTouchable } from './TexteTouchable';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { capitale, ordreJuste, syllabeJuste } from '@/lib/langues/lecture';
import { BoutonVoix, useVoix } from './Voix';
import { boutonPrincipal } from './Exercices';

// Les exercices de « Lire et écrire », pensés pour un enfant de six ans sur
// un téléphone : de grandes cibles, très peu de français, un toucher suffit
// quand il n'y a qu'une chose à choisir (pas de bouton « Vérifier » à
// chercher). Chaque exercice reçoit, comme ceux des leçons :
//   item        ce que lib/langues/lecture.js a fabriqué
//   verrouille  true une fois la réponse donnée
//   onRepondre  ({ juste, bonne, choisi, neutre })
//   barre       le pied d'écran où poser le bouton

const bouton3d = 'inline-flex min-h-[56px] w-full items-center justify-center rounded-2xl px-6 font-display text-lg font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 active:translate-y-[2px] active:shadow-none motion-reduce:transition-none sm:w-auto sm:min-w-[200px]';
const boutonInactif = `${bouton3d} cursor-not-allowed bg-sable text-ardoise`;

function Bouton({ barre, pret = true, onClick, libelle = 'Vérifier' }) {
  if (!barre) return null;
  return createPortal(
    <button type="button" onClick={onClick} disabled={!pret} className={pret ? boutonPrincipal : boutonInactif} data-action="verifier">
      {libelle}
    </button>,
    barre,
  );
}

function Consigne({ children }) {
  return <h2 className="font-display text-xl font-bold text-nuit-900 sm:text-2xl">{children}</h2>;
}

// Une carte à toucher : son état après la réponse (bonne, fausse, éteinte).
function etatCarte(i, { verrouille, choisi, reponse }) {
  if (!verrouille) return 'bg-paper ring-2 ring-nuit-900/10 shadow-[0_4px_0_rgba(12,42,58,0.12)] hover:bg-white active:translate-y-[2px] active:shadow-none';
  if (i === reponse) return 'bg-teal-50 ring-4 ring-teal-500';
  if (i === choisi) return 'bg-brique-50 ring-4 ring-brique-400';
  return 'bg-paper ring-1 ring-nuit-900/10 opacity-40';
}

/** Une syllabe en grand : un bouton qui la dit si sa voix existe. */
function Syllabe({ s, grande = false }) {
  const { aVoix, jouer, enCours } = useVoix();
  const cls = `inline-flex items-center justify-center rounded-2xl bg-paper px-4 font-lecture font-bold text-nuit-900 ring-2 ring-nuit-900/10 ${grande ? 'min-h-[72px] min-w-[88px] text-4xl' : 'min-h-[56px] min-w-[64px] text-3xl'}`;
  if (!aVoix(s)) return <span className={cls}>{s}</span>;
  return (
    <button type="button" onClick={() => jouer(s)} className={`${cls} shadow-[0_4px_0_rgba(12,42,58,0.12)] hover:bg-white active:translate-y-[2px] active:shadow-none ${enCours === s ? 'ring-teal-500' : ''}`} aria-label={`Écouter : ${s}`}>
      {s}
    </button>
  );
}

// ---------------------------------------------------------------- la lettre
export function EtapeLettre({ item, onRepondre, barre, Dessin, couleur }) {
  const l = item.lettre;
  const { jouer, aVoix } = useVoix();
  useEffect(() => {
    jouer(l.graphie);
    // une fois, a l'arrivee de la lettre
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.cle]);
  return (
    <div>
      <div className="flex flex-col items-center rounded-3xl bg-paper px-4 py-6 shadow-card ring-1 ring-nuit-900/5 sm:py-8">
        <p className="flex items-end justify-center gap-6 font-lecture font-bold leading-none sm:gap-10" aria-label={`La lettre ${l.graphie}, en capitale et en minuscule`}>
          <span className="text-[5.5rem] sm:text-[7.5rem]" style={{ color: couleur }} aria-hidden>{capitale(l.graphie)}</span>
          <span className="text-[5.5rem] text-nuit-900 sm:text-[7.5rem]" aria-hidden>{l.graphie}</span>
        </p>
        <div className="mt-5"><BoutonVoix texte={l.graphie} taille="grand" /></div>
        {!aVoix(l.graphie) && <p className="mt-3 max-w-md text-center text-lg leading-snug text-nuit-800">{l.comme}</p>}
      </div>
      {l.repere && (
        <div className="mt-4 flex items-center gap-4 rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
          {l.repere.image && Dessin && <Dessin cle={l.repere.image} className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" titre={l.repere.fr} />}
          <div className="min-w-0 flex-1">
            <p className="break-words font-lecture text-4xl font-bold text-nuit-900 sm:text-5xl">
              {item.morceaux?.length
                ? item.morceaux.map((m, i) => (m.cible ? <span key={i} style={{ color: couleur }} className="underline decoration-4 underline-offset-8">{m.g}</span> : <span key={i}>{m.g}</span>))
                : l.repere.mot}
            </p>
            <p className="mt-1 text-ardoise">{l.repere.fr}</p>
          </div>
          <BoutonVoix texte={l.repere.mot} lent={false} />
        </div>
      )}
      {item.syllabes?.length > 0 && (
        <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Les syllabes">
          {item.syllabes.map((s) => <li key={s}><Syllabe s={s} /></li>)}
        </ul>
      )}
      <Bouton barre={barre} onClick={() => onRepondre({ neutre: true })} libelle="Continuer" />
    </div>
  );
}

// ---------------------------------------------------------------- les syllabes
export function EtapeSyllabes({ item, onRepondre, barre }) {
  const { aVoix } = useVoix();
  const parle = item.syllabes.some((s) => aVoix(s));
  return (
    <div>
      <Consigne>{parle ? 'Touche, écoute, répète' : 'Lis à voix haute'}</Consigne>
      <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5" aria-label="Les syllabes">
        {item.syllabes.map((s) => <li key={s} className="flex justify-center"><Syllabe s={s} grande /></li>)}
      </ul>
      <Bouton barre={barre} onClick={() => onRepondre({ neutre: true })} libelle="Continuer" />
    </div>
  );
}

// ---------------------------------------------------------------- retrouver la lettre
export function TrouverLettre({ item, verrouille, onRepondre }) {
  const [choisi, setChoisi] = useState(null);
  const repondre = (i) => {
    if (verrouille) return;
    setChoisi(i);
    onRepondre({ juste: i === item.reponse, bonne: item.options[item.reponse], choisi: i });
  };
  return (
    <div>
      <Consigne>{item.capitale ? 'Trouve sa petite lettre' : 'Trouve la même lettre'}</Consigne>
      <div className="mt-5 flex items-center justify-center gap-4">
        <span className="inline-flex min-h-[110px] min-w-[110px] items-center justify-center rounded-3xl bg-nuit-900 px-5 font-lecture text-7xl font-bold text-creme" aria-label={`La lettre ${item.montrer}`}>{item.montrer}</span>
        <BoutonVoix texte={item.cible} taille="grand" lent={false} />
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Les lettres">
        {item.options.map((o, i) => (
          <li key={o}>
            <button type="button" role="radio" aria-checked={choisi === i} disabled={verrouille} onClick={() => repondre(i)} className={`flex min-h-[96px] w-full items-center justify-center rounded-3xl font-lecture text-6xl font-bold text-nuit-900 transition motion-reduce:transition-none ${etatCarte(i, { verrouille, choisi, reponse: item.reponse })}`}>
              {o}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------- des dessins à toucher
function Dessins({ item, verrouille, onRepondre, Dessin, jouerMot = true }) {
  const [choisi, setChoisi] = useState(null);
  const { jouer } = useVoix();
  const repondre = (i) => {
    if (verrouille) return;
    setChoisi(i);
    const bonne = item.options[item.reponse];
    if (jouerMot && bonne.mot) jouer(bonne.mot);
    onRepondre({ juste: i === item.reponse, bonne: bonne.mot ? `${bonne.mot} (${bonne.fr})` : null, choisi: i });
  };
  return (
    <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-4" role="radiogroup" aria-label="Les dessins">
      {item.options.map((o, i) => (
        <li key={`${o.image}-${i}`}>
          <button
            type="button"
            role="radio"
            aria-checked={choisi === i}
            aria-label={verrouille && o.mot ? `${o.mot} : ${o.fr}` : `Dessin ${i + 1}${o.fr && !o.mot ? ` : ${o.fr}` : ''}`}
            disabled={verrouille}
            onClick={() => repondre(i)}
            className={`flex aspect-square w-full flex-col items-center justify-center rounded-3xl p-2 transition motion-reduce:transition-none ${etatCarte(i, { verrouille, choisi, reponse: item.reponse })}`}
          >
            {Dessin && <Dessin cle={o.image} className="h-full max-h-[130px] w-full" titre={verrouille ? o.fr : `Dessin ${i + 1}`} />}
            {verrouille && o.mot && <span className="mt-1 font-lecture text-base font-bold text-nuit-900 sm:text-lg">{o.mot}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------- quel mot commence par ce son ?
export function SonInitial({ item, verrouille, onRepondre, Dessin }) {
  return (
    <div>
      <Consigne>Quel mot commence par…</Consigne>
      <div className="mt-4 flex items-center justify-center gap-4">
        <span className="inline-flex min-h-[96px] min-w-[96px] items-center justify-center rounded-3xl bg-nuit-900 px-5 font-lecture text-6xl font-bold text-creme">{item.graphie}</span>
        <BoutonVoix texte={item.graphie} taille="grand" lent={false} />
      </div>
      <Dessins item={item} verrouille={verrouille} onRepondre={onRepondre} Dessin={Dessin} />
    </div>
  );
}

// ---------------------------------------------------------------- lire un mot
export function LireMot({ item, verrouille, onRepondre, Dessin }) {
  return (
    <div>
      <Consigne>Lis, puis touche son dessin</Consigne>
      <p className="mt-6 text-center font-lecture text-5xl font-bold tracking-wide text-nuit-900 sm:text-6xl">{item.mot.mot}</p>
      {verrouille && <div className="mt-3 flex justify-center"><BoutonVoix texte={item.mot.mot} /></div>}
      <Dessins item={item} verrouille={verrouille} onRepondre={onRepondre} Dessin={Dessin} />
    </div>
  );
}

// ---------------------------------------------------------------- lire une phrase
export function LirePhrase({ item, verrouille, onRepondre, Dessin }) {
  const { jouer } = useVoix();
  return (
    <div>
      <Consigne>Lis, puis touche le bon dessin</Consigne>
      <p className="mt-6 text-center font-lecture text-3xl font-bold leading-snug text-nuit-900 sm:text-4xl">{item.phrase.texte}</p>
      {verrouille && (
        <div className="mt-3 flex flex-col items-center gap-2">
          <BoutonVoix texte={item.phrase.texte} />
          <p className="text-center text-ardoise">{item.phrase.fr}</p>
        </div>
      )}
      <Dessins
        item={item}
        verrouille={verrouille}
        onRepondre={(r) => {
          jouer(item.phrase.texte);
          onRepondre({ ...r, bonne: null });
        }}
        Dessin={Dessin}
        jouerMot={false}
      />
    </div>
  );
}

// ---------------------------------------------------------------- assembler une syllabe
export function Assembler({ item, verrouille, onRepondre, barre }) {
  const [c, setC] = useState(null);
  const [v, setV] = useState(null);
  const { jouer } = useVoix();
  const tuile = (x, choisie, faire) => (
    <button
      key={x}
      type="button"
      disabled={verrouille}
      aria-pressed={choisie}
      onClick={faire}
      className={`inline-flex min-h-[80px] min-w-[80px] items-center justify-center rounded-3xl font-lecture text-5xl font-bold transition motion-reduce:transition-none ${choisie ? 'bg-teal-50 text-teal-800 ring-4 ring-teal-500' : 'bg-paper text-nuit-900 ring-2 ring-nuit-900/10 shadow-[0_4px_0_rgba(12,42,58,0.12)] hover:bg-white active:translate-y-[2px] active:shadow-none'}`}
    >
      {x}
    </button>
  );
  return (
    <div>
      <Consigne>Fais la syllabe</Consigne>
      <div className="mt-4 flex items-center justify-center gap-4">
        <span className="inline-flex min-h-[96px] min-w-[120px] items-center justify-center rounded-3xl bg-nuit-900 px-5 font-lecture text-6xl font-bold text-creme">{item.cible}</span>
        <BoutonVoix texte={item.cible} taille="grand" lent={false} />
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 font-lecture text-5xl font-bold text-nuit-900" aria-live="polite">
        <span className={`inline-flex min-h-[72px] min-w-[72px] items-center justify-center rounded-2xl border-4 border-dashed ${c ? 'border-teal-500' : 'border-nuit-900/20'}`}>{c ?? ''}</span>
        <span aria-hidden className="text-ardoise">+</span>
        <span className={`inline-flex min-h-[72px] min-w-[72px] items-center justify-center rounded-2xl border-4 border-dashed ${v ? 'border-teal-500' : 'border-nuit-900/20'}`}>{v ?? ''}</span>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3" role="group" aria-label="Les consonnes">
        {item.consonnes.map((x) => tuile(x, c === x, () => setC(x)))}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-3" role="group" aria-label="Les voyelles">
        {item.voyelles.map((x) => tuile(x, v === x, () => setV(x)))}
      </div>
      {!verrouille && (
        <Bouton
          barre={barre}
          pret={Boolean(c && v)}
          onClick={() => {
            const juste = syllabeJuste(item, c, v);
            if (juste) jouer(item.cible);
            onRepondre({ juste, bonne: item.cible });
          }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- remettre les syllabes dans l'ordre
export function OrdreSyllabes({ item, verrouille, onRepondre, barre, Dessin }) {
  const [posees, setPosees] = useState([]); // indices des tuiles
  const { jouer } = useVoix();
  const libres = item.tuiles.map((t, i) => i).filter((i) => !posees.includes(i));
  return (
    <div>
      <Consigne>Remets le mot dans l’ordre</Consigne>
      <div className="mt-4 flex items-center justify-center gap-4">
        {item.mot.image && Dessin && <Dessin cle={item.mot.image} className="h-28 w-28" titre={item.mot.fr} />}
        <BoutonVoix texte={item.mot.mot} taille="grand" lent={false} />
      </div>
      <div className="mt-5 flex min-h-[88px] flex-wrap items-center justify-center gap-2 rounded-3xl border-4 border-dashed border-nuit-900/15 p-2" aria-label="Le mot" aria-live="polite">
        {posees.map((i) => (
          <button key={i} type="button" disabled={verrouille} onClick={() => setPosees(posees.filter((x) => x !== i))} className="inline-flex min-h-[64px] min-w-[64px] items-center justify-center rounded-2xl bg-teal-50 px-3 font-lecture text-4xl font-bold text-teal-800 ring-2 ring-teal-500" aria-label={`Retirer ${item.tuiles[i]}`}>
            {item.tuiles[i]}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-3" aria-label="Les syllabes">
        {libres.map((i) => (
          <button key={i} type="button" disabled={verrouille} onClick={() => setPosees([...posees, i])} className="inline-flex min-h-[72px] min-w-[72px] items-center justify-center rounded-2xl bg-paper px-4 font-lecture text-4xl font-bold text-nuit-900 shadow-[0_4px_0_rgba(12,42,58,0.12)] ring-2 ring-nuit-900/10 hover:bg-white active:translate-y-[2px] active:shadow-none">
            {item.tuiles[i]}
          </button>
        ))}
      </div>
      {!verrouille && (
        <Bouton
          barre={barre}
          pret={posees.length === item.tuiles.length}
          onClick={() => {
            const juste = ordreJuste(item, posees.map((i) => item.tuiles[i]));
            jouer(item.mot.mot);
            onRepondre({ juste, bonne: item.syllabes.join('-') });
          }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- le petit texte
export function Texte({ item, onRepondre, barre }) {
  const t = item.texte;
  return (
    <div>
      <article className="rounded-3xl bg-paper p-5 shadow-card ring-1 ring-nuit-900/5 sm:p-7">
        <h2 className="font-lecture text-3xl font-bold text-nuit-900">{t.titre}</h2>
        <ol className="mt-4 space-y-3">
          {t.phrases.map((p) => (
            <li key={p.texte} className="flex items-start gap-3">
              <BoutonVoix texte={p.texte} lent={false} />
              <span className="font-lecture text-2xl leading-snug text-nuit-900 sm:text-3xl"><TexteTouchable texte={p.texte} /></span>
            </li>
          ))}
        </ol>
        <details className="mt-5 rounded-2xl bg-sable/50 px-4 py-2">
          <summary className="min-h-[44px] cursor-pointer py-2 text-sm font-bold text-nuit-800">En français</summary>
          <div className="pb-2 text-nuit-800">
            {t.fr && <p className="font-semibold">{t.fr}</p>}
            {t.phrases.map((p) => <p key={p.texte}>{p.fr}</p>)}
          </div>
        </details>
      </article>
      <Bouton barre={barre} onClick={() => onRepondre({ neutre: true })} libelle="J’ai lu" />
    </div>
  );
}

// ---------------------------------------------------------------- une question sur le texte
export function Question({ item, verrouille, onRepondre }) {
  const [choisi, setChoisi] = useState(null);
  return (
    <div>
      <div className="flex items-start gap-3">
        <BoutonVoix texte={item.question} lent={false} />
        <div>
          <p className="font-lecture text-3xl font-bold leading-snug text-nuit-900">{item.question}</p>
          <p className="mt-1 text-ardoise">{item.fr}</p>
        </div>
      </div>
      <ul className="mt-6 grid gap-3" role="radiogroup" aria-label="Les réponses">
        {item.options.map((o, i) => (
          <li key={o}>
            <button
              type="button"
              role="radio"
              aria-checked={choisi === i}
              disabled={verrouille}
              onClick={() => {
                if (verrouille) return;
                setChoisi(i);
                onRepondre({ juste: i === item.reponse, bonne: item.options[item.reponse], choisi: i });
              }}
              className={`flex min-h-[64px] w-full items-center rounded-2xl px-5 text-left font-lecture text-2xl font-bold text-nuit-900 transition motion-reduce:transition-none ${etatCarte(i, { verrouille, choisi, reponse: item.reponse })}`}
            >
              {o}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
