'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { useAuth } from '@/lib/auth-context';
import { ABONNEMENT_URL } from '@/components/pro/AvisPro';

/*
 * LA MARQUE DU MEMBRE PRO, VUE PAR LUI SEUL.
 *
 * Regle du proprietaire : le compte Pro n'est jamais mis en avant aupres de
 * ceux qui ne l'ont pas (voir AvisPro.jsx). Tout ce qui est ici ne s'affiche
 * donc QUE pour un titulaire, interrupteur du serveur allume : un visiteur ou
 * un compte gratuit ne voit aucune difference, pas meme un emplacement vide.
 *
 * Pour celui qui paie, la difference doit se sentir : l'anneau or et
 * l'etoile sur le bouton du compte, la carte « Membre Pro », la mention
 * « Inclus dans ton compte Pro » a la place des essais offerts, et un mot de
 * bienvenue, une seule fois. Aucun son.
 *
 * Mise en valeur par un fond teinte et des coins arrondis, jamais par une
 * barre de couleur sur le cote. Le meme dessin que sur Lobinayo Learning
 * (lobinayo-learning, components/pro/MarquePro.jsx).
 */

/** L'or du Pro : or-400 de tailwind.config.js. */
export const OR_PRO = '#E0A93C';

/** Ce que le compte Pro ouvre sur Toloba. */
export const INCLUS_PRO = [
  'Le tuteur : converser dans la langue, avec tes phrases corrigées',
  'La traduction automatique',
  'Les séances de révision préparées pour toi',
  'Les attestations de niveau en PDF',
];

/** Vrai pour un titulaire du compte Pro, interrupteur allume. Faux tant que le niveau n'est pas lu. */
export function useMembrePro() {
  const { licencesActives, pro, accesPret } = useAuth();
  return Boolean(accesPret && licencesActives && pro);
}

/** L'etoile du Pro, pleine, en or ou a la couleur du texte. */
export function EtoilePro({ className = 'h-3.5 w-3.5', or = true }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path
        fill={or ? OR_PRO : 'currentColor'}
        d="M12 2.6l2.75 5.95 6.5.72-4.85 4.4 1.36 6.4L12 16.8l-5.76 3.27 1.36-6.4-4.85-4.4 6.5-.72L12 2.6z"
      />
    </svg>
  );
}

/**
 * « Inclus dans ton compte Pro », avec l'etoile. Rien pour qui n'est pas Pro.
 * `fond` : bg-paper quand la mention est posee sur un fond deja or.
 */
export function InclusPro({ className = '', fond = 'bg-or-50', children = 'Inclus dans ton compte Pro' }) {
  const membre = useMembrePro();
  if (!membre) return null;
  return (
    <p className={`flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-or-700 ${fond} ${className}`}>
      <EtoilePro className="h-3.5 w-3.5" />
      {children}
    </p>
  );
}

