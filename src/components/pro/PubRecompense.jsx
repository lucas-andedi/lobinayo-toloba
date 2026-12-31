'use client';

import { useEffect, useRef, useState } from 'react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

/*
 * LA PUBLICITE RECOMPENSEE (Lucas, 01/01/2027).
 *
 * Seulement dans le refus d'une fonction d'IA, quand le serveur la propose
 * (champ « pub » du 402 PRO_REQUIS : { essais, unite, restantes }). Le reste du
 * site ne charge AUCUN script publicitaire : Google Publisher Tag n'est appele
 * qu'ici, au moment du refus.
 *
 * Deroule (format « rewarded » de Google Ad Manager) :
 *   1. au montage, on demande une publicite ; tant qu'elle n'est pas prete,
 *      rien ne s'affiche (pas de bouton mort) ;
 *   2. le clic l'ouvre en plein ecran et demande un jeton au serveur ;
 *   3. Google dit « recompense accordee », puis la publicite se ferme : le
 *      jeton est encaisse (POST /pub/fin) et les essais s'ajoutent.
 * Pas de publicite disponible, navigateur qui la bloque : le bloc reste vide,
 * le compte Pro reste propose comme avant.
 *
 * Meme fichier sur les trois sites (lobinayo.com, Learning, Toloba).
 */

const GPT = 'https://securepubads.g.doubleclick.net/tag/js/gpt.js';

function chargerGpt() {
  if (typeof window === 'undefined') return Promise.reject(new Error('serveur'));
  window.googletag = window.googletag || { cmd: [] };
  if (window.__lobinayoGpt) return window.__lobinayoGpt;
  window.__lobinayoGpt = new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = GPT;
    s.async = true;
    s.onload = () => ok(window.googletag);
    s.onerror = () => { window.__lobinayoGpt = null; ko(new Error('bloque')); };
    document.head.appendChild(s);
  });
  return window.__lobinayoGpt;
}

export function PubRecompense({ pub, fonction, onRecompense, sombre = false, className = '' }) {
  const auth = useAuth();
  const jetonFrais = auth.jetonFrais || auth.tokenFrais;
  const [etat, setEtat] = useState('attente'); // attente | prete | lecture | encaisse | erreur | vide
  const [message, setMessage] = useState('');
  const pret = useRef(null); // l'evenement rewardedSlotReady
  const accorde = useRef(false);
  const jeton = useRef(null);

  useEffect(() => {
    if (!pub?.unite || !fonction) return undefined;
    let vivant = true;
    let slot = null;
    let gt = null;
    const ecoutes = [];
    const ecouter = (type, f) => { gt.pubads().addEventListener(type, f); ecoutes.push([type, f]); };

    const delai = setTimeout(() => { if (vivant && !pret.current) setEtat('vide'); }, 12000);

    chargerGpt().then((g) => {
      if (!vivant) return;
      gt = g;
      g.cmd.push(() => {
        if (!vivant) return;
        slot = g.defineOutOfPageSlot(pub.unite, g.enums.OutOfPageFormat.REWARDED);
        if (!slot) { setEtat('vide'); return; } // page ou appareil non pris en charge
        slot.addService(g.pubads());
        ecouter('rewardedSlotReady', (e) => { if (e.slot === slot && vivant) { pret.current = e; setEtat('prete'); } });
        ecouter('slotRenderEnded', (e) => { if (e.slot === slot && e.isEmpty && vivant) setEtat('vide'); });
        ecouter('rewardedSlotGranted', (e) => { if (e.slot === slot) accorde.current = true; });
        ecouter('rewardedSlotClosed', (e) => {
          if (e.slot !== slot) return;
          g.destroySlots([slot]);
          slot = null;
          if (vivant) encaisser();
        });
        g.enableServices();
        g.display(slot);
      });
    }).catch(() => { if (vivant) setEtat('vide'); });

    async function encaisser() {
      if (!accorde.current) {
        setEtat('erreur');
        setMessage('La publicité a été fermée avant la fin : pas d’essai cette fois.');
        return;
      }
      try {
        const j = await jeton.current;
        const token = (await jetonFrais?.().catch(() => null)) || undefined;
        const r = await api('/pub/fin', { method: 'POST', token, body: { jeton: j } });
        setEtat('encaisse');
        setMessage(r.essaisAjoutes === 1 ? '1 essai ajouté. Tu peux reprendre.' : `${r.essaisAjoutes} essais ajoutés. Tu peux reprendre.`);
        onRecompense?.(r);
      } catch (e) {
        setEtat('erreur');
        setMessage(e?.message || 'La publicité n’a pas pu être comptée.');
      }
    }

    return () => {
      vivant = false;
      clearTimeout(delai);
      if (gt) {
        for (const [type, f] of ecoutes) gt.pubads().removeEventListener(type, f);
        if (slot) gt.destroySlots([slot]);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pub?.unite, fonction]);

  const regarder = () => {
    const e = pret.current;
    if (!e) return;
    accorde.current = false;
    // Le jeton se demande en meme temps : la publicite s'ouvre dans le geste.
    jeton.current = (async () => {
      const token = (await jetonFrais?.().catch(() => null)) || undefined;
      const r = await api('/pub/debut', { method: 'POST', token, body: { fonction } });
      return r.jeton;
    })();
    jeton.current.catch(() => {});
    setEtat('lecture');
    e.makeRewardedVisible();
  };

  if (!pub?.unite || etat === 'attente' || etat === 'vide') return null;

  const doux = sombre ? 'text-creme/70' : 'text-ardoise';
  return (
    <div className={`sur-site-seulement mt-2.5 ${className}`}>
      {etat === 'prete' ? (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <button
            type="button"
            onClick={regarder}
            className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[0.8rem] font-semibold ${sombre ? 'bg-creme/15 text-creme hover:bg-creme/25' : 'bg-nuit-900 text-white hover:bg-nuit-800'}`}
          >
            Regarder une publicité : {pub.essais} essais de plus
          </button>
          <span className={`text-xs ${doux}`}>Une courte vidéo, quand tu veux.</span>
        </p>
      ) : null}
      {etat === 'lecture' ? <p className={`text-xs ${doux}`}>Publicité en cours…</p> : null}
      {etat === 'encaisse' || etat === 'erreur' ? (
        <p className={`text-xs font-semibold ${etat === 'encaisse' ? (sombre ? 'text-creme' : 'text-teal-800') : doux}`} role="status">{message}</p>
      ) : null}
    </div>
  );
}

export default PubRecompense;
