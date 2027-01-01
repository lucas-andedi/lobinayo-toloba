'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Eye, EyeOff, Music, Pause, Play, RotateCcw, Snail, X } from 'lucide-react';

import { lireMelodie } from '@/lib/musique/notation';
import { jouer } from '@/components/musique/voix';
import { demarrer, maintenant } from '@/components/musique/moteur';
import { melanger, normaliser } from '@/lib/langues/exercices';
import { jouerSon } from '@/lib/langues/sons';
import { suivre } from '@/lib/suivi';

/**
 * LE LECTEUR D'UNE CHANSON. La melodie est jouee par le navigateur (likembe,
 * flute ou piano, sans fichier audio) et chaque syllabe s'allume au moment ou
 * on doit la chanter, comme au karaoke. Puis un petit exercice : retrouver le
 * mot qui manque dans chaque vers.
 *
 * chanson : { titre, vers: [{ paroles, fr }], note } ; melodie : { musique, tempo }.
 */

// « Mbo·te, mbo·te » -> [{ mot: [syllabes…] }] ; « _ » prolonge la syllabe precedente.
function decouper(vers) {
  return vers.map((v) =>
    v.paroles
      .trim()
      .split(/\s+/)
      .map((mot) => mot.split('·')),
  );
}

const INSTRUMENTS = [
  ['likembe', 'Likembé'],
  ['flute', 'Flûte'],
  ['piano', 'Piano'],
];

