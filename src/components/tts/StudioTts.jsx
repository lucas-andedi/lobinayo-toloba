'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, KeyRound, Loader2, Play, Sparkles } from 'lucide-react';

import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

/**
 * LE STUDIO DE TOLOBA TTS. Libre-service complet : on cree son compte
 * Lobinayo, on recoit 2 000 caracteres d'essai, on genere ; au-dela, on paie
 * une formule par IdoloPay (mobile money ou carte) et l'on continue. Aucun
 * echange avec l'equipe.
 *
 * Les montants ne sont jamais envoyes par cette page : elle poste un
 * identifiant de formule, l'API lit le prix. L'identifiant de demande
 * (demandeId) reste le meme tant que le formulaire de paiement n'a pas abouti :
 * un double clic rend la meme reference au lieu d'ouvrir un second debit.
 */

const LANGUES = [
  ['lingala', 'Lingala'],
  ['kiswahili', 'Kiswahili'],
  ['kikongo', 'Kikongo ya leta'],
  ['tshiluba', 'Tshiluba'],
];
const VOIX = [
  ['jeune-femme', 'Jeune femme'],
  ['jeune-homme', 'Jeune homme'],
  ['vieille-femme', 'Femme âgée'],
  ['vieil-homme', 'Homme âgé'],
];
const STATUTS = { EN_ATTENTE: 'En attente', EN_COURS: 'En cours', PRETE: 'Prête', ECHOUEE: 'Échec' };
const CLE_PAIEMENT = 'toloba-tts-paiement';
const API_PUBLIQUE = process.env.NEXT_PUBLIC_API_URL || 'https://api.lobinayo.com';

const bouton = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-5 font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-40 motion-reduce:transition-none';
const champ = 'w-full rounded-2xl border border-nuit-900/15 bg-paper px-4 py-3 text-nuit-900 focus:outline-none focus:ring-4 focus:ring-or-200';
const nombre = (n) => Number(n || 0).toLocaleString('fr-FR');
const nouvelId = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);

