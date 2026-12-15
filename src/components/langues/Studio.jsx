'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Flag, Loader2, Mic, Play, RotateCcw, Search, SkipForward, Square, X } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { LANGUES } from '@/lib/langues/langues';
import { suivre } from '@/lib/suivi';

/**
 * LE STUDIO DES VOIX. Un locuteur se connecte (compte Lobinayo), entre son
 * code d'invitation, accepte les conditions, puis enregistre les textes du
 * cours un par un, depuis son telephone. Chaque enregistrement part aussitot
 * au serveur, deja range. Un relecteur reecoute et valide.
 *
 * Un relecteur a aussi la liste de TOUS les enregistrements de sa langue
 * (« Tous les enregistrements ») : il reecoute, compare les voix, revient sur
 * un verdict. Un participant ajoute par l'administrateur accepte d'abord les
 * conditions. Le bilan de la collecte est dans l'administration (/admin).
 *
 * Le son est pris tel quel (sans reduction de bruit ni correction de volume
 * du navigateur) : c'est ce qu'il faut pour entrainer plus tard une voix de
 * synthese. D'ou l'importance d'une piece calme.
 */

const CONDITIONS = 'v1-2026-12';
const DUREE_MAX = 20; // secondes
const MOTIFS_DEFAUT = ['Bruit ou écho', 'Faute de prononciation', 'Mauvais ton', 'Hésitation', 'Coupé au début ou à la fin', 'Pas le bon texte'];
const bouton = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-5 font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-40 motion-reduce:transition-none';

export function Studio() {
  const { user, token, loading, lienConnexion } = useAuth();
  const [profil, setProfil] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [choix, setChoix] = useState(null); // { langue, mode }

  const charger = useCallback(async () => {
    try {
      const r = await api('/langues/studio/moi', { token });
      setProfil(r.data);
      const actifs = r.data.locuteurs.filter((l) => l.actif);
      if (actifs.length === 1) setChoix({ langue: actifs[0].langue, mode: actifs[0].role === 'relecteur' ? 'relire' : 'enregistrer' });
    } catch (e) {
      setErreur(e.message);
    }
  }, [token]);

  useEffect(() => {
    if (user && token) charger();
  }, [user, token, charger]);

  if (loading) return <Chargement />;
  if (!user) {
    return (
      <Carte titre="Le studio des voix de Toloba">
        <p>Ici, les locuteurs enregistrent les mots et les phrases du cours. Connecte-toi avec ton compte Lobinayo pour commencer, puis entre le code que l’équipe t’a donné.</p>
        <a href={lienConnexion('/studio')} className={`${bouton} mt-4 bg-nuit-900 text-creme`}>Se connecter</a>
      </Carte>
    );
  }
  if (erreur) return <Carte titre="Le studio ne répond pas"><p>{erreur}</p></Carte>;
  if (!profil) return <Chargement />;

  const actifs = profil.locuteurs.filter((l) => l.actif);
  // Ajoute par l'administrateur : les conditions ne sont pas encore acceptees.
  const aAccepter = (langue) => actifs.some((l) => l.langue === langue && l.conditionsAJour === false);
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Le studio des voix</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-nuit-900">Bonjour {String(user.prenom || '').split(/\s+/)[0]} !</h1>
      </header>
      {(actifs.length > 0 || profil.admin) && (
        <nav className="flex flex-wrap gap-2" aria-label="Langue et tâche">
          {actifs.map((l) => {
            const nom = LANGUES.find((x) => x.cle === l.langue)?.nom ?? l.langue;
            const modes = l.role === 'relecteur' ? [['enregistrer', 'Enregistrer'], ['relire', 'Relire'], ['tous', 'Tous les enregistrements']] : [['enregistrer', 'Enregistrer']];
            return modes.map(([m, lib]) => (
              <button key={`${l.langue}-${m}`} type="button" onClick={() => setChoix({ langue: l.langue, mode: m })} aria-pressed={choix?.langue === l.langue && choix?.mode === m} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${choix?.langue === l.langue && choix?.mode === m ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/15'}`}>
                {nom} · {lib}
              </button>
            ));
          })}
          {profil.admin && (
            <Link href="/admin?onglet=voix" className="inline-flex min-h-[44px] items-center rounded-full bg-paper px-4 text-sm font-bold text-nuit-800 ring-1 ring-nuit-900/15">
              Bilan de la collecte
            </Link>
          )}
        </nav>
      )}
      <Inscription token={token} onFait={charger} deja={actifs.length > 0} />
      {choix?.mode === 'enregistrer' && (
        aAccepter(choix.langue)
          ? <Conditions key={`c-${choix.langue}`} langue={choix.langue} token={token} onFait={charger} />
          : <Enregistrer key={choix.langue} langue={choix.langue} token={token} />
      )}
      {choix?.mode === 'relire' && (aAccepter(choix.langue) ? <Conditions key={`c-${choix.langue}`} langue={choix.langue} token={token} onFait={charger} /> : <Relire key={`r-${choix.langue}`} langue={choix.langue} token={token} motifs={profil.motifs} />)}
      {choix?.mode === 'tous' && <TousLesEnregistrements key={`t-${choix.langue}`} langue={choix.langue} token={token} motifs={profil.motifs} />}
    </div>
  );
}