function dateLongue(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function joursAvant(iso) {
  if (!iso) return null;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return null;
  return Math.ceil((t - Date.now()) / 86400000);
}

/**
 * LA CARTE « MEMBRE PRO ». `compacte` : la version du menu du compte (une
 * ligne de dates et le lien de gestion) ; sinon, la carte entiere de « Mon
 * parcours », avec ce qui est inclus. Rien pour qui n'est pas Pro.
 */
export function CarteMembrePro({ compacte = false, className = '' }) {
  const membre = useMembrePro();
  const { acces } = useAuth();
  if (!membre) return null;

  const ecole = acces?.source === 'ecole';
  const depuis = dateLongue(acces?.depuis);
  const fin = dateLongue(acces?.fin);
  const reste = joursAvant(acces?.fin);
  const bientot = !ecole && Number.isFinite(reste) && reste >= 0 && reste <= 10;
  const dates = [ecole ? 'Offert par ton école' : depuis ? `Depuis le ${depuis}` : null, fin ? `jusqu’au ${fin}` : null]
    .filter(Boolean)
    .join(' · ');
  const lienGestion = (
    <a href={ABONNEMENT_URL} className="font-semibold text-nuit-900 underline underline-offset-2 hover:text-nuit-700">
      {bientot ? 'Prolonger mon compte Pro' : 'Gérer mon compte Pro'}
    </a>
  );

  if (compacte) {
    return (
      <div className={`rounded-xl bg-or-50 px-3 py-2.5 ${className}`}>
        <p className="flex items-center gap-1.5 text-sm font-bold text-nuit-900">
          <EtoilePro className="h-4 w-4" /> Membre Pro
        </p>
        {dates ? <p className="mt-0.5 text-xs text-or-700">{dates.charAt(0).toUpperCase() + dates.slice(1)}</p> : null}
        {!ecole ? <p className="mt-1 text-xs">{lienGestion}</p> : null}
      </div>
    );
  }

  return (
    <section className={`rounded-3xl bg-or-50 p-5 ring-1 ring-inset ring-or-400/25 ${className}`} aria-labelledby="t-membre-pro">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper shadow-soft">
          <EtoilePro className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h2 id="t-membre-pro" className="font-display text-xl font-bold text-nuit-900">Membre Pro</h2>
          <p className="mt-0.5 text-sm text-or-700">{dates ? dates.charAt(0).toUpperCase() + dates.slice(1) : 'Ton compte Pro est actif'}</p>
        </div>
      </div>
      {bientot ? (
        <p className="mt-4 rounded-2xl bg-paper px-4 py-3 text-sm leading-relaxed text-nuit-800">
          {reste <= 1 ? 'Ton compte Pro prend fin demain.' : `Ton compte Pro prend fin dans ${reste} jours.`} Rien n’est prélevé : pour
          continuer, il suffit de le prolonger.
        </p>
      ) : null}
      <p className="mt-4 text-sm font-semibold text-nuit-900">Ce qui est inclus</p>
      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-nuit-800">
        {INCLUS_PRO.map((x) => (
          <li key={x} className="flex items-start gap-2">
            <EtoilePro className="mt-[3px] h-3.5 w-3.5 shrink-0" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ardoise">Le même compte Pro ouvre aussi Boussole, les ateliers et l’atlas sur Lobinayo Learning.</p>
      {!ecole ? <p className="mt-4 text-sm">{lienGestion}</p> : null}
    </section>
  );
}

const CLE_BIENVENUE = 'toloba.pro.bienvenue';

function dejaAccueilli(cle) {
  try {
    return window.localStorage.getItem(cle) !== null;
  } catch {
    // Stockage refuse : on ne saurait pas s'en souvenir, mieux vaut se taire.
    return true;
  }
}

/**
 * LA BIENVENUE, une seule fois apres l'activation (memorisee sur l'appareil,
 * par compte). Ni son ni animation qui saute : un panneau qui apparait.
 */
export function BienvenuePro() {
  const membre = useMembrePro();
  const { user } = useAuth();
  const chemin = usePathname() || '';
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef(null);
  const cle = `${CLE_BIENVENUE}.${user?.id ?? 'appareil'}`;

  useEffect(() => {
    if (!membre || chemin.startsWith('/admin')) return;
    if (!dejaAccueilli(cle)) setOuvert(true);
  }, [membre, chemin, cle]);

  useEffect(() => {
    if (!ouvert) return undefined;
    bouton.current?.focus();
    const touche = (e) => {
      if (e.key === 'Escape') fermer();
    };
    document.addEventListener('keydown', touche);
    return () => document.removeEventListener('keydown', touche);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ouvert]);

  function fermer() {
    try {
      window.localStorage.setItem(cle, new Date().toISOString());
    } catch {
      /* rien a faire */
    }
    setOuvert(false);
  }

  if (!ouvert) return null;
  const prenom = String(user?.prenom || '').split(/\s+/)[0];

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center bg-nuit-900/45 p-4 sm:items-center" onClick={fermer}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="t-bienvenue-pro"
        onClick={(e) => e.stopPropagation()}
        className="bienvenue-pro w-full max-w-md rounded-3xl bg-paper p-6 shadow-lift sm:p-8"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-or-50 ring-1 ring-inset ring-or-400/30">
          <EtoilePro className="h-7 w-7" />
        </span>
        <h2 id="t-bienvenue-pro" className="mt-4 text-center font-display text-2xl font-bold text-nuit-900">
          Bienvenue parmi les membres Pro
        </h2>
        <p className="mt-3 text-center text-sm leading-relaxed text-nuit-800">
          Merci{prenom ? `, ${prenom}` : ''}. Ton compte Pro paie la machine de notre intelligence artificielle et aide à
          créer de nouvelles leçons dans les langues du Congo.
        </p>
        <div className="mt-5 rounded-2xl bg-or-50 px-4 py-4">
          <p className="text-sm font-semibold text-nuit-900">Ce qui vient de s’ouvrir pour toi</p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-nuit-800">
            {INCLUS_PRO.map((x) => (
              <li key={x} className="flex items-start gap-2">
                <EtoilePro className="mt-[3px] h-3.5 w-3.5 shrink-0" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          ref={bouton}
          type="button"
          onClick={fermer}
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200"
        >
          Continuer
        </button>
      </div>
    </div>
  );
}

export default InclusPro;