export function StudioTts() {
  const { user, loading, jetonFrais, lienConnexion, lienInscription } = useAuth();
  const [etat, setEtat] = useState(null); // { compte, generations, paiements }
  const [offres, setOffres] = useState(null);
  const [erreur, setErreur] = useState(null);

  const charger = useCallback(async () => {
    try {
      setEtat(await api('/tts/moi', { token: await jetonFrais(), cache: 'no-store' }));
    } catch (e) {
      setErreur(e.message);
    }
  }, [jetonFrais]);

  useEffect(() => {
    api('/tts/offres', { cache: 'no-store' }).then(setOffres).catch(() => {});
  }, []);
  useEffect(() => {
    if (user) charger();
  }, [user, charger]);

  // Tant qu'une demande attend, on relit toutes les 4 secondes.
  const enCours = etat?.generations?.some((g) => g.statut === 'EN_ATTENTE' || g.statut === 'EN_COURS');
  useEffect(() => {
    if (!enCours) return undefined;
    const t = setInterval(charger, 4000);
    return () => clearInterval(t);
  }, [enCours, charger]);

  if (loading) return <Attente />;
  if (!user) {
    return (
      <Carte titre="Commencez gratuitement">
        <p>Créez votre compte Lobinayo : 2 000 caractères vous sont offerts, environ deux minutes de voix, sans carte ni engagement. Le même compte sert à Toloba, à Learning et à Lobinayo.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={lienInscription('/voix-de-synthese/studio')} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>Créer un compte gratuit</a>
          <a href={lienConnexion('/voix-de-synthese/studio')} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`}>J’ai déjà un compte</a>
        </div>
      </Carte>
    );
  }
  if (erreur && !etat) return <Carte titre="Le studio ne répond pas"><p>{erreur}</p></Carte>;
  if (!etat) return <Attente />;

  return (
    <div className="space-y-8">
      <Solde compte={etat.compte} />
      <Generer jetonFrais={jetonFrais} disponible={etat.compte.disponible} apres={charger} />
      <Historique generations={etat.generations} jetonFrais={jetonFrais} />
      <Formules offres={offres} compte={etat.compte} jetonFrais={jetonFrais} apres={charger} />
      {etat.compte.api && <CleApi compte={etat.compte} jetonFrais={jetonFrais} apres={charger} />}
    </div>
  );
}

function Solde({ compte }) {
  return (
    <section className="rounded-[1.75rem] bg-nuit-900 p-6 text-creme sm:p-8" aria-label="Votre solde">
      <p className="text-sm font-bold uppercase tracking-wider text-or-300">{compte.formule ? `Formule ${compte.formule === 'pro' ? 'Pro' : 'Créateur'}` : 'Essai gratuit'}</p>
      <p className="mt-2 font-display text-4xl font-bold">{nombre(compte.disponible)} <span className="text-lg font-normal opacity-80">caractères disponibles</span></p>
      <p className="mt-2 text-creme/80">
        Environ {nombre(Math.floor(compte.disponible / 1000))} min de voix.
        {compte.periodeFin && <> Abonnement : {nombre(compte.periodeRestant)} caractères jusqu’au {new Date(compte.periodeFin).toLocaleDateString('fr-FR')}.</>}
        {compte.essaiRestant > 0 && <> Essai : {nombre(compte.essaiRestant)} caractères.</>}
      </p>
    </section>
  );
}

function Generer({ jetonFrais, disponible, apres }) {
  const [langue, setLangue] = useState('lingala');
  const [voix, setVoix] = useState('jeune-femme');
  const [texte, setTexte] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState(null);
  const n = [...texte.trim()].length;

  async function envoyer(e) {
    e.preventDefault();
    setEnvoi(true);
    setMessage(null);
    try {
      await api('/tts/generations', { method: 'POST', token: await jetonFrais(), body: { langue, voix, texte } });
      setTexte('');
      setMessage({ ok: true, texte: 'Demande envoyée : la voix apparaît ci-dessous dès qu’elle est prête.' });
      await apres();
    } catch (err) {
      setMessage({ ok: false, texte: err.message });
      if (err instanceof ApiError && err.code === 'SOLDE_INSUFFISANT') document.getElementById('formules-tts')?.scrollIntoView({ behavior: 'smooth' });
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <section aria-labelledby="titre-generer">
      <h2 id="titre-generer" className="font-display text-2xl font-bold text-nuit-900">Écrire un message</h2>
      <form onSubmit={envoyer} className="mt-4 space-y-4 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-bold text-nuit-900">Langue
            <select value={langue} onChange={(e) => setLangue(e.target.value)} className={`${champ} mt-1`}>
              {LANGUES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label className="block text-sm font-bold text-nuit-900">Voix
            <select value={voix} onChange={(e) => setVoix(e.target.value)} className={`${champ} mt-1`}>
              {VOIX.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>
        <label className="block text-sm font-bold text-nuit-900">Texte, écrit dans la langue choisie
          <textarea value={texte} onChange={(e) => setTexte(e.target.value)} rows={6} maxLength={5000} className={`${champ} mt-1 font-normal`} placeholder="Mbote na bino. Bozala na moto ya malamu." />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={`text-sm ${n > disponible ? 'font-bold text-brique-600' : 'text-nuit-700'}`}>{nombre(n)} / 5 000 caractères, solde {nombre(disponible)}</p>
          <button type="submit" disabled={envoi || n < 2} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
            {envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />} Faire parler
          </button>
        </div>
        {message && <p role="status" className={`rounded-2xl p-3 text-sm ${message.ok ? 'bg-teal-50 text-teal-900' : 'bg-brique-50 text-brique-600'}`}>{message.texte}</p>}
      </form>
    </section>
  );
}

function Historique({ generations, jetonFrais }) {
  if (!generations.length) return null;
  return (
    <section aria-labelledby="titre-historique">
      <h2 id="titre-historique" className="font-display text-2xl font-bold text-nuit-900">Vos voix</h2>
      <p className="mt-1 text-sm text-nuit-700">Les fichiers sont gardés 30 jours : téléchargez ceux que vous voulez conserver.</p>
      <ul className="mt-4 space-y-3">
        {generations.map((g) => <Ligne key={g.id} g={g} jetonFrais={jetonFrais} />)}
      </ul>
    </section>
  );
}

function Ligne({ g, jetonFrais }) {
  const [url, setUrl] = useState(null);
  const [charge, setCharge] = useState(false);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  async function fichier() {
    if (url) return url;
    setCharge(true);
    try {
      const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ''}/api/tts/generations/${g.id}/audio`, {
        headers: { Authorization: `Bearer ${await jetonFrais()}` },
        credentials: 'include',
      });
      if (!r.ok) throw new Error((await r.json().catch(() => null))?.error || 'Fichier indisponible.');
      const u = URL.createObjectURL(await r.blob());
      setUrl(u);
      return u;
    } finally {
      setCharge(false);
    }
  }
  async function telecharger() {
    const u = await fichier();
    const a = document.createElement('a');
    a.href = u;
    a.download = `toloba-${g.langue}-${g.id}.mp3`;
    a.click();
  }

  const langue = LANGUES.find(([v]) => v === g.langue)?.[1] ?? g.langue;
  const voix = VOIX.find(([v]) => v === g.voix)?.[1] ?? g.voix;
  return (
    <li className="rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-nuit-900">{langue} · {voix} · {nombre(g.caracteres)} car.{g.duree ? ` · ${g.duree.toFixed(1)} s` : ''}</p>
          <p className="mt-1 line-clamp-2 text-nuit-700">{g.texte}</p>
          {g.erreur && <p className="mt-1 text-sm text-brique-600">{g.erreur}</p>}
        </div>
        {g.statut === 'PRETE' ? (
          <div className="flex gap-2">
            <button type="button" onClick={fichier} disabled={charge} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`} aria-label="Écouter">
              {charge ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
            </button>
            <button type="button" onClick={telecharger} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`} aria-label="Télécharger"><Download className="h-5 w-5" aria-hidden /></button>
          </div>
        ) : (
          <span className="rounded-full bg-nuit-50 px-3 py-1 text-sm font-bold text-nuit-700">{STATUTS[g.statut]}</span>
        )}
      </div>
      {url && <audio src={url} controls autoPlay className="mt-3 w-full" />}
    </li>
  );
}

