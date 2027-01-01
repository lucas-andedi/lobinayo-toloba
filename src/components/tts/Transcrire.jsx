'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AudioLines, Copy, Loader2, Mic, Square, Trash2, Upload } from 'lucide-react';

import { api } from '@/lib/api';
import { dureeFichier, minSec, useEnregistreur } from '@/lib/enregistreur';

// Transcription : de la parole au texte. Le son part a la machine de calcul, le texte revient
// quelques instants plus tard. 15 caracteres du solde par seconde ; l'audio est efface apres.

const LANGUES = [['lingala', 'Lingala'], ['kiswahili', 'Kiswahili'], ['kikongo', 'Kikongo ya leta'], ['tshiluba', 'Tshiluba'], ['francais', 'Français']];
const PAR_SECONDE = 15;
const DUREE_MAX = 600;
const nombre = (n) => Number(n || 0).toLocaleString('fr-FR');
const bouton = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 font-bold transition disabled:cursor-not-allowed disabled:opacity-50';
const NOMS = Object.fromEntries(LANGUES);

export function Transcrire({ jetonFrais, compte, apres }) {
  const [langue, setLangue] = useState('lingala');
  const [liste, setListe] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [copie, setCopie] = useState(null);
  const champ = useRef(null);
  const micro = useEnregistreur({ dureeMax: DUREE_MAX });

  const urlSon = useMemo(() => (micro.son ? URL.createObjectURL(micro.son.blob) : null), [micro.son]);
  useEffect(() => () => { if (urlSon) URL.revokeObjectURL(urlSon); }, [urlSon]);
  const solde = compte.formule ? compte.disponible : (compte.essaiRestant ?? 0);

  const charger = useCallback(async () => {
    try { setListe((await api('/tts/transcriptions', { token: await jetonFrais(), cache: 'no-store' })).data); } catch { /* la liste attendra */ }
  }, [jetonFrais]);
  useEffect(() => { charger(); }, [charger]);
  const enCours = (liste || []).some((t) => t.statut === 'EN_ATTENTE' || t.statut === 'EN_COURS' || enRelecture(t));
  useEffect(() => {
    if (!enCours) return undefined;
    const t = setInterval(() => { if (!document.hidden) { charger(); apres?.(); } }, 4000);
    return () => clearInterval(t);
  }, [enCours, charger, apres]);

  async function choisirFichier(f) {
    setErreur(null);
    if (!f) return;
    if (f.size > 30 * 1024 * 1024) { setErreur('Ce fichier dépasse 30 Mo.'); return; }
    const d = await dureeFichier(f);
    if (!d) { setErreur('Ce fichier audio n’a pas pu être lu par le navigateur (formats : mp3, m4a, wav, ogg, webm).'); return; }
    if (d > DUREE_MAX) { setErreur(`Ce fichier dure ${minSec(d)} : 10 minutes au plus. Découpez-le.`); return; }
    micro.setSon({ blob: f, duree: d });
    micro.setEtat('fini');
  }

  async function envoyer() {
    if (!micro.son) return;
    setEnvoi(true); setErreur(null);
    try {
      const { blob, duree } = micro.son;
      const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ''}/api/tts/transcriptions?langue=${langue}&duree=${Math.ceil(duree)}`, {
        method: 'POST',
        headers: { 'Content-Type': (blob.type || 'audio/webm').split(';')[0], Authorization: `Bearer ${await jetonFrais()}` },
        body: blob,
        credentials: 'include',
      });
      const d = await r.json().catch(() => null);
      if (!r.ok) throw new Error(d?.error || 'L’envoi n’a pas abouti.');
      micro.effacer();
      await charger();
      apres?.();
    } catch (e) {
      setErreur(e.message);
    } finally {
      setEnvoi(false);
    }
  }

  async function supprimer(id) {
    try { await api(`/tts/transcriptions/${id}`, { method: 'DELETE', token: await jetonFrais() }); charger(); } catch (e) { setErreur(e.message); }
  }

  const cout = micro.son ? Math.max(PAR_SECONDE * 5, Math.ceil(micro.son.duree) * PAR_SECONDE) : 0;

  return (
    <section className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8" aria-labelledby="titre-transcrire">
      <h2 id="titre-transcrire" className="flex items-center gap-3 font-display text-2xl font-bold text-nuit-900"><AudioLines className="h-6 w-6 text-brique-600" aria-hidden /> Transcrire : de la voix au texte</h2>
      <p className="mt-2 text-nuit-700">Parlez, ou déposez un enregistrement (réunion, message vocal, émission) : Toloba l’écrit pour vous. Une minute coûte {nombre(PAR_SECONDE * 60)} caractères de votre solde, et l’enregistrement est effacé dès que le texte est prêt.</p>

      <div className="mt-5 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Langue parlée">
        {LANGUES.map(([v, l]) => (
          <button key={v} type="button" role="radio" aria-checked={langue === v} onClick={() => setLangue(v)}
            className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${langue === v ? 'bg-nuit-900 text-creme' : 'bg-creme text-nuit-800 ring-1 ring-nuit-900/10'}`}>{l}</button>
        ))}
      </div>
      <p className="mt-2 text-xs text-ardoise">Le kikongo ya leta et le tshiluba passent par notre propre modèle, encore jeune : relisez le texte, surtout en tshiluba. <Link prefetch={false} href="/voix/donner" className="font-bold underline">Donnez votre voix</Link> pour l’améliorer.</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {micro.etat === 'micro' ? (
          <button type="button" onClick={micro.arreter} className={`${bouton} bg-brique-600 text-creme`}><Square className="h-4 w-4" aria-hidden /> Arrêter ({minSec(micro.ecoule)})</button>
        ) : (
          <button type="button" onClick={micro.demarrer} disabled={envoi} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}><Mic className="h-4 w-4" aria-hidden /> Parler</button>
        )}
        <input ref={champ} type="file" accept="audio/*" className="sr-only" onChange={(e) => choisirFichier(e.target.files?.[0])} />
        <button type="button" onClick={() => champ.current?.click()} disabled={micro.etat === 'micro' || envoi} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`}><Upload className="h-4 w-4" aria-hidden /> Déposer un fichier</button>
      </div>

      {(micro.erreur || erreur) && <p role="alert" className="mt-4 rounded-2xl bg-brique-600/10 p-4 text-sm text-brique-600">{micro.erreur || erreur}</p>}

      {micro.son && micro.etat === 'fini' && (
        <div className="mt-5 rounded-2xl bg-creme p-4 text-sm text-nuit-800">
          <audio controls src={urlSon} className="w-full" />
          <p className="mt-3">{minSec(micro.son.duree)} en {NOMS[langue].toLowerCase()} : {nombre(cout)} caractères. Votre solde : {nombre(solde)}.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={envoyer} disabled={envoi || cout > solde} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>
              {envoi && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Transcrire
            </button>
            <button type="button" onClick={micro.effacer} disabled={envoi} className={`${bouton} bg-or-50 text-nuit-900`}>Recommencer</button>
          </div>
          {cout > solde && <p className="mt-2 text-brique-600">Solde insuffisant. <a href="#formules-tts" className="font-bold underline">Recharger</a>.</p>}
        </div>
      )}

      {liste?.length > 0 && (
        <ul className="mt-6 grid gap-3">
          {liste.map((t) => (
            <li key={t.id} className="rounded-2xl bg-creme p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ardoise">
                <span><span className="font-bold text-nuit-800">{NOMS[t.langue] || t.langue}</span> · {new Date(t.createdAt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} · {minSec(t.duree || t.dureeAnnoncee)}</span>
                {(t.statut === 'PRETE' || t.statut === 'ECHOUEE') && (
                  <button type="button" onClick={() => supprimer(t.id)} className="inline-flex min-h-[36px] items-center gap-1 rounded-full px-2 hover:text-brique-600" aria-label="Supprimer cette transcription"><Trash2 className="h-4 w-4" aria-hidden /></button>
                )}
              </div>
              {t.statut === 'PRETE' ? (
                <TexteTranscrit t={t} copie={copie === t.id} onCopie={(x) => { navigator.clipboard?.writeText(x); setCopie(t.id); setTimeout(() => setCopie(null), 1500); }} />
              ) : t.statut === 'ECHOUEE' ? (
                <p className="mt-2 text-sm text-brique-600">{t.erreur}</p>
              ) : (
                <p className="mt-2 flex items-center gap-2 text-sm text-nuit-700"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {t.statut === 'EN_COURS' ? 'Transcription en cours…' : 'En attente de la machine de calcul…'}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// La relecture (mots mal prononces, orthographe, ponctuation) arrive quelques secondes apres le
// texte. Les transcriptions d'avant la relecture n'en ont pas : on montre alors le mot a mot.
const enRelecture = (t) => t.statut === 'PRETE' && t.texte && !t.corrigeeLe && t.termineLe && Date.now() - Date.parse(t.termineLe) < 5 * 60 * 1000;

function TexteTranscrit({ t, copie, onCopie }) {
  const [motAMot, setMotAMot] = useState(false);
  const relu = t.texteCorrige && t.texteCorrige !== t.texte;
  const affiche = motAMot || !t.texteCorrige ? t.texte : t.texteCorrige;
  return (
    <>
      {enRelecture(t) && <p className="mt-2 flex items-center gap-2 text-xs text-ardoise"><Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> Relecture en cours : les mots mal prononcés et la ponctuation vont être corrigés.</p>}
      {relu && <p className="mt-2 text-xs font-bold uppercase tracking-wider text-teal-700">{motAMot ? 'Mot à mot, tel qu’entendu' : 'Version relue et corrigée'}</p>}
      <p className="mt-1 whitespace-pre-wrap text-nuit-900">{affiche || '(aucune parole reconnue)'}</p>
      <div className="mt-2 flex flex-wrap gap-x-5">
        <button type="button" onClick={() => onCopie(affiche || '')} className="inline-flex min-h-[36px] items-center gap-1 text-sm font-bold text-brique-600"><Copy className="h-4 w-4" aria-hidden /> {copie ? 'Copié' : 'Copier'}</button>
        {relu && <button type="button" onClick={() => setMotAMot((v) => !v)} aria-pressed={motAMot} className="min-h-[36px] text-sm font-bold text-teal-700 hover:underline">{motAMot ? 'Voir la version corrigée' : 'Voir le mot à mot'}</button>}
      </div>
    </>
  );
}
