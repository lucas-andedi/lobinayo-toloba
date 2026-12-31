'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Headphones, Loader2, Mic, RotateCcw, Send, SkipForward, Square, X } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { minSec, useEnregistreur } from '@/lib/enregistreur';
import { ZolaBulle } from '@/components/mascotte/Zola';

// « Donner sa voix » : lire des phrases de sa langue, ou ecouter celles des autres et dire si
// elles sont justes. Benevole ; chaque enregistrement valide par deux personnes sert a
// entrainer la voix et la transcription de Toloba.

const LANGUES = [['lingala', 'Lingala'], ['kiswahili', 'Kiswahili'], ['kikongo', 'Kikongo ya leta'], ['tshiluba', 'Tshiluba']];
const MERCI = {
  lingala: 'Matondo mingi !', kiswahili: 'Asante sana !', kikongo: 'Matondo mingi !', tshiluba: 'Tuasakidila !',
};
const DUREE_MAX = 20;
const bouton = 'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 font-bold transition disabled:cursor-not-allowed disabled:opacity-50';
const BASE = process.env.NEXT_PUBLIC_API_URL ?? '';

function auHasard(liste, sauf) {
  if (!liste.length) return null;
  for (let k = 0; k < 5; k++) {
    const p = liste[Math.floor(Math.random() * liste.length)];
    if (p.texte !== sauf) return p;
  }
  return liste[0];
}