function Chargement() {
  return <div className="grid min-h-[40vh] place-items-center"><Loader2 className="h-8 w-8 animate-spin text-ardoise motion-reduce:animate-none" aria-label="Chargement" /></div>;
}

function Carte({ titre, children }) {
  return (
    <section className="rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5">
      <h1 className="font-display text-2xl font-bold text-nuit-900">{titre}</h1>
      <div className="mt-3 space-y-2 leading-relaxed text-nuit-800">{children}</div>
    </section>
  );
}

// ---------------------------------------------------------------- conditions
function TexteConditions() {
  return (
    <div className="rounded-2xl bg-or-50 p-4 text-sm leading-relaxed text-nuit-800 ring-1 ring-or-200">
      <p className="font-bold">Les conditions (version {CONDITIONS})</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Tu enregistres ta propre voix, en lisant les textes que le studio te propose.</li>
        <li>Tu cèdes à Lobinayo (Idolo Technologies) le droit d’utiliser ces enregistrements, dans le monde entier et sans limite de durée : sur Toloba et ses applications, pour les faire connaître, et pour entraîner une voix de synthèse de ta langue.</li>
        <li>Ta rémunération et ton éventuel crédit sont ceux convenus avec l’équipe Lobinayo, par écrit.</li>
        <li>Tu peux arrêter quand tu veux ; ce qui a déjà été enregistré et payé reste acquis.</li>
      </ul>
    </div>
  );
}

/** Un participant ajoute par l'administrateur lit et accepte les conditions avant de commencer. */
function Conditions({ langue, token, onFait }) {
  const [ok, setOk] = useState(false);
  const [etat, setEtat] = useState(null);
  const nom = LANGUES.find((x) => x.cle === langue)?.nom ?? langue;
  const accepter = async (e) => {
    e.preventDefault();
    setEtat('envoi');
    try {
      await api('/langues/studio/conditions', { method: 'POST', token, body: { langue, conditions: CONDITIONS } });
      onFait();
    } catch (err) {
      setEtat(err.message);
    }
  };
  return (
    <form onSubmit={accepter} className="space-y-4 rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5">
      <h2 className="font-display text-xl font-bold text-nuit-900">Avant de commencer en {nom}</h2>
      <p className="text-nuit-800">L’équipe t’a ajouté(e) au studio. Lis les conditions ; elles s’appliquent à tout ce que tu enregistreras ou reliras.</p>
      <TexteConditions />
      <label className="flex items-start gap-3 text-sm"><input type="checkbox" required checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-1 h-5 w-5" /><span>J’ai lu et j’accepte ces conditions.</span></label>
      {etat && etat !== 'envoi' && <p className="text-sm font-semibold text-brique-600">{etat}</p>}
      <button type="submit" disabled={!ok || etat === 'envoi'} className={`${bouton} w-full bg-teal-500 text-white`}>{etat === 'envoi' && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}J’accepte et je commence</button>
    </form>
  );
}

