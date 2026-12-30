'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, KeyRound, Loader2, Mic, PenLine, Play, Sparkles, Square, Trash2, Upload } from 'lucide-react';

import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

/**
 * LE STUDIO DE TOLOBA TTS. Libre-service complet : on cree son compte
 * Lobinayo, on recoit 2 000 caracteres d'essai (environ 2 min) ; au-dela, on paie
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
  ['francais', 'Français'],
];
// Groupes de voix : les 4 des leçons, puis le catalogue élargi.
const GROUPES_VOIX = [
  ['Adultes', [['jeune-femme', 'Jeune femme'], ['jeune-homme', 'Jeune homme'], ['vieille-femme', 'Femme âgée'], ['vieil-homme', 'Homme âgé']]],
  ['Enfants et adolescents', [['fillette', 'Fillette'], ['garconnet', 'Petit garçon'], ['adolescente', 'Adolescente'], ['adolescent', 'Adolescent']]],
  ['Publicité et réseaux sociaux', [['animatrice', 'Animatrice'], ['animateur', 'Animateur'], ['voix-grave', 'Voix grave']]],
  ['Service client', [['conseillere', 'Conseillère'], ['conseiller', 'Conseiller']]],
  ['Journal et formation', [['presentatrice', 'Présentatrice'], ['presentateur', 'Présentateur']]],
  ['Récit', [['conteuse', 'Conteuse'], ['conteur', 'Conteur'], ['murmure', 'Voix chuchotée']]],
];
const VOIX = GROUPES_VOIX.flatMap(([, v]) => v);
const EMOTIONS = [
  ['neutre', 'Neutre'], ['joie', 'Joyeux'], ['enthousiasme', 'Enthousiaste'], ['tendresse', 'Tendre'],
  ['surprise', 'Surpris'], ['tristesse', 'Triste'], ['peur', 'Inquiet'], ['colere', 'En colère'],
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
  const enCours = etat?.generations?.some((g) => g.statut === 'EN_ATTENTE' || g.statut === 'EN_COURS')
    || etat?.voixClonees?.some((v) => v.statut === 'A_VERIFIER' || v.statut === 'EN_COURS');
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
      {etat.machine === false && (
        <p role="status" className="rounded-2xl bg-or-50 p-4 text-sm leading-relaxed text-nuit-800">
          La machine qui fabrique les voix est à l’arrêt pour le moment. Vos demandes attendent dans la file et partiront dès son retour ; les achats sont suspendus d’ici là.
        </p>
      )}
      <Solde compte={etat.compte} />
      <Generer jetonFrais={jetonFrais} compte={etat.compte} clones={etat.voixClonees || []} apres={charger} />
      <Historique generations={etat.generations} clones={etat.voixClonees || []} jetonFrais={jetonFrais} />
      <MaVoix clones={etat.voixClonees || []} max={etat.compte.clonesMax ?? 0} jetonFrais={jetonFrais} apres={charger} />
      <Formules offres={offres} compte={etat.compte} jetonFrais={jetonFrais} apres={charger} />
      {etat.compte.api && <CleApi compte={etat.compte} jetonFrais={jetonFrais} apres={charger} />}
    </div>
  );
}

function Solde({ compte }) {
  return (
    <section className="rounded-[1.75rem] bg-nuit-900 p-6 text-creme sm:p-8" aria-label="Votre solde">
      <p className="text-sm font-bold uppercase tracking-wider text-or-300">{compte.formule ? `Formule ${compte.formule === 'pro' ? 'Pro' : 'Créateur'}` : 'Essai gratuit'}</p>
      {compte.formule ? (
        <>
          <p className="mt-2 font-display text-4xl font-bold">{nombre(compte.disponible)} <span className="text-lg font-normal opacity-80">caractères disponibles</span></p>
          <p className="mt-2 text-creme/80">
            Environ {nombre(Math.floor(compte.disponible / 1000))} min de voix, jusqu’au {new Date(compte.periodeFin).toLocaleDateString('fr-FR')}.
          </p>
        </>
      ) : (
        <>
          <p className="mt-2 font-display text-4xl font-bold">{nombre(compte.essaiRestant ?? 0)} <span className="text-lg font-normal opacity-80">caractères d’essai</span></p>
          <p className="mt-2 text-creme/80">
            {(compte.essaiRestant ?? 0) > 0
              ? <>Environ {nombre(Math.max(1, Math.round((compte.essaiRestant ?? 0) / 1000)))} min de voix, à utiliser comme vous voulez. Pour l’usage commercial, le clonage et plus de minutes, <a href="#formules-tts" className="font-bold text-or-200 underline">choisissez une formule</a>.</>
              : <>Votre essai est terminé. Pour continuer, <a href="#formules-tts" className="font-bold text-or-200 underline">choisissez une formule</a> : à partir de 10 $ pour 30 jours.</>}
          </p>
        </>
      )}
    </section>
  );
}

// La personne decrit sa situation, on lui propose un texte a dire dans la langue
// choisie. Elle le relit et le corrige dans le champ Texte, puis lance la voix.
function Rediger({ jetonFrais, langue, auTexte }) {
  const [demande, setDemande] = useState('');
  const [longueur, setLongueur] = useState('moyen');
  const [envoi, setEnvoi] = useState(false);
  const [reponse, setReponse] = useState(null);
  const [erreur, setErreur] = useState(null);

  async function rediger() {
    setEnvoi(true);
    setErreur(null);
    try {
      const r = await api('/tts/rediger', { method: 'POST', token: await jetonFrais(), body: { langue, demande, longueur } });
      setReponse(r);
      auTexte(r.texte);
    } catch (err) {
      setErreur(err.message);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="rounded-2xl bg-or-50 p-4">
      <label className="block text-sm font-bold text-nuit-900">Pas encore de texte ? Décrivez votre situation
        <textarea value={demande} onChange={(e) => setDemande(e.target.value)} rows={2} maxLength={800} className={`${champ} mt-1 font-normal`}
          placeholder="J'ouvre un salon de coiffure à Matete samedi, je veux une annonce joyeuse pour la radio." />
      </label>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <select value={longueur} onChange={(e) => setLongueur(e.target.value)} aria-label="Longueur du texte" className={`${champ} w-auto`}>
          <option value="court">Court, 20 secondes</option>
          <option value="moyen">Moyen, 45 secondes</option>
          <option value="long">Long, 1 min 30</option>
        </select>
        <button type="button" onClick={rediger} disabled={envoi || demande.trim().length < 8} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-700`}>
          {envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <PenLine className="h-5 w-5" aria-hidden />} Écrire le texte pour moi
        </button>
      </div>
      <p className="mt-2 text-xs text-nuit-700">Le texte proposé ne coûte rien : seule la voix se paie. Relisez-le et corrigez-le avant de le faire dire.</p>
      {erreur && <p role="alert" className="mt-2 rounded-2xl bg-brique-50 p-3 text-sm text-brique-600">{erreur}</p>}
      {reponse && langue !== 'francais' && (
        <details className="mt-3 text-sm text-nuit-700">
          <summary className="cursor-pointer font-bold text-nuit-900">Le même texte en français{reponse.confiance !== 'haute' ? ' (traduction à relire)' : ''}</summary>
          <p className="mt-2">{reponse.texteFr}</p>
        </details>
      )}
    </div>
  );
}

function Generer({ jetonFrais, compte, clones, apres }) {
  const [langue, setLangue] = useState('lingala');
  const [voix, setVoix] = useState('jeune-femme');
  const [emotion, setEmotion] = useState('neutre');
  const [texte, setTexte] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState(null);
  const n = [...texte.trim()].length;
  const limite = Math.min(5000, compte.disponible);

  async function envoyer(e) {
    e.preventDefault();
    setEnvoi(true);
    setMessage(null);
    try {
      const corps = voix.startsWith('clone:')
        ? { langue, voix: 'clone', voixCloneeId: voix.slice(6), emotion, texte }
        : { langue, voix, emotion, texte };
      await api('/tts/generations', { method: 'POST', token: await jetonFrais(), body: corps });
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
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm font-bold text-nuit-900">Langue
            <select value={langue} onChange={(e) => setLangue(e.target.value)} className={`${champ} mt-1`}>
              {LANGUES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label className="block text-sm font-bold text-nuit-900">Voix
            <select value={voix} onChange={(e) => setVoix(e.target.value)} className={`${champ} mt-1`}>
              {clones.some((c) => c.statut === 'PRETE') && (
                <optgroup label="Mes voix">
                  {clones.filter((c) => c.statut === 'PRETE').map((c) => <option key={c.id} value={`clone:${c.id}`}>{c.nom}</option>)}
                </optgroup>
              )}
              {GROUPES_VOIX.map(([g, liste]) => (
                <optgroup key={g} label={g}>
                  {liste.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="block text-sm font-bold text-nuit-900">Émotion
            <select value={emotion} onChange={(e) => setEmotion(e.target.value)} className={`${champ} mt-1`}>
              {EMOTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>
        <Rediger jetonFrais={jetonFrais} langue={langue} auTexte={setTexte} />
        <label className="block text-sm font-bold text-nuit-900">Texte, écrit dans la langue choisie
          <textarea value={texte} onChange={(e) => setTexte(e.target.value)} rows={6} maxLength={5000} className={`${champ} mt-1 font-normal`} placeholder="Mbote na bino. Bozala na moto ya malamu." />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={`text-sm ${n > limite ? 'font-bold text-brique-600' : 'text-nuit-700'}`}>
            {nombre(n)} / 5 000 caractères, solde {nombre(compte.disponible)}{compte.formule ? '' : ' (essai)'}
          </p>
          <button type="submit" disabled={envoi || n < 2} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
            {envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />} Faire parler
          </button>
        </div>
        {message && <p role="status" className={`rounded-2xl p-3 text-sm ${message.ok ? 'bg-teal-50 text-teal-900' : 'bg-brique-50 text-brique-600'}`}>{message.texte}</p>}
      </form>
    </section>
  );
}

function Historique({ generations, clones, jetonFrais }) {
  if (!generations.length) return null;
  return (
    <section aria-labelledby="titre-historique">
      <h2 id="titre-historique" className="font-display text-2xl font-bold text-nuit-900">Vos voix</h2>
      <p className="mt-1 text-sm text-nuit-700">Les fichiers sont gardés 30 jours : téléchargez ceux que vous voulez conserver.</p>
      <ul className="mt-4 space-y-3">
        {generations.map((g) => <Ligne key={g.id} g={g} clones={clones} jetonFrais={jetonFrais} />)}
      </ul>
    </section>
  );
}

function Ligne({ g, clones, jetonFrais }) {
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
  const voix = g.voix === 'clone'
    ? (clones.find((c) => c.id === g.voixCloneeId)?.nom ?? 'Voix clonée supprimée')
    : (VOIX.find(([v]) => v === g.voix)?.[1] ?? g.voix);
  const emotion = g.emotion && g.emotion !== 'neutre' ? ` · ${(EMOTIONS.find(([v]) => v === g.emotion)?.[1] ?? g.emotion).toLowerCase()}` : '';
  return (
    <li className="rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-nuit-900">{langue} · {voix}{emotion} · {nombre(g.caracteres)} car.{g.duree ? ` · ${g.duree.toFixed(1)} s` : ''}</p>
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
  // Credits sur mesure : un montant entier en dollars, a partir du minimum.
  const [montantLibre, setMontantLibre] = useState('');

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
        body: {
          formuleId: formule, methode,
          ...(formule === 'sur-mesure' ? { montant: Number(montantLibre) } : {}),
          ...(methode === 'MOBILE_MONEY' ? { telephone } : {}),
          demandeId: demandeId.current,
        },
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

  const sm = offres.surMesure;
  const montantSm = Number(montantLibre);
  const montantSmValide = !!sm && Number.isInteger(montantSm) && montantSm >= sm.min && montantSm <= sm.max;
  // Le palier (tarif, API) se lit sur le montant ; le serveur refait ce calcul.
  const palierSm = (m) => (sm?.paliers || [{ aPartirDe: sm?.min || 0, caracteresParDollar: sm?.caracteresParDollar, api: true }])
    .filter((p) => m >= p.aPartirDe).pop();
  const caracteresSm = (m) => m * (palierSm(m)?.caracteresParDollar || 0);
  const dureeSm = (m) => { const min = Math.round(caracteresSm(m) / 1000); return min < 120 ? `${nombre(min)} minutes` : `${nombre(Math.round(min / 60))} heures`; };
  const exemplesSm = sm?.exemples || [];
  const autreMontant = montantLibre !== '' && !exemplesSm.includes(montantSm);
  const seuilApi = sm?.paliers?.find((p) => p.api)?.aPartirDe;
  const choisie = formule === 'sur-mesure'
    ? (montantSmValide ? { id: 'sur-mesure', prix: montantSm, caracteres: caracteresSm(montantSm) } : null)
    : offres.formules.find((f) => f.id === formule);
  return (
    <section id="formules-tts" aria-labelledby="titre-acheter">
      <h2 id="titre-acheter" className="font-display text-2xl font-bold text-nuit-900">Acheter des caractères</h2>
      <p className="mt-1 text-sm text-nuit-700">Un paiement vaut 30 jours, rien n’est prélevé ensuite. En renouvelant avant la fin, vous gardez les caractères qui restent.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {offres.formules.filter((f) => !f.recharge).map((f) => {
          return (
            <button key={f.id} type="button" onClick={() => setFormule(f.id)}
              className={`rounded-3xl p-5 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-40 ${formule === f.id ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-900 shadow-soft ring-1 ring-nuit-900/5 hover:bg-or-50'}`}>
              <p className="font-bold">{f.libelle}</p>
              <p className="mt-1 font-display text-3xl font-bold">{f.prix} $</p>
              <p className="mt-1 text-sm opacity-80">{nombre(f.caracteres)} caractères{f.api ? ', accès API' : ''}, 30 jours</p>
            </button>
          );
        })}
      </div>
      {sm && (
        <div className={`mt-3 rounded-2xl p-4 ${formule === 'sur-mesure' ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-900 shadow-soft ring-1 ring-nuit-900/5'}`}>
          <p className="font-bold">{sm.libelle}, à partir de {sm.min} $</p>
          <p className="mt-1 text-sm opacity-80">Le montant de votre choix, en dollars ronds, valable 30 jours.{seuilApi ? ` À partir de ${seuilApi} $, le tarif et les droits du Pro, l’API comprise.` : ''}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Montant">
            {exemplesSm.map((m) => {
              const actif = formule === 'sur-mesure' && montantSm === m && !autreMontant;
              return (
                <button key={m} type="button" aria-pressed={actif}
                  onClick={() => { setMontantLibre(String(m)); setFormule('sur-mesure'); demandeId.current = null; }}
                  className={`min-h-[44px] rounded-full px-4 font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 ${actif ? 'bg-or-400 text-nuit-900' : formule === 'sur-mesure' ? 'bg-creme/10 text-creme hover:bg-creme/20' : 'bg-or-50 text-nuit-900 hover:bg-or-100'}`}>
                  {m} $
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <label className="text-sm font-bold">Autre montant (plus de {exemplesSm.length ? exemplesSm[exemplesSm.length - 1] : sm.min} $)
              <input type="number" inputMode="numeric" min={sm.min} max={sm.max} step="1" value={autreMontant ? montantLibre : ''}
                onFocus={() => setFormule('sur-mesure')}
                onChange={(e) => { setMontantLibre(e.target.value); setFormule('sur-mesure'); demandeId.current = null; }}
                placeholder="250" className={`${champ} mt-1 w-40 text-nuit-900`} />
            </label>
            <p className="pb-3 text-sm" aria-live="polite">
              {montantSmValide ? `${montantSm} $ : ${nombre(caracteresSm(montantSm))} caractères, environ ${dureeSm(montantSm)} de voix${palierSm(montantSm)?.api ? ', API comprise' : ''}`
                : montantLibre ? `Un montant entier entre ${sm.min} et ${nombre(sm.max)} $.` : ''}
            </p>
          </div>
        </div>
      )}
      {/* La recharge n'est pas une formule : un complement, reserve aux abonnes. */}
      {offres.formules.filter((f) => f.recharge).map((f) => (
        compte.formule ? (
          <div key={f.id} className={`mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 ${formule === f.id ? 'bg-nuit-900 text-creme' : 'bg-or-50 text-nuit-900'}`}>
            <p className="text-sm"><span className="font-bold">Besoin de plus ce mois-ci ?</span> Ajoutez {nombre(f.caracteres)} caractères (environ {Math.round(f.caracteres / 1000)} minutes) pour {f.prix} $, sur votre abonnement en cours : même date de fin.</p>
            <button type="button" onClick={() => setFormule(f.id)} className={`${bouton} ${formule === f.id ? 'bg-or-400 text-nuit-900' : 'bg-nuit-900 text-creme hover:bg-nuit-800'}`}>Ajouter une recharge</button>
          </div>
        ) : (
          <p key={f.id} className="mt-3 text-sm text-ardoise">Abonnés Créateur et Pro : des recharges de {nombre(f.caracteres)} caractères pour {f.prix} $ s’ajoutent en cours de mois.</p>
        )
      ))}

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
  -d '{"langue":"lingala","voix":"conteur","emotion":"joie","texte":"Mbote na bino."}'

