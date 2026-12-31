'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Volume2, X } from 'lucide-react';

import { Zola } from './Zola';

/**
 * ZOLA, COMPAGNON DE TOUT LE SITE (Lucas, 31/12/2026).
 *
 * - Quand on fait defiler la page, il vole a cote du texte.
 * - Quand on s'arrete, il se pose sur le bord haut d'une carte visible
 *   (ou, a defaut, sur sa branche dans le coin de l'ecran).
 * - Pose, il regarde de temps en temps a gauche, a droite, en l'air.
 * - Quand on le touche, il dit une phrase d'une des quatre langues, jamais la
 *   meme deux fois de suite, avec sa traduction ; la voix se joue (le toucher
 *   est le geste qui l'autorise : aucun son n'est charge avant).
 * - On peut le ranger ; il se reveille d'un toucher sur sa petite tete.
 * - Moins d'animations demande par le systeme : il reste pose, sans voler.
 *
 * Il passe SOUS les fenetres plein ecran (lecons, z-50) : z-40.
 */
const TAILLE = 72; // px, a l'ecran
const PATTES = { x: 115 / 200, y: 164 / 200 }; // ses pattes dans le dessin
const EXCLUS = ['/admin', '/atelier', '/contenu-brut'];
const REGARDS = [[1.5, 0], [-3, 0], [3, -1], [0, -3.5], [2.5, 2], [-2, -2]];
const QUIPS = [
  'Touche-moi encore : j’ai des mots dans les quatre langues.',
  'Je répète tout. C’est un don, et un peu un défaut.',
  'Une leçon par jour, et dans un mois tu me réponds.',
];

function perchoirs(taille) {
  const h = window.innerHeight;
  const w = window.innerWidth;
  const els = document.querySelectorAll('main [class*="rounded-3xl"], main [class*="rounded-[2rem]"], main [class*="rounded-2xl"][class*="shadow"], [data-perchoir]');
  const ok = [];
  for (const el of els) {
    if (el.closest('[data-zola]') || ['BUTTON', 'A', 'INPUT', 'LABEL', 'TEXTAREA', 'SELECT'].includes(el.tagName)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 220 || r.height < 90 || r.top < 96 || r.top > h * 0.78 || r.right < taille + 20 || r.left > w - taille) continue;
    ok.push(r);
  }
  ok.sort((a, b) => Math.abs(a.top - h * 0.42) - Math.abs(b.top - h * 0.42));
  return ok[0] || null;
}

