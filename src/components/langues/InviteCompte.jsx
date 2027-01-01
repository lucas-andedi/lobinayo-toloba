'use client';

// L'INVITATION A CREER UN COMPTE.
//
// Sans compte, la progression reste sur l'appareil et l'eleve n'entre pas au
// classement du tournoi. La premiere lecon se fait librement ; a chaque
// nouvelle lecon ensuite, tant que l'eleve n'est pas connecte, on lui propose
// de creer son compte (Lucas, 02/01/2027). Il peut toujours continuer sans :
// l'invitation revient a la lecon suivante, jamais deux fois dans la meme.
// A la connexion, SynchroProgression reprend la progression de l'appareil.

import { useEffect, useState } from 'react';
import { Trophy, CloudUpload, Smartphone } from 'lucide-react';

import { useAuth } from '@/lib/auth-context';
import { leconFaite, lire } from '@/lib/langues/progression';

const VU = 'toloba-invite-compte';

export function InviteCompte({ langue, lecon }) {
  const { user, loading, lienConnexion, lienInscription } = useAuth();
  const [ouvert, setOuvert] = useState(false);
  const [faites, setFaites] = useState(0);

  useEffect(() => {
    if (loading || user) return;
    const e = lire();
    const n = Object.keys(e?.lecons || {}).length;
    if (n < 1 || leconFaite(e, langue.cle, lecon.id)) return;
    const cle = `${langue.cle}/${lecon.id}`;
    try { if (sessionStorage.getItem(VU) === cle) return; } catch { /* navigation privee */ }
    setFaites(n);
    setOuvert(true);
  }, [loading, user, langue.cle, lecon.id]);

  useEffect(() => {
    if (!ouvert) return undefined;
    const f = (ev) => { if (ev.key === 'Escape') continuer(); };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  });

  const continuer = () => {
    try { sessionStorage.setItem(VU, `${langue.cle}/${lecon.id}`); } catch { /* rien */ }
    setOuvert(false);
  };

  if (!ouvert) return null;
  const retour = typeof window !== 'undefined' ? window.location.pathname : undefined;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-nuit-900/60 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="invite-compte-titre">
      <div className="w-full max-w-md rounded-[1.75rem] bg-paper p-6 shadow-card sm:p-7">
        <p className="text-sm font-bold uppercase tracking-wider text-brique-600">{faites > 1 ? `Déjà ${faites} leçons, bravo` : 'Bravo pour ta première leçon'}</p>
        <h2 id="invite-compte-titre" className="mt-1 font-display text-2xl font-bold text-nuit-900">Crée ton compte pour garder tes progrès</h2>
        <ul className="mt-4 space-y-3 text-nuit-800">
          <li className="flex gap-3"><CloudUpload className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden /> Ta progression est enregistrée, et rien n’est perdu : ce que tu as déjà fait est repris.</li>
          <li className="flex gap-3"><Trophy className="mt-0.5 h-5 w-5 shrink-0 text-or-500" aria-hidden /> Tu entres au classement du tournoi de la semaine.</li>
          <li className="flex gap-3"><Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-nuit-500" aria-hidden /> Tu retrouves tes leçons sur ton téléphone comme sur un ordinateur.</li>
        </ul>
        <p className="mt-4 rounded-2xl bg-creme p-3 text-sm text-nuit-700">C’est gratuit. Le même compte sert à Toloba, à Lobinayo et à Learning.</p>
        <div className="mt-5 grid gap-2">
          <a href={lienInscription(retour)} className="inline-flex min-h-[52px] items-center justify-center rounded-2xl bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">Créer mon compte</a>
          <a href={lienConnexion(retour)} className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-sable/60 px-6 font-bold text-nuit-900 hover:bg-sable">J’ai déjà un compte</a>
          <button type="button" onClick={continuer} className="min-h-[44px] rounded-2xl px-6 text-sm font-semibold text-ardoise underline hover:text-nuit-900">Continuer sans compte</button>
        </div>
      </div>
    </div>
  );
}

export default InviteCompte;