# puis, avec l'identifiant rendu :
curl ${API_PUBLIQUE}/api/tts/generations/IDENTIFIANT -H "Authorization: Bearer ${cle || 'tlb_VOTRE_CLE'}"
curl -o voix.mp3 ${API_PUBLIQUE}/api/tts/generations/IDENTIFIANT/audio -H "Authorization: Bearer ${cle || 'tlb_VOTRE_CLE'}"`;
  return (
    <section aria-labelledby="titre-api" className="rounded-[1.75rem] bg-nuit-50 p-6 sm:p-8">
      <h2 id="titre-api" className="flex items-center gap-2 font-display text-2xl font-bold text-nuit-900"><KeyRound className="h-6 w-6 text-brique-600" aria-hidden /> Accès par API</h2>
      <p className="mt-2 text-nuit-700">Langues : lingala, kiswahili, kikongo, tshiluba, francais. Voix : jeune-femme, jeune-homme, vieille-femme, vieil-homme. Les caractères sont débités sur le même solde que le studio.</p>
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

// =====================================================================
//  Ma voix : cloner sa propre voix
// =====================================================================

const STATUTS_CLONE = { A_VERIFIER: 'Vérification en attente', EN_COURS: 'Vérification en cours', PRETE: 'Prête', REFUSEE: 'Refusée' };
const DUREE_MAX_S = 30;

/**
 * La personne lit à voix haute une phrase qui porte son nom et deux mots tirés au hasard. La machine
 * vérifie la lecture avant d'accepter la voix : un vieil enregistrement de quelqu'un d'autre ne passe pas.
 * La voix clonée n'est utilisable que par ce compte.
 */
function MaVoix({ clones, max, jetonFrais, apres }) {
  const [phrase, setPhrase] = useState(null);
  const [nom, setNom] = useState('Ma voix');
  const [son, setSon] = useState(null); // Blob
  const [enregistre, setEnregistre] = useState(false);
  const [secondes, setSecondes] = useState(0);
  const [atteste, setAtteste] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState(null);
  const rec = useRef(null);
  const minuteur = useRef(null);
  const actives = clones.filter((c) => c.statut !== 'REFUSEE').length;
  const ecoute = useMemo(() => (son ? URL.createObjectURL(son) : null), [son]);
  useEffect(() => () => { if (ecoute) URL.revokeObjectURL(ecoute); }, [ecoute]);

  async function nouvellePhrase() {
    setMessage(null);
    setSon(null);
    try {
      setPhrase(await api('/tts/voix-clonees/phrase', { token: await jetonFrais(), cache: 'no-store' }));
    } catch (e) {
      setMessage({ ok: false, texte: e.message });
    }
  }

  function arreter() {
    clearInterval(minuteur.current);
    if (rec.current && rec.current.state !== 'inactive') rec.current.stop();
  }

  async function commencer() {
    setMessage(null);
    setSon(null);
    try {
      const flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const r = new MediaRecorder(flux);
      const morceaux = [];
      r.ondataavailable = (e) => e.data.size && morceaux.push(e.data);
      r.onstop = () => {
        flux.getTracks().forEach((t) => t.stop());
        setEnregistre(false);
        setSon(new Blob(morceaux, { type: r.mimeType || 'audio/webm' }));
      };
      rec.current = r;
      r.start();
      setEnregistre(true);
      setSecondes(0);
      const debut = Date.now();
      minuteur.current = setInterval(() => {
        const s = Math.floor((Date.now() - debut) / 1000);
        setSecondes(s);
        if (s >= DUREE_MAX_S) arreter();
      }, 250);
    } catch {
      setMessage({ ok: false, texte: 'Le micro est inaccessible. Autorisez-le dans votre navigateur, ou envoyez un fichier.' });
    }
  }

  async function envoyer() {
    setEnvoi(true);
    setMessage(null);
    try {
      const q = new URLSearchParams({ nom: nom.trim() || 'Ma voix', attestation: '1' });
      const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ''}/api/tts/voix-clonees?${q}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${await jetonFrais()}`, 'Content-Type': (son.type || 'audio/webm').split(';')[0] },
        body: son,
        credentials: 'include',
      });
      const d = await r.json().catch(() => null);
      if (!r.ok) throw new Error(d?.error || `Erreur ${r.status}`);
      setPhrase(null);
      setSon(null);
      setAtteste(false);
      setMessage({ ok: true, texte: 'Enregistrement reçu. La vérification prend une minute environ : votre voix apparaîtra ensuite dans la liste des voix.' });
      await apres();
    } catch (e) {
      setMessage({ ok: false, texte: e.message });
    } finally {
      setEnvoi(false);
    }
  }

  async function supprimer(id) {
    if (!window.confirm('Supprimer cette voix ? L’enregistrement est effacé et la voix ne pourra plus servir.')) return;
    try {
      await api(`/tts/voix-clonees/${id}`, { method: 'DELETE', token: await jetonFrais() });
      await apres();
    } catch (e) {
      setMessage({ ok: false, texte: e.message });
    }
  }

  return (
    <section aria-labelledby="titre-ma-voix">
      <h2 id="titre-ma-voix" className="font-display text-2xl font-bold text-nuit-900">Ma voix</h2>
      <div className="mt-4 space-y-5 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-6">
        <p className="text-nuit-700">
          Lisez une phrase à voix haute, et Toloba fera parler votre propre voix en lingala, en kiswahili, en kikongo et en tshiluba, avec les mêmes émotions que les autres voix.
          {' '}<strong className="text-nuit-900">Votre voix clonée n’est utilisable que par votre compte.</strong> Elle n’est proposée à personne d’autre et ne sert pas à entraîner nos modèles. Vous pouvez la supprimer à tout moment : l’enregistrement est alors effacé.
        </p>

        {clones.length > 0 && (
          <ul className="space-y-2">
            {clones.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-creme p-3">
                <div className="min-w-0">
                  <p className="font-bold text-nuit-900">{c.nom}</p>
                  <p className={`text-sm ${c.statut === 'REFUSEE' ? 'text-brique-600' : 'text-nuit-700'}`}>
                    {STATUTS_CLONE[c.statut] || c.statut}{c.erreur ? ` : ${c.erreur}` : ''}
                  </p>
                </div>
                <button type="button" onClick={() => supprimer(c.id)} className={`${bouton} bg-paper text-nuit-900 ring-1 ring-nuit-900/10 hover:bg-or-50`} aria-label={`Supprimer ${c.nom}`}>
                  <Trash2 className="h-5 w-5" aria-hidden /> Supprimer
                </button>
              </li>
            ))}
          </ul>
        )}

        {max === 0 ? (
          <p className="rounded-2xl bg-or-50 p-4 text-sm text-nuit-800">Le clonage de voix est réservé aux formules Créateur (3 voix) et Pro (10 voix). <a href="#formules-tts" className="font-bold underline">Voir les formules</a></p>
        ) : actives >= max ? (
          <p className="text-sm text-nuit-700">Votre formule permet {max} voix clonée{max > 1 ? 's' : ''}. Supprimez-en une, ou passez à une formule supérieure pour en ajouter.</p>
        ) : !phrase ? (
          <button type="button" onClick={nouvellePhrase} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>
            <Mic className="h-5 w-5" aria-hidden /> Cloner ma voix
          </button>
        ) : (
          <div className="space-y-4">
            <label className="block text-sm font-bold text-nuit-900">Nom de la voix
              <input value={nom} onChange={(e) => setNom(e.target.value)} maxLength={40} className={`${champ} mt-1`} />
            </label>
            <div className="rounded-2xl bg-or-50 p-4">
              <p className="text-sm font-bold uppercase tracking-wider text-nuit-700">Lisez cette phrase à voix haute</p>
              <p className="mt-2 font-display text-xl leading-relaxed text-nuit-900">{phrase.phrase}</p>
              <p className="mt-2 text-sm text-nuit-700">Au calme, à une main du micro, d’une voix naturelle. Valable 30 minutes.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {!enregistre ? (
                <button type="button" onClick={commencer} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
                  <Mic className="h-5 w-5" aria-hidden /> {son ? 'Recommencer' : 'Enregistrer'}
                </button>
              ) : (
                <button type="button" onClick={arreter} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>
                  <Square className="h-5 w-5" aria-hidden /> Arrêter ({secondes} s)
                </button>
              )}
              <label className={`${bouton} cursor-pointer bg-paper text-nuit-900 ring-1 ring-nuit-900/10 hover:bg-or-50`}>
                <Upload className="h-5 w-5" aria-hidden /> Envoyer un fichier
                <input type="file" accept="audio/*" className="sr-only" onChange={(e) => e.target.files?.[0] && setSon(e.target.files[0])} />
              </label>
              <button type="button" onClick={nouvellePhrase} className="text-sm font-bold text-nuit-700 underline underline-offset-4">Autre phrase</button>
            </div>
            {ecoute && <audio controls src={ecoute} className="w-full" />}
            <label className="flex items-start gap-3 text-sm text-nuit-900">
              <input type="checkbox" checked={atteste} onChange={(e) => setAtteste(e.target.checked)} className="mt-1 h-5 w-5" />
              <span>Cette voix est la mienne. Je ne l’utiliserai pas pour me faire passer pour quelqu’un d’autre, ni pour tromper qui que ce soit.</span>
            </label>
            <button type="button" onClick={envoyer} disabled={!son || !atteste || envoi} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
              {envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />} Créer ma voix
            </button>
          </div>
        )}
        {message && <p role="status" className={`rounded-2xl p-3 text-sm ${message.ok ? 'bg-teal-50 text-teal-900' : 'bg-brique-50 text-brique-600'}`}>{message.texte}</p>}
      </div>
    </section>
  );
}