export function ZolaCompagnon({ phrases = [] }) {
  const chemin = usePathname() || '/';
  const [pret, setPret] = useState(false);
  const [range, setRange] = useState(false);
  const [pose, setPose] = useState({ x: 0, y: 0, vol: false, branche: true, sens: 1 });
  const [regard, setRegard] = useState(REGARDS[0]);
  const [bulle, setBulle] = useState(null);
  const pos = useRef({ x: 0, y: 0 });
  const cible = useRef({ x: 0, y: 0, branche: true });
  const vol = useRef(false);
  const anim = useRef(0);
  const arret = useRef(0);
  const derniere = useRef(-1);
  const son = useRef(null);
  const calme = useRef(false);
  const taille = useRef(TAILLE);

  const coin = useCallback(() => {
    const t = taille.current;
    return { x: window.innerWidth - t - 12, y: window.innerHeight - t - 16, branche: true };
  }, []);

  // Ou se poser : le bord d'une carte, ou le coin.
  const choisirPerchoir = useCallback(() => {
    const t = taille.current;
    const r = perchoirs(t);
    if (!r) return coin();
    const x = Math.max(r.left + 8, Math.min(r.right - t - 18, window.innerWidth - t - 8));
    return { x, y: r.top - PATTES.y * t + 2, branche: false };
  }, [coin]);

  // La boucle de vol : il rejoint sa cible en douceur, en ondulant.
  const voler = useCallback(() => {
    cancelAnimationFrame(anim.current);
    const pas = (temps) => {
      const p = pos.current;
      const c = cible.current;
      const onde = vol.current ? Math.sin(temps / 180) * 6 : 0;
      const nx = p.x + (c.x - p.x) * (vol.current ? 0.06 : 0.12);
      const ny = p.y + (c.y + onde - p.y) * (vol.current ? 0.06 : 0.12);
      const sens = Math.abs(nx - p.x) > 0.4 ? (nx > p.x ? 1 : -1) : null;
      pos.current = { x: nx, y: ny };
      const arrive = !vol.current && Math.hypot(c.x - nx, c.y - ny) < 1.5;
      setPose((s) => ({ x: arrive ? c.x : nx, y: arrive ? c.y : ny, vol: !arrive, branche: arrive ? c.branche : false, sens: sens ?? s.sens }));
      if (!arrive) anim.current = requestAnimationFrame(pas);
      else pos.current = { x: c.x, y: c.y };
    };
    anim.current = requestAnimationFrame(pas);
  }, []);

  const seposer = useCallback(() => {
    vol.current = false;
    cible.current = choisirPerchoir();
    if (calme.current) {
      pos.current = { x: cible.current.x, y: cible.current.y };
      setPose({ ...cible.current, vol: false, sens: 1 });
    } else voler();
  }, [choisirPerchoir, voler]);

  // Au montage : ranger ? taille ? premier perchoir.
  useEffect(() => {
    calme.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    taille.current = window.innerWidth < 640 ? 60 : TAILLE;
    try { setRange(localStorage.getItem('zola:range') === '1'); } catch { /* navigation privee */ }
    const c = coin();
    pos.current = { x: c.x, y: c.y };
    setPose({ ...c, vol: false, sens: 1 });
    setPret(true);
  }, [coin]);

  // Nouvelle page : il se repose ailleurs.
  useEffect(() => {
    if (!pret) return;
    setBulle(null);
    const t = setTimeout(seposer, 600);
    return () => clearTimeout(t);
  }, [chemin, pret, seposer]);

  // Defilement : il vole ; a l'arret, il se pose.
  useEffect(() => {
    if (!pret || range) return undefined;
    const surDefile = () => {
      setBulle(null);
      if (!calme.current) {
        const t = taille.current;
        vol.current = true;
        cible.current = { x: window.innerWidth - t - (window.innerWidth < 640 ? 10 : 40), y: window.innerHeight * 0.38, branche: false };
        voler();
      }
      clearTimeout(arret.current);
      arret.current = setTimeout(seposer, 220);
    };
    const surTaille = () => { taille.current = window.innerWidth < 640 ? 60 : TAILLE; seposer(); };
    window.addEventListener('scroll', surDefile, { passive: true });
    window.addEventListener('resize', surTaille);
    return () => {
      window.removeEventListener('scroll', surDefile);
      window.removeEventListener('resize', surTaille);
      clearTimeout(arret.current);
      cancelAnimationFrame(anim.current);
    };
  }, [pret, range, voler, seposer]);

  // Pose, il regarde autour de lui de temps en temps.
  useEffect(() => {
    if (pose.vol || range) return undefined;
    const id = setInterval(() => setRegard(REGARDS[Math.floor(Math.random() * REGARDS.length)]), 2600 + Math.random() * 1800);
    return () => clearInterval(id);
  }, [pose.vol, range]);

  // La bulle se ferme seule.
  useEffect(() => {
    if (!bulle) return undefined;
    const t = setTimeout(() => setBulle(null), bulle.son ? 9000 : 7000);
    return () => clearTimeout(t);
  }, [bulle]);

  const parler = () => {
    if (!phrases.length) return;
    // Une fois sur six, une reflexion a lui ; sinon une phrase, jamais la meme deux fois, et une autre langue que la precedente.
    if (Math.random() < 0.16) {
      setBulle({ quip: QUIPS[Math.floor(Math.random() * QUIPS.length)] });
      return;
    }
    const avant = phrases[derniere.current];
    const choix = phrases.map((p, i) => i).filter((i) => i !== derniere.current && (!avant || phrases[i].l !== avant.l));
    const i = choix[Math.floor(Math.random() * choix.length)] ?? 0;
    derniere.current = i;
    const p = phrases[i];
    setBulle(p);
    if (p.son) {
      try {
        son.current?.pause();
        son.current = new Audio(p.son);
        son.current.play().catch(() => {});
      } catch { /* pas de son : la bulle suffit */ }
    }
  };

  const ranger = () => {
    setBulle(null);
    son.current?.pause();
    setRange(true);
    try { localStorage.setItem('zola:range', '1'); } catch { /* rien */ }
  };
  const reveiller = () => {
    setRange(false);
    try { localStorage.removeItem('zola:range'); } catch { /* rien */ }
    setTimeout(seposer, 50);
  };

  if (!pret || EXCLUS.some((e) => chemin.startsWith(e))) return null;

  if (range) {
    return (
      <button type="button" data-zola onClick={reveiller} aria-label="Réveiller Zola, le perroquet"
        className="fixed bottom-4 right-4 z-40 h-12 w-12 rounded-full bg-paper p-1 shadow-card ring-1 ring-nuit-900/10 hover:bg-or-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
        <Zola humeur="dort" branche={false} className="h-full w-full" anime={false} />
      </button>
    );
  }

  const t = taille.current;
  const bulleAGauche = pose.x > window.innerWidth / 2;
  const enHaut = pose.y > 220;
  return (
    <div data-zola className="pointer-events-none fixed left-0 top-0 z-40" style={{ transform: `translate3d(${pose.x}px, ${pose.y}px, 0)`, width: t, height: t }}>
      <button type="button" onClick={parler} aria-label="Zola, le perroquet de Toloba : touche-le pour l’entendre parler"
        className="pointer-events-auto block h-full w-full rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200"
        style={{ transform: pose.sens < 0 ? 'scaleX(-1)' : undefined }}>
        <Zola humeur={pose.vol ? 'vole' : bulle ? 'parle' : 'content'} branche={!pose.vol && pose.branche} regard={regard} className="h-full w-full drop-shadow-sm" />
      </button>
      {bulle && (
        <div role="status" className={`zola-arrive pointer-events-auto absolute w-64 max-w-[78vw] rounded-3xl bg-paper p-4 text-left text-nuit-900 shadow-lift ring-1 ring-nuit-900/10 ${bulleAGauche ? 'right-full mr-2' : 'left-full ml-2'} ${enHaut ? 'bottom-1/2' : 'top-1/2'}`}>
          <button type="button" onClick={() => setBulle(null)} aria-label="Fermer la bulle" className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-ardoise hover:bg-sable/60">
            <X className="h-4 w-4" aria-hidden />
          </button>
          {bulle.quip ? (
            <p className="pr-6 font-semibold leading-snug">{bulle.quip}</p>
          ) : (
            <>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">En {bulle.nom.toLowerCase()}</p>
              <p className="mt-1 pr-6 font-display text-xl font-bold leading-snug" lang="x-cible">
                {bulle.texte} {bulle.son && <Volume2 className="inline h-4 w-4 text-teal-700" aria-label="avec la voix" />}
              </p>
              <p className="mt-1 text-nuit-700">{bulle.fr}</p>
            </>
          )}
          <button type="button" onClick={ranger} className="mt-3 text-xs font-semibold text-ardoise underline underline-offset-4 hover:text-nuit-900">Ranger Zola</button>
        </div>
      )}
    </div>
  );
}