export function DonnerSaVoix({ phrases }) {
  const { user, loading, jetonFrais, lienConnexion, lienInscription } = useAuth();
  const [langue, setLangue] = useState('lingala');
  const [mode, setMode] = useState('lire');
  const [accord, setAccord] = useState(false);
  const [chiffres, setChiffres] = useState(null);

  const chargerChiffres = useCallback(async () => {
    try { setChiffres((await api('/langues/voix/moi', { token: await jetonFrais(), cache: 'no-store' })).data); } catch { /* plus tard */ }
  }, [jetonFrais]);
  useEffect(() => { if (user) chargerChiffres(); }, [user, chargerChiffres]);

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Bénévolat</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-nuit-900 sm:text-4xl">Donnez votre voix à votre langue</h1>
      <p className="mt-3 text-lg leading-relaxed text-nuit-700">
        Pour que la machine comprenne le lingala, le kiswahili, le kikongo et le tshiluba, il lui faut des milliers de voix : des jeunes et des anciens, de Kinshasa, de Lubumbashi, de Kananga ou de Matadi. Lisez quelques phrases, ou écoutez celles des autres et dites si elles sont justes.
      </p>

      <div className="mt-6 flex flex-wrap gap-2" role="radiogroup" aria-label="Votre langue">
        {LANGUES.map(([v, l]) => (
          <button key={v} type="button" role="radio" aria-checked={langue === v} onClick={() => setLangue(v)}
            className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${langue === v ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10'}`}>{l}</button>
        ))}
      </div>

      {loading ? null : !user ? (
        <div className="mt-8 rounded-[1.5rem] bg-paper p-6 ring-1 ring-nuit-900/10">
          <p className="text-nuit-800">Un compte Lobinayo suffit : il sert à compter vos enregistrements et à éviter qu’on valide sa propre voix.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={lienInscription('/voix/donner')} className={`${bouton} bg-nuit-900 text-creme`}>Créer un compte gratuit</a>
            <a href={lienConnexion('/voix/donner')} className={`${bouton} bg-or-50 text-nuit-900`}>J’ai déjà un compte</a>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-2 rounded-full bg-sable/50 p-1" role="tablist">
            {[['lire', 'Lire des phrases', Mic], ['ecouter', 'Écouter et valider', Headphones]].map(([v, l, Icone]) => (
              <button key={v} type="button" role="tab" aria-selected={mode === v} onClick={() => setMode(v)}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full text-sm font-bold ${mode === v ? 'bg-paper text-nuit-900 shadow-soft' : 'text-nuit-700'}`}>
                <Icone className="h-4 w-4" aria-hidden /> {l}
              </button>
            ))}
          </div>

          {mode === 'lire' ? (
            <Lire key={langue} langue={langue} phrases={phrases[langue] || []} accord={accord} setAccord={setAccord} jetonFrais={jetonFrais} apres={chargerChiffres} />
          ) : (
            <Ecouter key={langue} langue={langue} jetonFrais={jetonFrais} apres={chargerChiffres} />
          )}

          {chiffres && (
            <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[['Vos phrases lues', chiffres.enregistrees], ['Validées', chiffres.validees], ['Vos avis donnés', chiffres.votes]].map(([l, n]) => (
                <div key={l} className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/10">
                  <dd className="font-display text-3xl text-nuit-900">{n}</dd>
                  <dt className="mt-1 text-xs text-ardoise">{l}</dt>
                </div>
              ))}
            </dl>
          )}
        </>
      )}

      <p className="mt-10 rounded-2xl bg-sable/40 p-5 text-sm leading-relaxed text-nuit-800">
        Ici, on participe bénévolement, quelques minutes à la fois. Pour enregistrer le cours complet contre rémunération, voyez <Link prefetch={false} href="/voix" className="font-bold underline">l’appel à voix</Link>.
      </p>
    </div>
  );
}

function Lire({ langue, phrases, accord, setAccord, jetonFrais, apres }) {
  const [phrase, setPhrase] = useState(() => auHasard(phrases));
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [merci, setMerci] = useState(0);
  const micro = useEnregistreur({ dureeMax: DUREE_MAX });
  const urlSon = useMemo(() => (micro.son ? URL.createObjectURL(micro.son.blob) : null), [micro.son]);
  useEffect(() => () => { if (urlSon) URL.revokeObjectURL(urlSon); }, [urlSon]);

  function suivante() {
    micro.effacer(); setErreur(null);
    setPhrase(auHasard(phrases, phrase?.texte));
  }

  async function envoyer() {
    if (!micro.son || !phrase) return;
    setEnvoi(true); setErreur(null);
    try {
      const q = new URLSearchParams({ langue, phrase: phrase.texte, origine: 'cours', accord: '1', duree: String(Math.round(micro.son.duree * 10) / 10) });
      const r = await fetch(`${BASE}/api/langues/voix/contributions?${q}`, {
        method: 'POST',
        headers: { 'Content-Type': micro.son.blob.type || 'audio/webm', Authorization: `Bearer ${await jetonFrais()}` },
        body: micro.son.blob,
        credentials: 'include',
      });
      const d = await r.json().catch(() => null);
      if (!r.ok) throw new Error(d?.error || 'L’envoi n’a pas abouti.');
      setMerci((n) => n + 1);
      apres?.();
      suivante();
    } catch (e) {
      setErreur(e.message);
    } finally {
      setEnvoi(false);
    }
  }

  if (!phrase) return <p className="mt-6 text-nuit-700">Les phrases de cette langue arrivent bientôt.</p>;

  return (
    <div className="mt-6 rounded-[1.5rem] bg-paper p-6 ring-1 ring-nuit-900/10">
      {merci > 0 && <ZolaBulle humeur="fier" taille="h-16 w-16" fond="bg-or-50" className="mb-5">{MERCI[langue]} {merci} phrase{merci > 1 ? 's' : ''} aujourd’hui.</ZolaBulle>}
      <p className="text-sm font-semibold text-ardoise">Lisez cette phrase à voix haute, naturellement :</p>
      <p className="mt-3 font-display text-2xl leading-snug text-nuit-900 sm:text-3xl">{phrase.texte}</p>
      {phrase.fr && <p className="mt-2 text-sm text-ardoise">{phrase.fr}</p>}

      <label className="mt-5 flex items-start gap-3 text-sm text-nuit-800">
        <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} className="mt-1 h-5 w-5 shrink-0" />
        J’accepte que mes enregistrements servent à entraîner les voix et la transcription de Toloba.
      </label>

      {micro.erreur || erreur ? <p role="alert" className="mt-4 rounded-2xl bg-brique-600/10 p-3 text-sm text-brique-600">{micro.erreur || erreur}</p> : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {micro.etat === 'micro' ? (
          <button type="button" onClick={micro.arreter} className={`${bouton} bg-brique-600 text-creme`}><Square className="h-4 w-4" aria-hidden /> Arrêter ({minSec(micro.ecoule)})</button>
        ) : micro.etat === 'fini' && micro.son ? (
          <>
            <audio controls src={urlSon} className="w-full" />
            <button type="button" onClick={envoyer} disabled={envoi || !accord || micro.son.duree < 1} className={`${bouton} bg-nuit-900 text-creme`}>
              {envoi ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />} Envoyer
            </button>
            <button type="button" onClick={micro.demarrer} disabled={envoi} className={`${bouton} bg-or-50 text-nuit-900`}><RotateCcw className="h-4 w-4" aria-hidden /> Refaire</button>
          </>
        ) : (
          <button type="button" onClick={micro.demarrer} disabled={!accord} className={`${bouton} bg-nuit-900 text-creme`}><Mic className="h-4 w-4" aria-hidden /> Enregistrer</button>
        )}
        <button type="button" onClick={suivante} disabled={micro.etat === 'micro' || envoi} className={`${bouton} text-nuit-700`}><SkipForward className="h-4 w-4" aria-hidden /> Autre phrase</button>
      </div>
      {!accord && <p className="mt-2 text-xs text-ardoise">Cochez la case pour enregistrer.</p>}
    </div>
  );
}

function Ecouter({ langue, jetonFrais, apres }) {
  const [c, setC] = useState(undefined); // undefined : chargement ; null : rien a ecouter
  const [url, setUrl] = useState(null);
  const [ecoute, setEcoute] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const audio = useRef(null);
  const passes = useRef([]);

  const suivant = useCallback(async () => {
    setErreur(null); setEcoute(false); setUrl((u) => { if (u) URL.revokeObjectURL(u); return null; });
    try {
      const jeton = await jetonFrais();
      const d = (await api(`/langues/voix/a-ecouter?langue=${langue}&sauf=${passes.current.slice(-50).join(',')}`, { token: jeton, cache: 'no-store' })).data;
      setC(d);
      if (d) {
        const r = await fetch(`${BASE}/api/langues/voix/contributions/${d.id}/audio`, { headers: { Authorization: `Bearer ${jeton}` }, credentials: 'include' });
        if (r.ok) setUrl(URL.createObjectURL(await r.blob()));
      }
    } catch (e) {
      setErreur(e.message); setC(null);
    }
  }, [langue, jetonFrais]);
  useEffect(() => { suivant(); }, [suivant]);

  async function voter(juste) {
    if (!c) return;
    setEnvoi(true);
    try {
      await api(`/langues/voix/contributions/${c.id}/vote`, { method: 'POST', token: await jetonFrais(), body: { juste } });
      apres?.();
    } catch { /* deja vote : on passe au suivant */ }
    setEnvoi(false);
    suivant();
  }

  if (c === undefined) return <p className="mt-6 flex items-center gap-2 text-nuit-700"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Chargement…</p>;
  if (!c) {
    return (
      <div className="mt-6">
        <ZolaBulle humeur="content" taille="h-16 w-16">Rien à écouter pour le moment dans cette langue. Revenez plus tard, ou lisez quelques phrases vous-même !</ZolaBulle>
        {erreur && <p className="mt-3 text-sm text-brique-600">{erreur}</p>}
      </div>
    );
  }
  return (
    <div className="mt-6 rounded-[1.5rem] bg-paper p-6 ring-1 ring-nuit-900/10">
      <p className="text-sm font-semibold text-ardoise">Écoutez : la personne lit-elle exactement cette phrase, de façon claire ?</p>
      <p className="mt-3 font-display text-2xl leading-snug text-nuit-900 sm:text-3xl">{c.phrase}</p>
      {url ? <audio ref={audio} controls src={url} onEnded={() => setEcoute(true)} onPlay={() => setTimeout(() => setEcoute(true), 1500)} className="mt-4 w-full" /> : <p className="mt-4 text-sm text-ardoise">Chargement du son…</p>}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => voter(true)} disabled={!ecoute || envoi} className={`${bouton} bg-teal-700 text-creme`}><Check className="h-5 w-5" aria-hidden /> Oui, c’est juste</button>
        <button type="button" onClick={() => voter(false)} disabled={!ecoute || envoi} className={`${bouton} bg-brique-600 text-creme`}><X className="h-5 w-5" aria-hidden /> Non</button>
      </div>
      {!ecoute && <p className="mt-2 text-xs text-ardoise">Écoutez d’abord l’enregistrement.</p>}
      <button type="button" onClick={() => { passes.current.push(c.id); suivant(); }} disabled={envoi} className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-nuit-700"><SkipForward className="h-4 w-4" aria-hidden /> Je ne sais pas, suivant</button>
    </div>
  );
}
