'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, Mic, Play, RotateCcw, Square, Star } from 'lucide-react';

import { corrigerTexte, melanger } from '@/lib/langues/exercices';
import { ecrire, lire } from '@/lib/langues/progression';
import { basculerFavori, estFavori, grilleMotsMeles, jouable, lettres, tuilesLettres } from '@/lib/langues/pratique';
import { Dessin } from '@/components/scenes/Dessin';
import { BoutonVoix, useVoix } from '../Voix';
import { jouerSon } from '@/lib/langues/sons';
import { useProgression } from '../useProgression';

// Chaque jeu recoit { mots, langue, lexique, finir } et appelle
// finir({ [id]: juste }) une fois la partie terminee.

const btn = 'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-5 font-display text-lg font-bold transition active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none';
export const btnVert = `${btn} bg-teal-500 text-white shadow-[0_4px_0_#0E6B5A] hover:bg-teal-400`;
export const btnOr = `${btn} bg-or-400 text-nuit-900 shadow-[0_4px_0_#A87A1E] hover:bg-or-300`;
export const btnClair = `${btn} bg-paper text-nuit-900 ring-2 ring-nuit-900/10 hover:bg-sable/50`;
const carte = 'rounded-3xl bg-paper p-5 shadow-card ring-1 ring-nuit-900/5 sm:p-7';

function Barre({ fait, total }) {
  return (
    <div className="mb-5 h-3 overflow-hidden rounded-full bg-nuit-900/10" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={fait}>
      <div className="h-full rounded-full bg-or-400 transition-all duration-500" style={{ width: `${(100 * fait) / Math.max(1, total)}%` }} />
    </div>
  );
}

