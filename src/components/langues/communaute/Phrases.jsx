'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { melanger } from '@/lib/langues/exercices';

const bouton = 'inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 font-bold';
const carte = 'rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5';

function Ecrire({ langue, lexique, token, apres }) {
  const idees = useMemo(() => melanger(lexique.filter((m) => !/\s/.test(m.mot))).slice(0, 30), [lexique]);
  const [k, setK] = useState(0);
  const [texte, setTexte] = useState('');
  const [etat, setEtat] = useState('');
  const m = idees[k % Math.max(1, idees.length)];
  const consigne = m ? `Écris une phrase avec « ${m.mot} » (${m.fr}).` : 'Écris une phrase sur ta journée.';
  const envoyer = async (ev) => {
    ev.preventDefault();
    setEtat('envoi');
    try {
      await api('/langues/phrases', { method: 'POST', token: await token(), body: { langue, consigne, texte } });
      setTexte('');
      setK((x) => x + 1);
      setEtat('ok');
      apres();
    } catch (e) {
      setEtat(e.message);
    }
  };
  return (
    <form onSubmit={envoyer} className={carte}>
      <p className="text-sm font-bold uppercase tracking-wider text-teal-700">À toi d’écrire</p>
      <p className="mt-2 font-display text-xl font-bold text-nuit-900">{consigne}</p>
      <button type="button" onClick={() => setK((x) => x + 1)} className="mt-1 text-sm font-semibold text-teal-800 underline">Un autre mot</button>
      <textarea value={texte} onChange={(e) => setTexte(e.target.value)} required minLength={2} maxLength={600} rows={3} lang="x-cible"
        className="mt-3 w-full rounded-2xl bg-white p-4 text-lg ring-2 ring-nuit-900/10 focus:outline-none focus:ring-teal-500" placeholder="Ta phrase…" />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={etat === 'envoi'} className={`${bouton} bg-teal-500 text-white shadow-[0_4px_0_#0E6B5A]`}>Envoyer à corriger</button>
        {etat === 'ok' && <span className="text-sm font-semibold text-teal-700" role="status">Envoyée. Un locuteur natif te répondra.</span>}
        {etat && !['ok', 'envoi'].includes(etat) && <span className="text-sm text-red-700">{etat}</span>}
      </div>
    </form>
  );
}

function MesPhrases({ phrases }) {
  if (!phrases) return null;
  if (!phrases.length) return <p className="text-center text-ardoise">Tes phrases et leurs corrections apparaîtront ici.</p>;
  return (
    <ul className="space-y-3">
      {phrases.map((p) => (
        <li key={p.id} className={`${carte} ${p.nouvelle ? 'ring-2 ring-or-400' : ''}`}>
          <p className="text-sm text-ardoise">{p.consigne}</p>
          <p lang="x-cible" className={`mt-1 text-lg ${p.statut === 'corrigee' && p.correction !== p.texte ? 'text-nuit-700 line-through decoration-red-400/70' : 'font-semibold text-nuit-900'}`}>{p.texte}</p>
          {p.statut === 'corrigee' ? (
            <div className="mt-2 rounded-2xl bg-teal-50 px-4 py-3">
              <p lang="x-cible" className="text-lg font-semibold text-teal-900">{p.correction === p.texte ? 'Parfait, rien à corriger !' : p.correction}</p>
              {p.commentaire && <p className="mt-1 text-nuit-800">{p.commentaire}</p>}
              <p className="mt-1 text-xs text-ardoise">Corrigée par {p.correcteurNom || 'un locuteur natif'}</p>
            </div>
          ) : <p className="mt-2 text-sm font-semibold text-or-700">En attente d’un locuteur natif</p>}
        </li>
      ))}
    </ul>
  );
}