function Formules({ offres, compte, jetonFrais, apres }) {
  const [formule, setFormule] = useState(null);
  const [methode, setMethode] = useState('MOBILE_MONEY');
  const [telephone, setTelephone] = useState('');
  const [suivi, setSuivi] = useState(null); // { reference, statut, paymentUrl, motifEchec }
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState(null);
  const demandeId = useRef(null);

  // Reprise apres le paiement par carte : le prestataire ne ramene pas ici.
  useEffect(() => {
    try {
      const r = localStorage.getItem(CLE_PAIEMENT);
      if (r) setSuivi({ reference: r, statut: 'SOUMIS' });
    } catch { /* stockage indisponible */ }
  }, []);

  useEffect(() => {
    if (!suivi?.reference || ['REUSSI', 'ECHOUE', 'REMBOURSE'].includes(suivi.statut)) return undefined;
    let fini = false;
    const t = setTimeout(async () => {
      try {
        const r = await api(`/tts/paiements/${encodeURIComponent(suivi.reference)}`, { token: await jetonFrais(), cache: 'no-store' });
        if (fini) return;
        setSuivi(r);
        if (['REUSSI', 'ECHOUE', 'REMBOURSE'].includes(r.statut)) {
          try { localStorage.removeItem(CLE_PAIEMENT); } catch { /* rien */ }
          demandeId.current = null;
          if (r.statut === 'REUSSI') await apres();
        }
      } catch (e) {
        if (!fini) setMessage(e.message);
      }
    }, 5000);
    return () => { fini = true; clearTimeout(t); };
  }, [suivi, jetonFrais, apres]);

  if (!offres) return null;

  async function payer(e) {
    e.preventDefault();
    if (!formule) return;
    setEnvoi(true);
    setMessage(null);
    demandeId.current = demandeId.current || nouvelId();
    try {
      const r = await api('/tts/abonnement/payer', {
        method: 'POST',
        token: await jetonFrais(),
        body: { formuleId: formule, methode, ...(methode === 'MOBILE_MONEY' ? { telephone } : {}), demandeId: demandeId.current },
      });
      try { localStorage.setItem(CLE_PAIEMENT, r.reference); } catch { /* rien */ }
      setSuivi(r);
      if (r.paymentUrl) window.open(r.paymentUrl, '_blank', 'noopener');
    } catch (err) {
      // On garde le demandeId sur « ouverture en cours » : au clic suivant, la reference sera la.
      if (!(err instanceof ApiError && err.code === 'OUVERTURE_EN_COURS')) demandeId.current = null;
      setMessage(err.message);
    } finally {
      setEnvoi(false);
    }
  }

  const choisie = offres.formules.find((f) => f.id === formule);
  return (
    <section id="formules-tts" aria-labelledby="titre-acheter">
      <h2 id="titre-acheter" className="font-display text-2xl font-bold text-nuit-900">Acheter des caractères</h2>
      <p className="mt-1 text-sm text-nuit-700">Un paiement vaut 30 jours, rien n’est prélevé ensuite. En renouvelant avant la fin, vous gardez les caractères qui restent.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {offres.formules.map((f) => {
          const bloquee = f.recharge && !compte.periodeFin;
          return (
            <button key={f.id} type="button" disabled={bloquee} onClick={() => setFormule(f.id)}
              className={`rounded-3xl p-5 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-40 ${formule === f.id ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-900 shadow-soft ring-1 ring-nuit-900/5 hover:bg-or-50'}`}>
              <p className="font-bold">{f.libelle}</p>
              <p className="mt-1 font-display text-3xl font-bold">{f.prix} $</p>
              <p className="mt-1 text-sm opacity-80">{nombre(f.caracteres)} caractères{f.api ? ', accès API' : ''}{f.recharge ? ', sur un abonnement en cours' : ', 30 jours'}</p>
            </button>
          );
        })}
      </div>

      {choisie && !(suivi && !['REUSSI', 'ECHOUE', 'REMBOURSE'].includes(suivi.statut)) && (
        <form onSubmit={payer} className="mt-4 space-y-4 rounded-3xl bg-or-50 p-5 sm:p-6">
          <fieldset className="flex flex-wrap gap-3">
            <legend className="mb-2 text-sm font-bold text-nuit-900">Moyen de paiement</legend>
            {[['MOBILE_MONEY', 'Mobile money'], ['CARD', 'Carte bancaire']].map(([v, l]) => (
              <label key={v} className={`${bouton} cursor-pointer ${methode === v ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-900'}`}>
                <input type="radio" name="methode" value={v} checked={methode === v} onChange={() => setMethode(v)} className="sr-only" />{l}
              </label>
            ))}
          </fieldset>
          {methode === 'MOBILE_MONEY' ? (
            <label className="block text-sm font-bold text-nuit-900">Numéro M-Pesa, Orange Money ou Airtel Money
              <input type="tel" inputMode="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="+243 81 234 5678" className={`${champ} mt-1`} required />
              <span className="mt-1 block font-normal text-nuit-700">Vous recevrez une demande de confirmation sur ce téléphone.</span>
            </label>
          ) : (
            <p className="text-sm text-nuit-700">La page de paiement s’ouvre dans un nouvel onglet. Après le paiement, revenez ici : le prestataire ne vous y renvoie pas automatiquement.</p>
          )}
          <button type="submit" disabled={envoi} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
            {envoi && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />} Payer {choisie.prix} $
          </button>
        </form>
      )}

      {suivi && (
        <div role="status" className="mt-4 rounded-3xl bg-nuit-50 p-5 text-nuit-900">
          {suivi.statut === 'REUSSI' && <p className="font-bold">Paiement confirmé : vos caractères sont ajoutés.</p>}
          {(suivi.statut === 'ECHOUE' || suivi.statut === 'REMBOURSE') && <p className="font-bold">Le paiement n’a pas abouti{suivi.motifEchec ? ` : ${suivi.motifEchec}` : ''}. Rien n’a été ajouté ; vous pouvez réessayer.</p>}
          {!['REUSSI', 'ECHOUE', 'REMBOURSE'].includes(suivi.statut) && (
            <p className="flex items-center gap-2"><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Paiement en attente de confirmation…
              {suivi.paymentUrl && <a href={suivi.paymentUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">Rouvrir la page de paiement</a>}
            </p>
          )}
        </div>
      )}
      {message && <p role="alert" className="mt-3 rounded-2xl bg-brique-50 p-3 text-sm text-brique-600">{message}</p>}
    </section>
  );
}

function CleApi({ compte, jetonFrais, apres }) {
  const [cle, setCle] = useState(null);
  const [message, setMessage] = useState(null);
  async function creer() {
    try {
      const r = await api('/tts/cle', { method: 'POST', token: await jetonFrais() });
      setCle(r.cle);
      await apres();
    } catch (e) { setMessage(e.message); }
  }
  async function supprimer() {
    try {
      await api('/tts/cle', { method: 'DELETE', token: await jetonFrais() });
      setCle(null);
      await apres();
    } catch (e) { setMessage(e.message); }
  }
  const exemple = `curl -X POST ${API_PUBLIQUE}/api/tts/generations \\
  -H "Authorization: Bearer ${cle || 'tlb_VOTRE_CLE'}" \\
  -H "Content-Type: application/json" \\
  -d '{"langue":"lingala","voix":"jeune-femme","texte":"Mbote na bino."}'

# puis, avec l'identifiant rendu :
curl ${API_PUBLIQUE}/api/tts/generations/IDENTIFIANT -H "Authorization: Bearer ${cle || 'tlb_VOTRE_CLE'}"
curl -o voix.mp3 ${API_PUBLIQUE}/api/tts/generations/IDENTIFIANT/audio -H "Authorization: Bearer ${cle || 'tlb_VOTRE_CLE'}"`;
  return (
    <section aria-labelledby="titre-api" className="rounded-[1.75rem] bg-nuit-50 p-6 sm:p-8">
      <h2 id="titre-api" className="flex items-center gap-2 font-display text-2xl font-bold text-nuit-900"><KeyRound className="h-6 w-6 text-brique-600" aria-hidden /> Accès par API</h2>
      <p className="mt-2 text-nuit-700">Langues : lingala, kiswahili, kikongo, tshiluba. Voix : jeune-femme, jeune-homme, vieille-femme, vieil-homme. Les caractères sont débités sur le même solde que le studio.</p>
      {cle ? (
        <p className="mt-4 break-all rounded-2xl bg-paper p-4 font-mono text-sm text-nuit-900">{cle}<span className="mt-2 block font-sans text-nuit-700">Copiez-la maintenant : elle ne sera plus affichée.</span></p>
      ) : compte.cleApi ? (
        <p className="mt-4 text-nuit-900">Clé active : <span className="font-mono">{compte.cleApi.debut}…</span></p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={creer} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>{compte.cleApi ? 'Remplacer la clé' : 'Créer une clé'}</button>
        {compte.cleApi && <button type="button" onClick={supprimer} className={`${bouton} bg-paper text-nuit-900`}>Supprimer la clé</button>}
      </div>
      <pre className="mt-4 overflow-x-auto rounded-2xl bg-nuit-900 p-4 text-sm text-creme"><code>{exemple}</code></pre>
      {message && <p role="alert" className="mt-3 text-sm text-brique-600">{message}</p>}
    </section>
  );
}

function Carte({ titre, children }) {
  return (
    <section className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8">
      <h2 className="font-display text-2xl font-bold text-nuit-900">{titre}</h2>
      <div className="mt-3 text-nuit-700">{children}</div>
    </section>
  );
}

function Attente() {
  return <p className="flex items-center gap-2 text-nuit-700"><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Chargement…</p>;
}
