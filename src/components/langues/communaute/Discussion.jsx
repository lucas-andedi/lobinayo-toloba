'use client';

import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { AvisPro, EssaisRestants, essaisDe, estRefusPro } from '@/components/pro/AvisPro';
import { InclusPro } from '@/components/pro/MarquePro';
import { Zola, ZolaBulle } from '@/components/mascotte/Zola';

export const SCENARIOS = [
  { cle: 'presentation', nom: 'Faire connaissance', debut: 'Présente-toi : ton prénom, d’où tu viens.' },
  { cle: 'marche', nom: 'Au marché', debut: 'Tu veux acheter des tomates. Salue la vendeuse.' },
  { cle: 'chemin', nom: 'Demander son chemin', debut: 'Tu cherches l’hôpital. Demande poliment.' },
  { cle: 'famille', nom: 'La famille', debut: 'Parle de ta famille.' },
  { cle: 'telephone', nom: 'Au téléphone', debut: 'On t’appelle pour un rendez-vous. Réponds.' },
  { cle: 'libre', nom: 'Libre', debut: 'Dis ce que tu veux, simplement.' },
];

const bulle = 'max-w-[85%] rounded-3xl px-4 py-3';

/**
 * DISCUTER. Le modele repond dans la langue, en phrases courtes, traduit sa
 * reponse et corrige le dernier message de l'eleve. Il tourne sur notre
 * machine (services/ia.js de l'API) : quand elle est arretee, on le dit.
 */
