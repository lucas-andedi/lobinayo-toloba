'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Flag, Loader2, Mic, Pause, Play, RotateCcw, SkipForward, Square, X } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { LANGUES } from '@/lib/langues/langues';

/**
 * LE STUDIO DES VOIX. Un locuteur se connecte (compte Lobinayo), entre son
 * code d'invitation, accepte les conditions, puis enregistre les textes du
 * cours un par un, depuis son telephone. Chaque enregistrement part aussitot
 * au serveur, deja range. Un relecteur reecoute et valide.
 *
 * Le son est pris tel quel (sans reduction de bruit ni correction de volume
 * du navigateur) : c'est ce qu'il faut pour entrainer plus tard une voix de
 * synthese. D'ou l'importance d'une piece calme.
 */

const CONDITIONS = 'v1-2026-12';
const DUREE_MAX = 20; // secondes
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
            const modes = l.role === 'relecteur' ? [['enregistrer', 'Enregistrer'], ['relire', 'Relire']] : [['enregistrer', 'Enregistrer']];
            return modes.map(([m, lib]) => (
              <button key={`${l.langue}-${m}`} type="button" onClick={() => setChoix({ langue: l.langue, mode: m })} aria-pressed={choix?.langue === l.langue && choix?.mode === m} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${choix?.langue === l.langue && choix?.mode === m ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/15'}`}>
                {nom} · {lib}
              </button>
            ));
          })}
          {profil.admin && (
            <button type="button" onClick={() => setChoix({ mode: 'bilan' })} aria-pressed={choix?.mode === 'bilan'} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${choix?.mode === 'bilan' ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/15'}`}>
              Bilan de la collecte
            </button>
          )}
        </nav>
      )}
      <Inscription token={token} onFait={charger} deja={actifs.length > 0} />
      {choix?.mode === 'enregistrer' && <Enregistrer key={choix.langue} langue={choix.langue} token={token} />}
      {choix?.mode === 'relire' && <Relire key={`r-${choix.langue}`} langue={choix.langue} token={token} />}
      {choix?.mode === 'bilan' && <Bilan token={token} />}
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

// ---------------------------------------------------------------- inscription
function Inscription({ token, onFait, deja }) {
  const [ouvert, setOuvert] = useState(!deja);
  const [f, setF] = useState({ code: '', nom: '', genre: '', region: '', ok: false });
  const [etat, setEtat] = useState(null);
  if (!ouvert) {
    return <button type="button" onClick={() => setOuvert(true)} className="text-sm font-semibold text-teal-700 underline">J’ai un autre code (autre langue, relecture)</button>;
  }
  const envoyer = async (e) => {
    e.preventDefault();
    setEtat('envoi');
    try {
      await api('/langues/studio/inscription', { method: 'POST', token, body: { code: f.code.trim(), nom: f.nom, genre: f.genre, region: f.region || undefined, conditions: CONDITIONS } });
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
      <label className="block"><span className="mb-1 block text-sm font-semibold">Où as-tu grandi ? (ville, province)</span><input id="studio-region" value={f.region} onChange={(e) => setF({ ...f, region: e.target.value })} className={champ} /></label>
      <div className="rounded-2xl bg-or-50 p-4 text-sm leading-relaxed text-nuit-800 ring-1 ring-or-200">
        <p className="font-bold">Les conditions (version {CONDITIONS})</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Tu enregistres ta propre voix, en lisant les textes que le studio te propose.</li>
          <li>Tu cèdes à Lobinayo (Idolo Technologies) le droit d’utiliser ces enregistrements, dans le monde entier et sans limite de durée : sur Toloba et ses applications, pour les faire connaître, et pour entraîner une voix de synthèse de ta langue.</li>
          <li>Ta rémunération et ton éventuel crédit sont ceux convenus avec l’équipe Lobinayo, par écrit.</li>
          <li>Tu peux arrêter quand tu veux ; ce qui a déjà été enregistré et payé reste acquis.</li>
        </ul>
      </div>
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
function Relire({ langue, token }) {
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
        {['Bruit ou écho', 'Faute de prononciation', 'Mauvais ton', 'Hésitation', 'Coupé au début ou à la fin', 'Pas le bon texte'].map((m) => (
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

// ---------------------------------------------------------------- bilan (admin)
function Bilan({ token }) {
  const [d, setD] = useState(null);
  useEffect(() => {
    api('/langues/studio/bilan', { token }).then((r) => setD(r.data)).catch(() => setD([]));
  }, [token]);
  if (!d) return <Chargement />;
  if (!d.length) return <Carte titre="Aucun locuteur pour l’instant"><p>Donne les codes d’invitation aux premiers locuteurs.</p></Carte>;
  return (
    <section className="overflow-x-auto rounded-3xl bg-paper shadow-soft ring-1 ring-nuit-900/5">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-sable/60"><tr><th className="px-3 py-2">Langue</th><th className="px-3 py-2">Voix</th><th className="px-3 py-2">Rôle</th><th className="px-3 py-2 text-right">À relire</th><th className="px-3 py-2 text-right">Validés</th><th className="px-3 py-2 text-right">À refaire</th><th className="px-3 py-2 text-right">Minutes validées</th></tr></thead>
        <tbody>
          {d.map((l, k) => (
            <tr key={k} className="border-t border-nuit-900/10">
              <td className="px-3 py-2">{LANGUES.find((x) => x.cle === l.langue)?.nom ?? l.langue}</td>
              <td className="px-3 py-2">{l.nom} ({l.genre === 'f' ? 'femme' : 'homme'}{l.region ? `, ${l.region}` : ''})</td>
              <td className="px-3 py-2">{l.role}</td>
              <td className="px-3 py-2 text-right tabular-nums">{l.nouveaux}</td>
              <td className="px-3 py-2 text-right tabular-nums">{l.valides}</td>
              <td className="px-3 py-2 text-right tabular-nums">{l.rejetes}</td>
              <td className="px-3 py-2 text-right tabular-nums">{l.minutesValidees} / 300</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-3 py-2 text-xs text-ardoise">Une voix de synthèse demande 300 à 600 minutes validées par voix.</p>
    </section>
  );
}