export function LecteurChanson({ chanson, melodie, couleur, langue, cle }) {
  const notes = useMemo(() => lireMelodie(melodie.musique).notes.filter((n) => n.n !== 'R' || true), [melodie.musique]);
  const vers = useMemo(() => decouper(chanson.vers), [chanson.vers]);
  // A chaque note chantee, la position (vers, mot, syllabe) qu'elle allume.
  const places = useMemo(() => {
    const r = [];
    let precedente = null;
    vers.forEach((mots, iv) => mots.forEach((syls, im) => syls.forEach((s, is) => {
      if (s === '_' && precedente) r.push(precedente);
      else {
        precedente = { iv, im, is };
        r.push(precedente);
      }
    })));
    return r;
  }, [vers]);

  const [lecture, setLecture] = useState(false);
  const [actif, setActif] = useState(null);
  const [lent, setLent] = useState(false);
  const [instrument, setInstrument] = useState('likembe');
  const [traduction, setTraduction] = useState(true);
  const minuteur = useRef(null);
  const sons = useRef([]);

  const arreter = () => {
    cancelAnimationFrame(minuteur.current);
    sons.current.forEach((s) => s.arreter?.());
    sons.current = [];
    setLecture(false);
    setActif(null);
  };
  useEffect(() => () => arreter(), []); // eslint-disable-line react-hooks/exhaustive-deps

  const lancer = () => {
    if (lecture) {
      arreter();
      return;
    }
    const ctx = demarrer();
    if (!ctx) return;
    suivre('chanson', { l: langue, k: cle });
    const temps = 60 / (melodie.tempo * (lent ? 0.7 : 1));
    const t0 = maintenant() + 0.25;
    const chantees = [];
    for (const n of notes) {
      if (n.n === 'R') continue;
      chantees.push({ debut: t0 + n.t * temps, fin: t0 + (n.t + n.d) * temps });
      sons.current.push(jouer(instrument, n.n, { quand: t0 + n.t * temps, duree: n.d * temps * 0.95, vel: 0.8 }));
    }
    setLecture(true);
    const avancer = () => {
      const t = maintenant();
      const k = chantees.findIndex((c) => t >= c.debut && t < c.fin);
      setActif(k >= 0 ? places[k] ?? null : null);
      if (t > chantees[chantees.length - 1].fin + 0.2) {
        setLecture(false);
        setActif(null);
        return;
      }
      minuteur.current = requestAnimationFrame(avancer);
    };
    minuteur.current = requestAnimationFrame(avancer);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={lancer}
            className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-6 font-display text-lg font-bold text-white shadow-[0_4px_0_rgba(0,0,0,0.25)]"
            style={{ background: couleur }}
          >
            {lecture ? <Pause className="h-5 w-5" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
            {lecture ? 'Arrêter' : 'Écouter et chanter'}
          </button>
          <button type="button" onClick={() => setLent(!lent)} aria-pressed={lent} disabled={lecture} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1 ${lent ? 'bg-nuit-900 text-creme ring-nuit-900' : 'bg-paper text-nuit-800 ring-nuit-900/15'}`}>
            <Snail className="h-4 w-4" aria-hidden /> Lentement
          </button>
          <button type="button" onClick={() => setTraduction(!traduction)} aria-pressed={traduction} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-paper px-4 text-sm font-semibold text-nuit-800 ring-1 ring-nuit-900/15">
            {traduction ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />} Traduction
          </button>
          <label className="inline-flex items-center gap-2 text-sm text-ardoise">
            <Music className="h-4 w-4" aria-hidden />
            <span className="sr-only">Instrument</span>
            <select value={instrument} onChange={(e) => setInstrument(e.target.value)} disabled={lecture} className="min-h-[44px] rounded-full border border-nuit-900/15 bg-paper px-3 text-sm text-nuit-900">
              {INSTRUMENTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>

        <ol className="mt-6 space-y-3" aria-label="Les paroles">
          {vers.map((mots, iv) => (
            <li key={iv} className={`rounded-2xl px-4 py-3 transition-colors motion-reduce:transition-none ${actif?.iv === iv ? 'bg-paper shadow-soft ring-2' : 'bg-paper/60 ring-1 ring-nuit-900/10'}`} style={actif?.iv === iv ? { '--tw-ring-color': couleur } : undefined}>
              <p className="font-display text-2xl font-bold leading-snug text-nuit-900">
                {mots.map((syls, im) => (
                  <span key={im} className="mr-2 inline-block">
                    {syls.map((s, is) => s === '_' ? null : (
                      <span
                        key={is}
                        className="rounded transition-colors motion-reduce:transition-none"
                        style={actif && actif.iv === iv && actif.im === im && actif.is === is ? { background: couleur, color: '#FFFDF8' } : undefined}
                      >
                        {s}
                      </span>
                    ))}
                  </span>
                ))}
              </p>
              {traduction && <p className="mt-0.5 text-ardoise">{chanson.vers[iv].fr}</p>}
            </li>
          ))}
        </ol>
      </div>
      <aside className="grid gap-4 lg:sticky lg:top-24">
        {chanson.note && <p className="rounded-3xl bg-paper p-5 leading-relaxed text-nuit-800 shadow-soft ring-1 ring-nuit-900/5">{chanson.note}</p>}
        <p className="text-sm text-ardoise">Sur l’air de « {melodie.titre} » ({melodie.origine.toLowerCase()}). {melodie.droits}</p>
        <MotQuiManque chanson={chanson} couleur={couleur} />
      </aside>
    </div>
  );
}

/** L'exercice : dans chaque vers, retrouver le mot qui manque. */
function MotQuiManque({ chanson, couleur }) {
  // Le tirage se fait apres le montage : au rendu serveur, aucun hasard (sinon
  // le serveur et le navigateur n'afficheraient pas les memes options).
  const [questions, setQuestions] = useState([]);
  useEffect(() => {
    setQuestions(tirerQuestions(chanson));
  }, [chanson]);
  const [i, setI] = useState(0);
  const [choix, setChoix] = useState(null);
  const [justes, setJustes] = useState(0);
  return <Questions {...{ questions, i, setI, choix, setChoix, justes, setJustes, couleur }} />;
}

function tirerQuestions(chanson) {
  {
    const mots = (v) => v.paroles.replace(/·|_/g, '').replace(/[.,!?;:«»"“”…]/g, '').split(/\s+/).filter(Boolean);
    const tous = [...new Set(chanson.vers.flatMap(mots).map((m) => m.toLowerCase()))];
    const vus = new Set();
    return chanson.vers
      .map((v) => {
        const ms = mots(v);
        const cible = [...ms].sort((a, b) => b.length - a.length)[0];
        const k = `${normaliser(v.paroles)}`;
        if (!cible || vus.has(k)) return null; // un vers repete ne se demande qu'une fois
        vus.add(k);
        const intrus = melanger(tous.filter((m) => normaliser(m) !== normaliser(cible)), Math.random).slice(0, 2);
        if (intrus.length < 2) return null;
        return { trou: v.paroles.replace(/·|_/g, '').replace(new RegExp(cible.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), '___'), fr: v.fr, cible: cible.toLowerCase(), options: melanger([cible.toLowerCase(), ...intrus], Math.random) };
      })
      .filter(Boolean)
      .slice(0, 5);
  }
}

function Questions({ questions, i, setI, choix, setChoix, justes, setJustes, couleur }) {
  if (!questions.length) return null;
  const fini = i >= questions.length;
  if (fini) {
    return (
      <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
        <h2 className="font-display text-lg font-bold text-nuit-900">Le mot qui manque</h2>
        <p className="mt-2 text-nuit-800">{justes} sur {questions.length} du premier coup.</p>
        <button type="button" onClick={() => { setI(0); setChoix(null); setJustes(0); }} className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-nuit-900 px-4 text-sm font-bold text-creme">
          <RotateCcw className="h-4 w-4" aria-hidden /> Recommencer
        </button>
      </section>
    );
  }
  const q = questions[i];
  return (
    <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-label="Le mot qui manque">
      <h2 className="font-display text-lg font-bold text-nuit-900">Le mot qui manque <span className="text-sm font-normal text-ardoise">{i + 1}/{questions.length}</span></h2>
      <p className="mt-2 text-lg font-semibold text-nuit-900">{q.trou}</p>
      <p className="text-sm text-ardoise">{q.fr}</p>
      <ul className="mt-3 grid gap-2">
        {q.options.map((o) => {
          const bon = o === q.cible;
          const montre = choix !== null && (bon || o === choix);
          return (
            <li key={o}>
              <button
                type="button"
                disabled={choix !== null}
                onClick={() => {
                  setChoix(o);
                  jouerSon(bon ? 'juste' : 'faux');
                  if (bon) setJustes((j) => j + 1);
                }}
                className={`flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 text-left font-semibold ring-1 ${montre ? (bon ? 'bg-teal-50 text-teal-800 ring-teal-500' : 'bg-brique-50 text-brique-600 ring-brique-400') : 'bg-creme text-nuit-900 ring-nuit-900/15 hover:bg-white'}`}
              >
                {o}
                {montre && (bon ? <Check className="h-5 w-5" aria-hidden /> : <X className="h-5 w-5" aria-hidden />)}
              </button>
            </li>
          );
        })}
      </ul>
      {choix !== null && (
        <button type="button" onClick={() => { setI(i + 1); setChoix(null); }} className="mt-3 inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-bold text-white" style={{ background: couleur }}>
          Suivant
        </button>
      )}
    </section>
  );
}
