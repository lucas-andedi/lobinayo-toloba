'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Copy, Download, FileText, Loader2, Square, Trash2, Upload } from 'lucide-react';

import { api, ApiError } from '@/lib/api';

// Traduire un document entier (Word, PDF, texte). Le serveur lit le fichier, la page
// traduit paragraphe par paragraphe avec /tts/traduire (paye sur le solde, comme toute
// traduction), puis le serveur rend un fichier Word.

const LANGUES = [
  ['francais', 'Français'], ['lingala', 'Lingala'], ['kiswahili', 'Kiswahili'], ['kikongo', 'Kikongo ya leta'], ['tshiluba', 'Tshiluba'],
];
const TYPES = {
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  pdf: 'application/pdf',
  txt: 'text/plain',
};
const MORCEAU = 1800;
const nombre = (n) => Number(n || 0).toLocaleString('fr-FR');
const bouton = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 font-bold transition disabled:cursor-not-allowed disabled:opacity-50';

// Un paragraphe trop long pour une seule traduction est coupe entre deux phrases.
function morceaux(p) {
  if (p.length <= MORCEAU) return [p];
  const phrases = p.match(/[^.!?…]+[.!?…]+["»”)]*\s*|[^.!?…]+$/g) || [p];
  const sortie = [];
  let courant = '';
  for (const ph of phrases) {
    if ((courant + ph).length > MORCEAU && courant) { sortie.push(courant.trim()); courant = ''; }
    courant += ph;
  }
  if (courant.trim()) sortie.push(courant.trim());
  return sortie.flatMap((m) => (m.length > MORCEAU ? m.match(new RegExp(`.{1,${MORCEAU}}`, 'gs')) : [m]));
}

export function TraduireDocument({ jetonFrais, compte, apres }) {
  const [fichier, setFichier] = useState(null);
  const [doc, setDoc] = useState(null); // { paragraphes, caracteres }
  const [de, setDe] = useState('francais');
  const [vers, setVers] = useState('lingala');
  const [traduits, setTraduits] = useState([]);
  const [etat, setEtat] = useState('repos'); // repos | lecture | traduction | fini
  const [erreur, setErreur] = useState(null);
  const arret = useRef(false);
  const champ = useRef(null);
  const [historique, setHistorique] = useState(null);

  const chargerHistorique = useCallback(async () => {
    try { setHistorique((await api('/tts/documents', { token: await jetonFrais(), cache: 'no-store' })).data); } catch { /* la liste attendra */ }
  }, [jetonFrais]);
  useEffect(() => { chargerHistorique(); }, [chargerHistorique]);

  const solde = compte.formule ? compte.disponible : (compte.essaiRestant ?? 0);
  const nomVers = LANGUES.find(([v]) => v === vers)?.[1];

  async function choisir(f) {
    setErreur(null); setDoc(null); setTraduits([]); setEtat('repos');
    if (!f) return;
    const ext = f.name.split('.').pop().toLowerCase();
    if (!TYPES[ext]) { setErreur('Formats acceptés : Word (.docx), PDF ou texte (.txt). Un ancien fichier .doc s’enregistre en .docx depuis Word.'); return; }
    if (f.size > 6 * 1024 * 1024) { setErreur('Ce fichier dépasse 6 Mo.'); return; }
    setFichier(f); setEtat('lecture');
    try {
      const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ''}/api/tts/document/lire`, {
        method: 'POST',
        headers: { 'Content-Type': TYPES[ext], Authorization: `Bearer ${await jetonFrais()}` },
        body: f,
        credentials: 'include',
      });
      const d = await r.json().catch(() => null);
      if (!r.ok) throw new Error(d?.error || 'Le document n’a pas pu être lu.');
      setDoc(d.data);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setEtat('repos');
    }
  }

  async function traduire() {
    if (!doc || de === vers) return;
    arret.current = false;
    setErreur(null); setEtat('traduction');
    const sortie = [];
    setTraduits([]);
    try {
      for (const p of doc.paragraphes) {
        if (arret.current) break;
        const parts = [];
        for (const m of morceaux(p)) {
          const r = await api('/tts/traduire', { method: 'POST', token: await jetonFrais(), body: { de, vers, texte: m } });
          parts.push(r.data.traduction);
        }
        sortie.push(parts.join(' '));
        setTraduits([...sortie]);
      }
      setEtat(arret.current ? 'repos' : 'fini');
    } catch (e) {
      setEtat('repos');
      if (e instanceof ApiError && (e.status === 402 || e.code === 'SOLDE_INSUFFISANT')) setErreur('Solde insuffisant pour continuer. Ce qui est déjà traduit reste ci-dessous et se télécharge.');
      else setErreur(`${e.message || 'La traduction s’est arrêtée.'} Ce qui est déjà traduit reste ci-dessous.`);
    } finally {
      // L'historique garde tout ce qui a ete traduit, meme une traduction arretee en route.
      if (sortie.length) {
        try {
          await api('/tts/documents', { method: 'POST', token: await jetonFrais(), body: { nom: fichier?.name || 'Document', de, vers, source: doc.paragraphes.slice(0, sortie.length), traduction: sortie, complet: sortie.length === doc.paragraphes.length } });
          chargerHistorique();
        } catch { /* la traduction reste a l'ecran et se telecharge */ }
      }
      apres?.();
    }
  }

  async function telecharger() {
    const titre = fichier ? `${fichier.name.replace(/\.[^.]+$/, '')} (${nomVers})` : '';
    if (!(await enWord(jetonFrais, titre, traduits))) setErreur('Le fichier Word n’a pas pu être préparé. Copiez le texte à la place.');
  }

  const occupe = etat === 'lecture' || etat === 'traduction';
  const manque = doc ? doc.caracteres > solde : false;

  return (
    <section className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8" aria-labelledby="titre-document">
      <h2 id="titre-document" className="flex items-center gap-3 font-display text-2xl font-bold text-nuit-900"><FileText className="h-6 w-6 text-brique-600" aria-hidden /> Traduire un document</h2>
      <p className="mt-2 text-nuit-700">Un avis, une notice, un courrier : déposez un fichier Word, PDF ou texte, Toloba le traduit paragraphe par paragraphe et vous rend un fichier Word. Chaque caractère traduit se compte sur votre solde.</p>

      <div className="mt-5 flex flex-wrap items-end gap-4">
        <label className="grid gap-1 text-sm font-semibold text-nuit-800">De
          <select value={de} onChange={(e) => setDe(e.target.value)} disabled={occupe} className="min-h-[44px] rounded-xl bg-creme px-3 ring-1 ring-nuit-900/10">
            {LANGUES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold text-nuit-800">Vers
          <select value={vers} onChange={(e) => setVers(e.target.value)} disabled={occupe} className="min-h-[44px] rounded-xl bg-creme px-3 ring-1 ring-nuit-900/10">
            {LANGUES.filter(([v]) => v !== de).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <input ref={champ} type="file" accept=".docx,.pdf,.txt" className="sr-only" onChange={(e) => choisir(e.target.files?.[0])} />
        <button type="button" onClick={() => champ.current?.click()} disabled={occupe} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`}>
          {etat === 'lecture' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Upload className="h-4 w-4" aria-hidden />}
          {fichier ? 'Changer de fichier' : 'Choisir un fichier'}
        </button>
      </div>

      {erreur && <p role="alert" className="mt-4 rounded-2xl bg-brique-600/10 p-4 text-sm text-brique-600">{erreur}</p>}

      {doc && (
        <div className="mt-5 rounded-2xl bg-creme p-4 text-sm text-nuit-800">
          <p><span className="font-bold">{fichier?.name}</span> : {nombre(doc.paragraphes.length)} paragraphes, {nombre(doc.caracteres)} caractères à traduire. Votre solde : {nombre(solde)} caractères.</p>
          {manque && <p className="mt-2 text-brique-600">Votre solde ne suffit pas pour tout le document : la traduction s’arrêtera quand il sera épuisé. <a href="#formules-tts" className="font-bold underline">Recharger</a>.</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            {etat === 'traduction' ? (
              <button type="button" onClick={() => { arret.current = true; }} className={`${bouton} bg-nuit-900 text-creme`}><Square className="h-4 w-4" aria-hidden /> Arrêter</button>
            ) : (
              <button type="button" onClick={traduire} disabled={de === vers} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>Traduire en {nomVers?.toLowerCase()}</button>
            )}
          </div>
        </div>
      )}

      {(etat === 'traduction' || traduits.length > 0) && doc && (
        <div className="mt-5">
          <div className="flex items-center gap-3 text-sm text-nuit-800" role="status">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-nuit-900/10"><div className="h-full rounded-full bg-brique-600 transition-all" style={{ width: `${(traduits.length / doc.paragraphes.length) * 100}%` }} /></div>
            {nombre(traduits.length)} / {nombre(doc.paragraphes.length)}
          </div>
          <ol className="mt-4 grid max-h-[28rem] gap-3 overflow-y-auto pr-1">
            {traduits.map((t, i) => (
              <li key={i} className="grid gap-2 rounded-2xl bg-creme p-3 text-sm sm:grid-cols-2">
                <p className="text-ardoise">{doc.paragraphes[i]}</p>
                <p className="font-semibold text-nuit-900">{t}</p>
              </li>
            ))}
          </ol>
          {traduits.length > 0 && etat !== 'traduction' && (
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={telecharger} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}><Download className="h-4 w-4" aria-hidden /> Télécharger en Word</button>
              <button type="button" onClick={() => navigator.clipboard?.writeText(traduits.join('\n\n'))} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`}><Copy className="h-4 w-4" aria-hidden /> Copier le texte</button>
            </div>
          )}
        </div>
      )}

      {historique?.length > 0 && <Historique documents={historique} jetonFrais={jetonFrais} apres={chargerHistorique} />}
    </section>
  );
}

const nomLangue = (l) => LANGUES.find(([v]) => v === l)?.[1] || l;

/** Le document traduit, en Word (le serveur le fabrique). */
async function enWord(jetonFrais, titre, paragraphes) {
  const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ''}/api/tts/document/docx`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await jetonFrais()}` },
    body: JSON.stringify({ titre, paragraphes }),
    credentials: 'include',
  });
  if (!r.ok) return false;
  const url = URL.createObjectURL(await r.blob());
  const a = document.createElement('a');
  a.href = url; a.download = `${titre || 'traduction'}.docx`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return true;
}

// Lucas, 01/01/2027 : « garder un historique des documents traduits ».
function Historique({ documents, jetonFrais, apres }) {
  return (
    <div className="mt-8 border-t border-nuit-900/10 pt-6">
      <h3 className="font-display text-xl font-bold text-nuit-900">Vos documents traduits</h3>
      <p className="mt-1 text-sm text-ardoise">Vos 50 derniers documents, avec le texte d’origine en face de la traduction. Relisez-les, copiez-les ou retéléchargez-les sans payer une seconde fois.</p>
      <ul className="mt-4 space-y-3">
        {documents.map((d) => <Document key={d.id} d={d} jetonFrais={jetonFrais} apres={apres} />)}
      </ul>
    </div>
  );
}

function Document({ d, jetonFrais, apres }) {
  const [plein, setPlein] = useState(null);
  const [ouvert, setOuvert] = useState(false);
  const [occupe, setOccupe] = useState(null);
  const [message, setMessage] = useState(null);
  const titre = `${d.nom.replace(/\.[^.]+$/, '')} (${nomLangue(d.vers)})`;
  const date = new Date(d.creeLe).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  async function lire() {
    if (plein) return plein;
    const r = (await api(`/tts/documents/${d.id}`, { token: await jetonFrais() })).data;
    setPlein(r);
    return r;
  }
  async function agir(quoi) {
    setOccupe(quoi); setMessage(null);
    try {
      if (quoi === 'voir') { await lire(); setOuvert((v) => !v); }
      if (quoi === 'word') { const r = await lire(); if (!(await enWord(jetonFrais, titre, r.traduction))) setMessage('Le fichier Word n’a pas pu être préparé.'); }
      if (quoi === 'copier') { const r = await lire(); await navigator.clipboard?.writeText(r.traduction.join('\n\n')); setMessage('Traduction copiée.'); }
      if (quoi === 'supprimer') {
        if (!window.confirm(`Supprimer « ${d.nom} » de l’historique ?`)) return;
        await api(`/tts/documents/${d.id}`, { method: 'DELETE', token: await jetonFrais() });
        apres?.();
      }
    } catch (e) {
      setMessage(e.message || 'Cela n’a pas marché. Réessayez.');
    } finally {
      setOccupe(null);
    }
  }
  const petit = 'inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-sm font-bold transition disabled:opacity-50';
  return (
    <li className="rounded-2xl bg-creme p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="break-words font-bold text-nuit-900">{d.nom}</p>
          <p className="text-sm text-ardoise">{nomLangue(d.de)} → {nomLangue(d.vers)} · {nombre(d.paragraphes)} paragraphe{d.paragraphes > 1 ? 's' : ''} · {nombre(d.caracteres)} caractères · {date}</p>
          {!d.complet && <p className="mt-1 text-sm text-brique-600">Traduction arrêtée avant la fin : seuls les paragraphes traduits sont gardés.</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => agir('voir')} disabled={!!occupe} aria-expanded={ouvert} className={`${petit} bg-paper text-nuit-900 ring-1 ring-nuit-900/10 hover:bg-or-50`}>
            {occupe === 'voir' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ChevronDown className={`h-4 w-4 transition ${ouvert ? 'rotate-180' : ''}`} aria-hidden />}{ouvert ? 'Fermer' : 'Lire'}
          </button>
          <button type="button" onClick={() => agir('word')} disabled={!!occupe} className={`${petit} bg-brique-600 text-creme hover:bg-brique-500`}>{occupe === 'word' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Download className="h-4 w-4" aria-hidden />} Word</button>
          <button type="button" onClick={() => agir('copier')} disabled={!!occupe} className={`${petit} bg-or-50 text-nuit-900 hover:bg-or-100`}><Copy className="h-4 w-4" aria-hidden /> Copier</button>
          <button type="button" onClick={() => agir('supprimer')} disabled={!!occupe} aria-label={`Supprimer ${d.nom}`} className={`${petit} text-brique-600 hover:bg-brique-600/10`}><Trash2 className="h-4 w-4" aria-hidden /></button>
        </div>
      </div>
      {message && <p role="status" className="mt-2 text-sm text-nuit-800">{message}</p>}
      {ouvert && plein && (
        <ol className="mt-4 grid max-h-[32rem] gap-3 overflow-y-auto pr-1">
          {plein.traduction.map((t, i) => (
            <li key={i} className="grid gap-2 rounded-2xl bg-paper p-3 text-sm sm:grid-cols-2">
              <p className="whitespace-pre-wrap text-ardoise">{plein.source[i]}</p>
              <p className="whitespace-pre-wrap font-semibold text-nuit-900">{t}</p>
            </li>
          ))}
        </ol>
      )}
    </li>
  );
}