export function Discussion({ langue, nom, glossaire }) {
  const { user, loading, jetonFrais, lienConnexion } = useAuth();
  const [scenario, setScenario] = useState(null);
  const [fil, setFil] = useState([]); // { role, content, traduction?, correction?, explication? }
  const [texte, setTexte] = useState('');
  const [attente, setAttente] = useState(false);
  const [erreur, setErreur] = useState('');
  // Compte Pro : le refus (402) remplace l'erreur ; les essais offerts
  // restants viennent de l'en-tete X-Essais-Restants.
  const [refusPro, setRefusPro] = useState(null);
  const [essais, setEssais] = useState(null);
  const [voirFr, setVoirFr] = useState({});
  const bas = useRef(null);
  useEffect(() => { bas.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [fil, attente]);

  if (loading) return <div className="min-h-[40vh]" />;
  if (!user) {
    return (
      <div className="mx-auto mt-6 max-w-xl rounded-3xl bg-paper p-6 text-center shadow-soft">
        <p className="font-display text-2xl font-bold text-nuit-900">Connecte-toi pour discuter</p>
        <p className="mt-2 text-nuit-700">La discussion en {nom.toLowerCase()} demande un compte, gratuit.</p>
        <a href={lienConnexion?.(`/${langue}/discuter`)} className="mt-4 inline-flex min-h-[48px] items-center rounded-2xl bg-nuit-900 px-5 font-bold text-creme">Se connecter</a>
      </div>
    );
  }
  if (!scenario) {
    return (
      <>
      <ZolaBulle humeur="salut" taille="h-24 w-24" className="zola-arrive mt-6 max-w-2xl">
        <p className="text-lg leading-snug">Choisis une situation : je joue l’autre personne, je te réponds en {nom.toLowerCase()} et je corrige tes phrases, gentiment.</p>
      </ZolaBulle>
      <div className="grid gap-3 py-6 sm:grid-cols-2 lg:grid-cols-3">
        {SCENARIOS.map((s) => (
          <button key={s.cle} type="button" onClick={() => { setScenario(s); setFil([]); }} className="rounded-3xl bg-paper p-5 text-left shadow-soft ring-1 ring-nuit-900/5 transition hover:-translate-y-0.5 hover:shadow-card">
            <span className="block font-display text-lg font-bold text-nuit-900">{s.nom}</span>
            <span className="mt-1 block text-sm text-ardoise">{s.debut}</span>
          </button>
        ))}
      </div>
      </>
    );
  }

  const envoyer = async (ev) => {
    ev.preventDefault();
    const t = texte.trim();
    if (!t || attente) return;
    const nouveau = [...fil, { role: 'user', content: t }];
    setFil(nouveau);
    setTexte('');
    setAttente(true);
    setErreur('');
    setRefusPro(null);
    try {
      const { data } = await api('/langues/discussion', {
        method: 'POST',
        token: await jetonFrais(),
        surReponse: (res) => {
          const n = essaisDe(res);
          if (n !== null) setEssais(n);
        },
        body: { langue, scenario: scenario.cle, glossaire, messages: nouveau.slice(-20).map(({ role, content }) => ({ role, content })) },
      });
      setFil((f) => {
        const g = [...f];
        const i = g.length - 1;
        if (data.correction && data.correction.trim() !== t) g[i] = { ...g[i], correction: data.correction, explication: data.explication };
        return [...g, { role: 'assistant', content: data.reponse, traduction: data.traduction }];
      });
    } catch (e) {
      if (estRefusPro(e)) {
        setRefusPro(e);
        if (e.code === 'PRO_REQUIS') setEssais(null);
      } else setErreur(e.message);
    }
    setAttente(false);
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col py-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-xl font-bold text-nuit-900">{scenario.nom}</p>
        <button type="button" onClick={() => setScenario(null)} className="text-sm font-semibold text-teal-800 underline">Changer de situation</button>
      </div>
      <p className="mt-1 text-sm text-ardoise">{scenario.debut} Écris en {nom.toLowerCase()} ; si tu bloques, un mot en français passe aussi.</p>
      <div className="mt-4 min-h-[45vh] space-y-3 rounded-[2rem] bg-sable/40 p-4">
        {fil.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'flex flex-col items-end' : 'flex flex-col items-start'}>
            {m.role === 'assistant' ? (
              <div className="flex max-w-full items-end gap-2">
                <Zola humeur="content" className="h-11 w-11 shrink-0" anime={false} />
                <div lang="x-cible" className={`${bulle} bg-paper text-nuit-900 shadow-soft`}><span className="sr-only">Zola : </span>{m.content}</div>
              </div>
            ) : (
              <div lang="x-cible" className={`${bulle} bg-teal-500 text-white`}>{m.content}</div>
            )}
            {m.role === 'assistant' && m.traduction && (
              <button type="button" onClick={() => setVoirFr((v) => ({ ...v, [i]: !v[i] }))} className="ml-12 mt-1 px-2 text-xs font-semibold text-teal-800">{voirFr[i] ? m.traduction : 'Voir en français'}</button>
            )}
            {m.correction && (
              <div className="mt-1 max-w-[85%] rounded-2xl bg-or-100 px-3 py-2 text-sm text-nuit-900">
                <span className="font-bold">Mieux : </span><span lang="x-cible">{m.correction}</span>
                {m.explication && <span className="block text-nuit-700">{m.explication}</span>}
              </div>
            )}
          </div>
        ))}
        {attente && (
          <div className="flex items-end gap-2" aria-label="Zola réfléchit">
            <Zola humeur="pense" className="h-11 w-11 shrink-0" />
            <div className={`${bulle} w-20 bg-paper text-center text-ardoise shadow-soft`}>…</div>
          </div>
        )}
        <div ref={bas} />
      </div>
      {erreur && <p className="mt-2 rounded-2xl bg-or-50 px-4 py-2 text-sm text-nuit-800" role="alert">{erreur}</p>}
      {refusPro && <AvisPro className="mt-2" retour={`/${langue}/discuter`} message={refusPro.code === 'CONNEXION_REQUISE' ? refusPro.message : undefined} pub={refusPro.corps?.pub} fonction={refusPro.corps?.fonction} />}
      <form onSubmit={envoyer} className="sticky bottom-3 mt-3 flex gap-2 rounded-3xl bg-paper p-2 shadow-card ring-1 ring-nuit-900/10">
        <input value={texte} onChange={(e) => setTexte(e.target.value)} maxLength={500} lang="x-cible" placeholder={`Écris en ${nom.toLowerCase()}…`} className="min-h-[48px] flex-1 bg-transparent px-3 text-lg focus:outline-none" autoComplete="off" />
        <button type="submit" disabled={attente || !texte.trim()} className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500 text-white disabled:opacity-40" aria-label="Envoyer"><Send className="h-5 w-5" aria-hidden /></button>
      </form>
      <EssaisRestants n={essais} className="mt-2 text-center" />
      {/* Membre Pro : pas de compteur, la mention (rien pour les autres comptes). */}
      <InclusPro className="mx-auto mt-2">Le tuteur est inclus dans ton compte Pro</InclusPro>
      <p className="mt-2 text-center text-xs text-ardoise">Les réponses viennent d’un modèle automatique : elles peuvent contenir des erreurs.</p>
    </div>
  );
}
