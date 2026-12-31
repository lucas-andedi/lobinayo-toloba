'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ListChecks, Loader2 } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { lire } from '@/lib/langues/progression';
import { AvisPro, estRefusPro } from '@/components/pro/AvisPro';
import { InclusPro } from '@/components/pro/MarquePro';
import { JoueurLecon } from './JoueurLecon';

/**
 * LA SEANCE SUR MESURE. Six a dix exercices prepares par le serveur a partir
 * des lecons deja faites et des mots rates (lobinayo-backend,
 * services/revisions-ia.service.js). Le serveur ne garde que des exercices
 * dont chaque mot vient du cours ; si le modele ne repond pas, il tire la
 * seance des erreurs passees. Elle se joue dans le lecteur de lecon et
 * s'enregistre comme une revision.
 *
 * Rien ne part sans un geste : la seance se prepare quand l'eleve appuie.
 */
export function RevisionIA({ langue, lexique, audios }) {
  const { user, loading, jetonFrais, lienConnexion } = useAuth();
  const [etat, setEtat] = useState('accueil'); // accueil | chargement | seance | erreur
  const [seance, setSeance] = useState(null);
  const [refus, setRefus] = useState(null);
  const [message, setMessage] = useState('');

  async function preparer() {
    setEtat('chargement');
    setRefus(null);
    setMessage('');
    try {
      const jeton = await jetonFrais();
      const r = await api('/langues/revisions-ia', { method: 'POST', token: jeton || undefined, body: { langue: langue.cle, etat: lire() } });
      if (!r?.data?.items?.length) throw new Error('vide');
      setSeance(r.data);
      setEtat('seance');
    } catch (e) {
      if (estRefusPro(e)) {
        setRefus({ message: e.message, pub: e.corps?.pub ?? null, fonction: e.corps?.fonction ?? null });
        setEtat('accueil');
        return;
      }
      setMessage(e?.code === 'RIEN_A_REVISER' ? e.message : 'La séance n’a pas pu se préparer. Réessaie dans un instant.');
      setEtat('erreur');
    }
  }

  if (etat === 'seance' && seance) {
    return (
      <JoueurLecon
        langue={langue}
        lecon={{ id: 'revision', titre: 'Séance sur mesure' }}
        nouveaux={[]}
        connus={lexique}
        autresPhrases={[]}
        fiche={null}
        audios={audios}
        revision={{ mots: [] }}
        seance={seance.items}
        retour={`/${langue.cle}/pratiquer`}
      />
    );
  }

  return (
    <div className="mx-auto mt-8 max-w-xl rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"><ListChecks className="h-6 w-6" aria-hidden /></span>
      <h2 className="mt-4 font-display text-2xl font-bold text-nuit-900">Une séance faite pour toi</h2>
      <p className="mt-2 leading-relaxed text-nuit-700">
        Six à dix exercices tirés de tes leçons de {langue.nom.toLowerCase()}. Ils reviennent d’abord sur les mots que tu as ratés, avec seulement des mots et des phrases que tu as déjà vus.
      </p>

      {refus ? <AvisPro retour={`/${langue.cle}/revision/seance`} message={refus.message} className="mt-5" pub={refus.pub} fonction={refus.fonction} onRecompense={() => setRefus((r) => (r ? { ...r, recompense: true } : r))} /> : <InclusPro className="mt-4" />}
      {message ? <p role="alert" className="mt-4 rounded-2xl bg-sable/60 px-4 py-3 text-sm text-nuit-800">{message}</p> : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {!loading && !user ? (
          <a href={lienConnexion(`/${langue.cle}/revision/seance`)} className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A]">
            Se connecter pour commencer
          </a>
        ) : (
          <button
            type="button"
            onClick={preparer}
            disabled={etat === 'chargement' || loading || (Boolean(refus) && !refus.recompense)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A] disabled:opacity-60"
          >
            {etat === 'chargement' ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Préparation…</> : 'Préparer ma séance'}
          </button>
        )}
        <Link href={`/${langue.cle}/pratiquer`} className="inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 font-bold text-nuit-900 ring-2 ring-nuit-900/15">
          Retour
        </Link>
      </div>
    </div>
  );
}

export default RevisionIA;
