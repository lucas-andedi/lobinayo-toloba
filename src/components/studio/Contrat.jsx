'use client';

// LE CONTRAT DU STUDIO. A la premiere entree (et a chaque nouvelle version du
// contrat), le participant lit son contrat, rempli a son nom, coche, ecrit son
// nom pour signer. Le serveur fige le texte, le signe au nom d'Idolo
// Technologies, et la copie PDF se telecharge aussitot (lib/contrat-pdf.js).
// Rien ne s'enregistre avant : l'API refuse les envois sans contrat signe.

import { useEffect, useState } from 'react';
import { CheckCircle2, Download, FileSignature, Loader2, ShieldCheck } from 'lucide-react';

import { api } from '@/lib/api';
import { dateKinshasa, telechargerContrat } from '@/lib/contrat-pdf';
import { LANGUES } from '@/lib/langues/langues';
import { libelleAge } from '@/lib/lieux';

const bouton = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-5 font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-40';

/** Le texte du contrat, tel qu'il sera signe. */
export function TexteContrat({ contrat }) {
  const p = contrat.parties;
  return (
    <div className="space-y-6 text-[15px] leading-relaxed text-nuit-800">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-sable/40 p-4 text-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Entre</p>
          <p className="mt-1 font-bold text-nuit-900">{p.idolo.nom}</p>
          <p>{p.idolo.adresse}</p>
          <p>RCCM : {p.idolo.rccm} · Id. Nat. : {p.idolo.idnat} · N° Impôt : {p.idolo.impot}</p>
          <p>Représentée par {p.idolo.representant}, {p.idolo.qualite}</p>
        </div>
        <div className="rounded-2xl bg-sable/40 p-4 text-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Et</p>
          <p className="mt-1 font-bold text-nuit-900">{p.prestataire.nom}</p>
          {p.prestataire.email && <p>Compte Lobinayo : {p.prestataire.email}</p>}
          {p.prestataire.telephone && <p>Téléphone : {p.prestataire.telephone}</p>}
          {p.prestataire.anneeNaissance && <p>Né(e) en {p.prestataire.anneeNaissance}</p>}
          {!p.prestataire.anneeNaissance && p.prestataire.trancheAge && <p>Âge : {libelleAge(p.prestataire.trancheAge)}</p>}
          <p>{p.prestataire.role === 'relecteur' ? 'Relecteur' : 'Locuteur'} de {p.prestataire.langue}{p.prestataire.voix ? ` (voix : ${p.prestataire.voix})` : ''}</p>
        </div>
      </div>

      <section className="rounded-2xl bg-teal-50 p-5 ring-1 ring-teal-200">
        <h3 className="font-display text-lg font-bold text-nuit-900">En bref</h3>
        <ul className="mt-2 space-y-2">
          {contrat.resume.map((t) => (
            <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden /><span>{t}</span></li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ardoise">Ce résumé aide à la lecture ; en cas de différence, ce sont les articles qui font foi.</p>
      </section>

      {contrat.articles.map((a) => (
        <section key={a.numero}>
          <h3 className="font-display text-lg font-bold text-nuit-900">Article {a.numero}. {a.titre}</h3>
          <div className="mt-2 space-y-2">
            {a.paragraphes.map((t, i) => (
              <p key={i}>{a.paragraphes.length > 1 && <span className="mr-1 font-semibold text-ardoise">{a.numero}.{i + 1}</span>}{t}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Lire et signer le contrat d'une langue. */
export function SignerContrat({ langue, token, onSigne }) {
  const [donnees, setDonnees] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [ok, setOk] = useState(false);
  const [nom, setNom] = useState('');
  const [etat, setEtat] = useState(null);
  const [signe, setSigne] = useState(null);
  const nomLangue = LANGUES.find((x) => x.cle === langue)?.nom ?? langue;

  useEffect(() => {
    let vivant = true;
    api(`/langues/studio/contrat?langue=${langue}`, { token, cache: 'no-store' })
      .then((r) => vivant && setDonnees(r.data))
      .catch((e) => vivant && setErreur(e.message));
    return () => {
      vivant = false;
    };
  }, [langue, token]);

  if (erreur) return <p className="rounded-2xl bg-brique-50 p-4 text-sm text-brique-600">{erreur}</p>;
  if (!donnees) return <div className="grid min-h-[30vh] place-items-center"><Loader2 className="h-7 w-7 animate-spin text-ardoise" aria-label="Chargement du contrat" /></div>;

  if (signe) {
    return (
      <section className="space-y-4 rounded-3xl bg-paper p-6 text-center shadow-soft ring-1 ring-nuit-900/5">
        <ShieldCheck className="mx-auto h-12 w-12 text-teal-600" aria-hidden />
        <h2 className="font-display text-2xl font-bold text-nuit-900">Ton contrat est signé</h2>
        <p className="text-nuit-800">Référence <b>{signe.reference}</b>, signé le {dateKinshasa(signe.accepteLe)}. Idolo Technologies l’a signé de son côté, automatiquement. Garde ta copie : elle se vérifie sur toloba.lobinayo.com/contrat/verifier.</p>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button type="button" onClick={() => telechargerContrat(signe)} className={`${bouton} bg-nuit-900 text-creme`}><Download className="h-5 w-5" aria-hidden /> Télécharger ma copie (PDF)</button>
          <button type="button" onClick={onSigne} className={`${bouton} bg-teal-500 text-white`}>Commencer</button>
        </div>
      </section>
    );
  }

  const signer = async (e) => {
    e.preventDefault();
    setEtat('envoi');
    try {
      const r = await api('/langues/studio/contrat', { method: 'POST', token, body: { langue, version: donnees.contrat.version, nomSaisi: nom.trim(), accepte: true } });
      setSigne(r.data);
      setEtat(null);
    } catch (err) {
      setEtat(err.details?.[0]?.message || err.message);
    }
  };

  const c = donnees.contrat;
  return (
    <form onSubmit={signer} className="space-y-6 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-8">
      <header>
        <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-teal-700"><FileSignature className="h-4 w-4" aria-hidden /> Avant de commencer en {nomLangue}</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-nuit-900 sm:text-3xl">{c.titre}</h2>
        <p className="mt-1 text-ardoise">{c.sousTitre} · version {c.version} du {c.dateVersion}</p>
        <p className="mt-3 text-nuit-800">Lis ton contrat jusqu’au bout. Il est rempli à ton nom. Quand tu l’auras signé, tu pourras en télécharger une copie, signée aussi par Idolo Technologies.</p>
      </header>

      <TexteContrat contrat={c} />

      <div className="space-y-4 rounded-2xl bg-or-50 p-5 ring-1 ring-or-200">
        <label className="flex items-start gap-3 text-[15px] font-semibold text-nuit-900">
          <input type="checkbox" required checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-1 h-5 w-5 shrink-0" />
          <span>J’ai lu ce contrat en entier et je l’accepte.</span>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-nuit-900">Pour signer, écris ton nom complet</span>
          <input required minLength={3} maxLength={120} value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name" placeholder={c.parties.prestataire.nom} className="min-h-[48px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-base" />
          <span className="mt-1 block text-xs text-ardoise">Ta signature électronique vaut signature sur papier (article 11). La date, l’heure et ton compte sont enregistrés avec elle.</span>
        </label>
        {etat && etat !== 'envoi' && <p className="text-sm font-semibold text-brique-600" role="alert">{etat}</p>}
        <button type="submit" disabled={!ok || nom.trim().length < 3 || etat === 'envoi'} className={`${bouton} w-full bg-teal-500 text-white`}>
          {etat === 'envoi' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <FileSignature className="h-5 w-5" aria-hidden />} Je signe le contrat
        </button>
      </div>
    </form>
  );
}

/** Mes contrats signes, a telecharger a tout moment. */
export function MesContrats({ token }) {
  const [liste, setListe] = useState(null);
  useEffect(() => {
    let vivant = true;
    api('/langues/studio/contrats', { token, cache: 'no-store' }).then((r) => vivant && setListe(r.data)).catch(() => vivant && setListe([]));
    return () => {
      vivant = false;
    };
  }, [token]);
  if (!liste?.length) return null;
  return (
    <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-6">
      <h2 className="font-display text-lg font-bold text-nuit-900">Mes contrats</h2>
      <ul className="mt-3 divide-y divide-nuit-900/10">
        {liste.map((c) => (
          <li key={c.reference} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p className="font-semibold text-nuit-900">{c.document?.contrat?.titre}</p>
              <p className="text-sm text-ardoise">{c.reference} · signé le {dateKinshasa(c.accepteLe)} · version {c.version}</p>
            </div>
            <button type="button" onClick={() => telechargerContrat(c)} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sable/70 px-4 text-sm font-bold text-nuit-900 hover:bg-sable"><Download className="h-4 w-4" aria-hidden /> Télécharger (PDF)</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
