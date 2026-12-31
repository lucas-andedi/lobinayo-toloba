'use client';

import { useEffect, useRef, useState } from 'react';

// Enregistrer au micro (transcription, « Donner sa voix »). Rend le son, sa duree mesuree
// et un etat simple. dureeMax arrete l'enregistrement tout seul.
export function useEnregistreur({ dureeMax = 600 } = {}) {
  const [etat, setEtat] = useState('repos'); // repos | micro | fini
  const [son, setSon] = useState(null); // { blob, duree }
  const [ecoule, setEcoule] = useState(0);
  const [erreur, setErreur] = useState(null);
  const rec = useRef(null);
  const debut = useRef(0);
  const minuterie = useRef(null);

  useEffect(() => () => { clearInterval(minuterie.current); rec.current?.stream?.getTracks().forEach((t) => t.stop()); }, []);

  async function demarrer() {
    setErreur(null); setSon(null); setEcoule(0);
    try {
      const flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const r = new MediaRecorder(flux);
      const morceaux = [];
      r.ondataavailable = (e) => { if (e.data.size) morceaux.push(e.data); };
      r.onstop = () => {
        clearInterval(minuterie.current);
        flux.getTracks().forEach((t) => t.stop());
        const duree = (Date.now() - debut.current) / 1000;
        setSon({ blob: new Blob(morceaux, { type: (r.mimeType || 'audio/webm').split(';')[0] }), duree });
        setEtat('fini');
      };
      rec.current = r;
      debut.current = Date.now();
      r.start(1000);
      setEtat('micro');
      minuterie.current = setInterval(() => {
        const s = (Date.now() - debut.current) / 1000;
        setEcoule(s);
        if (s >= dureeMax && r.state === 'recording') r.stop();
      }, 250);
    } catch {
      setErreur('Le micro n’est pas accessible : autorisez-le dans votre navigateur, puis réessayez.');
    }
  }

  function arreter() {
    if (rec.current?.state === 'recording') rec.current.stop();
  }

  function effacer() {
    setSon(null); setEtat('repos'); setEcoule(0);
  }

  return { etat, son, ecoule, erreur, demarrer, arreter, effacer, setSon, setEtat };
}

/** Duree d'un fichier audio choisi sur l'appareil (en secondes), ou null. */
export async function dureeFichier(fichier) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const tampon = await ctx.decodeAudioData(await fichier.arrayBuffer());
    ctx.close();
    return tampon.duration;
  } catch {
    return null;
  }
}

export const minSec = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
