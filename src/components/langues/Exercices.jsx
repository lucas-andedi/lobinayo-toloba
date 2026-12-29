'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Eye, EyeOff, MessageCircle } from 'lucide-react';

import { corrigerTexte, corrigerTuiles, normaliser, syllabes } from '@/lib/langues/exercices';
import { BoutonVoix, useVoix } from './Voix';
import { jouerSon } from '@/lib/langues/sons';
import { FicheGrammaire, Riche } from './Fiche';

// Chaque exercice recoit :
//   item         ce que lib/langues/exercices.js a fabrique
//   verrouille   true une fois la reponse donnee (on attend « Continuer »)
//   onRepondre   ({ juste, presque, bonne, explication, motsFaux, neutre })
//   barre        le noeud du bas d'ecran ou poser le bouton « Verifier »

const bouton3d = 'inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl px-6 font-display text-lg font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 active:translate-y-[2px] active:shadow-none motion-reduce:transition-none sm:w-auto sm:min-w-[200px]';
export const boutonPrincipal = `${bouton3d} bg-teal-500 text-white shadow-[0_4px_0_#0E6B5A] hover:bg-teal-400`;
const boutonInactif = `${bouton3d} cursor-not-allowed bg-sable text-ardoise`;

function Verifier({ barre, pret, onClick, libelle = 'Vérifier' }) {
  if (!barre) return null;
  return createPortal(
    <button type="button" onClick={onClick} disabled={!pret} className={pret ? boutonPrincipal : boutonInactif} data-action="verifier">
      {libelle}
    </button>,
    barre,
  );
}

function Consigne({ children }) {
  return <h2 className="font-display text-2xl font-bold text-nuit-900 sm:text-[1.7rem]">{children}</h2>;
}

// ---------------------------------------------------------------- decouverte
export function Decouverte({ item, onRepondre, barre, Dessin }) {
  const m = item.mot;
  const { jouer, aVoix } = useVoix();
  useEffect(() => {
    jouer(m.mot);
    // une seule fois, a l'arrivee du mot
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m.id]);
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Nouveau mot</p>
      <div className="mt-4 rounded-3xl bg-paper p-6 shadow-card ring-1 ring-nuit-900/5 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          {m.image && Dessin && <Dessin cle={m.image} className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" titre={m.fr} />}
          <BoutonVoix texte={m.mot} taille="grand" />
          <div className="min-w-0">
            <p lang="x-cible" className="break-words font-display text-4xl font-bold text-nuit-900 sm:text-5xl">{m.mot}</p>
            <p className="mt-1 text-xl text-nuit-700">{m.fr}{m.autresFr?.length ? <span className="text-ardoise"> · {m.autresFr.join(', ')}</span> : null}</p>
          </div>
        </div>
        <dl className="mt-5 flex flex-wrap gap-2 text-sm">
          <dd className="rounded-full bg-sable/70 px-3 py-1 font-semibold text-nuit-800">{m.nature}</dd>
          {m.pluriel && <dd className="rounded-full bg-sable/70 px-3 py-1 text-nuit-800">pluriel : <strong>{m.pluriel}</strong></dd>}
          {m.classe && <dd className="rounded-full bg-sable/70 px-3 py-1 text-nuit-800">classe {m.classe}</dd>}
        </dl>
        {!aVoix(m.mot) && (
          <p className="mt-5 rounded-2xl bg-teal-50 px-4 py-3 text-nuit-800 ring-1 ring-teal-600/20">
            Dis-le à voix haute, deux fois : <strong className="text-lg tracking-wide text-teal-800">{syllabes(m.mot)}</strong>
          </p>
        )}
        {m.exemple && (
          <div className="mt-5 flex items-start gap-3 border-t border-nuit-900/10 pt-4">
            <BoutonVoix texte={m.exemple.texte} lent={false} />
            <p>
              <span className="block font-semibold text-nuit-900">{m.exemple.texte}</span>
              <span className="block text-ardoise">{m.exemple.fr}</span>
            </p>
          </div>
        )}
        {m.note && <p className="mt-4 rounded-2xl bg-or-50 px-4 py-3 leading-relaxed text-nuit-800 ring-1 ring-or-200"><Riche texte={m.note} /></p>}
      </div>
      <Verifier barre={barre} pret onClick={() => onRepondre({ neutre: true })} libelle="Continuer" />
    </div>
  );
}