// ---------------------------------------------------------------- inscription
function Inscription({ token, onFait, deja }) {
  const [ouvert, setOuvert] = useState(!deja);
  const [f, setF] = useState({ code: '', nom: '', genre: '', anneeNaissance: '', telephone: '', region: '', ok: false });
  const [etat, setEtat] = useState(null);
  if (!ouvert) {
    return <button type="button" onClick={() => setOuvert(true)} className="text-sm font-semibold text-teal-700 underline">J’ai un autre code (autre langue, relecture)</button>;
  }
  const envoyer = async (e) => {
    e.preventDefault();
    setEtat('envoi');
    try {
      await api('/langues/studio/inscription', { method: 'POST', token, body: { code: f.code.trim(), nom: f.nom, genre: f.genre, anneeNaissance: Number(f.anneeNaissance) || undefined, telephone: f.telephone.trim() || undefined, region: f.region || undefined, conditions: CONDITIONS } });
      setEtat(null);
      setOuvert(false);
      onFait();
    } catch (err) {
      setEtat(err.message);
    }
  };
  const champ = 'min-h-[48px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-base';
  return (
    <form onSubmit={envoyer} className="space-y-4 rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5">
      <h2 className="font-display text-xl font-bold text-nuit-900">{deja ? 'Ajouter un code' : 'Entrer au studio'}</h2>
      <label className="block"><span className="mb-1 block text-sm font-semibold">Code d’invitation</span><input id="studio-code" required value={f.code} onChange={(e) => setF({ ...f, code: e.target.value })} className={champ} autoCapitalize="none" /></label>
      <label className="block"><span className="mb-1 block text-sm font-semibold">Ton nom (tel qu’il pourra être crédité)</span><input id="studio-nom" required value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} className={champ} /></label>
      <fieldset>
        <legend className="mb-1 text-sm font-semibold">Ta voix</legend>
        <div className="flex gap-2">
          {[['f', 'Une voix de femme'], ['m', 'Une voix d’homme']].map(([v, l]) => (
            <label key={v} className={`flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-xl px-3 text-sm font-semibold ring-1 ${f.genre === v ? 'bg-nuit-900 text-creme ring-nuit-900' : 'bg-white ring-nuit-900/15'}`}>
              <input type="radio" name="genre" value={v} checked={f.genre === v} onChange={() => setF({ ...f, genre: v })} className="sr-only" required />{l}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="mb-1 block text-sm font-semibold">Ton année de naissance</span><input id="studio-annee" type="number" inputMode="numeric" required min={1920} max={new Date().getFullYear() - 14} value={f.anneeNaissance} onChange={(e) => setF({ ...f, anneeNaissance: e.target.value })} className={champ} placeholder="1990" /><span className="mt-1 block text-xs text-ardoise">Elle range ta voix : jeune (18 à 35 ans) ou aînée (50 ans et plus).</span></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Ton numéro (WhatsApp, pour le paiement)</span><input id="studio-tel" type="tel" inputMode="tel" value={f.telephone} onChange={(e) => setF({ ...f, telephone: e.target.value })} className={champ} placeholder="+243 81 234 5678" /></label>
      </div>
      <label className="block"><span className="mb-1 block text-sm font-semibold">Où as-tu grandi ? (ville, province)</span><input id="studio-region" value={f.region} onChange={(e) => setF({ ...f, region: e.target.value })} className={champ} /></label>
      <TexteConditions />
      <label className="flex items-start gap-3 text-sm"><input type="checkbox" required checked={f.ok} onChange={(e) => setF({ ...f, ok: e.target.checked })} className="mt-1 h-5 w-5" /><span>J’ai lu et j’accepte ces conditions.</span></label>
      {etat && etat !== 'envoi' && <p className="text-sm font-semibold text-brique-600">{etat}</p>}
      <button type="submit" disabled={etat === 'envoi'} className={`${bouton} w-full bg-teal-500 text-white`}>{etat === 'envoi' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}Entrer au studio</button>
    </form>
  );
}

// ---------------------------------------------------------------- enregistrer
function lireEnDataUrl(blob) {
  return new Promise((ok, ko) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = ko;
    r.readAsDataURL(blob);
  });
}

function Enregistrer({ langue, token }) {
  const [textes, setTextes] = useState(null);
  const [faits, setFaits] = useState(new Map()); // texteId -> { statut, motif }
  const [passes, setPasses] = useState(new Set());
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    let vivant = true;
    Promise.all([fetch(`/studio/textes/${langue}`).then((r) => r.json()), api(`/langues/studio/enregistrements?langue=${langue}`, { token })])
      .then(([t, e]) => {
        if (!vivant) return;
        setTextes(t.t);
        setFaits(new Map(e.data.map((x) => [x.texteId, x])));
      })
      .catch((err) => vivant && setErreur(err.message));
    return () => {
      vivant = false;
    };
  }, [langue, token]);

  // A refaire d'abord (rejetes), puis ce qui n'est pas fait, dans l'ordre des priorites.
  const file = useMemo(() => {
    if (!textes) return [];
    const rejetes = textes.filter(([id]) => faits.get(id)?.statut === 'rejete');
    const restants = textes.filter(([id]) => !faits.has(id) && !passes.has(id));
    return [...rejetes, ...restants];
  }, [textes, faits, passes]);

  if (erreur) return <Carte titre="Impossible de charger la liste"><p>{erreur}</p></Carte>;
  if (!textes) return <Chargement />;
  const total = textes.length;
  const nbFaits = [...faits.values()].filter((x) => x.statut !== 'rejete').length;
  const courant = file[0];

  return (
    <section className="space-y-4">
      <div>
        <div className="flex justify-between text-sm text-ardoise"><span>{nbFaits} enregistrés sur {total}</span><span>{[...faits.values()].filter((x) => x.statut === 'valide').length} validés</span></div>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-sable" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={nbFaits} aria-label="Avancée">
          <div className="h-full rounded-full bg-teal-500" style={{ width: `${Math.round((nbFaits / total) * 100)}%` }} />
        </div>
      </div>
      {courant ? (
        <Micro
          key={courant[0]}
          langue={langue}
          token={token}
          texte={courant}
          rejet={faits.get(courant[0])?.statut === 'rejete' ? faits.get(courant[0]).motif : null}
          onEnvoye={(id) => setFaits((m) => new Map(m).set(id, { statut: 'nouveau' }))}
          onPasser={(id) => setPasses((s) => new Set(s).add(id))}
        />
      ) : (
        <Carte titre="Tout est enregistré !"><p>Merci. Les relecteurs vont réécouter ; si un enregistrement est à refaire, il reviendra ici avec la raison.</p></Carte>
      )}
    </section>
  );
}

