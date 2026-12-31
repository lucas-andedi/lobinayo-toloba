'use client';

// Un lecteur pour le haut de page : joue une voix, dit ou il en est (chargement, progression 0..1),
// et peut enchainer toutes les voix (« balayer »).
import { useCallback, useEffect, useRef, useState } from 'react';
import { son } from '@/lib/tts/version-sons';

export function useVoixHero(voix, { analyse = false } = {}) {
  const audio = useRef(null);
  const raf = useRef(0);
  const suite = useRef(false);
  const [courant, setCourant] = useState(null);
  const [charge, setCharge] = useState(false);
  const [progres, setProgres] = useState(0);
  const [joue, setJoue] = useState(false);
  const [niveau, setNiveau] = useState(0); // volume de la voix en direct, 0..1 (analyse)
  const ctx = useRef(null);
  const analyseur = useRef(null);
  const tampon = useRef(null);
  // Chaque voix a plusieurs phrases (voix[i].autres) : on avance d'une a chaque ecoute.
  const tours = useRef({});
  const [phrase, setPhrase] = useState(null);

  const suivre = useCallback(() => {
    const a = audio.current;
    if (a && a.duration) setProgres(Math.min(1, a.currentTime / a.duration));
    const an = analyseur.current;
    if (an) {
      an.getByteTimeDomainData(tampon.current);
      let e = 0;
      for (let i = 0; i < tampon.current.length; i += 1) { const x = (tampon.current[i] - 128) / 128; e += x * x; }
      const r = Math.min(1, Math.sqrt(e / tampon.current.length) * 4);
      setNiveau((n) => n * 0.6 + r * 0.4);
    }
    raf.current = requestAnimationFrame(suivre);
  }, []);

  const arreter = useCallback(() => {
    suite.current = false;
    audio.current?.pause();
    cancelAnimationFrame(raf.current);
    setJoue(false);
    setCharge(false);
    setNiveau(0);
  }, []);

  const jouer = useCallback((i, enchainer = false) => {
    audio.current?.pause();
    cancelAnimationFrame(raf.current);
    suite.current = enchainer;
    const choix = [voix[i], ...(voix[i].autres || [])];
    const k = (tours.current[i] || 0) % choix.length;
    tours.current[i] = k + 1;
    const p = choix[k];
    setPhrase({ texte: p.texte, fr: p.fr, src: p.src });
    const a = new Audio(son(p.src));
    audio.current = a;
    analyseur.current = null;
    if (analyse) {
      try {
        const C = window.AudioContext || window.webkitAudioContext;
        const c = ctx.current || (ctx.current = new C());
        c.resume();
        const an = c.createAnalyser();
        an.fftSize = 512;
        c.createMediaElementSource(a).connect(an).connect(c.destination);
        analyseur.current = an;
        tampon.current = new Uint8Array(an.fftSize);
      } catch { analyseur.current = null; }
    }
    setCourant(i);
    setProgres(0);
    setCharge(true);
    setJoue(true);
    a.onplaying = () => { setCharge(false); raf.current = requestAnimationFrame(suivre); };
    a.onwaiting = () => setCharge(true);
    a.onpause = () => { if (!a.ended && audio.current === a) { setJoue(false); setCharge(false); suite.current = false; cancelAnimationFrame(raf.current); } };
    a.onended = () => {
      cancelAnimationFrame(raf.current);
      setNiveau(0);
      setProgres(1);
      if (suite.current && i + 1 < voix.length) setTimeout(() => { if (suite.current) jouer(i + 1, true); }, 500);
      else { setJoue(false); suite.current = false; }
    };
    a.onerror = () => { setJoue(false); setCharge(false); };
    a.play().catch(() => { setJoue(false); setCharge(false); });
  }, [voix, suivre]);

  useEffect(() => () => { audio.current?.pause(); cancelAnimationFrame(raf.current); }, []);
  const voixCourante = courant !== null ? { ...voix[courant], ...(phrase || {}) } : null;
  return { courant, voixCourante, charge, progres, joue, niveau, jouer, arreter, enSuite: () => suite.current };
}

/** Les mots deja dits, au prorata du temps ecoule (assez juste pour suivre la voix des yeux). */
export function motsDits(texte, progres) {
  const mots = texte.split(/\s+/);
  const n = Math.round(mots.length * Math.min(1, progres * 1.06));
  return { mots, n };
}
