'use client';

import { useState } from 'react';
import { Flag, Loader2 } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { suivre } from '@/lib/suivi';

// Ce qu'on garde d'un exercice pour que le relecteur le retrouve : le texte
// montre a l'eleve et la reponse attendue, pas tout l'objet.
function resume(item) {
  if (!item) return {};
  return {
    type: item.type,
    mot: item.mot ? { id: item.mot.id, mot: item.mot.mot, fr: item.mot.fr } : undefined,
    phrase: item.phrase ? { texte: item.phrase.texte, fr: item.phrase.fr } : undefined,
    consigne: item.consigne ?? item.question ?? undefined,
    trou: item.type === 'trou' ? item.phrase : undefined,
    options: item.options,
    reponse: item.options ? item.options[item.reponse] : undefined,
  };
}

const MOTIFS = [
  ['traduction', 'La traduction est fausse'],
  ['orthographe', 'Une faute d’orthographe'],
  ['autre-reponse', 'Ma réponse aurait dû être acceptée'],
  ['pas-naturel', 'On ne le dit pas comme ça'],
  ['autre', 'Autre chose'],
];

/**
 * « Signaler une erreur » : le moyen pour les locuteurs de corriger le cours.
 * Chaque signalement arrive a l'equipe (lobinayo-backend, /langues/signalements).
 */
export function Signaler({ langue, lecon, item }) {
  const { token } = useAuth();
  const [ouvert, setOuvert] = useState(false);
  const [motif, setMotif] = useState('traduction');
  const [message, setMessage] = useState('');
  const [etat, setEtat] = useState('repos'); // repos | envoi | merci | echec

  if (etat === 'merci') return <p className="mt-2 text-sm font-semibold text-teal-800">Merci ! Un relecteur va regarder.</p>;
  if (!ouvert) {
    return (
      <button type="button" onClick={() => setOuvert(true)} className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-ardoise underline-offset-2 hover:underline">
        <Flag className="h-4 w-4" aria-hidden /> Signaler une erreur
      </button>
    );
  }
  const envoyer = async (e) => {
    e.preventDefault();
    setEtat('envoi');
    try {
      await api('/langues/signalements', { method: 'POST', token, body: { langue, lecon, motif, message: message.trim() || undefined, element: resume(item) } });
      setEtat('merci');
      suivre('signalement', { l: langue, k: lecon });
    } catch {
      setEtat('echec');
    }
  };
  return (
    <form onSubmit={envoyer} className="mt-3 space-y-2 rounded-2xl bg-paper p-3 ring-1 ring-nuit-900/10">
      <label className="block text-sm font-semibold text-nuit-800" htmlFor="motif-signalement">Qu’est-ce qui ne va pas ?</label>
      <select id="motif-signalement" value={motif} onChange={(e) => setMotif(e.target.value)} className="min-h-[44px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-base">
        {MOTIFS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <label className="sr-only" htmlFor="message-signalement">Précise (facultatif)</label>
      <textarea
        id="message-signalement"
        value={message}
        onChange={(e) => setMessage(e.target.value.slice(0, 500))}
        rows={2}
        placeholder="Comment le dirais-tu ? (facultatif)"
        className="w-full rounded-xl border border-nuit-900/15 bg-white px-3 py-2 text-base"
      />
      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={etat === 'envoi'} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-nuit-900 px-4 text-sm font-bold text-creme hover:bg-nuit-800 disabled:opacity-60">
          {etat === 'envoi' && <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />} Envoyer
        </button>
        <button type="button" onClick={() => setOuvert(false)} className="min-h-[44px] px-3 text-sm font-semibold text-ardoise">Annuler</button>
        {etat === 'echec' && <span className="text-sm font-semibold text-brique-600">L’envoi n’a pas marché. Réessaie dans un moment.</span>}
      </div>
    </form>
  );
}
