'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Clock, Download, GraduationCap, Loader2, RotateCcw, X } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { lire } from '@/lib/langues/progression';
import { codeErreur, lireNom, nomDuCompte, telechargerAttestation } from '@/lib/attestations';
import { AvisPro, estRefusPro } from '@/components/pro/AvisPro';
import { ChampNom } from './attestation-outils';

/**
 * L'EXAMEN FINAL D'UN NIVEAU. Un niveau termine se declare sur l'appareil ;
 * pour que l'attestation vaille quelque chose, elle passe par cet examen, tire
 * et corrige par le serveur (lobinayo-backend, services/examen-toloba.js) :
 * vingt questions a choix sur le vocabulaire du niveau, la moitie dans chaque
 * sens, seize bonnes reponses pour reussir, quarante minutes.
 *
 * Les bonnes reponses ne sont jamais dans la page : elles voyagent chiffrees
 * dans le jeton, que l'on renvoie avec les reponses. Rien ne se joue tout
 * seul : ni son, ni question qui part sans un geste.
 *
 * Etapes : intro -> question (une a la fois) -> nom (le nom imprime) ->
 * resultat (reussi : l'attestation ; rate : la correction). On peut
 * recommencer autant qu'on veut (12 examens par heure au plus).
 */

const NIVEAUX = { N1: 'Débutant', N2: 'Élémentaire', N3: 'Intermédiaire', N4: 'Intermédiaire supérieur' };