function Micro({ langue, token, texte, rejet, onEnvoye, onPasser }) {
  const [id, phrase, fr, ton, , ou] = texte;
  const [etat, setEtat] = useState('pret'); // pret | enregistre | ecoute | envoi | erreur
  const [blob, setBlob] = useState(null);
  const [duree, setDuree] = useState(0);
  const [niveau, setNiveau] = useState(0);
  const [message, setMessage] = useState(null);
  const enreg = useRef(null);
  const flux = useRef(null);
  const debut = useRef(0);
  const anim = useRef(null);
  const minuteur = useRef(null);
  const lecteur = useRef(null);
  const url = useMemo(() => (blob ? URL.createObjectURL(blob) : null), [blob]);
  useEffect(() => () => {
    if (url) URL.revokeObjectURL(url);
  }, [url]);
  useEffect(() => () => {
    cancelAnimationFrame(anim.current);
    clearTimeout(minuteur.current);
    flux.current?.getTracks().forEach((t) => t.stop());
  }, []);

  const commencer = async () => {
    setMessage(null);
    try {
      if (!flux.current) {
        flux.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
      }
    } catch {
      setMessage('Le micro est refusé. Autorise le micro pour ce site dans les réglages du navigateur, puis réessaie.');
      return;
    }
    const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find((t) => window.MediaRecorder?.isTypeSupported?.(t));
    const rec = new MediaRecorder(flux.current, type ? { mimeType: type } : undefined);
    const morceaux = [];
    rec.ondataavailable = (e) => e.data.size && morceaux.push(e.data);
    rec.onstop = () => {
      cancelAnimationFrame(anim.current);
      setNiveau(0);
      setDuree((performance.now() - debut.current) / 1000);
      setBlob(new Blob(morceaux, { type: rec.mimeType || type || 'audio/webm' }));
      setEtat('ecoute');
    };
    // Le vu-metre : on voit sa voix, on sait si on parle assez fort.
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const an = ctx.createAnalyser();
      ctx.createMediaStreamSource(flux.current).connect(an);
      const t = new Float32Array(an.fftSize);
      const mesurer = () => {
        an.getFloatTimeDomainData(t);
        let c = 0;
        for (let i = 0; i < t.length; i += 1) c = Math.max(c, Math.abs(t[i]));
        setNiveau(c);
        anim.current = requestAnimationFrame(mesurer);
      };
      mesurer();
    } catch {
      // pas de vu-metre : on enregistre quand meme
    }
    enreg.current = rec;
    debut.current = performance.now();
    rec.start();
    setBlob(null);
    setEtat('enregistre');
    minuteur.current = setTimeout(() => rec.state === 'recording' && rec.stop(), DUREE_MAX * 1000);
  };
  const arreter = () => {
    clearTimeout(minuteur.current);
    if (enreg.current?.state === 'recording') enreg.current.stop();
  };
  const envoyer = async () => {
    setEtat('envoi');
    try {
      const audio = await lireEnDataUrl(blob);
      await api('/langues/studio/enregistrements', { method: 'POST', token, body: { langue, texteId: id, texte: phrase, audio, duree: Math.round(duree * 10) / 10 } });
      suivre('studio-envoi', { l: langue, n: Math.round(duree * 10) });
      onEnvoye(id);
    } catch (e) {
      setEtat('ecoute');
      setMessage(`L’envoi n’a pas marché : ${e.message}. Vérifie la connexion et réessaie.`);
    }
  };
  const signaler = async () => {
    const quoi = window.prompt?.('Qu’est-ce qui ne va pas dans ce texte ? Comment le dirais-tu ?');
    if (!quoi) return;
    try {
      await api('/langues/signalements', { method: 'POST', token, body: { langue, lecon: 'studio', motif: 'pas-naturel', message: quoi, element: { phrase: { texte: phrase, fr } } } });
      setMessage('Merci, c’est noté. Tu peux passer ce texte.');
    } catch {
      setMessage('Le signalement n’est pas parti. Note-le de côté pour l’équipe.');
    }
  };

  const trop = niveau > 0.98;
  return (
    <article className="rounded-3xl bg-paper p-6 shadow-card ring-1 ring-nuit-900/5">
      {rejet && <p className="mb-3 rounded-xl bg-brique-50 px-3 py-2 text-sm text-brique-600 ring-1 ring-brique-200">À refaire : {rejet}</p>}
      <p className="text-xs font-bold uppercase tracking-wider text-ardoise">{ton}</p>
      <p className="mt-2 font-display text-3xl font-bold leading-snug text-nuit-900 sm:text-4xl">{phrase}</p>
      {fr && <p className="mt-2 text-lg text-ardoise">{fr}</p>}
      <p className="mt-1 text-xs text-ardoise">{ou} · {id}</p>

      <div className="mt-6 flex flex-col items-center gap-4">
        {etat === 'enregistre' ? (
          <button type="button" onClick={arreter} className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-brique-500 text-white shadow-card" aria-label="Arrêter l’enregistrement">
            <Square className="h-9 w-9" aria-hidden />
          </button>
        ) : (
          <button type="button" onClick={commencer} disabled={etat === 'envoi'} className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-brique-500 text-white shadow-card disabled:opacity-40" aria-label={blob ? 'Refaire l’enregistrement' : 'Enregistrer'}>
            {blob ? <RotateCcw className="h-9 w-9" aria-hidden /> : <Mic className="h-10 w-10" aria-hidden />}
          </button>
        )}
        <div className="h-3 w-full max-w-xs overflow-hidden rounded-full bg-sable" aria-hidden>
          <div className={`h-full rounded-full ${trop ? 'bg-brique-500' : 'bg-teal-500'}`} style={{ width: `${Math.min(100, niveau * 100)}%` }} />
        </div>
        <p className="min-h-[1.5rem] text-center text-sm text-ardoise" aria-live="polite">
          {etat === 'enregistre' ? (trop ? 'Trop fort : éloigne un peu le téléphone.' : 'Parle naturellement, puis appuie sur le carré.') : etat === 'ecoute' ? `${duree.toFixed(1)} s. Réécoute avant d’envoyer.` : 'Appuie sur le micro, dis le texte, puis arrête.'}
        </p>
        {url && etat !== 'enregistre' && (
          <div className="flex flex-wrap justify-center gap-2">
            <audio ref={lecteur} src={url} preload="auto" />
            <button type="button" onClick={() => lecteur.current?.play()} className={`${bouton} bg-sable text-nuit-900`}><Play className="h-5 w-5" aria-hidden /> Réécouter</button>
            <button type="button" onClick={envoyer} disabled={etat === 'envoi'} className={`${bouton} bg-teal-500 text-white`}>
              {etat === 'envoi' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Check className="h-5 w-5" aria-hidden />} Envoyer et suivant
            </button>
          </div>
        )}
        {message && <p className="text-center text-sm font-semibold text-brique-600">{message}</p>}
        <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold">
          <button type="button" onClick={() => onPasser(id)} className="inline-flex min-h-[40px] items-center gap-1 text-ardoise"><SkipForward className="h-4 w-4" aria-hidden /> Passer</button>
          <button type="button" onClick={signaler} className="inline-flex min-h-[40px] items-center gap-1 text-ardoise"><Flag className="h-4 w-4" aria-hidden /> Ce texte est faux</button>
        </div>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------- relire
function Relire({ langue, token, motifs }) {
  const [liste, setListe] = useState(null);
  const [i, setI] = useState(0);
  const [audioUrl, setAudioUrl] = useState(null);
  const [motif, setMotif] = useState('');
  const [erreur, setErreur] = useState(null);
  const recharger = useCallback(() => {
    api(`/langues/studio/a-relire?langue=${langue}`, { token }).then((r) => { setListe(r.data); setI(0); }).catch((e) => setErreur(e.message));
  }, [langue, token]);
  useEffect(recharger, [recharger]);
  const e = liste?.[i];
  useEffect(() => {
    if (!e) return undefined;
    let vivant = true;
    let u = null;
    const base = process.env.NEXT_PUBLIC_API_URL ?? '';
    fetch(`${base}/api/langues/studio/audio/${e.id}`, { headers: { Authorization: `Bearer ${token}` }, credentials: 'include' })
      .then((r) => r.blob())
      .then((b) => {
        if (!vivant) return;
        u = URL.createObjectURL(b);
        setAudioUrl(u);
      });
    return () => {
      vivant = false;
      if (u) URL.revokeObjectURL(u);
    };
  }, [e, token]);
  if (erreur) return <Carte titre="Relecture impossible"><p>{erreur}</p></Carte>;
  if (!liste) return <Chargement />;
  if (!e) {
    return (
      <Carte titre="Rien à relire pour l’instant">
        <p>Tous les enregistrements envoyés ont été relus. Reviens plus tard.</p>
        <button type="button" onClick={recharger} className={`${bouton} mt-3 bg-nuit-900 text-creme`}>Vérifier à nouveau</button>
      </Carte>
    );
  }
  const avis = async (statut) => {
    if (statut === 'rejete' && !motif) return;
    await api(`/langues/studio/enregistrements/${e.id}/avis`, { method: 'PUT', token, body: { statut, motif: motif || undefined } });
    setMotif('');
    setAudioUrl(null);
    if (i + 1 < liste.length) setI(i + 1);
    else recharger();
  };
  return (
    <article className="rounded-3xl bg-paper p-6 shadow-card ring-1 ring-nuit-900/5">
      <p className="text-sm text-ardoise">{i + 1} / {liste.length} · voix de {e.locuteur.nom}</p>
      <p className="mt-2 font-display text-3xl font-bold text-nuit-900">{e.texte}</p>
      <div className="mt-4">{audioUrl ? <audio src={audioUrl} controls autoPlay className="w-full" /> : <Loader2 className="h-6 w-6 animate-spin text-ardoise" aria-label="Chargement du son" />}</div>
      <p className="mt-4 text-sm font-semibold text-nuit-800">Si c’est à refaire, pourquoi ?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {(motifs?.length ? motifs : MOTIFS_DEFAUT).map((m) => (
          <button key={m} type="button" onClick={() => setMotif(m)} aria-pressed={motif === m} className={`min-h-[40px] rounded-full px-3 text-sm font-semibold ${motif === m ? 'bg-brique-500 text-white' : 'bg-sable/60 text-nuit-800'}`}>{m}</button>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => avis('rejete')} disabled={!motif} className={`${bouton} bg-brique-500 text-white`}><X className="h-5 w-5" aria-hidden /> À refaire</button>
        <button type="button" onClick={() => avis('valide')} className={`${bouton} bg-teal-500 text-white`}><Check className="h-5 w-5" aria-hidden /> Bon</button>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------- tous (relecteurs)
const VOIX_NOMS = { 'jeune-f': 'Jeune femme', 'jeune-m': 'Jeune homme', 'aine-f': 'Femme aînée', 'aine-m': 'Homme aîné', 'a-preciser': 'Voix à préciser' };
const STATUTS = { nouveau: ['À relire', 'bg-or-50 text-or-700 ring-or-200'], valide: ['Validé', 'bg-teal-50 text-teal-700 ring-teal-200'], rejete: ['À refaire', 'bg-brique-50 text-brique-600 ring-brique-200'] };

/** Un enregistrement prive : demande avec le jeton, joue depuis la memoire. */
function Ecoute({ id, token }) {
  const [etat, setEtat] = useState('repos');
  const audio = useRef(null);
  const url = useRef(null);
  useEffect(() => () => url.current && URL.revokeObjectURL(url.current), []);
  const jouer = async () => {
    if (etat === 'joue') {
      audio.current?.pause();
      return;
    }
    try {
      if (!url.current) {
        setEtat('charge');
        const base = process.env.NEXT_PUBLIC_API_URL ?? '';
        const r = await fetch(`${base}/api/langues/studio/audio/${id}`, { headers: { Authorization: `Bearer ${token}` }, credentials: 'include' });
        if (!r.ok) throw new Error();
        url.current = URL.createObjectURL(await r.blob());
        audio.current.src = url.current;
      }
      await audio.current.play();
    } catch {
      setEtat('erreur');
    }
  };
  return (
    <>
      <audio ref={audio} onPlay={() => setEtat('joue')} onPause={() => setEtat('repos')} onEnded={() => setEtat('repos')} />
      <button type="button" onClick={jouer} aria-label={etat === 'joue' ? 'Pause' : 'Écouter'} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white">
        {etat === 'charge' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : etat === 'joue' ? <Square className="h-4 w-4" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
      </button>
      {etat === 'erreur' && <span className="text-xs text-brique-600">Son introuvable</span>}
    </>
  );
}

function TousLesEnregistrements({ langue, token, motifs }) {
  const [filtre, setFiltre] = useState({ statut: '', voix: '', locuteur: '', q: '' });
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [r, setR] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [ouvert, setOuvert] = useState(null); // id dont on change le verdict
  const [motif, setMotif] = useState('');
  const [moiId, setMoiId] = useState(null);

  useEffect(() => {
    api('/langues/studio/moi', { token }).then((x) => setMoiId(x.data.locuteurs.find((l) => l.langue === langue)?.id ?? null)).catch(() => {});
  }, [langue, token]);
  // La recherche part quand on s'arrete de taper.
  useEffect(() => {
    const t = setTimeout(() => { setFiltre((f) => ({ ...f, q })); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [q]);
  const charger = useCallback(() => {
    const p = new URLSearchParams({ langue, page: String(page) });
    for (const [k, v] of Object.entries(filtre)) if (v) p.set(k, v);
    api(`/langues/studio/langue?${p}`, { token }).then(setR).catch((e) => setErreur(e.message));
  }, [langue, token, filtre, page]);
  useEffect(charger, [charger]);

  const verdict = async (e, statut) => {
    if (statut === 'rejete' && !motif) return;
    try {
      await api(`/langues/studio/enregistrements/${e.id}/avis`, { method: 'PUT', token, body: { statut, motif: statut === 'rejete' ? motif : undefined } });
      setOuvert(null);
      setMotif('');
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  };

  if (erreur) return <Carte titre="La liste ne s’affiche pas"><p>{erreur}</p></Carte>;
  if (!r) return <Chargement />;
  const champ = 'min-h-[44px] rounded-xl border border-nuit-900/15 bg-white px-3 text-sm';
  const pages = Math.max(1, Math.ceil(r.total / r.parPage));
  const changer = (k) => (e) => { setFiltre((f) => ({ ...f, [k]: e.target.value })); setPage(1); };
  return (
    <section className="space-y-4">
      <div className="grid gap-2 rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-ardoise" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chercher un texte" className={`${champ} w-full pl-9`} aria-label="Chercher un texte" />
        </label>
        <select value={filtre.statut} onChange={changer('statut')} className={champ} aria-label="Statut">
          <option value="">Tous les statuts</option><option value="nouveau">À relire</option><option value="valide">Validés</option><option value="rejete">À refaire</option>
        </select>
        <select value={filtre.voix} onChange={changer('voix')} className={champ} aria-label="Voix">
          <option value="">Toutes les voix</option>
          {Object.entries(VOIX_NOMS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={filtre.locuteur} onChange={changer('locuteur')} className={champ} aria-label="Locuteur">
          <option value="">Tous les locuteurs</option>
          {(r.locuteurs ?? []).map((l) => <option key={l.id} value={l.id}>{l.nom} ({VOIX_NOMS[l.voix] ?? l.voix})</option>)}
        </select>
      </div>
      <p className="text-sm text-ardoise">{r.total} enregistrement{r.total > 1 ? 's' : ''}</p>
      {!r.data.length ? (
        <Carte titre="Aucun enregistrement"><p>Rien ne correspond à ces filtres.</p></Carte>
      ) : (
        <ul className="space-y-2">
          {r.data.map((e) => {
            const [lib, cls] = STATUTS[e.statut] ?? [e.statut, 'bg-sable text-nuit-800 ring-nuit-900/10'];
            const sien = moiId != null && e.locuteur?.id === moiId;
            return (
              <li key={e.id} className="rounded-2xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
                <div className="flex items-start gap-3">
                  <Ecoute id={e.id} token={token} />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-bold leading-snug text-nuit-900">{e.texte}</p>
                    <p className="mt-0.5 text-xs text-ardoise">
                      {e.locuteur?.nom} · {VOIX_NOMS[e.voix] ?? e.voix}{e.duree ? ` · ${e.duree.toFixed(1)} s` : ''} · {new Date(e.updatedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                    </p>
                    {e.statut === 'rejete' && e.motif && <p className="mt-1 text-xs text-brique-600">Motif : {e.motif}</p>}
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ${cls}`}>{lib}</span>
                </div>
                {!sien && (
                  ouvert === e.id ? (
                    <div className="mt-3 border-t border-nuit-900/10 pt-3">
                      <div className="flex flex-wrap gap-2">
                        {(motifs?.length ? motifs : MOTIFS_DEFAUT).map((m) => (
                          <button key={m} type="button" onClick={() => setMotif(m)} aria-pressed={motif === m} className={`min-h-[36px] rounded-full px-3 text-xs font-semibold ${motif === m ? 'bg-brique-500 text-white' : 'bg-sable/60 text-nuit-800'}`}>{m}</button>
                        ))}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button type="button" onClick={() => verdict(e, 'valide')} className={`${bouton} min-h-[40px] bg-teal-500 text-sm text-white`}><Check className="h-4 w-4" aria-hidden /> Bon</button>
                        <button type="button" onClick={() => verdict(e, 'rejete')} disabled={!motif} className={`${bouton} min-h-[40px] bg-brique-500 text-sm text-white`}><X className="h-4 w-4" aria-hidden /> À refaire</button>
                        <button type="button" onClick={() => { setOuvert(null); setMotif(''); }} className="min-h-[40px] px-3 text-sm font-semibold text-ardoise">Annuler</button>
                      </div>
                    </div>
                  ) : (
                    <button type="button" onClick={() => { setOuvert(e.id); setMotif(''); }} className="mt-2 text-sm font-semibold text-teal-700 underline">Changer le verdict</button>
                  )
                )}
              </li>
            );
          })}
        </ul>
      )}
      {pages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className={`${bouton} min-h-[40px] bg-sable text-sm text-nuit-900`}>Précédent</button>
          <span className="text-sm text-ardoise">Page {page} / {pages}</span>
          <button type="button" disabled={page >= pages} onClick={() => setPage(page + 1)} className={`${bouton} min-h-[40px] bg-sable text-sm text-nuit-900`}>Suivant</button>
        </div>
      )}
    </section>
  );
}
