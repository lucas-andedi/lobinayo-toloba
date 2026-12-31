'use client';

import { useAuth } from '@/lib/auth-context';
import { PubRecompense } from './PubRecompense';

/*
 * LE COMPTE PRO, DIT SANS INSISTER.
 *
 * Toloba est gratuit : les cours, le dictionnaire, les exercices. Seules les
 * parties qui font tourner notre modele d'IA (le tuteur, le traducteur
 * automatique) demandent le compte Pro, apres quelques essais offerts chaque
 * mois. Il aide a couvrir la machine, les nouveaux contenus et le terrain.
 *
 * Regle du proprietaire : on n'en fait pas la promotion. Ce bloc ne s'affiche
 * que lorsqu'une demande vient d'etre refusee (402), jamais en banniere ni
 * dans un menu. Tant que les licences sont fermees, le serveur ne refuse
 * rien et ne pose pas X-Essais-Restants : rien de tout ceci n'apparait. On ne
 * filtre donc pas sur licencesActives ici, qui peut etre inconnu si
 * /acces/moi n'a pas repondu, alors que le refus, lui, est bien arrive.
 *
 * Ne pas confondre avec l'offre professionnelle du studio de voix (cles tlb_,
 * packs de credits) : c'est une autre chose.
 */

export const MESSAGE_PRO =
  'Cette partie fait tourner notre intelligence artificielle, qui nous coûte chaque mois. Elle s’ouvre avec le compte Pro (1 $ par mois, ou 10 $ par an). Tout le reste de Toloba reste gratuit.';

export const ABONNEMENT_URL = 'https://learning.lobinayo.com/abonnement';

/** Le nombre d'essais offerts restants d'une reponse (en-tete X-Essais-Restants), ou null. */
export function essaisDe(res) {
  const v = res?.headers?.get?.('X-Essais-Restants');
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

/**
 * Le bloc affiche a la place d'une erreur quand l'API repond 402 PRO_REQUIS
 * (ou 401 CONNEXION_REQUISE). `retour` : le chemin ou revenir apres la
 * connexion ; `message` : le texte du serveur, s'il en donne un autre.
 */
export function AvisPro({ retour, message, className = '', pub = null, fonction = null, onRecompense }) {
  const { user, loading, lienConnexion } = useAuth();
  return (
    <div className={`rounded-2xl bg-sable/60 px-4 py-3 text-sm leading-relaxed text-nuit-800 ${className}`} role="status">
      <p>{message || MESSAGE_PRO}</p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        <a href={ABONNEMENT_URL} className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-900">Ouvrir le compte Pro</a>
        {!loading && !user && (
          <a href={lienConnexion(retour)} className="font-semibold text-nuit-800 underline underline-offset-2 hover:text-nuit-900">Se connecter</a>
        )}
      </p>
      {pub ? <PubRecompense pub={pub} fonction={fonction} onRecompense={onRecompense} /> : null}
    </div>
  );
}

/** La ligne grise des essais offerts, quand l'en-tete est present. */
export function EssaisRestants({ n, className = '' }) {
  const { pro } = useAuth();
  if (pro || n === null || n === undefined) return null;
  return <p className={`text-xs text-ardoise ${className}`}>Essais offerts restants ce mois-ci : {n}</p>;
}

/** Un refus du compte Pro (402) ou de connexion (401) venant d'un essai d'IA. */
export function estRefusPro(e) {
  return e?.code === 'PRO_REQUIS' || e?.code === 'CONNEXION_REQUISE';
}

export default AvisPro;