function reste(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function ExamenNiveau({ langue, niveau }) {
  const { user, loading, jetonFrais, lienConnexion } = useAuth();
  const [etape, setEtape] = useState('intro'); // intro | chargement | question | nom | envoi | resultat
  const [examen, setExamen] = useState(null);
  const [index, setIndex] = useState(0);
  const [reponses, setReponses] = useState([]);
  const [nom, setNom] = useState('');
  const [erreurNom, setErreurNom] = useState('');
  const [resultat, setResultat] = useState(null);
  const [refusPro, setRefusPro] = useState(null);
  const [message, setMessage] = useState('');
  const [maintenant, setMaintenant] = useState(() => Date.now());
  const retour = `/${langue.cle}/examen/${niveau}`;
  const nomNiveau = NIVEAUX[niveau] || niveau;

  useEffect(() => {
    if (user && !nom) setNom(nomDuCompte(user));
  }, [user, nom]);

  // Le minuteur : une seconde, seulement pendant l'examen.
  useEffect(() => {
    if (etape !== 'question' && etape !== 'nom') return undefined;
    const t = setInterval(() => setMaintenant(Date.now()), 1000);
    return () => clearInterval(t);
  }, [etape]);

  const finLe = examen ? new Date(examen.expireLe).getTime() : 0;
  const expire = Boolean(examen) && maintenant >= finLe;

  async function commencer() {
    setEtape('chargement');
    setMessage('');
    setRefusPro(null);
    setResultat(null);
    try {
      const jeton = await jetonFrais();
      // Le serveur lit la progression du compte : celle de l'appareil part d'abord.
      await api('/langues/progression', { method: 'PUT', token: jeton, body: { etat: lire() } }).catch(() => null);
      const r = await api('/attestations/examen', { method: 'POST', token: jeton || undefined, body: { cible: `${langue.cle}/${niveau}` } });
      setExamen(r.data);
      setReponses(r.data.questions.map(() => -1));
      setIndex(0);
      setMaintenant(Date.now());
      setEtape('question');
    } catch (e) {
      setEtape('intro');
      if (estRefusPro(e)) setRefusPro({ message: codeErreur(e) === 'CONNEXION_REQUISE' ? e.message : undefined });
      else if (e?.status === 429) setMessage('Tu as commencé beaucoup d’examens en une heure. Reprends un peu plus tard.');
      else setMessage(e?.message || 'L’examen n’a pas pu se préparer. Réessaie dans un instant.');
    }
  }

  function choisir(i) {
    setReponses((r) => r.map((v, k) => (k === index ? i : v)));
  }

  function suivante() {
    if (index < examen.questions.length - 1) setIndex(index + 1);
    else setEtape('nom');
  }

  async function envoyer() {
    const { nom: propre, erreur } = lireNom(nom);
    if (erreur) {
      setErreurNom(erreur);
      return;
    }
    setErreurNom('');
    setEtape('envoi');
    setMessage('');
    try {
      const jeton = await jetonFrais();
      const r = await api('/attestations/examen/corriger', { method: 'POST', token: jeton, body: { jeton: examen.jeton, reponses, nom: propre } });
      // Les reponses restent ici : la correction les compare aux bonnes.
      setResultat({ ...r.data, reponses });
      setEtape('resultat');
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      const code = codeErreur(e);
      if (code === 'EXAMEN_EXPIRE' || e?.status === 410) {
        setExamen(null);
        setEtape('intro');
        setMessage('Le temps de cet examen est écoulé. Tu peux le recommencer.');
      } else if (e?.status === 400 && /nom/i.test(e?.message || '')) {
        setErreurNom(e.message);
        setEtape('nom');
      } else if (e?.status === 400) {
        setExamen(null);
        setEtape('intro');
        setMessage(e.message || 'Cet examen n’est pas valable. Recommence-le.');
      } else {
        setEtape('nom');
        setMessage(e?.message || 'Tes réponses ne sont pas parties. Vérifie ta connexion, puis réessaie : elles sont gardées.');
      }
    }
  }

  const carte = 'mx-auto mt-8 max-w-2xl rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8';

  // ------------------------------------------------------------ l'intro
  if (etape === 'intro' || etape === 'chargement') {
    return (
      <div className={carte}>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"><GraduationCap className="h-6 w-6" aria-hidden /></span>
        <h2 className="mt-4 font-display text-2xl font-bold text-nuit-900">Examen final : {langue.nom}, niveau {nomNiveau.toLowerCase()}</h2>
        <p className="mt-2 leading-relaxed text-nuit-700">
          Il reprend le vocabulaire des leçons de ce niveau. Réussis-le et tu reçois ton attestation, avec un code que chacun peut vérifier.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ['20 questions', 'une à la fois, quatre réponses au choix'],
            ['16 bonnes réponses', 'pour réussir'],
            ['40 minutes', 'largement de quoi réfléchir'],
            ['Tu peux recommencer', 'un autre tirage à chaque fois'],
          ].map(([a, b]) => (
            <li key={a} className="rounded-2xl bg-sable/40 px-4 py-3">
              <p className="font-bold text-nuit-900">{a}</p>
              <p className="text-sm text-ardoise">{b}</p>
            </li>
          ))}
        </ul>
        {refusPro ? <AvisPro retour={retour} message={refusPro.message} className="mt-5" /> : null}
        {message ? <p role="alert" className="mt-5 rounded-2xl bg-sable/60 px-4 py-3 text-sm text-nuit-800">{message}</p> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {!loading && !user ? (
            <a href={lienConnexion(retour)} className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A]">
              Se connecter pour passer l’examen
            </a>
          ) : (
            <button
              type="button"
              onClick={commencer}
              disabled={etape === 'chargement' || loading || Boolean(refusPro)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A] disabled:opacity-60"
            >
              {etape === 'chargement' ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Préparation…</> : 'Commencer l’examen'}
            </button>
          )}
          <Link href="/moi" className="inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 font-bold text-nuit-900 ring-2 ring-nuit-900/15">
            Retour à mon parcours
          </Link>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------ le resultat
  if (etape === 'resultat' && resultat) {
    return <Resultat resultat={resultat} examen={examen} langue={langue} nomNiveau={nomNiveau} jetonFrais={jetonFrais} onRecommencer={() => { setExamen(null); setEtape('intro'); }} />;
  }

  const total = examen.questions.length;
  const repondues = reponses.filter((r) => r >= 0).length;

  // ------------------------------------------------------------ le nom
  if (etape === 'nom' || etape === 'envoi') {
    return (
      <div className={carte}>
        <Entete index={total} total={total} reste={finLe - maintenant} />
        <h2 className="mt-6 font-display text-2xl font-bold text-nuit-900">Avant d’envoyer tes réponses</h2>
        <p className="mt-2 text-nuit-700">
          Tu as répondu à {repondues} question{repondues > 1 ? 's' : ''} sur {total}.
          {repondues < total ? ' Une question sans réponse compte comme une erreur.' : ''}
        </p>
        <ChampNom valeur={nom} onChange={setNom} erreur={erreurNom} className="mt-5" />
        <p className="mt-2 text-xs text-ardoise">Si tu réussis, ce nom sera imprimé sur ton attestation.</p>
        {expire ? <p role="alert" className="mt-4 rounded-2xl bg-sable/60 px-4 py-3 text-sm text-nuit-800">Le temps est écoulé : cet examen ne sera plus corrigé. Tu peux le recommencer.</p> : null}
        {message ? <p role="alert" className="mt-4 rounded-2xl bg-sable/60 px-4 py-3 text-sm text-nuit-800">{message}</p> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {expire ? (
            <button type="button" onClick={() => { setExamen(null); setEtape('intro'); }} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A]">
              <RotateCcw className="h-5 w-5" aria-hidden /> Recommencer l’examen
            </button>
          ) : (
            <button type="button" onClick={envoyer} disabled={etape === 'envoi'} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A] disabled:opacity-60">
              {etape === 'envoi' ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Correction…</> : 'Envoyer mes réponses'}
            </button>
          )}
          <button type="button" onClick={() => { setIndex(total - 1); setEtape('question'); }} disabled={etape === 'envoi' || expire} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-5 font-bold text-nuit-900 ring-2 ring-nuit-900/15 disabled:opacity-50">
            <ArrowLeft className="h-5 w-5" aria-hidden /> Revoir mes réponses
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------ une question
  const q = examen.questions[index];
  const choix = reponses[index];
  return (
    <div className={carte}>
      <Entete index={index} total={total} reste={finLe - maintenant} />
      <p className="mt-6 text-sm font-semibold text-ardoise">{q.sens === 'vers-fr' ? `Du ${langue.nom.toLowerCase()} vers le français` : `Du français vers le ${langue.nom.toLowerCase()}`}</p>
      <h2 className="mt-1 font-display text-2xl font-bold leading-snug text-nuit-900 sm:text-3xl" lang={q.sens === 'vers-fr' ? undefined : 'fr'}>{q.invite}</h2>
      <div role="radiogroup" aria-label="Les réponses" className="mt-5 grid gap-3">
        {q.choix.map((c, i) => (
          <button
            key={`${index}-${i}`}
            type="button"
            role="radio"
            aria-checked={choix === i}
            onClick={() => choisir(i)}
            disabled={expire}
            lang={q.sens === 'vers-langue' ? 'x-cible' : undefined}
            className={`flex min-h-[60px] items-center gap-3 rounded-2xl px-4 text-left text-lg font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 ${
              choix === i ? 'bg-teal-500 text-white shadow-[0_4px_0_#0E6B5A]' : 'bg-sable/40 text-nuit-900 hover:bg-sable/70'
            }`}
          >
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm ${choix === i ? 'bg-white/20' : 'bg-paper text-ardoise'}`} aria-hidden>{'ABCD'[i]}</span>
            {c}
          </button>
        ))}
      </div>
      {expire ? <p role="alert" className="mt-4 rounded-2xl bg-sable/60 px-4 py-3 text-sm text-nuit-800">Le temps est écoulé. Tu peux recommencer l’examen.</p> : null}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => setIndex(Math.max(0, index - 1))} disabled={index === 0} className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl px-4 font-bold text-nuit-900 ring-2 ring-nuit-900/15 disabled:opacity-40">
          <ArrowLeft className="h-5 w-5" aria-hidden /> <span className="hidden sm:inline">Précédente</span>
        </button>
        {expire ? (
          <button type="button" onClick={() => { setExamen(null); setEtape('intro'); }} className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white">
            <RotateCcw className="h-5 w-5" aria-hidden /> Recommencer
          </button>
        ) : (
          <button type="button" onClick={suivante} className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A]">
            {choix < 0 ? 'Passer' : index === total - 1 ? 'Terminer' : 'Question suivante'} <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}

/** La progression et le minuteur, discret (il ne rougit qu'aux cinq dernieres minutes). */
function Entete({ index, total, reste: ms }) {
  const fin = ms <= 5 * 60 * 1000;
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <p className="font-bold text-nuit-900">{index < total ? `Question ${index + 1} sur ${total}` : `${total} questions`}</p>
        <p className={`inline-flex items-center gap-1.5 tabular-nums ${fin ? 'font-bold text-brique-600' : 'text-ardoise'}`} aria-label={`Temps restant : ${reste(ms)}`}>
          <Clock className="h-4 w-4" aria-hidden /> {reste(ms)}
        </p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-nuit-900/10" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(index, total)} aria-label="Avancement de l’examen">
        <div className="h-full rounded-full bg-teal-500 transition-all motion-reduce:transition-none" style={{ width: `${Math.round((Math.min(index, total) / total) * 100)}%` }} />
      </div>
    </div>
  );
}

function Resultat({ resultat, examen, langue, nomNiveau, jetonFrais, onRecommencer }) {
  const { score, total, reussi, seuil, bonnes, attestation } = resultat;
  const [erreur, setErreur] = useState('');
  const [telechargement, setTelechargement] = useState(false);
  const mesReponses = useMemo(() => resultat.reponses || [], [resultat]);

  async function telecharger() {
    setTelechargement(true);
    setErreur('');
    try {
      await telechargerAttestation(attestation.code, await jetonFrais());
    } catch (e) {
      setErreur(e?.message || 'Le téléchargement n’a pas abouti. Réessaie.');
    } finally {
      setTelechargement(false);
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-2xl space-y-5">
      <section className={`rounded-3xl p-6 sm:p-8 ${reussi ? 'bg-teal-50' : 'bg-paper shadow-soft ring-1 ring-nuit-900/5'}`} aria-live="polite">
        <p className={`text-sm font-bold uppercase tracking-wider ${reussi ? 'text-teal-700' : 'text-ardoise'}`}>{reussi ? 'Examen réussi' : 'Pas encore'}</p>
        <p className="mt-2 font-display text-5xl font-bold text-nuit-900">{score}<span className="text-2xl text-ardoise"> / {total}</span></p>
        <p className="mt-2 text-nuit-800">
          {reussi
            ? `Bravo : tu as validé le niveau ${String(nomNiveau).toLowerCase()} de ${langue.nom.toLowerCase()}.`
            : `Il fallait ${seuil} bonnes réponses. Regarde la correction, revois les mots qui t’ont échappé, puis recommence : chaque examen est un nouveau tirage.`}
        </p>
        {reussi && attestation ? (
          <div className="mt-5 rounded-2xl bg-paper p-4">
            <p className="font-bold text-nuit-900">Ton attestation</p>
            <p className="mt-1 text-sm text-ardoise">
              Code de vérification <strong className="text-nuit-900">{attestation.code}</strong> ·{' '}
              <a href={`/attestations/${attestation.code}`} className="underline underline-offset-2">page de vérification</a>
            </p>
            <button type="button" onClick={telecharger} disabled={telechargement} className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A] disabled:opacity-60">
              {telechargement ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Download className="h-5 w-5" aria-hidden />} Télécharger le PDF
            </button>
            {erreur ? <p role="alert" className="mt-2 text-sm text-brique-600">{erreur}</p> : null}
          </div>
        ) : null}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          {!reussi ? (
            <button type="button" onClick={onRecommencer} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-500 px-5 font-bold text-white shadow-[0_4px_0_#0E6B5A]">
              <RotateCcw className="h-5 w-5" aria-hidden /> Recommencer l’examen
            </button>
          ) : null}
          <Link href="/moi" className="inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 font-bold text-nuit-900 ring-2 ring-nuit-900/15">
            Retour à mon parcours
          </Link>
        </div>
      </section>

      {!reussi && examen ? (
        <section className="rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8" aria-labelledby="t-correction">
          <h2 id="t-correction" className="font-display text-xl font-bold text-nuit-900">La correction</h2>
          <ol className="mt-4 space-y-3">
            {examen.questions.map((q, i) => {
              const tienne = mesReponses[i] ?? -1;
              const juste = tienne === bonnes[i];
              return (
                <li key={q.n ?? i} className={`rounded-2xl p-4 ${juste ? 'bg-teal-50' : 'bg-brique-50'}`}>
                  <p className="flex items-start gap-2 font-semibold text-nuit-900">
                    {juste ? <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-label="Juste" /> : <X className="mt-0.5 h-5 w-5 shrink-0 text-brique-600" aria-label="Faux" />}
                    <span>{i + 1}. {q.invite}</span>
                  </p>
                  <p className="mt-1 pl-7 text-sm text-nuit-800">
                    Ta réponse : <strong>{tienne >= 0 ? q.choix[tienne] : 'pas de réponse'}</strong>
                  </p>
                  {!juste ? (
                    <p className="pl-7 text-sm text-nuit-800">Bonne réponse : <strong>{q.choix[bonnes[i]]}</strong></p>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}
    </div>
  );
}

export default ExamenNiveau;