function Corriger({ langue, token }) {
  const [liste, setListe] = useState(null);
  const [refus, setRefus] = useState('');
  const [brouillons, setBrouillons] = useState({});
  const charger = useCallback(async () => {
    try {
      setListe((await api(`/langues/phrases/a-corriger?langue=${langue}`, { token: await token() })).data);
    } catch (e) {
      setRefus(e.message);
    }
  }, [langue, token]);
  useEffect(() => { charger(); }, [charger]);
  if (refus) return <p className="text-center text-nuit-700">{refus}</p>;
  if (!liste) return null;
  if (!liste.length) return <p className="text-center text-ardoise">Aucune phrase en attente. Merci pour ton aide !</p>;
  const valider = async (p, juste) => {
    const b = brouillons[p.id] || {};
    await api(`/langues/phrases/${p.id}`, { method: 'PUT', token: await token(), body: { correction: juste ? p.texte : (b.correction || p.texte), commentaire: b.commentaire || '' } });
    setListe((l) => l.filter((x) => x.id !== p.id));
  };
  return (
    <ul className="space-y-3">
      {liste.map((p) => (
        <li key={p.id} className={carte}>
          <p className="text-sm text-ardoise">{p.consigne}</p>
          <p lang="x-cible" className="mt-1 text-lg font-semibold text-nuit-900">{p.texte}</p>
          <input defaultValue={p.texte} onChange={(e) => setBrouillons((b) => ({ ...b, [p.id]: { ...b[p.id], correction: e.target.value } }))} className="mt-3 w-full rounded-xl bg-white px-3 py-3 ring-1 ring-nuit-900/15" aria-label="La phrase corrigée" />
          <input onChange={(e) => setBrouillons((b) => ({ ...b, [p.id]: { ...b[p.id], commentaire: e.target.value } }))} className="mt-2 w-full rounded-xl bg-white px-3 py-3 ring-1 ring-nuit-900/15" placeholder="Un mot d’explication (facultatif)" />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => valider(p, true)} className={`${bouton} bg-paper text-nuit-900 ring-2 ring-nuit-900/15`}>C’est juste</button>
            <button type="button" onClick={() => valider(p, false)} className={`${bouton} bg-teal-500 text-white shadow-[0_4px_0_#0E6B5A]`}>Envoyer la correction</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function EspacePhrases({ langue, nom, lexique }) {
  const { user, loading, jetonFrais, lienConnexion } = useAuth();
  const [onglet, setOnglet] = useState('ecrire');
  const [phrases, setPhrases] = useState(null);
  const charger = useCallback(async () => {
    if (!user) return;
    try { setPhrases((await api(`/langues/phrases/miennes?langue=${langue}`, { token: await jetonFrais() })).data); } catch { setPhrases([]); }
  }, [user, langue, jetonFrais]);
  useEffect(() => { charger(); }, [charger]);
  if (loading) return <div className="min-h-[40vh]" />;
  if (!user) {
    return (
      <div className={`${carte} mx-auto mt-6 max-w-xl text-center`}>
        <p className="font-display text-2xl font-bold text-nuit-900">Connecte-toi pour écrire</p>
        <p className="mt-2 text-nuit-700">Tes phrases sont corrigées par des locuteurs natifs du {nom.toLowerCase()} ; il faut un compte pour recevoir leurs réponses.</p>
        <a href={lienConnexion?.(`/${langue}/phrases`)} className={`${bouton} mt-4 bg-nuit-900 text-creme`}>Se connecter</a>
      </div>
    );
  }
  const nouvelles = phrases?.filter((p) => p.nouvelle).length || 0;
  return (
    <div className="space-y-5 py-6">
      <div className="flex gap-2" role="tablist">
        {[['ecrire', 'Écrire'], ['miennes', `Mes phrases${nouvelles ? ` (${nouvelles} nouvelle${nouvelles > 1 ? 's' : ''})` : ''}`], ['corriger', 'Je corrige (natifs)']].map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={onglet === k} onClick={() => setOnglet(k)} className={`rounded-full px-4 py-2 text-sm font-bold ${onglet === k ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10'}`}>{l}</button>
        ))}
      </div>
      {onglet === 'ecrire' && <><Ecrire langue={langue} lexique={lexique} token={jetonFrais} apres={charger} /><MesPhrases phrases={phrases?.slice(0, 3)} /></>}
      {onglet === 'miennes' && <MesPhrases phrases={phrases} />}
      {onglet === 'corriger' && <Corriger langue={langue} token={jetonFrais} />}
    </div>
  );
}
