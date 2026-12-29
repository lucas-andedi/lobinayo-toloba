'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, BellOff, MessagesSquare, PenSquare, Trophy } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { aujourdhui } from '@/lib/langues/progression';
import { activerRappel, couperRappel, rappelEnregistre, rappelsPossibles } from '@/lib/pwa';
import { useProgression } from '../useProgression';

const carte = 'rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5';

/** Les sept jours (lundi -> dimanche) de la semaine en cours, heure de l'appareil. */
export function joursSemaine(d = new Date()) {
  const lundi = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => aujourdhui(new Date(lundi.getFullYear(), lundi.getMonth(), lundi.getDate() + i)));
}

function Jauge({ valeur, but, libelle }) {
  const p = Math.min(100, Math.round((100 * valeur) / Math.max(1, but)));
  return (
    <div>
      <div className="flex justify-between text-sm"><span className="font-semibold text-nuit-800">{libelle}</span><span className="text-ardoise">{Math.min(valeur, but)} / {but}</span></div>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-nuit-900/10"><div className={`h-full rounded-full ${p >= 100 ? 'bg-teal-500' : 'bg-or-400'}`} style={{ width: `${p}%` }} /></div>
    </div>
  );
}

/** Le defi de la semaine : un but personnel, sans classement. */
export function DefiSemaine() {
  const { etat } = useProgression();
  if (!etat) return null;
  const jours = joursSemaine();
  const actifs = jours.filter((j) => etat.jours[j]).length;
  const points = jours.reduce((s, j) => s + (etat.jours[j] || 0), 0);
  const butPoints = (etat.objectif || 30) * 5;
  const lecons = Object.values(etat.lecons).filter((l) => l.date >= jours[0]).length;
  const reussi = actifs >= 5 && points >= butPoints;
  return (
    <div className={`${carte} ${reussi ? 'bg-teal-50' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-lg font-bold text-nuit-900">Défi de la semaine</p>
        {reussi && <span className="rounded-full bg-teal-500 px-3 py-1 text-sm font-bold text-white">Réussi</span>}
      </div>
      <div className="mt-3 flex gap-1.5" aria-label="Jours de la semaine">
        {jours.map((j, i) => (
          <span key={j} className={`flex h-9 flex-1 items-center justify-center rounded-xl text-sm font-bold ${etat.jours[j] ? 'bg-or-400 text-nuit-900' : j === aujourdhui() ? 'bg-paper text-nuit-900 ring-2 ring-or-400' : 'bg-nuit-900/5 text-ardoise'}`}>
            {'LMMJVSD'[i]}
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        <Jauge valeur={actifs} but={5} libelle="Jours de pratique" />
        <Jauge valeur={points} but={butPoints} libelle="Points" />
        <Jauge valeur={lecons} but={3} libelle="Leçons" />
      </div>
    </div>
  );
}

/** Le rappel quotidien (notification), a l'heure choisie. */
export function RappelQuotidien({ langue }) {
  const { jetonFrais } = useAuth();
  const [actif, setActif] = useState(null);
  const [heure, setHeure] = useState(19);
  const [message, setMessage] = useState('');
  const [occupe, setOccupe] = useState(false);
  useEffect(() => {
    const r = rappelEnregistre();
    setActif(Boolean(r));
    if (r) setHeure(r.heure);
  }, []);
  if (actif === null) return null;
  if (!rappelsPossibles()) {
    return (
      <div className={carte}>
        <p className="font-display text-lg font-bold text-nuit-900">Rappel du jour</p>
        <p className="mt-2 text-sm text-nuit-700">Sur iPhone, ajoute d’abord Toloba à l’écran d’accueil (Partager, puis « Sur l’écran d’accueil ») : les rappels marchent depuis l’icône.</p>
      </div>
    );
  }
  const activer = async () => {
    setOccupe(true);
    setMessage('');
    try {
      await activerRappel({ langue, heure, token: await jetonFrais?.() });
      setActif(true);
      setMessage(`Rappel tous les jours vers ${heure} h, sauf si tu as déjà pratiqué.`);
    } catch (e) {
      setMessage(e.message);
    }
    setOccupe(false);
  };
  return (
    <div className={carte}>
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-or-100 text-or-700">{actif ? <Bell className="h-6 w-6" aria-hidden /> : <BellOff className="h-6 w-6" aria-hidden />}</span>
        <p className="font-display text-lg font-bold text-nuit-900">Rappel du jour</p>
      </div>
      <label className="mt-3 flex items-center gap-3 text-sm text-nuit-800">
        Vers
        <select value={heure} onChange={(e) => setHeure(Number(e.target.value))} className="min-h-[44px] rounded-xl bg-white px-3 ring-1 ring-nuit-900/15">
          {Array.from({ length: 17 }, (_, i) => i + 6).map((h) => <option key={h} value={h}>{h} h</option>)}
        </select>
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={occupe} onClick={activer} className="inline-flex min-h-[44px] items-center rounded-2xl bg-teal-500 px-4 font-bold text-white shadow-[0_3px_0_#0E6B5A]">{actif ? 'Changer l’heure' : 'Me le rappeler'}</button>
        {actif && <button type="button" onClick={async () => { await couperRappel(); setActif(false); setMessage('Rappel arrêté.'); }} className="inline-flex min-h-[44px] items-center rounded-2xl px-4 font-bold text-nuit-900 ring-2 ring-nuit-900/15">Arrêter</button>}
      </div>
      {message && <p className="mt-2 text-sm text-nuit-700" role="status">{message}</p>}
    </div>
  );
}

/** Le tournoi de la semaine : classement des participants (pseudo), points de la semaine. */
export function Tournoi({ langue, complet = false }) {
  const { user, token, jetonFrais, lienConnexion, loading } = useAuth();
  const [d, setD] = useState(null);
  const [pseudo, setPseudo] = useState('');
  const [erreur, setErreur] = useState('');
  const charger = useCallback(async () => {
    try {
      const t = user ? await jetonFrais?.() : null;
      setD((await api(`/langues/tournoi/${langue}`, { token: t })).data);
    } catch {
      setD({ erreur: true });
    }
  }, [langue, user, jetonFrais]);
  useEffect(() => { if (!loading) charger(); }, [loading, charger]);
  useEffect(() => { if (user && !pseudo) setPseudo(`${user.prenom || ''}`.trim().slice(0, 30)); }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  const rejoindre = async (ev) => {
    ev.preventDefault();
    setErreur('');
    try {
      await api('/langues/tournoi', { method: 'POST', token: await jetonFrais(), body: { langue, pseudo } });
      charger();
    } catch (e) {
      setErreur(e.message);
    }
  };
  const quitter = async () => { await api('/langues/tournoi', { method: 'DELETE', token: await jetonFrais() }); charger(); };
  const lignes = d?.tete ? (complet ? d.tete : d.tete.slice(0, 5)) : [];
  return (
    <div className="rounded-[2rem] bg-or-50 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-or-400 text-nuit-900"><Trophy className="h-6 w-6" aria-hidden /></span>
          <div>
            <p className="font-display text-xl font-bold text-nuit-900">Tournoi de la semaine</p>
            <p className="text-sm text-ardoise">{d?.debut ? `Du lundi au dimanche · ${d.participants} participant${d.participants > 1 ? 's' : ''}` : 'Les points de la semaine, entre participants'}</p>
          </div>
        </div>
        {!complet && <Link href={`/${langue}/tournoi`} className="text-sm font-bold text-teal-800 underline">Tout le classement</Link>}
      </div>
      {d?.erreur && <p className="mt-4 text-sm text-nuit-700">Le classement ne répond pas pour le moment.</p>}
      {lignes.length > 0 && (
        <ol className="mt-4 space-y-1.5">
          {lignes.map((l) => (
            <li key={l.rang} className={`flex items-center gap-3 rounded-2xl px-3 py-2 ${l.moi ? 'bg-paper ring-2 ring-or-400' : 'bg-paper/70'}`}>
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${l.rang <= 3 ? 'bg-or-400 text-nuit-900' : 'bg-nuit-900/10 text-nuit-800'}`}>{l.rang}</span>
              <span className="flex-1 truncate font-semibold text-nuit-900">{l.pseudo}{l.moi ? ' (toi)' : ''}</span>
              <span className="text-sm text-ardoise">{l.jours} j</span>
              <span className="w-16 text-right font-bold text-nuit-900">{l.points}</span>
            </li>
          ))}
        </ol>
      )}
      {d && !d.erreur && !lignes.length && <p className="mt-4 text-sm text-nuit-700">Personne encore cette semaine. Sois le premier !</p>}
      {d?.moi && d.moi.rang > lignes.length && <p className="mt-3 text-sm font-semibold text-nuit-800">Ton rang : {d.moi.rang}e avec {d.moi.points} points.</p>}
      {!loading && !user && <a href={lienConnexion?.(`/${langue}/pratiquer`)} className="mt-4 inline-flex min-h-[44px] items-center rounded-2xl bg-nuit-900 px-4 font-bold text-creme">Se connecter pour participer</a>}
      {user && d && !d.erreur && !d.moi && (
        <form onSubmit={rejoindre} className="mt-4 flex flex-wrap items-center gap-2">
          <input value={pseudo} onChange={(e) => setPseudo(e.target.value)} maxLength={30} required minLength={2} placeholder="Ton pseudo" className="min-h-[44px] flex-1 rounded-xl bg-white px-3 ring-1 ring-nuit-900/15" aria-label="Ton pseudo dans le classement" />
          <button type="submit" className="inline-flex min-h-[44px] items-center rounded-2xl bg-teal-500 px-4 font-bold text-white shadow-[0_3px_0_#0E6B5A]">Rejoindre</button>
          <p className="w-full text-xs text-ardoise">Seul ton pseudo apparaît. Les points viennent de tes leçons, révisions et jeux de la semaine.</p>
          {erreur && <p className="w-full text-sm text-red-700">{erreur}</p>}
        </form>
      )}
      {d?.moi && complet && <button type="button" onClick={quitter} className="mt-4 text-sm font-semibold text-ardoise underline">Quitter le tournoi</button>}
    </div>
  );
}

/** Les deux portes vers les natifs et la discussion. */
export function PortesCommunaute({ langue }) {
  const porte = 'group flex items-center gap-4 rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5 transition hover:-translate-y-0.5 hover:shadow-card';
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Link href={`/${langue}/discuter`} className={porte}>
        <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"><MessagesSquare className="h-7 w-7" aria-hidden /></span>
        <span><span className="block font-display text-lg font-bold text-nuit-900">Discuter</span><span className="block text-sm text-ardoise">Une vraie conversation, au marché, au téléphone… avec corrections.</span></span>
      </Link>
      <Link href={`/${langue}/phrases`} className={porte}>
        <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-or-100 text-or-700"><PenSquare className="h-7 w-7" aria-hidden /></span>
        <span><span className="block font-display text-lg font-bold text-nuit-900">Mes phrases, corrigées par des natifs</span><span className="block text-sm text-ardoise">Écris librement, un locuteur de la langue te corrige.</span></span>
      </Link>
    </div>
  );
}