// ---------------------------------------------------------------- choix
// choixTraduction, choixMot, ecoute, et les exercices ecrits choix / trou.
export function Choix({ item, verrouille, onRepondre, barre, reponseDonnee }) {
  const [choisi, setChoisi] = useState(null);
  const { jouer } = useVoix();
  const ecoute = item.type === 'ecoute';
  const cible = item.type === 'choixMot' || item.type === 'ecoute';

  useEffect(() => {
    setChoisi(null);
    if (item.type === 'choixTraduction' || ecoute) jouer(item.mot.mot);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.cle]);

  // Les touches 1 a 4 choisissent une option.
  useEffect(() => {
    if (verrouille) return undefined;
    const f = (e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= item.options.length && !e.target.closest?.('input,textarea')) setChoisi(n - 1);
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [verrouille, item.options.length]);

  const verifier = () => {
    if (choisi === null) return;
    const juste = choisi === item.reponse;
    const bonne = item.options[item.reponse];
    if (juste && cible) jouer(bonne);
    onRepondre({ juste, bonne, explication: item.explication, motsFaux: juste ? [] : item.motIds ?? [], choisi });
  };

  let consigne;
  let sujet = null;
  if (item.type === 'choixTraduction') {
    consigne = 'Que veut dire ce mot ?';
    sujet = (
      <div className="flex items-center gap-3">
        <BoutonVoix texte={item.mot.mot} lent={false} />
        <span className="font-display text-3xl font-bold text-nuit-900">{item.mot.mot}</span>
      </div>
    );
  } else if (item.type === 'choixMot') {
    consigne = `Comment dit-on « ${item.mot.fr} » ?`;
  } else if (ecoute) {
    consigne = 'Qu’entends-tu ?';
    sujet = <BoutonVoix texte={item.mot.mot} taille="grand" />;
  } else if (item.type === 'trou') {
    consigne = 'Complète la phrase';
    sujet = (
      <div>
        <p className="font-display text-2xl font-bold leading-snug text-nuit-900">
          {item.phrase.split('___').map((morceau, i, t) => (
            <span key={i}>
              {morceau}
              {i < t.length - 1 && (
                <span className="mx-1 inline-block min-w-[4.5rem] border-b-4 border-teal-500 px-1 text-center text-teal-700">
                  {choisi !== null ? item.options[choisi] : ' '}
                </span>
              )}
            </span>
          ))}
        </p>
        <p className="mt-2 text-ardoise">{item.fr}</p>
      </div>
    );
  } else {
    consigne = <Riche texte={item.consigne} />;
  }

  const etat = (i) => {
    if (!verrouille) return i === choisi ? 'choisi' : 'libre';
    if (i === item.reponse) return 'bonne';
    if (i === (reponseDonnee ?? choisi)) return 'fausse';
    return 'eteinte';
  };
  const styles = {
    libre: 'bg-paper ring-2 ring-nuit-900/10 shadow-[0_3px_0_rgba(12,42,58,0.12)] hover:bg-white',
    choisi: 'bg-teal-50 ring-2 ring-teal-500 text-teal-800 shadow-[0_3px_0_#138571]',
    bonne: 'bg-teal-50 ring-2 ring-teal-500 text-teal-800',
    fausse: 'bg-brique-50 ring-2 ring-brique-400 text-brique-600',
    eteinte: 'bg-paper ring-1 ring-nuit-900/10 opacity-50',
  };

  return (
    <div>
      <Consigne>{consigne}</Consigne>
      {sujet && <div className="mt-6">{sujet}</div>}
      <ul className={`mt-8 grid gap-3 ${item.options.length > 2 ? 'sm:grid-cols-2' : ''}`} role="radiogroup" aria-label="Les réponses">
        {item.options.map((o, i) => (
          <li key={`${o}-${i}`}>
            <button
              type="button"
              role="radio"
              aria-checked={choisi === i}
              disabled={verrouille}
              onClick={() => {
                jouerSon('tap');
                setChoisi(i);
                if (cible) jouer(o);
              }}
              className={`flex min-h-[60px] w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-lg font-semibold text-nuit-900 transition motion-reduce:transition-none ${styles[etat(i)]}`}
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-ardoise ring-1 ring-nuit-900/15" aria-hidden>{i + 1}</span>
              <span className="min-w-0 break-words">{o}</span>
            </button>
          </li>
        ))}
      </ul>
      {!verrouille && <Verifier barre={barre} pret={choisi !== null} onClick={verifier} />}
    </div>
  );
}

// ---------------------------------------------------------------- paires
export function Paires({ item, verrouille, onRepondre }) {
  const gauche = useMemo(() => [...item.paires].sort(() => 0.5 - Math.random()), [item.cle]); // eslint-disable-line react-hooks/exhaustive-deps
  const droite = useMemo(() => [...item.paires].sort(() => 0.5 - Math.random()), [item.cle]); // eslint-disable-line react-hooks/exhaustive-deps
  const [g, setG] = useState(null);
  const [d, setD] = useState(null);
  const [faites, setFaites] = useState(new Set());
  const [erreur, setErreur] = useState(null);
  const fautifs = useRef(new Set());
  const { jouer } = useVoix();

  useEffect(() => {
    if (g === null || d === null) return undefined;
    if (g === d) {
      const n = new Set(faites);
      n.add(g);
      setFaites(n);
      setG(null);
      setD(null);
      if (n.size === item.paires.length) {
        onRepondre({ juste: fautifs.current.size === 0, paires: true, motsFaux: [...fautifs.current] });
      } else jouerSon('paire');
      return undefined;
    }
    jouerSon('faux');
    fautifs.current.add(g);
    fautifs.current.add(d);
    setErreur([g, d]);
    const t = setTimeout(() => {
      setErreur(null);
      setG(null);
      setD(null);
    }, 650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g, d]);

  const carte = (id, cote, texte) => {
    const fait = faites.has(id);
    const choisi = (cote === 'g' ? g : d) === id;
    const faux = erreur && (cote === 'g' ? erreur[0] : erreur[1]) === id;
    let style = 'bg-paper ring-2 ring-nuit-900/10 shadow-[0_3px_0_rgba(12,42,58,0.12)] hover:bg-white';
    if (fait) style = 'bg-sable/40 text-ardoise/60 ring-1 ring-transparent';
    else if (faux) style = 'bg-brique-50 ring-2 ring-brique-400 text-brique-600';
    else if (choisi) style = 'bg-teal-50 ring-2 ring-teal-500 text-teal-800';
    return (
      <button
        key={`${cote}-${id}`}
        type="button"
        disabled={fait || verrouille || Boolean(erreur)}
        aria-pressed={choisi}
        onClick={() => {
          if (cote === 'g') {
            setG(id);
            jouer(texte);
          } else setD(id);
        }}
        className={`min-h-[56px] w-full rounded-2xl px-3 py-2 text-center text-base font-semibold text-nuit-900 transition motion-reduce:transition-none sm:text-lg ${style}`}
      >
        {texte}
      </button>
    );
  };

  return (
    <div>
      <Consigne>Relie chaque mot à son sens</Consigne>
      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="grid gap-3">{gauche.map((p) => carte(p.id, 'g', p.cible))}</div>
        <div className="grid gap-3">{droite.map((p) => carte(p.id, 'd', p.fr))}</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- indices
// Dans une phrase a traduire, un mot deja appris se touche pour voir son sens
// (souligne en pointilles). Seuls les mots ecrits tels quels dans le lexique
// sont reconnus : un verbe conjugue ne l'est pas, et on ne devine rien.
function PhraseIndices({ texte, connus = [] }) {
  const [ouvert, setOuvert] = useState(null);
  const sens = useMemo(() => {
    const m = new Map();
    for (const c of connus) m.set(normaliser(c.mot), c.fr);
    return m;
  }, [connus]);
  return (
    <p className="text-xl font-semibold text-nuit-900">
      {texte.split(/(\s+)/).map((morceau, i) => {
        const s2 = sens.get(normaliser(morceau));
        if (!s2) return <span key={i}>{morceau}</span>;
        return (
          <span key={i} className="relative inline-block">
            <button type="button" onClick={() => setOuvert(ouvert === i ? null : i)} aria-expanded={ouvert === i} className="cursor-help underline decoration-teal-500 decoration-dotted decoration-2 underline-offset-4">
              {morceau}
            </button>
            {ouvert === i && (
              <span role="tooltip" className="absolute left-0 top-full z-10 mt-1 whitespace-nowrap rounded-lg bg-nuit-900 px-2.5 py-1 text-sm font-semibold text-creme shadow-card">{s2}</span>
            )}
          </span>
        );
      })}
    </p>
  );
}

// ---------------------------------------------------------------- tuiles
export function Tuiles({ item, verrouille, onRepondre, barre, connus }) {
  const [pris, setPris] = useState([]);
  const { jouer } = useVoix();
  const versFr = item.sens === 'versFr';
  useEffect(() => {
    setPris([]);
    if (versFr) jouer(item.phrase.texte);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.cle]);

  const verifier = () => {
    const mots = pris.map((id) => item.tuiles.find((t) => t.id === id).m);
    const juste = corrigerTuiles(mots, item.attendues);
    jouer(item.phrase.texte);
    onRepondre({ juste, bonne: item.attendues[0], motsFaux: [], traduction: versFr ? null : item.phrase.fr });
  };

  return (
    <div>
      <Consigne>{versFr ? 'Traduis cette phrase' : 'Écris-la dans la langue'}</Consigne>
      <div className="mt-6 flex items-start gap-3">
        <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-or-100 text-or-700"><MessageCircle className="h-5 w-5" aria-hidden /></span>
        <div className="rounded-2xl rounded-tl-sm bg-paper px-4 py-3 shadow-soft ring-1 ring-nuit-900/10">
          <div className="flex items-center gap-3">
            {versFr && <BoutonVoix texte={item.phrase.texte} />}
            {versFr ? <PhraseIndices texte={item.question} connus={connus} /> : <p className="text-xl font-semibold text-nuit-900">{item.question}</p>}
          </div>
        </div>
      </div>
      <div className="mt-6 flex min-h-[124px] flex-wrap content-start gap-2 border-y-2 border-nuit-900/10 py-3" aria-label="Ta phrase" aria-live="polite">
        {pris.map((id) => {
          const t = item.tuiles.find((x) => x.id === id);
          return (
            <button key={id} type="button" disabled={verrouille} onClick={() => setPris(pris.filter((x) => x !== id))} className="min-h-[48px] rounded-xl bg-paper px-3 text-lg font-semibold text-nuit-900 shadow-[0_3px_0_rgba(12,42,58,0.15)] ring-2 ring-nuit-900/10">
              {t.m}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Les mots à placer">
        {item.tuiles.map((t) => {
          const utilise = pris.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              disabled={utilise || verrouille}
              onClick={() => {
                jouerSon('tap');
                setPris([...pris, t.id]);
                if (!versFr) jouer(t.m);
              }}
              className={`min-h-[48px] rounded-xl px-3 text-lg font-semibold transition motion-reduce:transition-none ${utilise ? 'bg-sable/70 text-transparent ring-2 ring-transparent' : 'bg-paper text-nuit-900 shadow-[0_3px_0_rgba(12,42,58,0.15)] ring-2 ring-nuit-900/10 hover:bg-white'}`}
              aria-label={utilise ? `${t.m}, déjà placé` : t.m}
            >
              {t.m}
            </button>
          );
        })}
      </div>
      {!verrouille && <Verifier barre={barre} pret={pris.length > 0} onClick={verifier} />}
    </div>
  );
}

// ---------------------------------------------------------------- ecrire
export function Ecrire({ item, verrouille, onRepondre, barre }) {
  const [texte, setTexte] = useState('');
  const champ = useRef(null);
  const { jouer } = useVoix();
  useEffect(() => {
    setTexte('');
    champ.current?.focus();
  }, [item.cle]);
  const verifier = () => {
    const r = corrigerTexte(texte, item.acceptees);
    if (r.juste) jouer(item.mot.mot);
    onRepondre({ juste: r.juste, presque: r.presque, bonne: item.mot.mot, motsFaux: r.juste ? [] : item.motIds });
  };
  return (
    <div>
      <Consigne>Écris « {item.mot.fr} »</Consigne>
      <p className="mt-2 text-ardoise">De mémoire, dans la langue. Les accents ne comptent pas.</p>
      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (texte.trim() && !verrouille) verifier();
        }}
      >
        <label htmlFor="reponse-ecrite" className="sr-only">Ta réponse</label>
        <input
          ref={champ}
          id="reponse-ecrite"
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          disabled={verrouille}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-h-[60px] w-full rounded-2xl border-2 border-nuit-900/15 bg-paper px-4 text-2xl font-semibold text-nuit-900 focus:border-teal-500 focus:outline-none"
        />
      </form>
      {!verrouille && <Verifier barre={barre} pret={texte.trim().length > 0} onClick={verifier} />}
    </div>
  );
}

// ---------------------------------------------------------------- fiche
export function EtapeFiche({ item, onRepondre, barre, couleur }) {
  const f = item.fiche;
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-teal-700">La règle</p>
      <h2 className="mt-1 font-display text-3xl font-bold text-nuit-900">{f.titre}</h2>
      <p className="mt-2 text-lg text-nuit-700">{f.resume}</p>
      <div className="mt-6">
        <FicheGrammaire fiche={f} Voix={BoutonVoix} couleur={couleur} />
      </div>
      <Verifier barre={barre} pret onClick={() => onRepondre({ neutre: true })} libelle="J’ai compris, on s’exerce" />
    </div>
  );
}

// ---------------------------------------------------------------- dialogue
export function EtapeDialogue({ item, onRepondre, barre, scene, Illustration }) {
  const d = item.dialogue;
  const [vues, setVues] = useState(1);
  const [traduites, setTraduites] = useState(new Set());
  const fin = useRef(null);
  const { jouer } = useVoix();
  useEffect(() => {
    jouer(d.repliques[vues - 1]?.texte);
    fin.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vues]);
  const tout = vues >= d.repliques.length;
  return (
    <div>
      {scene && Illustration ? (
        <div className="-mx-4 mb-4 overflow-hidden bg-sable/40 sm:mx-0 sm:rounded-3xl sm:shadow-card">
          <Illustration scene={scene} className="block h-auto w-full" titre={d.contexte} />
        </div>
      ) : (
        <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Une scène</p>
      )}
      <p className="mt-2 text-lg leading-relaxed text-nuit-700">{d.contexte}</p>
      <ol className="mt-6 space-y-3">
        {d.repliques.slice(0, vues).map((r, i) => {
          const a = r.qui === 'A';
          const voir = traduites.has(i);
          return (
            <li key={i} className={`flex ${a ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[88%] rounded-2xl px-4 py-3 shadow-soft ring-1 ${a ? 'rounded-tl-sm bg-paper ring-nuit-900/10' : 'rounded-tr-sm bg-teal-50 ring-teal-600/20'}`}>
                <p className="text-xs font-bold uppercase tracking-wide text-ardoise">{d.personnes[r.qui]}</p>
                <div className="mt-1 flex items-start gap-2">
                  <BoutonVoix texte={r.texte} lent={false} />
                  <p className="text-lg font-semibold leading-snug text-nuit-900">{r.texte}</p>
                </div>
                {voir && <p className="mt-1 text-ardoise">{r.fr}</p>}
                <button
                  type="button"
                  onClick={() => {
                    const n = new Set(traduites);
                    if (voir) n.delete(i);
                    else n.add(i);
                    setTraduites(n);
                  }}
                  className="mt-1 inline-flex min-h-[36px] items-center gap-1 text-sm font-semibold text-teal-700"
                >
                  {voir ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                  {voir ? 'Cacher la traduction' : 'Voir la traduction'}
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      <div ref={fin} />
      <Verifier
        barre={barre}
        pret
        onClick={() => (tout ? onRepondre({ neutre: true }) : setVues(vues + 1))}
        libelle={tout ? 'Aux questions' : 'La suite'}
      />
    </div>
  );
}

// ---------------------------------------------------------------- scene
// L'ouverture de la lecon : le dessin, le recit, et ce qu'on s'y dit.
export function EtapeScene({ item, onRepondre, barre, Illustration }) {
  const sc = item.scene;
  const [traduites, setTraduites] = useState(new Set());
  const { jouer, enCours, aVoix } = useVoix();
  const ech = sc.echange ?? [];
  useEffect(() => {
    if (ech[0]) jouer(ech[0].texte);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.cle]);
  // La scene parle : toucher un personnage lui fait dire ses repliques, tour a tour ; il bouge en parlant.
  const noms = (sc.personnages || []).map((p) => p.nom);
  const tour = useRef({});
  const quiParle = ech.find((r) => r.texte === enCours);
  const parle = quiParle ? noms.indexOf(quiParle.qui) : null;
  const toucher = (i) => {
    const siennes = ech.filter((r) => r.qui === noms[i] && aVoix(r.texte));
    if (!siennes.length) return;
    const n = ((tour.current[i] ?? -1) + 1) % siennes.length;
    tour.current[i] = n;
    jouer(siennes[n].texte);
  };
  const bulles = quiParle && parle >= 0 ? noms.map((_, i) => (i === parle ? quiParle.texte : null)) : null;
  return (
    <div>
      {Illustration && (
        <div className="relative -mx-4 overflow-hidden bg-sable/40 sm:mx-0 sm:rounded-3xl sm:shadow-card">
          <Illustration scene={sc} className="block h-auto w-full" titre={sc.recit} parle={parle >= 0 ? parle : null} onPersonnage={ech.some((r) => aVoix(r.texte)) ? toucher : null} bulles={bulles} />
          {ech.some((r) => aVoix(r.texte)) ? <p className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-paper/90 px-3 py-1 text-xs font-bold text-nuit-800">Touche un personnage pour l’entendre</p> : null}
        </div>
      )}
      <p className="mt-5 text-lg leading-relaxed text-nuit-800">{sc.recit}</p>
      {ech.length > 0 && (
        <ol className="mt-4 space-y-2">
          {ech.map((r, i) => {
            const voir = traduites.has(i);
            return (
              <li key={i} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-nuit-900/10">
                <p className="text-xs font-bold uppercase tracking-wide text-ardoise">{r.qui}</p>
                <div className="mt-1 flex items-start gap-2">
                  <BoutonVoix texte={r.texte} lent={false} />
                  <button
                    type="button"
                    onClick={() => {
                      const n = new Set(traduites);
                      if (voir) n.delete(i);
                      else n.add(i);
                      setTraduites(n);
                    }}
                    className="text-left"
                    aria-expanded={voir}
                  >
                    <span className="block text-lg font-semibold leading-snug text-nuit-900">{r.texte}</span>
                    <span className={`block ${voir ? 'text-ardoise' : 'text-sm font-semibold text-teal-700'}`}>{voir ? r.fr : 'Toucher pour traduire'}</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}
      <Verifier barre={barre} pret onClick={() => onRepondre({ neutre: true })} libelle="C’est parti" />
    </div>
  );
}

// ---------------------------------------------------------------- situation
// « Que dis-tu ? » : une situation en francais, des phrases dans la langue.
export function Situation({ item, verrouille, onRepondre, barre, reponseDonnee }) {
  const [choisi, setChoisi] = useState(null);
  const { jouer } = useVoix();
  useEffect(() => setChoisi(null), [item.cle]);
  const etat = (i) => {
    if (!verrouille) return i === choisi ? 'bg-teal-50 ring-2 ring-teal-500 shadow-[0_3px_0_#138571]' : 'bg-paper ring-2 ring-nuit-900/10 shadow-[0_3px_0_rgba(12,42,58,0.12)] hover:bg-white';
    if (i === item.reponse) return 'bg-teal-50 ring-2 ring-teal-500';
    if (i === (reponseDonnee ?? choisi)) return 'bg-brique-50 ring-2 ring-brique-400';
    return 'bg-paper ring-1 ring-nuit-900/10 opacity-50';
  };
  return (
    <div>
      <Consigne>Que dis-tu ?</Consigne>
      <p className="mt-4 rounded-2xl bg-or-50 px-4 py-3 text-lg leading-relaxed text-nuit-800 ring-1 ring-or-200">{item.situation}</p>
      <ul className="mt-6 grid gap-3" role="radiogroup" aria-label="Ce que tu dirais">
        {item.options.map((o, i) => (
          <li key={`${o}-${i}`}>
            <button
              type="button"
              role="radio"
              aria-checked={choisi === i}
              disabled={verrouille}
              onClick={() => {
                jouerSon('tap');
                setChoisi(i);
                jouer(o);
              }}
              className={`flex min-h-[60px] w-full items-center rounded-2xl px-4 py-3 text-left text-lg font-semibold text-nuit-900 transition motion-reduce:transition-none ${etat(i)}`}
            >
              « {o} »
            </button>
          </li>
        ))}
      </ul>
      {!verrouille && (
        <Verifier
          barre={barre}
          pret={choisi !== null}
          onClick={() => onRepondre({ juste: choisi === item.reponse, bonne: item.options[item.reponse], explication: item.explication, choisi })}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- image
// « Choisis l'image » : le mot dans la langue, quatre dessins.
export function ImageChoix({ item, verrouille, onRepondre, barre, reponseDonnee, Dessin }) {
  const [choisi, setChoisi] = useState(null);
  const { jouer } = useVoix();
  useEffect(() => {
    setChoisi(null);
    jouer(item.mot.mot);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.cle]);
  const style = (i) => {
    if (!verrouille) return i === choisi ? 'bg-teal-50 ring-4 ring-teal-500' : 'bg-paper ring-2 ring-nuit-900/10 hover:bg-white';
    if (i === item.reponse) return 'bg-teal-50 ring-4 ring-teal-500';
    if (i === (reponseDonnee ?? choisi)) return 'bg-brique-50 ring-4 ring-brique-400';
    return 'bg-paper ring-1 ring-nuit-900/10 opacity-50';
  };
  return (
    <div>
      <Consigne>Quelle image ?</Consigne>
      <div className="mt-5 flex items-center gap-3">
        <BoutonVoix texte={item.mot.mot} lent={false} />
        <span className="font-display text-3xl font-bold text-nuit-900">{item.mot.mot}</span>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Les images">
        {item.options.map((o, i) => (
          <li key={o.id}>
            <button
              type="button"
              role="radio"
              aria-checked={choisi === i}
              aria-label={verrouille ? o.fr : `Image ${i + 1}`}
              disabled={verrouille}
              onClick={() => {
                jouerSon('tap');
                setChoisi(i);
              }}
              className={`flex aspect-square w-full flex-col items-center justify-center rounded-3xl p-3 transition motion-reduce:transition-none ${style(i)}`}
            >
              {Dessin && <Dessin cle={o.image} className="h-full max-h-[140px] w-full" />}
              {verrouille && <span className="mt-1 text-sm font-semibold text-nuit-800">{o.fr}</span>}
            </button>
          </li>
        ))}
      </ul>
      {!verrouille && (
        <Verifier
          barre={barre}
          pret={choisi !== null}
          onClick={() => onRepondre({ juste: choisi === item.reponse, bonne: item.mot.fr, motsFaux: choisi === item.reponse ? [] : item.motIds, choisi })}
        />
      )}
    </div>
  );
}
