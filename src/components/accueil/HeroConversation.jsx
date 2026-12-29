'use client';

// Le haut de /apprendre est une vraie conversation. Un personnage te salue dans
// sa langue ; tu lui réponds en touchant une bulle ; ta réponse se dit, il te
// répond, et la page te le dit : tu viens de parler lingala.

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Volume2 } from 'lucide-react';
import { Scene } from '@/components/scenes/Scene';
import { Precharge } from '@/components/tts/vitrine/Precharge';
import { jouerSon, prechargerSons } from '@/lib/langues/sons';
import { son } from '@/lib/tts/version-sons';

const PAUSE = 350;

export function HeroConversation({ langues }) {
  const [li, setLi] = useState(0);
  const [etape, setEtape] = useState(0); // 0 : il attend ta reponse ; 1 : la conversation se joue ; 2 : fini
  const [faux, setFaux] = useState([]); // reponses deja essayees, fausses
  const [parle, setParle] = useState(null); // 'a' | 'b' | 'c'
  const [vus, setVus] = useState(['a']); // repliques deja dites (bulles du dessin)
  const audio = useRef(null);
  const jeton = useRef(0);
  const l = langues[li];

  const couper = () => { jeton.current += 1; audio.current?.pause(); setParle(null); };
  useEffect(() => () => audio.current?.pause(), []);

  // Dit une replique ; la promesse se resout a la fin (ou tout de suite sans voix).
  const dire = (cle) => new Promise((fini) => {
    const r = l[cle];
    const n = jeton.current;
    setVus((v) => (v.includes(cle) ? v : [...v, cle]));
    if (!r?.src) { setTimeout(fini, 1200); return; }
    audio.current?.pause();
    const a = new Audio(son(r.src));
    audio.current = a;
    setParle(cle);
    const fin = () => { if (jeton.current === n) setParle(null); fini(); };
    a.onended = fin;
    a.onerror = fin;
    a.play().catch(fin);
  });

  const changer = (k) => {
    couper();
    setLi(k); setEtape(0); setFaux([]); setVus(['a']);
  };

  const ecouter = () => { prechargerSons(); couper(); dire('a'); };

  const repondre = async (k) => {
    if (etape !== 0) return;
    prechargerSons();
    const o = l.options[k];
    if (!o.juste) {
      jouerSon('faux');
      setFaux((f) => (f.includes(k) ? f : [...f, k]));
      return;
    }
    couper();
    const n = jeton.current;
    jouerSon('juste');
    setEtape(1);
    await new Promise((r) => setTimeout(r, 500));
    if (jeton.current !== n) return;
    await dire('b');
    if (jeton.current !== n) return;
    if (l.c) {
      await new Promise((r) => setTimeout(r, PAUSE));
      if (jeton.current !== n) return;
      await dire('c');
      if (jeton.current !== n) return;
    }
    setEtape(2);
    jouerSon('fin');
  };

  // Les bulles du dessin suivent la conversation.
  const bulles = l.scene.personnages.map((_, i) => {
    for (const cle of ['c', 'b', 'a']) if (l[cle] && vus.includes(cle) && l[cle].qui === i) return l[cle].texte;
    return null;
  });
  const indiceParle = parle ? l[parle]?.qui ?? null : null;

  const Bulle = ({ cle, moi = false }) => {
    const r = l[cle];
    return (
      <div className={`flex ${moi ? 'justify-end' : ''}`}>
        <div className={`max-w-[88%] rounded-2xl px-4 py-3 ${moi ? 'rounded-br-sm bg-or-400 text-nuit-900' : 'rounded-bl-sm bg-creme text-nuit-900'} animate-fade-up`}>
          <p className={`text-[11px] font-bold uppercase tracking-wider ${moi ? 'text-nuit-900/60' : 'text-ardoise'}`}>{moi ? 'Toi' : r.nom}</p>
          <p className="mt-0.5 flex items-center gap-2 font-display text-xl font-bold leading-snug">
            {r.texte}
            {parle === cle ? <span className="onde-mini shrink-0" style={{ color: l.couleur }} aria-hidden><i /><i /><i /></span> : null}
          </p>
          <p className={`text-sm ${moi ? 'text-nuit-900/70' : 'text-ardoise'}`}>{r.fr}</p>
        </div>
      </div>
    );
  };

  return (
    <section className="relative overflow-hidden bg-nuit-900 text-creme" aria-labelledby="titre-heros"
      style={{ backgroundImage: `radial-gradient(40rem 26rem at 15% 20%, ${l.couleur}55, transparent 70%), radial-gradient(30rem 22rem at 100% 90%, rgba(224,169,60,0.16), transparent 70%)`, transition: 'background-image 500ms' }}
      onPointerOver={prechargerSons}>
      <Precharge sources={[l.a.src, l.b.src, l.c?.src].filter(Boolean)} immediat />
      <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div className="lg:col-start-2 lg:row-start-1">
          <p className="text-sm font-bold uppercase tracking-wider text-or-300">Ta première conversation</p>
          <h1 id="titre-heros" className="mt-2 font-display text-4xl font-bold leading-[1.06] text-creme sm:text-5xl">
            Quelqu’un te dit bonjour. <span className="text-or-300">Réponds-lui.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-creme/80">
            Toloba t’apprend le lingala, le kiswahili, le kikongo ya leta et le tshiluba en parlant avec les gens, pas en récitant des listes.
          </p>
        </div>

        {/* La scene */}
        <div className="lg:sticky lg:top-24 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div role="tablist" aria-label="Langue de la conversation" className="mb-3 flex flex-wrap gap-2">
            {langues.map((x, k) => (
              <button key={x.cle} type="button" role="tab" aria-selected={k === li} onClick={() => changer(k)}
                className={`min-h-[40px] rounded-full px-4 text-sm font-bold transition motion-reduce:transition-none ${k === li ? 'text-creme shadow-card' : 'bg-creme/10 text-creme/80 hover:bg-creme/20'}`}
                style={k === li ? { background: x.couleur } : undefined}>
                {x.nom}
              </button>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-4 ring-creme/10" style={{ aspectRatio: '16 / 10' }}>
            <Scene key={l.cle} scene={l.scene} parle={indiceParle} bulles={bulles} className="h-full w-full" titre={l.scene.recit} />
            <span className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-creme" style={{ background: l.couleur }}>{l.nom} · {l.ville}</span>
          </div>
        </div>

        {/* La conversation */}
        <div className="lg:col-start-2 lg:row-start-2">
          <div className="rounded-[1.75rem] bg-creme/[0.07] p-4 ring-1 ring-creme/15 sm:p-5" aria-live="polite">
            <div className="flex items-start gap-3">
              <button type="button" onClick={ecouter} aria-label={`Écouter ${l.a.nom}`}
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-creme shadow-card transition hover:scale-105 motion-reduce:transition-none ${etape === 0 && parle !== 'a' ? 'animate-pulse' : ''}`}
                style={{ background: l.couleur }}>
                {parle === 'a' ? <span className="onde-mini" aria-hidden><i /><i /><i /></span> : <Volume2 className="h-5 w-5" aria-hidden />}
              </button>
              <div className="min-w-0 flex-1"><Bulle cle="a" /></div>
            </div>

            {etape === 0 ? (
              <>
                <p className="mt-5 text-sm font-bold text-creme/70">À toi de répondre :</p>
                <ul className="mt-2 grid gap-2">
                  {l.options.map((o, k) => {
                    const rate = faux.includes(k);
                    return (
                      <li key={o.texte}>
                        <button type="button" onClick={() => repondre(k)} disabled={rate}
                          className={`w-full rounded-2xl px-4 py-3 text-left transition motion-reduce:transition-none ${rate ? 'essai-secoue bg-brique-500/25 text-creme/60 ring-1 ring-brique-300/40' : 'bg-creme/10 text-creme ring-1 ring-creme/20 hover:-translate-y-0.5 hover:bg-creme/20'}`}>
                          <span className="block font-display text-lg font-bold">{o.texte}</span>
                          {rate ? <span className="block text-sm">« {o.fr} » : pas la bonne réponse ici.</span> : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              <div className="mt-3 space-y-3">
                <Bulle cle="b" moi />
                {l.c && vus.includes('c') ? <Bulle cle="c" /> : null}
              </div>
            )}

            {etape === 2 ? (
              <div className="animate-fade-up mt-5 rounded-2xl bg-creme p-4 text-nuit-900">
                <p className="flex items-center gap-2 font-display text-xl font-bold"><Check className="h-6 w-6 text-teal-600" aria-hidden /> Tu viens de parler {l.nom.toLowerCase()} !</p>
                <p className="mt-1 text-sm text-nuit-700">C’est la première scène de la première leçon. La suite t’apprend ce que tu viens de dire, mot à mot.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link prefetch={false} href={l.lien} className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 font-bold text-creme" style={{ background: l.couleur }}>
                    Continuer en {l.nom.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <button type="button" onClick={() => changer((li + 1) % langues.length)} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-sable px-5 font-bold text-nuit-800 hover:bg-sable/70">
                    <RotateCcw className="h-4 w-4" aria-hidden /> Essayer en {langues[(li + 1) % langues.length].nom.toLowerCase()}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link prefetch={false} href="#langues" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 shadow-glow transition hover:-translate-y-0.5 hover:bg-or-300 motion-reduce:transition-none">
              Choisir ma langue <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <span className="text-sm text-creme/60">Gratuit, sans publicité.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