/** L'etoile des favoris (un mot jamais vu entre du meme coup dans « mes mots »). */
export function Etoile({ langue, id, className = '' }) {
  const { etat } = useProgression();
  const actif = estFavori(etat, langue, id);
  return (
    <button
      type="button"
      onClick={(ev) => { ev.stopPropagation(); ecrire(basculerFavori(lire(), langue, id)); }}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition hover:bg-or-50 ${className}`}
      aria-pressed={actif}
      aria-label={actif ? 'Retirer des favoris' : 'Ajouter à mes favoris'}
    >
      <Star className={`h-6 w-6 ${actif ? 'fill-or-400 text-or-500' : 'text-ardoise'}`} aria-hidden />
    </button>
  );
}

function Image({ m, className = 'h-28 w-28' }) {
  return m.image ? <Dessin cle={m.image} className={className} titre={m.fr} /> : null;
}

function Exemple({ m }) {
  if (!m.exemple) return null;
  return (
    <div className="mt-4 flex items-start gap-3 rounded-2xl bg-sable/40 px-4 py-3 text-left">
      <BoutonVoix texte={m.exemple.texte} lent={false} />
      <p>
        <span className="block font-semibold text-nuit-900">{m.exemple.texte}</span>
        <span className="block text-ardoise">{m.exemple.fr}</span>
      </p>
    </div>
  );
}

// ------------------------------------------------------------------ cartes
export function Cartes({ mots, langue, finir }) {
  const [i, setI] = useState(0);
  const [tourne, setTourne] = useState(false);
  const res = useRef({});
  const { jouer } = useVoix();
  const m = mots[i];
  useEffect(() => { jouer(m.mot); }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const noter = (ok) => {
    res.current[m.id] = ok;
    if (i + 1 >= mots.length) finir(res.current);
    else { setTourne(false); setI(i + 1); }
  };
  return (
    <div>
      <Barre fait={i} total={mots.length} />
      <div className="[perspective:1200px]">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setTourne((t) => !t)}
          onKeyDown={(ev) => { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); setTourne((t) => !t); } }}
          className={`relative min-h-[380px] cursor-pointer transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${tourne ? '[transform:rotateY(180deg)]' : ''}`}
          aria-label={tourne ? 'Carte retournée' : 'Retourner la carte'}
        >
          <div className={`${carte} absolute inset-0 flex flex-col items-center justify-center text-center [backface-visibility:hidden]`}>
            <div className="absolute right-3 top-3"><Etoile langue={langue.cle} id={m.id} /></div>
            <Image m={m} className="h-32 w-32" />
            <p lang="x-cible" className="mt-3 break-words font-display text-5xl font-bold text-nuit-900">{m.mot}</p>
            <div className="mt-4" onClick={(ev) => ev.stopPropagation()}><BoutonVoix texte={m.mot} taille="grand" /></div>
            <p className="mt-5 text-sm font-semibold text-ardoise">Tu sais ce que ça veut dire ? Touche la carte.</p>
          </div>
          <div className={`${carte} absolute inset-0 flex flex-col items-center justify-center text-center [backface-visibility:hidden] [transform:rotateY(180deg)]`}>
            <p lang="x-cible" className="font-display text-2xl font-bold text-teal-700">{m.mot}</p>
            <p className="mt-2 font-display text-4xl font-bold text-nuit-900">{m.fr}</p>
            {m.autresFr?.length ? <p className="mt-1 text-ardoise">{m.autresFr.join(', ')}</p> : null}
            <div className="w-full" onClick={(ev) => ev.stopPropagation()}><Exemple m={m} /></div>
          </div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {tourne ? (
          <>
            <button type="button" className={btnClair} onClick={() => noter(false)}><RotateCcw className="h-5 w-5" aria-hidden /> À revoir</button>
            <button type="button" className={btnVert} onClick={() => noter(true)}><Check className="h-5 w-5" aria-hidden /> Je savais</button>
          </>
        ) : (
          <button type="button" className={`${btnVert} col-span-2`} onClick={() => setTourne(true)}>Retourner la carte</button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ ecoute
export function Ecoute({ mots, lexique, finir }) {
  const [i, setI] = useState(0);
  const [choix, setChoix] = useState(null);
  const res = useRef({});
  const { jouer } = useVoix();
  const m = mots[i];
  const options = useMemo(() => {
    const autres = melanger(lexique.filter((x) => x.id !== m.id && x.mot !== m.mot)).slice(0, 3);
    return melanger([m, ...autres]);
  }, [m, lexique]);
  useEffect(() => { setChoix(null); const t = setTimeout(() => jouer(m.mot), 250); return () => clearTimeout(t); }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const repondre = (o) => {
    if (choix) return;
    setChoix(o.id);
    res.current[m.id] = o.id === m.id;
    jouerSon(o.id === m.id ? 'juste' : 'faux');
  };
  const suite = () => (i + 1 >= mots.length ? finir(res.current) : setI(i + 1));
  return (
    <div>
      <Barre fait={i} total={mots.length} />
      <div className={`${carte} text-center`}>
        <p className="font-display text-2xl font-bold text-nuit-900">Qu’as-tu entendu ?</p>
        <div className="mt-5 flex justify-center"><BoutonVoix texte={m.mot} taille="grand" /></div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {options.map((o) => {
            const bon = choix && o.id === m.id;
            const faux = choix === o.id && o.id !== m.id;
            return (
              <button key={o.id} type="button" onClick={() => repondre(o)} disabled={Boolean(choix)} lang="x-cible"
                className={`min-h-[60px] rounded-2xl px-4 font-display text-2xl font-bold ring-2 transition ${bon ? 'bg-teal-50 text-teal-800 ring-teal-500' : faux ? 'bg-red-50 text-red-700 ring-red-400' : 'bg-paper text-nuit-900 ring-nuit-900/10 hover:bg-sable/40'}`}>
                {o.mot}
              </button>
            );
          })}
        </div>
        {choix && (
          <div className="mt-5">
            <p className={`font-bold ${choix === m.id ? 'text-teal-700' : 'text-red-700'}`}>{choix === m.id ? 'Bien entendu !' : `C’était « ${m.mot} ».`} <span className="font-normal text-nuit-800">{m.mot} : {m.fr}</span></p>
            <Exemple m={m} />
          </div>
        )}
      </div>
      {choix && <button type="button" className={`${btnVert} mt-6 w-full`} onClick={suite}>Continuer</button>}
    </div>
  );
}

// ---------------------------------------------------------------- ecriture
export function Ecriture({ mots, finir }) {
  const [i, setI] = useState(0);
  const [texte, setTexte] = useState('');
  const [indices, setIndices] = useState(0);
  const [verdict, setVerdict] = useState(null);
  const res = useRef({});
  const champ = useRef(null);
  const { jouer } = useVoix();
  const m = mots[i];
  const tuiles = useMemo(() => tuilesLettres(m.mot, 3), [m]);
  useEffect(() => { setTexte(''); setIndices(0); setVerdict(null); champ.current?.focus(); }, [i]);
  const verifier = () => {
    const v = corrigerTexte(texte, [m.mot]);
    setVerdict(v);
    res.current[m.id] = v.juste && indices <= 1;
    jouerSon(v.juste ? 'juste' : 'faux');
    jouer(m.mot);
  };
  const indice = () => {
    const l = lettres(m.mot);
    setIndices((n) => n + 1);
    setTexte(l.slice(0, Math.min(l.length, indices + 1)).join(''));
    champ.current?.focus();
  };
  const suite = () => (i + 1 >= mots.length ? finir(res.current) : setI(i + 1));
  return (
    <div>
      <Barre fait={i} total={mots.length} />
      <div className={`${carte} text-center`}>
        <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Écris-le pour le retenir</p>
        <div className="mt-3 flex justify-center"><Image m={m} /></div>
        <p className="mt-2 font-display text-3xl font-bold text-nuit-900">{m.fr}</p>
        <form onSubmit={(ev) => { ev.preventDefault(); if (!verdict && texte.trim()) verifier(); }} className="mt-5">
          <input
            ref={champ}
            value={texte}
            onChange={(ev) => setTexte(ev.target.value)}
            disabled={Boolean(verdict)}
            autoCapitalize="none" autoComplete="off" autoCorrect="off" spellCheck={false} lang="x-cible"
            className="w-full rounded-2xl bg-white px-4 py-4 text-center font-display text-3xl font-bold text-nuit-900 ring-2 ring-nuit-900/15 focus:outline-none focus:ring-teal-500"
            placeholder="…"
            aria-label={`Le mot pour « ${m.fr} »`}
          />
        </form>
        {!verdict && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {tuiles.map((t) => (
              <button key={t.i} type="button" onClick={() => { setTexte((x) => x + t.x); champ.current?.focus(); }} className="h-12 w-12 rounded-xl bg-white font-display text-xl font-bold text-nuit-900 shadow-[0_3px_0_rgba(12,42,58,0.15)] ring-1 ring-nuit-900/10 active:translate-y-[2px]">{t.x}</button>
            ))}
            <button type="button" onClick={() => setTexte((x) => x.slice(0, -1))} className="h-12 rounded-xl bg-or-400 px-4 font-bold text-nuit-900" aria-label="Effacer une lettre">⌫</button>
          </div>
        )}
        {verdict && (
          <div className="mt-5">
            <p className={`font-display text-xl font-bold ${verdict.juste ? 'text-teal-700' : 'text-red-700'}`}>
              {verdict.juste ? (verdict.presque ? 'Presque parfait !' : 'Parfait !') : 'Pas tout à fait.'}
            </p>
            <div className="mt-2 flex items-center justify-center gap-3"><BoutonVoix texte={m.mot} /><span lang="x-cible" className="font-display text-3xl font-bold text-nuit-900">{m.mot}</span></div>
            <Exemple m={m} />
          </div>
        )}
      </div>
      <div className="mt-6 grid grid-cols-[auto_1fr] gap-3">
        {!verdict ? (
          <>
            <button type="button" className={btnClair} onClick={indice} aria-label="Un indice"><Lightbulb className="h-5 w-5 text-or-500" aria-hidden /></button>
            <button type="button" className={btnVert} onClick={verifier} disabled={!texte.trim()}>Vérifier</button>
          </>
        ) : (
          <button type="button" className={`${btnVert} col-span-2`} onClick={suite}>Continuer</button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ parler
/**
 * ECOUTER ET REPETER. On ecoute le modele, on s'enregistre, on compare les
 * deux voix, puis on juge soi-meme. Pas de note automatique : aucun
 * reconnaisseur ne juge encore bien les tons de nos langues, et un faux
 * « bravo » apprend pire que pas de note du tout.
 */
export function Parler({ mots, finir }) {
  const [i, setI] = useState(0);
  const [etat, setEtat] = useState('pret'); // pret | enreg | fini | refuse
  const [maVoix, setMaVoix] = useState(null);
  const res = useRef({});
  const rec = useRef(null);
  const { jouer } = useVoix();
  const m = mots[i];
  const texte = m.texteParle || m.mot;
  useEffect(() => { setEtat((e) => (e === 'refuse' ? e : 'pret')); setMaVoix(null); const t = setTimeout(() => jouer(texte), 300); return () => clearTimeout(t); }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { try { rec.current?.stop(); } catch { /* deja arrete */ } }, []);

  const commencer = async () => {
    try {
      const flux = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(flux);
      const morceaux = [];
      r.ondataavailable = (ev) => morceaux.push(ev.data);
      r.onstop = () => {
        flux.getTracks().forEach((t) => t.stop());
        setMaVoix(URL.createObjectURL(new Blob(morceaux, { type: r.mimeType })));
        setEtat('fini');
      };
      rec.current = r;
      r.start();
      setEtat('enreg');
      setTimeout(() => { if (r.state === 'recording') r.stop(); }, 8000);
    } catch {
      setEtat('refuse');
    }
  };
  const juger = (ok) => {
    res.current[m.id] = ok;
    if (i + 1 >= mots.length) finir(res.current);
    else setI(i + 1);
  };
  return (
    <div>
      <Barre fait={i} total={mots.length} />
      <div className={`${carte} text-center`}>
        <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Écoute, puis répète</p>
        <p lang="x-cible" className="mt-3 font-display text-3xl font-bold leading-snug text-nuit-900 sm:text-4xl">{texte}</p>
        <p className="mt-1 text-lg text-ardoise">{m.texteParle ? m.exemple.fr : m.fr}</p>
        <div className="mt-5 flex justify-center"><BoutonVoix texte={texte} taille="grand" /></div>
        <div className="mt-6">
          {etat === 'pret' && <button type="button" className={btnOr} onClick={commencer}><Mic className="h-5 w-5" aria-hidden /> M’enregistrer</button>}
          {etat === 'enreg' && <button type="button" className={`${btn} bg-red-500 text-white shadow-[0_4px_0_#991B1B]`} onClick={() => rec.current?.stop()}><Square className="h-5 w-5 animate-pulse" aria-hidden /> Arrêter</button>}
          {etat === 'refuse' && <p className="rounded-2xl bg-or-50 px-4 py-3 text-nuit-800">Le micro n’est pas disponible. Répète à voix haute après le modèle, puis juge-toi.</p>}
          {etat === 'fini' && maVoix && (
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" className={btnClair} onClick={() => jouer(texte)}><Play className="h-5 w-5" aria-hidden /> Le modèle</button>
              <button type="button" className={btnClair} onClick={() => new Audio(maVoix).play()}><Play className="h-5 w-5 text-or-500" aria-hidden /> Ma voix</button>
              <button type="button" className={btnClair} onClick={commencer}><RotateCcw className="h-5 w-5" aria-hidden /> Recommencer</button>
            </div>
          )}
        </div>
      </div>
      {(etat === 'fini' || etat === 'refuse') && (
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" className={btnClair} onClick={() => juger(false)}>À retravailler</button>
          <button type="button" className={btnVert} onClick={() => juger(true)}>Je l’ai bien dit</button>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------- mots meles
export function MotsMeles({ mots, finir }) {
  const choisis = useMemo(() => mots.filter((m) => jouable(m)).slice(0, 7), [mots]);
  const { grille, places } = useMemo(() => grilleMotsMeles(choisis, 9), [choisis]);
  const [debut, setDebut] = useState(null);
  const [fin, setFin] = useState(null); // la case sous le doigt pendant qu'on glisse
  const glisse = useRef(false);
  const [trouves, setTrouves] = useState({});
  const [montrer, setMontrer] = useState(false);
  const [carteMot, setCarteMot] = useState(null);
  const { jouer } = useVoix();
  const placesUtiles = places.filter((p) => choisis.some((m) => m.id === p.id));
  const parCase = useMemo(() => {
    const r = {};
    for (const [id, ok] of Object.entries(trouves)) if (ok) for (const [a, b] of placesUtiles.find((p) => p.id === id)?.cases || []) r[`${a}-${b}`] = true;
    return r;
  }, [trouves, placesUtiles]);

  // Le chemin en ligne droite (ligne, colonne ou diagonale) d'une case a l'autre, ou null.
  const cheminEntre = ([r0, c0], [r, c]) => {
    if (!(r === r0 || c === c0 || Math.abs(r - r0) === Math.abs(c - c0))) return null;
    const dr = Math.sign(r - r0);
    const dc = Math.sign(c - c0);
    const long = Math.max(Math.abs(r - r0), Math.abs(c - c0)) + 1;
    return Array.from({ length: long }, (_, k) => `${r0 + dr * k}-${c0 + dc * k}`);
  };
  const valider = (a, b) => {
    const chemin = cheminEntre(a, b);
    if (!chemin) return;
    const cle = [...chemin].sort().join('|');
    const p = placesUtiles.find((x) => !trouves[x.id] && x.cases.map(([u, v]) => `${u}-${v}`).sort().join('|') === cle);
    if (p) {
      const m = choisis.find((x) => x.id === p.id);
      setTrouves((t) => ({ ...t, [p.id]: true }));
      jouerSon('paire');
      setCarteMot(m);
      jouer(m.mot);
    }
  };
  // Deux facons de jouer : glisser de la premiere lettre a la derniere (souris ou doigt),
  // ou toucher la premiere puis la derniere. Le clavier garde la seconde.
  const toucher = (r, c) => {
    if (!debut) { setDebut([r, c]); return; }
    const a = debut;
    setDebut(null);
    valider(a, [r, c]);
  };
  const caseSous = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-case]');
    return el ? el.dataset.case.split('-').map(Number) : null;
  };
  const appui = (e) => {
    const k = caseSous(e);
    if (!k) return;
    e.preventDefault();
    if (debut) { toucher(k[0], k[1]); return; } // second toucher
    glisse.current = true;
    setDebut(k);
    setFin(k);
  };
  const deplacement = (e) => {
    if (!glisse.current) return;
    const k = caseSous(e);
    if (k && (!fin || k[0] !== fin[0] || k[1] !== fin[1])) setFin(k);
  };
  const relache = (e) => {
    if (!glisse.current) return;
    glisse.current = false;
    const k = caseSous(e) || fin;
    setFin(null);
    if (k && debut && (k[0] !== debut[0] || k[1] !== debut[1])) {
      const a = debut;
      setDebut(null);
      valider(a, k);
    } // sinon : un simple toucher, la premiere lettre reste choisie
  };
  const apercu = useMemo(() => new Set(debut && fin ? cheminEntre(debut, fin) || [] : []), [debut, fin]); // eslint-disable-line react-hooks/exhaustive-deps

  const tousTrouves = placesUtiles.length > 0 && placesUtiles.every((p) => trouves[p.id]);
  const terminer = () => finir(Object.fromEntries(placesUtiles.map((p) => [p.id, Boolean(trouves[p.id])])));

  return (
    <div>
      <div className={`${carte} !p-4`}>
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider text-or-700">Trouve ces mots</p>
          <span className="text-sm font-semibold text-ardoise">{Object.keys(trouves).length} / {placesUtiles.length}</span>
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {placesUtiles.map((p) => {
            const m = choisis.find((x) => x.id === p.id);
            return (
              <li key={p.id} className={`font-semibold ${trouves[p.id] ? 'text-ardoise line-through' : 'text-nuit-900'}`}>
                {m.fr}{(montrer || trouves[p.id]) && <span lang="x-cible" className="ml-1 text-teal-700">({m.mot})</span>}
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={() => setMontrer((x) => !x)} className="mt-2 text-sm font-semibold text-teal-700 underline">{montrer ? 'Cacher les mots' : 'Montrer les mots à trouver'}</button>
      </div>
      <p className="mt-4 text-center text-sm text-ardoise">Glisse de la première lettre à la dernière, ou touche l’une puis l’autre.</p>
      <div className="mx-auto mt-2 grid max-w-[420px] touch-none select-none grid-cols-9 gap-1 rounded-3xl bg-paper p-2 shadow-card ring-1 ring-nuit-900/5" role="grid" aria-label="Grille de mots mêlés"
        onPointerDown={appui} onPointerMove={deplacement} onPointerUp={relache} onPointerCancel={() => { glisse.current = false; setFin(null); }}>
        {grille.map((ligne, r) => ligne.map((x, c) => {
          const k = `${r}-${c}`;
          const sel = (debut && debut[0] === r && debut[1] === c) || apercu.has(k);
          return (
            <button key={k} type="button" data-case={k} onClick={(e) => { if (e.detail === 0) toucher(r, c); }}
              className={`aspect-square rounded-lg font-display text-lg font-bold uppercase transition sm:text-xl ${parCase[k] ? 'bg-teal-500 text-white' : sel ? 'bg-or-400 text-nuit-900' : 'text-nuit-800 hover:bg-sable/60'}`}>
              {x}
            </button>
          );
        }))}
      </div>
      <div className="mt-6 grid gap-3">
        {tousTrouves ? <button type="button" className={btnVert} onClick={terminer}>Terminer</button> : <button type="button" className={btnClair} onClick={terminer}>J’arrête là</button>}
      </div>
      {carteMot && (
        <div className="fixed inset-x-0 bottom-0 z-40 p-3 sm:p-6" role="dialog" aria-label={`Mot trouvé : ${carteMot.mot}`}>
          <div className="mx-auto max-w-xl rounded-3xl bg-paper p-5 shadow-2xl ring-1 ring-nuit-900/10">
            <p className="font-display text-2xl font-bold text-teal-700">Super !</p>
            <div className="mt-2 flex items-center gap-3">
              <span lang="x-cible" className="font-display text-3xl font-bold text-nuit-900">{carteMot.mot}</span>
              <BoutonVoix texte={carteMot.mot} lent={false} />
            </div>
            <p className="mt-1 text-lg text-nuit-700">{carteMot.fr}</p>
            <Exemple m={carteMot} />
            <button type="button" className={`${btnVert} mt-4 w-full`} onClick={() => setCarteMot(null)}>Continuer</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------- lettres melees
export function LettresMelees({ mots, finir }) {
  const liste = useMemo(() => mots.filter((m) => jouable(m, 10)).slice(0, 8), [mots]);
  const [i, setI] = useState(0);
  const [pris, setPris] = useState([]);
  const [rates, setRates] = useState(0);
  const [etat, setEtat] = useState(null); // null | juste | faux | montre
  const res = useRef({});
  const { jouer } = useVoix();
  const m = liste[i];
  const cible = useMemo(() => (m ? lettres(m.mot) : []), [m]);
  const tuiles = useMemo(() => (m ? tuilesLettres(m.mot, 2) : []), [m]);
  useEffect(() => { setPris([]); setRates(0); setEtat(null); }, [i]);
  useEffect(() => {
    if (!m || pris.length !== cible.length || etat) return;
    const mot = pris.map((k) => tuiles[k].x).join('');
    if (mot === cible.join('')) {
      setEtat('juste');
      jouerSon('juste');
      res.current[m.id] = rates === 0;
      jouer(m.mot);
    } else if (rates >= 1) {
      setEtat('montre');
      res.current[m.id] = false;
      jouer(m.mot);
    } else {
      setEtat('faux');
      jouerSon('faux');
      setRates(1);
      setTimeout(() => { setPris([]); setEtat(null); }, 900);
    }
  }, [pris]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <p className="text-center">Pas assez de mots pour ce jeu.</p>;
  const suite = () => (i + 1 >= liste.length ? finir(res.current) : setI(i + 1));
  return (
    <div>
      <Barre fait={i} total={liste.length} />
      <div className={`${carte} text-center ${etat === 'faux' ? 'animate-[secousse_0.4s]' : ''}`}>
        <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Remets les lettres dans l’ordre</p>
        <div className="mt-3 flex justify-center"><Image m={m} /></div>
        <p className="mt-2 font-display text-3xl font-bold text-nuit-900">{m.fr}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-1.5" aria-live="polite">
          {cible.map((_, k) => {
            const t = pris[k] !== undefined ? tuiles[pris[k]].x : etat === 'montre' ? cible[k] : '';
            return (
              <button key={k} type="button" disabled={Boolean(etat)} onClick={() => setPris((p) => p.slice(0, k))}
                className={`h-14 w-11 rounded-xl border-b-4 font-display text-2xl font-bold uppercase ${etat === 'juste' ? 'border-teal-600 bg-teal-50 text-teal-800' : etat === 'faux' ? 'border-red-400 bg-red-50 text-red-700' : etat === 'montre' ? 'border-or-500 bg-or-50 text-nuit-900' : 'border-nuit-900/20 bg-sable/40 text-nuit-900'}`}>
                {t}
              </button>
            );
          })}
        </div>
        {!etat && (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {tuiles.map((t, k) => (
              <button key={t.i} type="button" disabled={pris.includes(k)} onClick={() => setPris((p) => [...p, k])}
                className="h-14 w-14 rounded-full bg-white font-display text-2xl font-bold uppercase text-nuit-900 shadow-[0_3px_0_rgba(12,42,58,0.15)] ring-1 ring-nuit-900/10 transition disabled:opacity-20 active:translate-y-[2px]">
                {t.x}
              </button>
            ))}
          </div>
        )}
        {(etat === 'juste' || etat === 'montre') && (
          <div className="mt-5">
            <p className={`font-display text-xl font-bold ${etat === 'juste' ? 'text-teal-700' : 'text-or-700'}`}>{etat === 'juste' ? 'Bravo !' : 'Voici le mot.'}</p>
            <Exemple m={m} />
          </div>
        )}
      </div>
      {(etat === 'juste' || etat === 'montre') && <button type="button" className={`${btnVert} mt-6 w-full`} onClick={suite}>Continuer</button>}
    </div>
  );
}

// ------------------------------------------------------------------ paires
export function Paires({ mots, finir }) {
  const lot = useMemo(() => mots.slice(0, 6), [mots]);
  const gauche = useMemo(() => melanger(lot), [lot]);
  const droite = useMemo(() => melanger(lot), [lot]);
  const [sel, setSel] = useState(null);
  const [faites, setFaites] = useState({});
  const [faux, setFaux] = useState(null);
  const res = useRef({});
  const { jouer } = useVoix();
  const choisirDroite = (m) => {
    if (!sel || faites[m.id]) return;
    if (sel.id === m.id) {
      setFaites((f) => ({ ...f, [m.id]: true }));
      if (res.current[m.id] === undefined) res.current[m.id] = true;
      jouerSon('paire');
      jouer(m.mot);
      setSel(null);
      if (Object.keys(faites).length + 1 === lot.length) setTimeout(() => finir(res.current), 700);
    } else {
      res.current[sel.id] = false;
      setFaux(m.id);
      setTimeout(() => { setFaux(null); setSel(null); }, 600);
    }
  };
  const tuile = 'min-h-[60px] w-full rounded-2xl px-3 text-lg font-bold ring-2 transition';
  return (
    <div>
      <p className="mb-4 text-center font-display text-2xl font-bold text-nuit-900">Relie chaque mot à son sens</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-3">
          {gauche.map((m) => (
            <button key={m.id} type="button" lang="x-cible" disabled={faites[m.id]} onClick={() => { setSel(m); jouer(m.mot); }}
              className={`${tuile} font-display ${faites[m.id] ? 'bg-teal-50 text-teal-700/50 ring-teal-200' : sel?.id === m.id ? 'bg-or-100 text-nuit-900 ring-or-400' : 'bg-paper text-nuit-900 ring-nuit-900/10'}`}>
              {m.mot}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {droite.map((m) => (
            <button key={m.id} type="button" disabled={faites[m.id]} onClick={() => choisirDroite(m)}
              className={`${tuile} ${faites[m.id] ? 'bg-teal-50 text-teal-700/50 ring-teal-200' : faux === m.id ? 'bg-red-50 text-red-700 ring-red-400' : 'bg-paper text-nuit-900 ring-nuit-900/10'}`}>
              {m.fr}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

