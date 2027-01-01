'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, AudioLines, Check, CreditCard, Download, FileText, KeyRound, Languages, LayoutDashboard, ListMusic, Loader2, Mic, Pause, PenLine, Play, RotateCcw, Sparkles, Square, Trash2, UserRound } from 'lucide-react';

import { LecteurProvider, Onde, useLecteur } from '@/components/tts/vitrine/Lecteur';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { PHRASES_GALERIE } from '@/lib/tts/vitrine';
import { TraduireDocument } from '@/components/tts/TraduireDocument';
import { Transcrire } from '@/components/tts/Transcrire';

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

  // Tant qu'une demande attend, on relit l'etat : toutes les 3 secondes, 5 si la machine est
  // eteinte, et rien quand l'onglet est cache (on relit des son retour). React ne remplace que ce
  // qui change : ni rechargement visible, ni saut de defilement.
  const enPreparation = (etat?.generations || []).filter((g) => g.statut === 'EN_ATTENTE' || g.statut === 'EN_COURS').length;
  const enCours = enPreparation > 0 || etat?.voixClonees?.some((v) => v.statut === 'A_VERIFIER' || v.statut === 'EN_COURS');
  const delaiRelecture = etat?.machine === false ? 5000 : 3000;
  useEffect(() => {
    if (!enCours) return undefined;
    const t = setInterval(() => { if (!document.hidden) charger(); }, delaiRelecture);
    const auRetour = () => { if (!document.hidden) charger(); };
    document.addEventListener('visibilitychange', auRetour);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', auRetour); };
  }, [enCours, delaiRelecture, charger]);

  // Le titre de l'onglet compte les voix en preparation : « (2) Studio… ».
  const titreOrigine = useRef(null);
  useEffect(() => {
    if (titreOrigine.current === null) titreOrigine.current = document.title.replace(/^\(\d+\) /, '');
    document.title = enPreparation ? `(${enPreparation}) ${titreOrigine.current}` : titreOrigine.current;
  }, [enPreparation]);
  useEffect(() => () => { if (titreOrigine.current !== null) document.title = titreOrigine.current; }, []);

  if (loading) return <Attente />;
  if (!user) {
    return (
      <Carte titre="Commencez gratuitement">
        <p>Créez votre compte Lobinayo : 2 000 caractères vous sont offerts, environ deux minutes de voix, sans engagement. Le même compte sert à Toloba, à Learning et à Lobinayo.</p>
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
    <LecteurProvider>
      <Tableau etat={etat} offres={offres} jetonFrais={jetonFrais} charger={charger} enPreparation={enPreparation} />
    </LecteurProvider>
  );
}

/**
 * Lucas, 01/01/2027 : « que ça soit vraiment comme un dashboard, avec la sidebar, les
 * statistiques ». Une barre laterale (en haut, defilante, sur telephone), une vue d'ensemble
 * chiffree, et une section a la fois. Toutes les sections restent montees (cachees) : passer de
 * l'une a l'autre ne perd ni le texte en cours ni un enregistrement. L'adresse garde la section
 * (#voix, #formules…) : un lien ou le bouton Retour y ramenent.
 */
const SECTIONS = [
  ['apercu', 'Vue d’ensemble', LayoutDashboard],
  ['creer', 'Créer une voix', Mic],
  ['voix', 'Mes voix', ListMusic],
  ['document', 'Traduire un document', FileText],
  ['transcrire', 'Transcrire', AudioLines],
  ['ma-voix', 'Ma voix clonée', UserRound],
  ['formules', 'Formules et paiement', CreditCard],
  ['api', 'Accès API', KeyRound],
];
const ALIAS_SECTIONS = { 'formules-tts': 'formules', 'titre-historique': 'voix' };
const sectionDe = (hash) => {
  const h = String(hash || '').replace(/^#/, '');
  const v = ALIAS_SECTIONS[h] || h;
  return SECTIONS.some(([k]) => k === v) ? v : null;
};

function Tableau({ etat, offres, jetonFrais, charger, enPreparation }) {
  const [vue, setVue] = useState('apercu');
  const haut = useRef(null);
  const sections = SECTIONS.filter(([k]) => k !== 'api' || etat.compte.api);
  const clones = etat.voixClonees || [];
  const clonesEnCours = clones.filter((v) => v.statut === 'A_VERIFIER' || v.statut === 'EN_COURS').length;
  const badges = { voix: enPreparation, 'ma-voix': clonesEnCours };

  useEffect(() => {
    const lire = () => {
      const v = sectionDe(window.location.hash);
      if (!v) return;
      setVue(v);
      const h = haut.current;
      if (h && h.getBoundingClientRect().top < 0) h.scrollIntoView({ behavior: reduitMouvement() ? 'auto' : 'smooth', block: 'start' });
    };
    lire();
    window.addEventListener('hashchange', lire);
    return () => window.removeEventListener('hashchange', lire);
  }, []);
  const aller = (v) => {
    if (window.location.hash === `#${v}`) window.dispatchEvent(new HashChangeEvent('hashchange'));
    else window.location.hash = v;
  };

  const lien = (k, nom, Icone, mobile) => {
    const actif = vue === k;
    const n = badges[k] || 0;
    return (
      <a key={k} href={`#${k}`} aria-current={actif ? 'page' : undefined}
        className={`${mobile ? 'shrink-0 rounded-full px-4 py-2 text-sm' : 'w-full rounded-2xl px-3 py-2.5'} flex items-center gap-3 font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none ${actif ? 'bg-nuit-900 text-creme' : 'text-nuit-800 hover:bg-nuit-50'}`}>
        <Icone className={`h-5 w-5 shrink-0 ${actif ? 'text-or-300' : 'text-nuit-500'}`} aria-hidden />
        <span className={mobile ? '' : 'flex-1'}>{nom}</span>
        {n > 0 && <span className={`rounded-full px-2 py-0.5 text-xs ${actif ? 'bg-or-300 text-nuit-900' : 'bg-brique-50 text-brique-600'}`} aria-label={`${n} en cours`}>{n}</span>}
      </a>
    );
  };
  const panneau = (k, contenu) => <div key={k} id={`panneau-studio-${k}`} hidden={vue !== k} className="space-y-8">{contenu}</div>;

  return (
    <div ref={haut} className="scroll-mt-24 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8">
      <nav aria-label="Sections du studio" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden">
        {sections.map(([k, nom, I]) => lien(k, nom, I, true))}
      </nav>
      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-4">
          <nav aria-label="Sections du studio" className="space-y-1 rounded-[1.75rem] bg-paper p-3 shadow-soft ring-1 ring-nuit-900/5">
            {sections.map(([k, nom, I]) => lien(k, nom, I, false))}
          </nav>
          {vue !== 'apercu' && <SoldeMini compte={etat.compte} machine={etat.machine !== false} demarrage={etat.machine === false && !!etat.veilleur} />}
        </div>
      </aside>
      <div className="min-w-0">
        {etat.compte.verificationRequise && !etat.compte.emailVerifie && !etat.compte.formule && etat.compte.essaiRestant > 0 && <ConfirmerAdresse jetonFrais={jetonFrais} />}
        {etat.machine === false && !etat.veilleur && (
          <p role="status" className="mb-6 rounded-2xl bg-or-50 p-4 text-sm leading-relaxed text-nuit-800">
            La machine qui fabrique les voix est à l’arrêt pour le moment. Vos demandes attendent dans la file et partiront dès son retour ; les achats sont suspendus d’ici là.
          </p>
        )}
        {panneau('apercu', <Apercu etat={etat} aller={aller} clones={clones} jetonFrais={jetonFrais} charger={charger} />)}
        {panneau('creer', <Generer jetonFrais={jetonFrais} compte={etat.compte} clones={clones} apres={charger} />)}
        {panneau('voix', etat.generations.length
          ? <Historique generations={etat.generations} clones={clones} jetonFrais={jetonFrais} machine={etat.machine !== false} demarrage={etat.machine === false && !!etat.veilleur} apres={charger} />
          : <Vide titre="Vos voix" texte="Vous n’avez encore rien fait dire. Écrivez un message, choisissez une voix : elle apparaîtra ici, prête à écouter et à télécharger." action="Créer ma première voix" onAction={() => aller('creer')} />)}
        {panneau('document', <TraduireDocument jetonFrais={jetonFrais} compte={etat.compte} apres={charger} />)}
        {panneau('transcrire', <Transcrire jetonFrais={jetonFrais} compte={etat.compte} apres={charger} />)}
        {panneau('ma-voix', <MaVoix clones={clones} max={etat.compte.clonesMax ?? 0} jetonFrais={jetonFrais} apres={charger} />)}
        {panneau('formules', <Formules offres={offres} compte={etat.compte} jetonFrais={jetonFrais} apres={charger} />)}
        {etat.compte.api && panneau('api', <div className="space-y-6"><CleApi compte={etat.compte} jetonFrais={jetonFrais} apres={charger} /><Webhook jetonFrais={jetonFrais} /></div>)}
      </div>
    </div>
  );
}

function SoldeMini({ compte, machine, demarrage }) {
  const paye = !!compte.formule;
  const n = paye ? compte.disponible : compte.essaiRestant ?? 0;
  return (
    <div className="rounded-[1.75rem] bg-nuit-900 p-5 text-creme">
      <p className="text-xs font-bold uppercase tracking-wider text-or-300">{paye ? `Formule ${compte.formule === 'pro' ? 'Pro' : 'Créateur'}` : 'Essai gratuit'}</p>
      <p className="mt-1 font-display text-2xl font-bold">{nombre(n)}</p>
      <p className="text-sm text-creme/80">caractères, environ {nombre(Math.max(0, Math.round(n / 1000)))} min</p>
      {paye && compte.periodeFin && <p className="mt-1 text-xs text-creme/70">Jusqu’au {new Date(compte.periodeFin).toLocaleDateString('fr-FR')}</p>}
      <a href="#formules" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-or-200 hover:underline">Recharger <ArrowRight className="h-4 w-4" aria-hidden /></a>
      <p className="mt-4 flex items-center gap-2 border-t border-creme/15 pt-3 text-xs text-creme/80">
        <span className={`h-2 w-2 rounded-full ${machine ? 'bg-teal-300' : demarrage ? 'bg-or-300' : 'bg-brique-300'}`} aria-hidden />
        {machine ? 'Machine des voix en marche' : demarrage ? 'La machine démarre' : 'Machine des voix à l’arrêt'}
      </p>
    </div>
  );
}

function Vide({ titre, texte, action, onAction }) {
  return (
    <section className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8">
      <h2 className="font-display text-2xl font-bold text-nuit-900">{titre}</h2>
      <p className="mt-2 max-w-prose text-nuit-700">{texte}</p>
      <button type="button" onClick={onAction} className={`${bouton} mt-5 bg-nuit-900 text-creme hover:bg-nuit-800`}>{action}</button>
    </section>
  );
}

const nomLangueCourt = (l) => LANGUES.find(([v]) => v === l)?.[1] || l;
function minutes(s) {
  const n = Math.round(Number(s) || 0);
  if (n < 60) return `${n} s`;
  const m = Math.floor(n / 60);
  const r = n % 60;
  return r && m < 10 ? `${m} min ${r} s` : `${m} min`;
}
const jourCourt = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

function Tuile({ titre, valeur, detail, Icone }) {
  return (
    <div className="rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5 sm:p-5">
      <p className="flex items-center gap-2 text-sm font-bold text-ardoise"><Icone className="h-4 w-4 text-teal-600" aria-hidden /> {titre}</p>
      <p className="mt-2 font-display text-2xl font-bold text-nuit-900 sm:text-3xl">{valeur}</p>
      {detail && <p className="mt-1 text-sm text-ardoise">{detail}</p>}
    </div>
  );
}

function Apercu({ etat, aller, clones, jetonFrais, charger }) {
  const st = etat.stats;
  const recentes = etat.generations.slice(0, 4);
  const sur30 = st ? st.jours.reduce((n, j) => n + j.voix, 0) : 0;
  return (
    <>
      <div>
        <h2 className="font-display text-2xl font-bold text-nuit-900">Vue d’ensemble</h2>
        <p className="mt-1 text-nuit-700">Votre solde, ce que vous avez produit, et vos dernières voix.</p>
      </div>
      <Solde compte={etat.compte} />
      {st && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <Tuile titre="Voix fabriquées" valeur={nombre(st.voix)} detail={st.enPreparation ? `${st.enPreparation} en préparation` : st.echecs ? `${st.echecs} échec${st.echecs > 1 ? 's' : ''}, caractères rendus` : 'depuis le début'} Icone={ListMusic} />
          <Tuile titre="Durée de voix" valeur={minutes(st.secondes)} detail="écoutable et téléchargeable" Icone={Play} />
          <Tuile titre="Caractères dits" valeur={nombre(st.caracteres)} detail={`dans ${st.parLangue.length} langue${st.parLangue.length > 1 ? 's' : ''}`} Icone={PenLine} />
          <Tuile titre="Transcriptions" valeur={nombre(st.transcriptions)} detail={st.secondesTranscrites ? `${minutes(st.secondesTranscrites)} d’audio` : 'de la voix au texte'} Icone={AudioLines} />
        </div>
      )}
      {st && (
        <div className="grid gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="titre-30-jours">
            <h3 id="titre-30-jours" className="font-display text-lg font-bold text-nuit-900">Vos voix sur 30 jours</h3>
            <p className="text-sm text-ardoise">{sur30 ? `${nombre(sur30)} voix ce mois-ci` : 'Aucune voix ces 30 derniers jours'}</p>
            <BarresJours jours={st.jours} />
          </section>
          <section className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="titre-par-langue">
            <h3 id="titre-par-langue" className="font-display text-lg font-bold text-nuit-900">Par langue</h3>
            <p className="text-sm text-ardoise">Voix prêtes, depuis le début</p>
            <ParLangue langues={st.parLangue} />
          </section>
        </div>
      )}
      <section className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="titre-recentes">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="titre-recentes" className="font-display text-lg font-bold text-nuit-900">Dernières voix</h3>
          {recentes.length > 0 && <a href="#voix" className="inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:underline">Toutes vos voix <ArrowRight className="h-4 w-4" aria-hidden /></a>}
        </div>
        {recentes.length ? (
          <ul className="mt-4 space-y-3">
            {recentes.map((g) => <li key={g.id}><Ligne g={g} clones={clones} jetonFrais={jetonFrais} machine={etat.machine !== false} demarrage={etat.machine === false && !!etat.veilleur} apres={charger} compact /></li>)}
          </ul>
        ) : <p className="mt-2 text-nuit-700">Vos voix apparaîtront ici.</p>}
      </section>
      <div className="grid gap-3 sm:grid-cols-3">
        {[['creer', 'Créer une voix', 'Écrire ou traduire, puis faire dire', Mic], ['document', 'Traduire un document', 'Un fichier entier, dans une langue', FileText], ['transcrire', 'Transcrire', 'Un enregistrement devient du texte', AudioLines]].map(([k, t, d, I]) => (
          <button key={k} type="button" onClick={() => aller(k)} className="flex items-start gap-3 rounded-3xl bg-teal-50 p-5 text-left transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none">
            <I className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden />
            <span><span className="block font-bold text-nuit-900">{t}</span><span className="block text-sm text-nuit-700">{d}</span></span>
          </button>
        ))}
      </div>
    </>
  );
}

/** Une serie, une teinte : des barres fines, un survol qui dit le jour, et les chiffres en tableau. */
function BarresJours({ jours }) {
  const [vise, setVise] = useState(null);
  const max = Math.max(...jours.map((j) => j.voix), 0);
  const pas = max <= 4 ? 1 : max <= 10 ? 2 : max <= 25 ? 5 : Math.ceil(max / 40) * 10;
  const haut = Math.max(pas * Math.ceil(max / pas), pas * 2);
  const graduations = [0, haut / 2, haut];
  const j = vise === null ? null : jours[vise];
  return (
    <figure className="mt-4">
      <div className="flex gap-2">
        <div className="relative h-44 w-6 shrink-0 text-right text-xs text-ardoise" aria-hidden>
          {graduations.map((g) => <span key={g} className="absolute right-0 -translate-y-1/2" style={{ top: `${100 - (g / haut) * 100}%` }}>{Number.isInteger(g) ? g : ''}</span>)}
        </div>
        <div className="relative h-44 flex-1" onMouseLeave={() => setVise(null)}>
          {graduations.map((g) => <div key={g} className="absolute inset-x-0 border-t border-nuit-900/10" style={{ top: `${100 - (g / haut) * 100}%` }} aria-hidden />)}
          <div className="absolute inset-0 flex items-end gap-[2px]">
            {jours.map((d, k) => (
              <div key={d.jour} tabIndex={0} role="img" aria-label={`${jourCourt(d.jour)} : ${d.voix} voix${d.secondes ? `, ${minutes(d.secondes)}` : ''}`}
                onMouseEnter={() => setVise(k)} onFocus={() => setVise(k)} onBlur={() => setVise(null)}
                className="group flex h-full flex-1 items-end focus-visible:outline-none">
                <div className={`w-full rounded-t-[4px] ${vise === k ? 'bg-teal-800' : 'bg-teal-600'} group-focus-visible:ring-2 group-focus-visible:ring-or-300`} style={{ height: d.voix ? `${(d.voix / haut) * 100}%` : 0 }} />
              </div>
            ))}
          </div>
          {j && (
            <div className="pointer-events-none absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-xl bg-nuit-900 px-3 py-2 text-xs text-creme shadow-card" style={{ left: `${((vise + 0.5) / jours.length) * 100}%`, transform: `translate(${vise > jours.length * 0.7 ? '-100%' : vise < jours.length * 0.3 ? '0' : '-50%'}, -100%)` }}>
              <span className="font-bold">{jourCourt(j.jour)}</span> · {j.voix} voix{j.secondes ? ` · ${minutes(j.secondes)}` : ''}
            </div>
          )}
        </div>
      </div>
      <div className="ml-8 mt-2 flex justify-between text-xs text-ardoise" aria-hidden>
        <span>{jourCourt(jours[0].jour)}</span><span>{jourCourt(jours[Math.floor(jours.length / 2)].jour)}</span><span>Aujourd’hui</span>
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-bold text-teal-700">Voir les chiffres</summary>
        <table className="mt-2 w-full text-left">
          <thead><tr className="text-ardoise"><th className="py-1 font-bold">Jour</th><th className="py-1 text-right font-bold">Voix</th><th className="py-1 text-right font-bold">Durée</th></tr></thead>
          <tbody>{jours.filter((d) => d.voix).reverse().map((d) => <tr key={d.jour} className="border-t border-nuit-900/10"><td className="py-1">{jourCourt(d.jour)}</td><td className="py-1 text-right">{d.voix}</td><td className="py-1 text-right">{minutes(d.secondes)}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

function ParLangue({ langues }) {
  if (!langues.length) return <p className="mt-4 text-nuit-700">Rien encore.</p>;
  const max = Math.max(...langues.map((l) => l.voix));
  return (
    <ul className="mt-4 space-y-4">
      {langues.map((l) => (
        <li key={l.langue}>
          <div className="flex items-baseline justify-between gap-2 text-sm">
            <span className="font-bold text-nuit-900">{nomLangueCourt(l.langue)}</span>
            <span className="text-ardoise">{nombre(l.voix)} voix · {minutes(l.secondes)}</span>
          </div>
          <div className="mt-1 h-2.5 rounded-full bg-nuit-50" aria-hidden>
            <div className="h-full rounded-full bg-teal-600" style={{ width: `${Math.max(3, (l.voix / max) * 100)}%` }} />
          </div>
        </li>
      ))}
    </ul>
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
              ? <>Environ {nombre(Math.max(1, Math.round((compte.essaiRestant ?? 0) / 1000)))} min de voix, à utiliser comme vous voulez. Pour l’usage commercial, le clonage et plus de minutes, <a href="#formules" className="font-bold text-or-200 underline">choisissez une formule</a>.</>
              : <>Votre essai est terminé. Pour continuer, <a href="#formules" className="font-bold text-or-200 underline">choisissez une formule</a> : à partir de 10 $ pour 30 jours.</>}
          </p>
        </>
      )}
    </section>
  );
}

// La personne decrit sa situation, on lui propose un texte a dire dans la langue
// choisie. Elle le relit et le corrige dans le champ Texte, puis lance la voix.
/**
 * Lucas, 01/01/2027 : « quand la personne corrige le texte, on doit récupérer ces corrections
 * afin de nous améliorer ». Au moment de faire dire un texte que Toloba avait propose (traduction
 * ou redaction) puis que l'utilisateur a corrige, on envoie le francais de depart, la proposition
 * et le texte final. Rien ne bloque si l'envoi echoue.
 */
function envoyerAmelioration(jetonFrais, corps) {
  if (!corps?.machine || !corps.corrige || corps.machine.trim() === corps.corrige.trim() || !corps.texte?.trim()) return;
  jetonFrais().then((token) => api('/tts/ameliorations', { method: 'POST', token, body: corps })).catch(() => {});
}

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
      auTexte(r.texte, r);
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

// =====================================================================
//  Choisir un personnage en l'écoutant
// =====================================================================

// L'extrait de chaque personnage, dans chaque langue (public/tts/voix). Le
// lecteur partage ajoute ?v=VERSION_SONS et ne telecharge rien avant le clic.
const extrait = (langue, voix) => `/tts/voix/${langue}/${voix}.mp3`;
const nomLangue = (l) => LANGUES.find(([v]) => v === l)?.[1] ?? l;
const enLangue = (l) => `en ${nomLangue(l).toLowerCase()}`;
const nomVoix = (v, clones) => (v.startsWith('clone:')
  ? (clones.find((c) => `clone:${c.id}` === v)?.nom ?? 'Voix clonée')
  : (VOIX.find(([k]) => k === v)?.[1] ?? v));
const CODES_LANGUE = { lingala: 'ln', kiswahili: 'sw', kikongo: 'kg', tshiluba: 'lua', francais: 'fr' };

function Ecouter({ src, libelle, clair = false }) {
  const l = useLecteur();
  const actif = l?.courant === src && l?.joue;
  const attend = l?.courant === src && l?.charge;
  return (
    <button type="button" onClick={() => l?.basculer(src)} aria-label={`${actif ? 'Arrêter' : 'Écouter'} ${libelle}`} aria-busy={attend || undefined}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none ${clair ? 'bg-creme text-nuit-900 hover:bg-or-100' : 'bg-nuit-900 text-creme hover:bg-nuit-800'}`}>
      {attend ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />
        : actif ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4 translate-x-[1px]" aria-hidden />}
    </button>
  );
}

function CarteVoix({ valeur, nom, langue, choisi, onChoisir, sous, fond = 'bg-creme' }) {
  const l = useLecteur();
  const src = langue ? extrait(langue, valeur) : null;
  const parle = src && l?.courant === src && l?.joue && !l?.charge;
  return (
    <li className={`flex items-center gap-2 rounded-2xl p-2 transition motion-reduce:transition-none ${choisi ? 'bg-nuit-900 text-creme' : `${fond} text-nuit-900`}`}>
      {src ? <Ecouter src={src} libelle={`${nom} ${enLangue(langue)}`} clair={choisi} />
        : <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${choisi ? 'bg-creme/15' : 'bg-or-50'}`}><Mic className="h-4 w-4" aria-hidden /></span>}
      <button type="button" aria-pressed={choisi} onClick={() => onChoisir(valeur)}
        className={`flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-2 rounded-xl px-2 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 ${choisi ? '' : 'hover:bg-or-50'}`}>
        <span className="min-w-0">
          <span className="block truncate font-bold">{nom}</span>
          {sous && <span className="block text-xs opacity-80">{sous}</span>}
        </span>
        {parle ? <Onde clair={choisi} src={src} />
          : choisi ? <Check className="h-5 w-5 shrink-0 text-or-300" aria-hidden />
            : <span aria-hidden className="shrink-0 text-xs font-bold text-ardoise">Choisir</span>}
      </button>
    </li>
  );
}

/**
 * Les personnages, groupes par usage. Chaque carte fait entendre l'extrait du
 * personnage dans la langue donnee ; les voix clonees du compte se choisissent
 * aussi, sans extrait. replie : on ne montre que le personnage choisi, avec un
 * bouton pour ouvrir la liste (cartes de traduction).
 */
function ChoixVoix({ langue, valeur, onChange, clones, titre = 'Personnage', replie = false, fond = 'bg-creme' }) {
  const [ouvert, setOuvert] = useState(!replie);
  const l = useLecteur();
  const prets = clones.filter((c) => c.statut === 'PRETE');
  const precedente = useRef(langue);
  // Changer de langue coupe l'extrait en cours : il etait dans l'ancienne langue.
  useEffect(() => {
    if (precedente.current !== langue) l?.arreter?.();
    precedente.current = langue;
  }, [langue, l]);

  const choisir = (v) => { onChange(v); if (replie) setOuvert(false); };
  const clone = valeur.startsWith('clone:');

  if (replie && !ouvert) {
    return (
      <div>
        <p className="text-sm font-bold text-nuit-900">{titre}</p>
        <div className="mt-1 flex flex-wrap items-center gap-3 rounded-2xl bg-paper p-2">
          {!clone ? <Ecouter src={extrait(langue, valeur)} libelle={`${nomVoix(valeur, clones)} ${enLangue(langue)}`} />
            : <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-or-50"><Mic className="h-4 w-4" aria-hidden /></span>}
          <span className="min-w-0 flex-1 font-bold text-nuit-900">{nomVoix(valeur, clones)}</span>
          <button type="button" aria-expanded={false} onClick={() => setOuvert(true)} className="min-h-[44px] rounded-xl px-3 text-sm font-bold text-nuit-800 underline underline-offset-4 hover:bg-or-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
            Changer de personnage
          </button>
        </div>
      </div>
    );
  }

  return (
    <fieldset>
      <legend className="text-sm font-bold text-nuit-900">{titre}</legend>
      {PHRASES_GALERIE[langue] && (
        <p className="mt-1 text-xs text-nuit-700">Chaque extrait lit, {enLangue(langue)} : <span className="italic">{PHRASES_GALERIE[langue].join(' ')}</span></p>
      )}
      {prets.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-bold uppercase tracking-wider text-ardoise">Mes voix</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {prets.map((c) => (
              <CarteVoix key={c.id} valeur={`clone:${c.id}`} nom={c.nom} sous="Votre voix, sans extrait" fond={fond} choisi={valeur === `clone:${c.id}`} onChoisir={choisir} />
            ))}
          </ul>
        </div>
      )}
      {GROUPES_VOIX.map(([g, liste]) => (
        <div key={g} className="mt-3">
          <p className="text-xs font-bold uppercase tracking-wider text-ardoise">{g}</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {liste.map(([v, nom]) => (
              <CarteVoix key={v} valeur={v} nom={nom} langue={langue} fond={fond} choisi={valeur === v} onChoisir={choisir} />
            ))}
          </ul>
        </div>
      ))}
      {replie && (
        <button type="button" aria-expanded onClick={() => setOuvert(false)} className="mt-3 min-h-[44px] rounded-xl px-3 text-sm font-bold text-nuit-800 underline underline-offset-4 hover:bg-or-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
          Refermer la liste
        </button>
      )}
    </fieldset>
  );
}

// =====================================================================
//  Les tons selon le sens (lingala)
// =====================================================================
//
// En lingala, un meme mot ecrit se dit selon son sens (« moto » : moto = la
// personne, la tete ; mɔ̌tɔ = le feu). L'API repere ces mots et propose une
// forme ; la personne la verifie ici, et la machine dit exactement la version
// retenue (texteVoix). Le texte affiche ne change pas. Si l'analyse echoue, on
// n'affiche rien et la machine choisit seule, comme avant.

const LANGUES_TONS = ['lingala'];
const DELAI_TONS_MS = 800;
// Le texte tel que l'API le lit (trim + NFC) : debut et fin s'y rapportent.
const texteTons = (t) => String(t ?? '').trim().normalize('NFC');
// Le sens en clair, court : les deux premieres acceptions du dictionnaire.
const sensCourt = (s) => {
  const t = String(s || '').split(';').map((x) => x.trim()).filter(Boolean).slice(0, 2).join(', ');
  return t.length > 60 ? `${t.slice(0, 57).trimEnd()}…` : t;
};

/** Demande les mots ambigus a l'API. Rend { texte, mots, choix } ou null (erreur, ou rien a dire). */
async function demanderTons(jetonFrais, langue, texte, sens) {
  const t = texteTons(texte);
  if (!LANGUES_TONS.includes(langue) || [...t].length < 2) return null;
  try {
    const r = await api('/tts/tons', { method: 'POST', token: await jetonFrais(), body: { langue, texte: t, ...(sens && sens.trim() ? { sens: sens.trim().slice(0, 2000) } : {}) } });
    const mots = Array.isArray(r?.data?.mots) ? r.data.mots : [];
    return { texte: t, mots, choix: mots.map((m) => m.retenu), perso: mots.map(() => false) };
  } catch {
    return null;
  }
}

// Une occurrence se reconnait a son mot et a son rang parmi les memes mots :
// un choix fait a la main survit a une nouvelle analyse du texte retouche.
function clesTons(mots) {
  const vus = {};
  return mots.map((m) => {
    const k = String(m.mot).toLowerCase();
    vus[k] = (vus[k] || 0) + 1;
    return `${k}#${vus[k]}`;
  });
}
function garderChoix(nouvelle, ancienne) {
  if (!nouvelle || !ancienne?.mots?.length) return nouvelle;
  const avant = {};
  clesTons(ancienne.mots).forEach((k, i) => { if (ancienne.perso[i]) avant[k] = ancienne.choix[i]; });
  const cles = clesTons(nouvelle.mots);
  return {
    ...nouvelle,
    choix: nouvelle.choix.map((c, i) => (cles[i] in avant && avant[cles[i]] < nouvelle.mots[i].choix.length ? avant[cles[i]] : c)),
    perso: nouvelle.perso.map((p, i) => p || cles[i] in avant),
  };
}

/** Le texte a dire, avec la forme choisie de chaque mot ambigu ; null si rien ne change. */
function texteVoixDe(a) {
  if (!a?.mots?.length) return null;
  let sortie = '';
  let curseur = 0;
  let change = false;
  a.mots.forEach((m, i) => {
    const c = m.choix[a.choix[i]];
    sortie += a.texte.slice(curseur, m.debut);
    if (c) {
      const f = c.forme;
      sortie += m.mot[0] === m.mot[0].toUpperCase() && m.mot[0] !== m.mot[0].toLowerCase() ? f[0].toUpperCase() + f.slice(1) : f;
      change = true;
    } else sortie += m.mot;
    curseur = m.fin;
  });
  sortie += a.texte.slice(curseur);
  return change ? sortie : null;
}

/**
 * Juste avant d'envoyer : le texte a dire pour la machine. Si le texte a change
 * depuis la derniere analyse, on la refait (sinon le serveur refuserait).
 * Rend { analyse, texteVoix }.
 */
async function assurerTons(jetonFrais, langue, texte, sens, analyse) {
  if (!LANGUES_TONS.includes(langue)) return { analyse: null, texteVoix: null };
  if (analyse && analyse.texte === texteTons(texte)) return { analyse, texteVoix: texteVoixDe(analyse) };
  const a = garderChoix(await demanderTons(jetonFrais, langue, texte, sens), analyse);
  return { analyse: a, texteVoix: texteVoixDe(a) };
}

/**
 * Le bloc « Prononciation », sous le texte. Analyse 800 ms apres la derniere
 * frappe, ou tout de suite quand le texte arrive d'un coup (une traduction).
 * L'analyse est gardee par le parent (analyse / onAnalyse) : c'est lui qui
 * construit texteVoix au moment de generer.
 */
function Prononciation({ langue, texte, sens, jetonFrais, analyse, onAnalyse, fond = 'bg-creme' }) {
  const suivi = useRef({ onAnalyse, analyse, jetonFrais, precedent: '', tour: 0 });
  suivi.current.onAnalyse = onAnalyse;
  suivi.current.analyse = analyse;
  suivi.current.jetonFrais = jetonFrais;

  useEffect(() => {
    const s = suivi.current;
    const vide = !texteTons(s.precedent);
    s.precedent = texte;
    const tour = ++s.tour;
    if (!LANGUES_TONS.includes(langue) || [...texteTons(texte)].length < 2) {
      if (s.analyse) s.onAnalyse(null);
      return undefined;
    }
    if (s.analyse && s.analyse.texte === texteTons(texte)) return undefined;
    const minuteur = setTimeout(async () => {
      const a = await demanderTons(s.jetonFrais, langue, texte, sens);
      // Une reponse arrivee apres une nouvelle frappe est perimee.
      if (tour === s.tour) s.onAnalyse(garderChoix(a, s.analyse));
    }, vide ? 0 : DELAI_TONS_MS);
    return () => clearTimeout(minuteur);
  }, [langue, texte, sens]);

  if (!LANGUES_TONS.includes(langue) || !analyse?.mots?.length) return null;
  const perime = analyse.texte !== texteTons(texte);
  const choisir = (i, j) => onAnalyse({
    ...analyse,
    choix: analyse.choix.map((c, k) => (k === i ? j : c)),
    perso: analyse.perso.map((p, k) => (k === i ? true : p)),
  });

  return (
    <div className={`rounded-2xl p-4 ${fond} ${perime ? 'opacity-70' : ''}`} aria-busy={perime || undefined}>
      <p className="text-sm font-bold text-nuit-900">Prononciation</p>
      <p className="mt-1 text-sm text-nuit-700">En lingala, certains mots changent de ton selon leur sens. Vérifiez le sens retenu : la voix le prononcera ainsi.</p>
      <ul className="mt-3 space-y-3">
        {analyse.mots.map((m, i) => {
          const j = analyse.choix[i];
          const retenu = m.choix[j];
          // Un peu de la phrase autour du mot, coupe aux espaces : on voit de quelle occurrence il s'agit.
          const avant = m.debut > 24 ? analyse.texte.slice(m.debut - 24, m.debut).replace(/^\S*\s/, '') : analyse.texte.slice(0, m.debut);
          const apres = m.fin + 24 < analyse.texte.length ? analyse.texte.slice(m.fin, m.fin + 24).replace(/\s\S*$/, '') : analyse.texte.slice(m.fin);
          return (
            <li key={`${m.debut}-${m.mot}`} className="text-sm">
              <p className="text-nuit-900">
                <span lang="ln" className="font-bold">{m.mot}</span>
                {retenu ? <> : se dit comme dans « {sensCourt(retenu.sens)} »</>
                  : <span className="font-bold text-brique-600"> : choisissez le sens pour la bonne prononciation.</span>}
              </p>
              <p lang="ln" className="text-xs italic text-nuit-700">{m.debut > 24 ? '…' : ''}{avant}<span className="font-bold not-italic">{m.mot}</span>{apres}{m.fin + 24 < analyse.texte.length ? '…' : ''}</p>
              <div role="group" aria-label={`Sens de « ${m.mot} »`} className="mt-2 flex flex-wrap gap-2">
                {m.choix.map((c, k) => (
                  <button key={c.forme} type="button" aria-pressed={j === k} onClick={() => choisir(i, k)}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-left text-sm transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none ${j === k ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-900 ring-1 ring-nuit-900/10 hover:bg-or-50'}`}>
                    <span className="font-bold">{sensCourt(c.sens)}</span>
                    <span lang="ln" className={`text-xs ${j === k ? 'text-or-200' : 'text-ardoise'}`}>{c.forme}</span>
                  </button>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const corpsGeneration = ({ langue, voix, emotion, texte, texteVoix }) => ({
  ...(voix.startsWith('clone:') ? { langue, voix: 'clone', voixCloneeId: voix.slice(6), emotion, texte } : { langue, voix, emotion, texte }),
  // La version a dire, avec les tons choisis (lingala) ; absente, la machine choisit seule.
  ...(texteVoix ? { texteVoix } : {}),
});

// =====================================================================
//  Écrire un message : dans la langue, ou en français puis traduire
// =====================================================================

function Generer({ jetonFrais, compte, clones, apres }) {
  const [mode, setMode] = useState('direct');
  const onglets = [['direct', 'Écrire dans la langue'], ['traduire', 'Écrire en français et traduire']];
  return (
    <section aria-labelledby="titre-generer">
      <h2 id="titre-generer" className="font-display text-2xl font-bold text-nuit-900">Écrire un message</h2>
      <div role="tablist" aria-label="Façon d’écrire le message" className="mt-4 flex flex-wrap gap-2">
        {onglets.map(([v, l]) => (
          <button key={v} type="button" role="tab" id={`onglet-${v}`} aria-controls={`panneau-${v}`} aria-selected={mode === v} onClick={() => setMode(v)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none ${mode === v ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-sable/60'}`}>
            {v === 'traduire' ? <Languages className="h-4 w-4" aria-hidden /> : <PenLine className="h-4 w-4" aria-hidden />}{l}
          </button>
        ))}
      </div>
      {/* Les deux panneaux restent montes : changer d'onglet ne perd pas le texte. */}
      <div role="tabpanel" id="panneau-direct" aria-labelledby="onglet-direct" hidden={mode !== 'direct'}>
        <EcrireDirect jetonFrais={jetonFrais} compte={compte} clones={clones} apres={apres} />
      </div>
      <div role="tabpanel" id="panneau-traduire" aria-labelledby="onglet-traduire" hidden={mode !== 'traduire'}>
        <EcrireTraduire jetonFrais={jetonFrais} compte={compte} clones={clones} apres={apres} />
      </div>
    </section>
  );
}

/**
 * La correction avant de traduire ou de faire parler (Lucas, 31/12/2026) : une faute
 * embrouille le traducteur et la voix. Rend { texte, corrections } ou null : le
 * correcteur ne bloque jamais, en cas d'echec on continue avec le texte tel quel.
 */
async function verifierOrthographe(jetonFrais, langue, texte) {
  try {
    const r = await api('/tts/corriger', { method: 'POST', token: await jetonFrais(), body: { langue, texte: texte.trim() } });
    const d = r?.data;
    return d?.corrections?.length ? d : null;
  } catch {
    return null;
  }
}

/** Le texte corrige, mots changes soulignes ; la personne verifie, puis lance. */
function Correction({ c, action, onUtiliser, onGarder, occupe }) {
  const morceaux = [];
  let pos = 0;
  c.corrections.forEach((x, i) => {
    if (x.debut > pos) morceaux.push(c.texte.slice(pos, x.debut));
    morceaux.push(
      <span key={i} title={`Avant : ${x.avant || '(rien)'}`} className="font-bold text-teal-900 underline decoration-teal-600 decoration-2 underline-offset-4">
        {c.texte.slice(x.debut, x.fin)}<span className="sr-only"> (corrigé, avant : {x.avant || 'rien'})</span>
      </span>,
    );
    pos = x.fin;
  });
  morceaux.push(c.texte.slice(pos));
  const n = c.corrections.length;
  return (
    <div role="region" aria-label="Correction proposée" className="rounded-2xl bg-teal-50 p-4" tabIndex={-1} id="correction-proposee">
      <p className="text-sm font-bold text-nuit-900">
        {n > 1 ? `${n} corrections proposées` : 'Une correction proposée'} : vérifiez le texte, les mots soulignés ont changé.
      </p>
      <p className="mt-2 whitespace-pre-wrap rounded-xl bg-paper p-3 leading-relaxed text-nuit-900">{morceaux}</p>
      <ul className="mt-2 flex flex-wrap gap-2 text-sm text-nuit-800">
        {c.corrections.map((x, i) => (
          <li key={i} className="rounded-full bg-paper px-3 py-1"><span className="line-through decoration-nuit-500">{x.avant || '(rien)'}</span> → <span className="font-bold">{x.apres}</span></li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={onUtiliser} disabled={occupe} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>
          <Check className="h-5 w-5" aria-hidden /> Corriger et {action}
        </button>
        <button type="button" onClick={onGarder} disabled={occupe} className={`${bouton} bg-paper text-nuit-900 ring-1 ring-nuit-900/10 hover:bg-or-50`}>
          Garder mon texte et {action}
        </button>
      </div>
    </div>
  );
}

const montrerCorrection = () => setTimeout(() => {
  const el = document.getElementById('correction-proposee');
  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el?.focus({ preventScroll: true });
}, 50);

function EcrireDirect({ jetonFrais, compte, clones, apres }) {
  const [langue, setLangue] = useState('lingala');
  const [voix, setVoix] = useState('jeune-femme');
  const [emotion, setEmotion] = useState('neutre');
  const [texte, setTexte] = useState('');
  const [tons, setTons] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState(null);
  const [correction, setCorrection] = useState(null);
  const verifie = useRef(''); // le dernier texte relu : on ne redemande pas pour le meme
  const propose = useRef(null); // le texte redige par Toloba, pour garder la correction de l'utilisateur
  const n = [...texte.trim()].length;
  const limite = Math.min(5000, compte.disponible);

  async function envoyer(e) {
    e.preventDefault();
    setMessage(null);
    const cle = `${langue}|${texte.trim()}`;
    if (verifie.current !== cle) {
      setEnvoi(true);
      const c = await verifierOrthographe(jetonFrais, langue, texte);
      setEnvoi(false);
      if (c) {
        setCorrection(c);
        montrerCorrection();
        return;
      }
      verifie.current = cle;
    }
    await lancer(texte);
  }

  async function choisir(corriger) {
    const t = corriger ? correction.texte : texte;
    if (corriger) setTexte(t);
    verifie.current = `${langue}|${t.trim()}`;
    setCorrection(null);
    await lancer(t);
  }

  async function lancer(texte) {
    setEnvoi(true);
    try {
      const t = await assurerTons(jetonFrais, langue, texte, '', tons);
      if (t.analyse !== tons) setTons(t.analyse);
      await api('/tts/generations', { method: 'POST', token: await jetonFrais(), body: corpsGeneration({ langue, voix, emotion, texte, texteVoix: t.texteVoix }) });
      const p = propose.current;
      if (p && p.langue === langue) envoyerAmelioration(jetonFrais, { origine: 'studio-redaction', de: 'francais', vers: langue, texte: p.texteFr, machine: p.machine, corrige: texte.trim() });
      propose.current = null;
      setTexte('');
      setMessage({ ok: true, texte: 'Demande envoyée : la voix apparaît ci-dessous dès qu’elle est prête.', suivre: true });
      await apres();
      allerAuxVoix();
    } catch (err) {
      setMessage({ ok: false, texte: err.message });
      if (err instanceof ApiError && err.code === 'SOLDE_INSUFFISANT') window.location.hash = 'formules';
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <form onSubmit={envoyer} className="mt-4 space-y-5 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-nuit-900">Langue
          <select value={langue} onChange={(e) => setLangue(e.target.value)} className={`${champ} mt-1`}>
            {LANGUES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold text-nuit-900">Émotion
          <select value={emotion} onChange={(e) => setEmotion(e.target.value)} className={`${champ} mt-1`}>
            {EMOTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>
      <ChoixVoix langue={langue} valeur={voix} onChange={setVoix} clones={clones} titre="Personnage : écoutez, puis choisissez" />
      <Rediger jetonFrais={jetonFrais} langue={langue} auTexte={(t, r) => { setTexte(t); propose.current = r?.texteFr && langue !== 'francais' ? { langue, machine: t, texteFr: r.texteFr } : null; }} />
      <label className="block text-sm font-bold text-nuit-900">Texte, écrit dans la langue choisie
        <textarea value={texte} onChange={(e) => { setTexte(e.target.value); setCorrection(null); }} rows={6} maxLength={5000} lang={CODES_LANGUE[langue]} className={`${champ} mt-1 font-normal`} placeholder="Mbote na bino. Bozala na moto ya malamu." />
      </label>
      <Prononciation langue={langue} texte={texte} jetonFrais={jetonFrais} analyse={tons} onAnalyse={setTons} />
      {correction && <Correction c={correction} action="faire parler" occupe={envoi} onUtiliser={() => choisir(true)} onGarder={() => choisir(false)} />}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={`text-sm ${n > limite ? 'font-bold text-brique-600' : 'text-nuit-700'}`}>
          {nombre(n)} / 5 000 caractères, solde {nombre(compte.disponible)}{compte.formule ? '' : ' (essai)'}
        </p>
        <button type="submit" disabled={envoi || n < 2} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
          {envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />} Faire parler
        </button>
      </div>
      {message && <p role="status" className={`rounded-2xl p-3 text-sm ${message.ok ? 'bg-teal-50 text-teal-900' : 'bg-brique-50 text-brique-600'}`}>{message.texte}{message.suivre && <> <a href="#titre-historique" className="font-bold underline underline-offset-4">Suivre mes voix</a></>}</p>}
    </form>
  );
}

const TRADUCTION_MAX = 2000;
const CIBLES = LANGUES.filter(([v]) => v !== 'francais');
const ORDRE = LANGUES.map(([v]) => v);
const CONFIANCES = { haute: 'Traduction sûre', moyenne: 'Traduction à relire', faible: 'Traduction incertaine' };

/** Ce que l'on dit quand la traduction vers une langue echoue. Rien n'est debite sur un echec. */
function erreurTraduction(e, langue, n) {
  const nom = nomLangue(langue).toLowerCase();
  if (!(e instanceof ApiError)) return { texte: `Pas de connexion avec le serveur : la traduction ${enLangue(langue)} n’est pas partie. Vérifiez votre connexion, puis réessayez.` };
  if (e.status === 402 || e.code === 'SOLDE_INSUFFISANT') return { texte: `Solde insuffisant pour traduire en ${nom} : il faut ${nombre(n)} caractères.`, solde: true };
  if (e.status === 401) return { texte: 'Votre session a expiré : reconnectez-vous, puis réessayez.' };
  if (e.status === 403) return { texte: e.message || `La traduction ${enLangue(langue)} n’est pas ouverte à ce compte.`, solde: true };
  if (e.status === 429) return { texte: 'Beaucoup de demandes en peu de temps : patientez un moment, puis réessayez.' };
  if ((e.code === 'MODELE_INDISPONIBLE' || e.code === 'IA_INDISPONIBLE') && e.message) return { texte: `${e.message} Rien n’a été débité.` };
  if (e.status >= 500) return { texte: `La traduction ${enLangue(langue)} n’a pas abouti : le service est momentanément indisponible. Rien n’a été débité ; réessayez dans un instant.` };
  return { texte: e.message };
}

function EcrireTraduire({ jetonFrais, compte, clones, apres }) {
  const [texteFr, setTexteFr] = useState('');
  const [cibles, setCibles] = useState(['lingala']);
  const [garderFr, setGarderFr] = useState(false);
  const [cartes, setCartes] = useState({}); // langue -> { statut, texte, confiance, verifiee, note, variantes, voix, emotion, inclure, modifie, erreur, envoi, erreurEnvoi }
  const [source, setSource] = useState(''); // le texte francais tel qu'il a ete traduit
  const [memeVoix, setMemeVoix] = useState(true);
  const [voixCommune, setVoixCommune] = useState('jeune-femme');
  const [langueEcoute, setLangueEcoute] = useState('lingala');
  const [traduction, setTraduction] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState(null);
  const [correction, setCorrection] = useState(null);
  const verifie = useRef('');

  const n = [...texteFr.trim()].length;
  const coutTraduction = n * cibles.length;
  const langues = ORDRE.filter((l) => cartes[l]);
  const maj = (l, champs) => setCartes((c) => (c[l] ? { ...c, [l]: { ...c[l], ...champs } } : c));
  const basculerCible = (l) => setCibles((c) => (c.includes(l) ? c.filter((x) => x !== l) : ORDRE.filter((x) => x === l || c.includes(x))));

  async function traduireVers(l, texte, jeton) {
    try {
      const r = await api('/tts/traduire', { method: 'POST', token: jeton, body: { de: 'francais', vers: l, texte } });
      const d = r?.data || {};
      maj(l, { statut: 'ok', texte: d.traduction || '', machine: d.traduction || '', confiance: d.confiance, verifiee: !!d.verifiee, note: d.note || '', variantes: d.variantes || [], erreur: null, modifie: false });
    } catch (e) {
      maj(l, { statut: 'erreur', erreur: erreurTraduction(e, l, [...texte].length) });
    }
  }

  async function traduire() {
    const texte = texteFr.trim();
    if (langues.some((l) => cartes[l].modifie) && !window.confirm('Traduire à nouveau remplacera les corrections que vous avez faites. Continuer ?')) return;
    setMessage(null);
    if (verifie.current !== texte) {
      setTraduction(true);
      const c = await verifierOrthographe(jetonFrais, 'francais', texte);
      setTraduction(false);
      if (c) {
        setCorrection(c);
        montrerCorrection();
        return;
      }
      verifie.current = texte;
    }
    await lancerTraduction(texte);
  }

  async function choisirCorrection(corriger) {
    const t = (corriger ? correction.texte : texteFr).trim();
    if (corriger) setTexteFr(correction.texte);
    verifie.current = t;
    setCorrection(null);
    await lancerTraduction(t);
  }

  async function lancerTraduction(texte) {
    setTraduction(true);
    setSource(texte);
    // Le personnage et l'emotion deja choisis pour une langue sont gardes.
    const voisins = (l) => ({ voix: cartes[l]?.voix ?? voixCommune, emotion: cartes[l]?.emotion ?? 'neutre', inclure: true, envoi: null, erreurEnvoi: null });
    const suivantes = {};
    for (const l of ORDRE) {
      if (l === 'francais' && garderFr) suivantes.francais = { ...voisins('francais'), statut: 'ok', texte, confiance: 'haute', source: true };
      else if (cibles.includes(l)) suivantes[l] = { ...voisins(l), statut: 'attente', texte: '' };
    }
    setCartes(suivantes);
    if (!suivantes[langueEcoute]) setLangueEcoute(ORDRE.find((l) => suivantes[l]) || 'lingala');
    try {
      const jeton = await jetonFrais();
      // Quatre langues au plus : les appels partent ensemble, chacun rend sa carte.
      await Promise.all(cibles.map((l) => traduireVers(l, texte, jeton)));
    } finally {
      setTraduction(false);
      apres(); // le solde a bouge
    }
  }

  async function reessayer(l) {
    maj(l, { statut: 'attente', erreur: null });
    await traduireVers(l, source, await jetonFrais());
    apres();
  }

  const voixDe = (l) => (memeVoix ? voixCommune : cartes[l].voix);
  const aDire = langues.filter((l) => {
    const c = cartes[l];
    return c.statut === 'ok' && c.inclure && c.envoi !== 'ok' && [...c.texte.trim()].length >= 2;
  });
  const total = aDire.reduce((s, l) => s + [...cartes[l].texte.trim()].length, 0);
  const tropLong = aDire.some((l) => [...cartes[l].texte.trim()].length > 5000);
  const depasse = total > compte.disponible;

  async function generer() {
    setEnvoi(true);
    setMessage(null);
    let envoyees = 0;
    try {
      const jeton = await jetonFrais();
      // Une langue apres l'autre : la file garde l'ordre, et un solde epuise arrete la suite proprement.
      for (const l of aDire) {
        const c = cartes[l];
        try {
          const t = await assurerTons(jetonFrais, l, c.texte, source, c.tons);
          if (t.analyse !== c.tons) maj(l, { tons: t.analyse });
          await api('/tts/generations', { method: 'POST', token: jeton, body: corpsGeneration({ langue: l, voix: voixDe(l), emotion: c.emotion, texte: c.texte, texteVoix: t.texteVoix }) });
          maj(l, { envoi: 'ok', erreurEnvoi: null });
          if (l !== 'francais') envoyerAmelioration(jetonFrais, { origine: 'studio-traduction', de: 'francais', vers: l, texte: source, machine: c.machine, corrige: c.texte.trim() });
          envoyees += 1;
        } catch (e) {
          maj(l, { envoi: 'erreur', erreurEnvoi: e.message });
          if (e instanceof ApiError && e.code === 'SOLDE_INSUFFISANT') {
            window.location.hash = 'formules';
            break;
          }
        }
      }
    } finally {
      setEnvoi(false);
    }
    if (envoyees) {
      setMessage({ ok: true, texte: envoyees > 1 ? `${envoyees} demandes envoyées : les voix apparaissent ci-dessous dès qu’elles sont prêtes.` : 'Demande envoyée : la voix apparaît ci-dessous dès qu’elle est prête.', suivre: true });
      await apres();
      allerAuxVoix();
    }
  }

  const libelleGenerer = aDire.length > 1 ? `Générer les ${aDire.length} voix` : 'Générer la voix';
  return (
    <div className="mt-4 space-y-5 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-6">
      <label className="block text-sm font-bold text-nuit-900">Votre texte en français
        <textarea value={texteFr} onChange={(e) => { setTexteFr(e.target.value); setCorrection(null); }} rows={5} maxLength={TRADUCTION_MAX} lang="fr" className={`${champ} mt-1 font-normal`}
          placeholder="Bonjour à tous. Notre boutique de Matete ouvre samedi à 9 heures : venez nombreux !" />
        <span className={`mt-1 block text-right font-normal ${n >= TRADUCTION_MAX ? 'text-brique-600' : 'text-nuit-700'}`}>{nombre(n)} / {nombre(TRADUCTION_MAX)}</span>
      </label>

      <fieldset>
        <legend className="text-sm font-bold text-nuit-900">Traduire vers</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {CIBLES.map(([v, l]) => (
            <label key={v} className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-bold transition focus-within:ring-4 focus-within:ring-or-200 motion-reduce:transition-none ${cibles.includes(v) ? 'bg-nuit-900 text-creme' : 'bg-creme text-nuit-900 hover:bg-or-50'}`}>
              <input type="checkbox" checked={cibles.includes(v)} onChange={() => basculerCible(v)} className="h-4 w-4 accent-or-400" />{l}
            </label>
          ))}
          <label className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-bold transition focus-within:ring-4 focus-within:ring-or-200 motion-reduce:transition-none ${garderFr ? 'bg-nuit-900 text-creme' : 'bg-creme text-nuit-900 hover:bg-or-50'}`}>
            <input type="checkbox" checked={garderFr} onChange={(e) => setGarderFr(e.target.checked)} className="h-4 w-4 accent-or-400" />Garder aussi le français
          </label>
        </div>
      </fieldset>

      <div className="rounded-2xl bg-or-50 p-4 text-sm text-nuit-800">
        <p>
          <span className="font-bold text-nuit-900">La traduction compte comme la voix : {nombre(n)} caractère{n > 1 ? 's' : ''} par langue</span>
          {cibles.length > 1 ? `, soit ${nombre(coutTraduction)} pour ${cibles.length} langues` : ''}, pris sur votre solde ({nombre(compte.disponible)}).
          {' '}Faire dire chaque version se compte ensuite à part, sur sa longueur. Le français gardé tel quel ne coûte rien à traduire.
        </p>
        {coutTraduction > compte.disponible && <p className="mt-2 font-bold text-brique-600">Votre solde ne suffit pas pour toutes ces traductions. <a href="#formules" className="underline">Ajouter des caractères</a></p>}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={traduire} disabled={traduction || envoi || n < 2 || (!cibles.length && !garderFr)} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>
          {traduction ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Languages className="h-5 w-5" aria-hidden />}
          {langues.length ? 'Traduire à nouveau' : 'Traduire'}
        </button>
        {langues.length > 0 && source && texteFr.trim() !== source && !correction && (
          <p className="text-sm text-nuit-700">Le texte français a changé depuis la dernière traduction.</p>
        )}
      </div>
      {correction && <Correction c={correction} action="traduire" occupe={traduction} onUtiliser={() => choisirCorrection(true)} onGarder={() => choisirCorrection(false)} />}

      {langues.length > 0 && (
        <div className="space-y-5" aria-live="polite" aria-busy={traduction}>
          <div className="space-y-4 rounded-2xl bg-creme p-4">
            <label className="flex items-start gap-3 text-sm font-bold text-nuit-900">
              <input type="checkbox" checked={memeVoix} onChange={(e) => {
                setMemeVoix(e.target.checked);
                if (!e.target.checked) setCartes((c) => Object.fromEntries(Object.entries(c).map(([l, v]) => [l, { ...v, voix: voixCommune }])));
              }} className="mt-0.5 h-5 w-5" />
              Même personnage pour toutes les langues
            </label>
            {memeVoix && (
              <>
                {langues.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Langue des extraits">
                    <span className="text-sm text-nuit-700">Écouter les extraits</span>
                    {langues.map((l) => (
                      <button key={l} type="button" aria-pressed={langueEcoute === l} onClick={() => setLangueEcoute(l)}
                        className={`min-h-[40px] rounded-full px-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 ${langueEcoute === l ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-or-50'}`}>
                        {enLangue(l)}
                      </button>
                    ))}
                  </div>
                )}
                <ChoixVoix langue={cartes[langueEcoute] ? langueEcoute : langues[0]} valeur={voixCommune} onChange={setVoixCommune} clones={clones} titre="Personnage pour toutes les langues" fond="bg-paper" />
              </>
            )}
          </div>

          {langues.map((l) => {
            const c = cartes[l];
            const nbc = [...(c.texte || '').trim()].length;
            return (
              <article key={l} aria-labelledby={`trad-${l}`} className="space-y-3 rounded-2xl bg-creme p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 id={`trad-${l}`} className="font-display text-lg font-bold text-nuit-900">{nomLangue(l)}</h3>
                  {c.statut === 'ok' && (
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.source ? 'bg-nuit-50 text-nuit-700' : c.verifiee || c.confiance === 'haute' ? 'bg-teal-50 text-teal-900' : 'bg-or-100 text-nuit-900'}`}>
                      {c.source ? 'Votre texte' : c.verifiee ? 'Vérifiée par l’équipe' : CONFIANCES[c.confiance] || 'Traduction à relire'}
                    </span>
                  )}
                </div>

                {c.statut === 'attente' && <p className="flex items-center gap-2 text-sm text-nuit-700"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Traduction {enLangue(l)}…</p>}

                {c.statut === 'erreur' && (
                  <div role="alert" className="rounded-2xl bg-brique-50 p-3 text-sm text-brique-600">
                    <p>{c.erreur?.texte}{c.erreur?.solde && <> <a href="#formules" className="font-bold underline">Voir les formules</a></>}</p>
                    <button type="button" onClick={() => reessayer(l)} className="mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-paper px-3 font-bold text-nuit-900 hover:bg-or-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
                      <RotateCcw className="h-4 w-4" aria-hidden /> Réessayer
                    </button>
                  </div>
                )}

                {c.statut === 'ok' && (
                  <>
                    {!c.source && !c.verifiee && c.confiance !== 'haute' && (
                      <p className="rounded-2xl bg-or-50 p-3 text-sm text-nuit-800">
                        <span className="font-bold text-nuit-900">Relisez et corrigez avant de faire dire.</span>{c.note ? ` ${c.note}` : ''}
                      </p>
                    )}
                    <label className="block text-sm font-bold text-nuit-900">Texte à dire {enLangue(l)}
                      <textarea value={c.texte} onChange={(e) => maj(l, { texte: e.target.value, modifie: true, envoi: null })} rows={4} maxLength={5000} lang={CODES_LANGUE[l]} className={`${champ} mt-1 font-normal`} />
                      <span className={`mt-1 block text-right font-normal ${nbc > 5000 ? 'text-brique-600' : 'text-nuit-700'}`}>{nombre(nbc)} caractère{nbc > 1 ? 's' : ''}</span>
                    </label>
                    <Prononciation langue={l} texte={c.texte} sens={c.source ? '' : source} jetonFrais={jetonFrais} analyse={c.tons || null} onAnalyse={(a) => maj(l, { tons: a })} fond="bg-paper" />
                    {c.variantes?.length > 0 && (
                      <div className="text-sm">
                        <p className="font-bold text-nuit-900">Autres façons de le dire</p>
                        <ul className="mt-1 space-y-1">
                          {c.variantes.map((v) => (
                            <li key={v} className="flex flex-wrap items-center gap-2">
                              <span lang={CODES_LANGUE[l]} className="text-nuit-800">{v}</span>
                              <button type="button" onClick={() => maj(l, { texte: v, modifie: true, envoi: null })} className="min-h-[36px] rounded-lg px-2 font-bold text-nuit-800 underline underline-offset-4 hover:bg-or-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">Utiliser</button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="space-y-4">
                      {!memeVoix && (
                        <ChoixVoix langue={l} valeur={c.voix} onChange={(v) => maj(l, { voix: v })} clones={clones} titre={`Personnage ${enLangue(l)}`} replie fond="bg-paper" />
                      )}
                      <label className="block text-sm font-bold text-nuit-900">Émotion
                        <select value={c.emotion} onChange={(e) => maj(l, { emotion: e.target.value })} className={`${champ} mt-1 block sm:w-56`}>
                          {EMOTIONS.map(([v, lib]) => <option key={v} value={v}>{lib}</option>)}
                        </select>
                      </label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-sm text-nuit-900">
                        <input type="checkbox" checked={c.inclure} onChange={(e) => maj(l, { inclure: e.target.checked })} className="h-5 w-5" />
                        Faire dire cette version
                      </label>
                      {c.envoi === 'ok' && <p className="text-sm font-bold text-teal-900">Demande envoyée</p>}
                    </div>
                    {c.envoi === 'erreur' && <p role="alert" className="rounded-2xl bg-brique-50 p-3 text-sm text-brique-600">{c.erreurEnvoi}</p>}
                  </>
                )}
              </article>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={`text-sm ${depasse || tropLong ? 'font-bold text-brique-600' : 'text-nuit-700'}`}>
              {aDire.length
                ? `${nombre(total)} caractères pour ${aDire.length} voix, solde ${nombre(compte.disponible)}${compte.formule ? '' : ' (essai)'}`
                : 'Aucune version prête à dire.'}
              {depasse && ' : le solde ne suffit pas.'}
              {tropLong && ' Une version dépasse 5 000 caractères.'}
            </p>
            <button type="button" onClick={generer} disabled={envoi || traduction || !aDire.length || depasse || tropLong} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
              {envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />} {libelleGenerer}
            </button>
          </div>
          {message && <p role="status" className={`rounded-2xl p-3 text-sm ${message.ok ? 'bg-teal-50 text-teal-900' : 'bg-brique-50 text-brique-600'}`}>{message.texte}{message.suivre && <> <a href="#titre-historique" className="font-bold underline underline-offset-4">Suivre mes voix</a></>}</p>}
        </div>
      )}
    </div>
  );
}

// =====================================================================
//  Vos voix : l'historique, avec le suivi des demandes en cours
// =====================================================================

const enPrepa = (g) => g.statut === 'EN_ATTENTE' || g.statut === 'EN_COURS';
const reduitMouvement = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Une duree dite simplement : « quelques secondes », « environ 40 s », « environ 2 min ». */
function dureeSimple(s) {
  const n = Math.max(0, Math.round(Number(s) || 0));
  if (n < 10) return 'quelques secondes';
  if (n < 55) return `environ ${Math.round(n / 5) * 5} s`;
  if (n < 90) return 'environ 1 min';
  return `environ ${Math.round(n / 60)} min`;
}
const rang = (p) => (p === 1 ? '1re' : `${p}e`);

/** Apres « Générer » : on descend doucement jusqu'aux voix, une fois la liste a jour. */
function allerAuxVoix() {
  requestAnimationFrame(() => { window.location.hash = 'voix'; });
}

// Lucas, 01/01/2027 : « les voix qui sont rendues, c'est en désordre, une personne peut se
// perdre ». D'abord ce qui se prepare ; puis les voix finies, par jour, une carte par demande
// (les langues d'un meme texte ensemble), avec des filtres par langue et par etat.
const UNE_DEMANDE_MS = 3 * 60 * 1000;
const ORDRE_LANGUES = LANGUES.map(([v]) => v);

function jourDe(iso) {
  const d = new Date(iso);
  const auj = new Date();
  const hier = new Date(auj.getTime() - 24 * 3600 * 1000);
  if (d.toDateString() === auj.toDateString()) return 'Aujourd’hui';
  if (d.toDateString() === hier.toDateString()) return 'Hier';
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}
const heureDe = (iso) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }).replace(':', ' h ');

/** Les voix demandees ensemble (a quelques minutes, chacune dans sa langue) forment une demande. */
function regrouper(generations) {
  const demandes = [];
  const triees = [...generations].sort((a, b) => String(b.creeLe).localeCompare(String(a.creeLe)));
  for (const g of triees) {
    const t = Date.parse(g.creeLe) || 0;
    const d = demandes[demandes.length - 1];
    if (d && Math.abs(d.t - t) < UNE_DEMANDE_MS && !d.items.some((x) => x.langue === g.langue)) d.items.push(g);
    else demandes.push({ id: g.id, t, creeLe: g.creeLe, items: [g] });
  }
  for (const d of demandes) d.items.sort((a, b) => ORDRE_LANGUES.indexOf(a.langue) - ORDRE_LANGUES.indexOf(b.langue));
  return demandes;
}

const PAR_PAGE = 8;

function Historique({ generations, clones, jetonFrais, machine, demarrage = false, apres }) {
  const [filtreLangue, setFiltreLangue] = useState('toutes');
  const [filtreEtat, setFiltreEtat] = useState('toutes');
  const [combien, setCombien] = useState(PAR_PAGE);
  if (!generations.length) return null;
  const ouvertes = generations.filter(enPrepa);
  const finies = generations.filter((g) => !enPrepa(g));
  const fabrication = ouvertes.filter((g) => g.statut === 'EN_COURS').length;
  const file = ouvertes.length - fabrication;
  const languesPresentes = ORDRE_LANGUES.filter((l) => finies.some((g) => g.langue === l));
  const echecs = finies.filter((g) => g.statut === 'ECHOUEE').length;
  const gardees = finies.filter((g) => (filtreLangue === 'toutes' || g.langue === filtreLangue)
    && (filtreEtat === 'toutes' || (filtreEtat === 'pretes' ? g.statut === 'PRETE' : g.statut === 'ECHOUEE')));
  const demandes = regrouper(gardees);
  const visibles = demandes.slice(0, combien);
  const parJour = [];
  for (const d of visibles) {
    const j = jourDe(d.creeLe);
    if (!parJour.length || parJour[parJour.length - 1].jour !== j) parJour.push({ jour: j, demandes: [] });
    parJour[parJour.length - 1].demandes.push(d);
  }
  const puce = (actif) => `inline-flex min-h-[40px] items-center gap-1 rounded-full px-3 text-sm font-bold transition motion-reduce:transition-none ${actif ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-white'}`;
  return (
    <section aria-labelledby="titre-historique" className="scroll-mt-24">
      <h2 id="titre-historique" className="scroll-mt-24 font-display text-2xl font-bold text-nuit-900">Vos voix</h2>
      <p className="mt-1 text-sm text-nuit-700">Les fichiers sont gardés 30 jours : téléchargez ceux que vous voulez conserver.</p>

      {ouvertes.length > 0 && (
        <div className="mt-4 rounded-3xl bg-nuit-50 p-4">
          <h3 className="font-display text-lg font-bold text-nuit-900">
            En préparation <span className="text-base font-semibold text-nuit-700">({ouvertes.length})</span>
          </h3>
          {ouvertes.length > 1 && (
            <p className="mt-1 text-sm text-nuit-800">
              {machine
                ? [fabrication ? `${fabrication} en fabrication` : '', file ? `${file} dans la file` : ''].filter(Boolean).join(', ')
                : 'Elles partiront dès le retour de la machine des voix.'}
            </p>
          )}
          <ul className="mt-3 space-y-3">
            {ouvertes.map((g) => <Ligne key={g.id} g={g} clones={clones} jetonFrais={jetonFrais} machine={machine} demarrage={demarrage} apres={apres} />)}
          </ul>
        </div>
      )}

      {finies.length > 0 && (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer les voix">
            <button type="button" className={puce(filtreLangue === 'toutes')} aria-pressed={filtreLangue === 'toutes'} onClick={() => { setFiltreLangue('toutes'); setCombien(PAR_PAGE); }}>Toutes les langues</button>
            {languesPresentes.map((l) => (
              <button key={l} type="button" className={puce(filtreLangue === l)} aria-pressed={filtreLangue === l} onClick={() => { setFiltreLangue(l); setCombien(PAR_PAGE); }}>
                {LANGUES.find(([v]) => v === l)?.[1] ?? l} <span className="font-normal opacity-70">{finies.filter((g) => g.langue === l).length}</span>
              </button>
            ))}
            <span className="mx-1 hidden h-6 w-px bg-nuit-900/15 sm:inline-block" aria-hidden />
            <button type="button" className={puce(filtreEtat === 'toutes')} aria-pressed={filtreEtat === 'toutes'} onClick={() => setFiltreEtat('toutes')}>Toutes</button>
            <button type="button" className={puce(filtreEtat === 'pretes')} aria-pressed={filtreEtat === 'pretes'} onClick={() => setFiltreEtat('pretes')}>Prêtes</button>
            {echecs > 0 && <button type="button" className={puce(filtreEtat === 'echecs')} aria-pressed={filtreEtat === 'echecs'} onClick={() => setFiltreEtat('echecs')}>Échecs <span className="font-normal opacity-70">{echecs}</span></button>}
          </div>

          {!demandes.length && <p className="mt-4 text-sm text-nuit-700">Aucune voix ne correspond à ce filtre.</p>}
          {parJour.map(({ jour, demandes: ds }) => (
            <div key={jour} className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ardoise">{jour}</h3>
              <ul className="mt-2 space-y-3">
                {ds.map((d) => (
                  <li key={d.id} className="rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
                    <p className="text-sm font-bold text-nuit-900">
                      {heureDe(d.creeLe)}
                      <span className="font-normal text-nuit-700"> · {d.items.length > 1 ? `${d.items.length} langues` : (LANGUES.find(([v]) => v === d.items[0].langue)?.[1] ?? d.items[0].langue)}</span>
                    </p>
                    <ul className="mt-2 divide-y divide-nuit-900/5">
                      {d.items.map((g) => <Ligne key={g.id} g={g} clones={clones} jetonFrais={jetonFrais} machine={machine} demarrage={demarrage} apres={apres} compact />)}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {demandes.length > combien && (
            <button type="button" onClick={() => setCombien((n) => n + PAR_PAGE)} className={`${bouton} mt-4 w-full bg-paper text-nuit-900 ring-1 ring-nuit-900/10 hover:bg-white`}>
              Voir les demandes plus anciennes ({demandes.length - combien})
            </button>
          )}
        </>
      )}
    </section>
  );
}

/**
 * Pendant la fabrication, la barre avance doucement entre deux relectures :
 * de la progression donnee par l'API vers la fin, au rythme du temps restant
 * estime, sans jamais depasser 95 % ni reculer.
 */
function useProgression(g) {
  const [maintenant, setMaintenant] = useState(() => Date.now());
  const repere = useRef({ cle: null, depart: 0, p0: 0, reste: 0 });
  const affiche = useRef(0);
  const actif = g.statut === 'EN_COURS';
  const cle = `${g.progression}|${g.resteSecondes}`;
  if (actif && repere.current.cle !== cle) {
    repere.current = { cle, depart: Date.now(), p0: Math.max(Number(g.progression) || 0.03, affiche.current), reste: Math.max(2, Number(g.resteSecondes) || 10) };
  }
  useEffect(() => {
    if (!actif) return undefined;
    const t = setInterval(() => setMaintenant(Date.now()), 250);
    return () => clearInterval(t);
  }, [actif]);
  if (!actif) return { p: 0, reste: 0 };
  const r = repere.current;
  const ecoule = Math.max(0, (maintenant - r.depart) / 1000);
  const p = Math.min(0.95, Math.max(affiche.current, r.p0 + (0.95 - r.p0) * Math.min(1, ecoule / r.reste)));
  affiche.current = p;
  return { p, reste: Math.max(0, r.reste - ecoule) };
}

function Suivi({ g, machine, demarrage = false }) {
  const { p, reste } = useProgression(g);
  if (!machine && demarrage) {
    return (
      <p className="mt-3 rounded-2xl bg-or-50 px-4 py-3 text-sm text-nuit-800">
        La machine des voix démarre : votre voix sera prête dans une à deux minutes.
      </p>
    );
  }
  if (!machine) {
    return (
      <p className="mt-3 rounded-2xl bg-or-50 p-3 text-sm text-nuit-800">
        La machine des voix est éteinte pour le moment. Votre demande est gardée et partira dès son retour ; rien n’est perdu.
      </p>
    );
  }
  if (g.statut === 'EN_COURS') {
    const pct = Math.round(p * 100);
    return (
      <div className="mt-3">
        <p className="text-sm text-nuit-800"><span className="font-bold text-nuit-900">Fabrication de la voix…</span> {dureeSimple(reste)}</p>
        <div role="progressbar" aria-label="Fabrication de la voix" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-valuetext={`${pct} %, ${dureeSimple(reste)}`}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-nuit-900/10">
          <div className="h-full rounded-full bg-brique-600 transition-[width] duration-300 ease-linear motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
      </div>
    );
  }
  const position = Number(g.position) || 0;
  return (
    <div className="mt-3">
      <p className="text-sm text-nuit-800">
        {position === 1
          ? <><span className="font-bold text-nuit-900">C’est la prochaine.</span>{g.attenteSecondes ? ` Prête dans ${dureeSimple(g.attenteSecondes)}.` : ''}</>
          : <><span className="font-bold text-nuit-900">Dans la file{position ? ` : ${rang(position)}` : ''}</span>{g.attenteSecondes ? `, ${dureeSimple(g.attenteSecondes)}` : ''}</>}
      </p>
      <div role="progressbar" aria-label="En attente dans la file" aria-valuetext="En attente" className="mt-2 h-1.5 overflow-hidden rounded-full bg-nuit-900/10">
        <div className="h-full w-1/3 rounded-full bg-nuit-900/40 animate-file motion-reduce:animate-none motion-reduce:w-full motion-reduce:bg-nuit-900/15" />
      </div>
    </div>
  );
}

function Ligne({ g, clones, jetonFrais, machine, demarrage = false, apres, compact = false }) {
  const [url, setUrl] = useState(null);
  const [charge, setCharge] = useState(false);
  const [refaire, setRefaire] = useState(null); // null | 'envoi' | message d'erreur
  const [annonce, setAnnonce] = useState('');
  const [toutLire, setToutLire] = useState(false);
  const [copie, setCopie] = useState(false);
  const statutAvant = useRef(g.statut);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  const langue = LANGUES.find(([v]) => v === g.langue)?.[1] ?? g.langue;
  // La voix vient d'etre prete sous nos yeux : on le dit (et les lecteurs d'ecran l'entendent).
  useEffect(() => {
    const avant = statutAvant.current;
    statutAvant.current = g.statut;
    if (avant === g.statut || !(avant === 'EN_ATTENTE' || avant === 'EN_COURS')) return;
    if (g.statut === 'PRETE') setAnnonce(`Votre voix ${enLangue(g.langue)} est prête.`);
    else if (g.statut === 'ECHOUEE') setAnnonce(`La voix ${enLangue(g.langue)} n’a pas pu être fabriquée.`);
  }, [g.statut, g.langue]);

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

  // Une voix echouee se redemande d'un geste (les caracteres ont ete rendus).
  async function redemander() {
    setRefaire('envoi');
    try {
      await api('/tts/generations', { method: 'POST', token: await jetonFrais(), body: corpsGeneration({ langue: g.langue, voix: g.voix === 'clone' ? `clone:${g.voixCloneeId}` : g.voix, emotion: g.emotion || 'neutre', texte: g.texte }) });
      setRefaire(null);
      await apres?.();
    } catch (e) {
      setRefaire(e.message || 'La demande n’est pas partie.');
    }
  }

  const voix = g.voix === 'clone'
    ? (clones.find((c) => c.id === g.voixCloneeId)?.nom ?? 'Voix clonée supprimée')
    : (VOIX.find(([v]) => v === g.voix)?.[1] ?? g.voix);
  const emotion = g.emotion && g.emotion !== 'neutre' ? ` · ${(EMOTIONS.find(([v]) => v === g.emotion)?.[1] ?? g.emotion).toLowerCase()}` : '';
  const pret = annonce && g.statut === 'PRETE';
  return (
    <li className={compact
      ? `py-3 transition-colors duration-500 first:pt-1 last:pb-0 motion-reduce:transition-none ${pret ? 'rounded-2xl bg-teal-50 px-2' : ''}`
      : `rounded-3xl p-4 shadow-soft ring-1 ring-nuit-900/5 transition-colors duration-500 motion-reduce:transition-none ${pret ? 'bg-teal-50' : 'bg-paper'}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm text-nuit-900">
            <span className="mr-1 inline-block rounded-full bg-nuit-900 px-2.5 py-0.5 text-xs font-bold text-creme">{langue}</span>
            <span className="font-bold">{voix}</span>{emotion}
            <span className="text-nuit-700"> · {g.duree ? `${g.duree.toFixed(1)} s` : `${nombre(g.caracteres)} car.`}</span>
            {!compact && g.creeLe && <span className="text-nuit-700"> · {jourDe(g.creeLe).toLowerCase()} à {heureDe(g.creeLe)}</span>}
          </p>
          {/* Lucas, 01/01/2027 : pouvoir lire le texte en entier a cote de la voix. */}
          <p className={`mt-1 whitespace-pre-wrap text-nuit-700 ${toutLire ? '' : compact ? 'line-clamp-1' : 'line-clamp-2'}`}>{g.texte}</p>
          <div className="mt-1 flex flex-wrap gap-x-4 text-sm font-bold">
            {(g.texte?.length || 0) > (compact ? 70 : 140) && (
              <button type="button" onClick={() => setToutLire((v) => !v)} aria-expanded={toutLire} className="text-teal-700 hover:underline">{toutLire ? 'Réduire' : 'Lire le texte en entier'}</button>
            )}
            <button type="button" onClick={() => { navigator.clipboard?.writeText(g.texte || ''); setCopie(true); setTimeout(() => setCopie(false), 1500); }} className="text-teal-700 hover:underline">{copie ? 'Copié' : 'Copier le texte'}</button>
          </div>
          {g.erreur && <p className="mt-1 text-sm text-brique-600">{g.statut === 'ECHOUEE' ? 'La fabrication a été interrompue. Vos caractères vous ont été rendus : vous pouvez la refaire.' : g.erreur}</p>}
          {typeof refaire === 'string' && refaire !== 'envoi' && <p className="mt-1 text-sm text-brique-600">{refaire}</p>}
        </div>
        {g.statut === 'PRETE' ? (
          <div className="flex gap-2">
            <button type="button" onClick={fichier} disabled={charge} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`} aria-label={`Écouter la voix ${enLangue(g.langue)}`}>
              {charge ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
            </button>
            <button type="button" onClick={telecharger} className={`${bouton} bg-or-50 text-nuit-900 hover:bg-or-100`} aria-label={`Télécharger la voix ${enLangue(g.langue)}`}><Download className="h-5 w-5" aria-hidden /></button>
          </div>
        ) : g.statut === 'ECHOUEE' && apres ? (
          <button type="button" onClick={redemander} disabled={refaire === 'envoi'} className={`${bouton} bg-brique-50 text-brique-600 hover:bg-brique-100`}>
            {refaire === 'envoi' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <RotateCcw className="h-5 w-5" aria-hidden />} Refaire
          </button>
        ) : (
          <span className={`rounded-full px-3 py-1 text-sm font-bold ${g.statut === 'ECHOUEE' ? 'bg-brique-50 text-brique-600' : 'bg-nuit-50 text-nuit-700'}`}>
            {!machine && enPrepa(g) ? (demarrage ? 'Démarrage' : 'Gardée') : STATUTS[g.statut]}
          </span>
        )}
      </div>
      {enPrepa(g) && <Suivi g={g} machine={machine} demarrage={demarrage} />}
      {/* Toujours presente, pour que l'annonce soit lue quand elle arrive. */}
      <p aria-live="polite" className={annonce ? `mt-2 text-sm font-bold ${g.statut === 'ECHOUEE' ? 'text-brique-600' : 'text-teal-900'}` : 'sr-only'}>{annonce}</p>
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
          ...(telephone.trim() ? { telephone } : {}),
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
  const seuilApi = sm?.paliers?.find((p) => p.formule === 'pro')?.aPartirDe;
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
          <p className="mt-1 text-sm opacity-80">Le montant de votre choix, en dollars ronds, valable 30 jours.{seuilApi ? ` L’API est comprise ; à partir de ${seuilApi} $, le tarif et les droits du Pro, chatbot compris.` : ''}</p>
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
            <>
              <label className="block text-sm font-bold text-nuit-900">Votre numéro de téléphone
                <input type="tel" inputMode="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="+243 81 234 5678" className={`${champ} mt-1`} required />
                <span className="mt-1 block font-normal text-nuit-700">La banque le demande pour la facturation. Aucun message ne vous sera envoyé.</span>
              </label>
              <p className="text-sm text-nuit-700">La page de paiement s’ouvre dans un nouvel onglet. Après le paiement, revenez ici : le prestataire ne vous y renvoie pas automatiquement.</p>
            </>
          )}
          {(() => {
            // Lucas, 01/01/2027 : 10 % de frais de transaction, ajoutés au prix (le serveur refait le calcul).
            const taux = offres.fraisTransaction ?? 0;
            const frais = Math.round(choisie.prix * taux * 100) / 100;
            const total = Math.round((choisie.prix + frais) * 100) / 100;
            const f2 = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace('.', ','));
            return (
              <>
                {taux > 0 && (
                  <dl className="grid max-w-sm grid-cols-[1fr_auto] gap-x-6 gap-y-1 text-sm text-nuit-800">
                    <dt>{choisie.libelle || 'Crédits sur mesure'}</dt><dd className="text-right tabular-nums">{f2(choisie.prix)} $</dd>
                    <dt>Frais de transaction ({Math.round(taux * 100)} %)</dt><dd className="text-right tabular-nums">{f2(frais)} $</dd>
                    <dt className="border-t border-nuit-900/10 pt-1 font-bold text-nuit-900">Total à payer</dt><dd className="border-t border-nuit-900/10 pt-1 text-right font-bold tabular-nums text-nuit-900">{f2(total)} $</dd>
                  </dl>
                )}
                <button type="submit" disabled={envoi} className={`${bouton} bg-brique-600 text-creme hover:bg-brique-500`}>
                  {envoi && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />} Payer {f2(total)} $
                </button>
              </>
            );
          })()}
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
      <p className="mt-2 text-nuit-700">Voix, traduction, chatbots, transcription et documents, dans les 5 langues, sur le même solde que le studio. Appelez l’API depuis votre serveur, jamais depuis un navigateur ou une application mobile.</p>
      <p className="mt-3"><Link href="/voix-de-synthese/api" className="font-semibold text-brique-600 underline underline-offset-2">Lire la documentation complète : routes, tarifs, limites, erreurs et scénarios</Link></p>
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

// =====================================================================
//  Webhook : être prévenu quand une voix ou une transcription se termine
// =====================================================================

const STATUTS_ENVOI = { LIVRE: 'Livré', EN_ATTENTE: 'Nouvel essai prévu', EN_COURS: 'Envoi…', ECHOUE: 'Abandonné' };
const NOMS_EVENEMENTS = { 'generation.prete': 'Voix prête', 'generation.echouee': 'Voix échouée', 'transcription.prete': 'Transcription prête', 'transcription.echouee': 'Transcription échouée', test: 'Test' };

function Webhook({ jetonFrais }) {
  const [etat, setEtat] = useState(null);
  const [url, setUrl] = useState('');
  const [secret, setSecret] = useState(null);
  const [message, setMessage] = useState(null);
  const [envoi, setEnvoi] = useState(false);

  const charger = useCallback(async () => {
    try {
      const r = await api('/tts/webhook', { token: await jetonFrais(), cache: 'no-store' });
      setEtat(r.data);
      setUrl((u) => u || r.data.url || '');
    } catch (e) { setMessage({ ok: false, texte: e.message }); }
  }, [jetonFrais]);
  useEffect(() => { charger(); }, [charger]);

  async function agir(fn) {
    setEnvoi(true);
    setMessage(null);
    try { await fn(await jetonFrais()); } catch (e) { setMessage({ ok: false, texte: e.message }); }
    setEnvoi(false);
    charger();
  }
  const enregistrer = () => agir(async (token) => {
    const r = await api('/tts/webhook', { method: 'PUT', token, body: { url: url.trim() } });
    if (r.data.secret) setSecret(r.data.secret);
    setMessage({ ok: true, texte: 'Adresse enregistrée.' });
  });
  const tester = () => agir(async (token) => {
    const r = await api('/tts/webhook/test', { method: 'POST', token });
    setMessage(r.data.statut === 'LIVRE'
      ? { ok: true, texte: `Test livré (réponse ${r.data.dernierCode}).` }
      : { ok: false, texte: `Test non livré : ${r.data.derniereErreur || 'pas de réponse 2xx'}. Un nouvel essai est prévu.` });
  });
  const renouveler = () => agir(async (token) => {
    const r = await api('/tts/webhook/secret', { method: 'POST', token });
    setSecret(r.data.secret);
  });
  const supprimer = () => agir(async (token) => {
    await api('/tts/webhook', { method: 'DELETE', token });
    setUrl('');
    setSecret(null);
  });
  const rejouer = (id) => agir(async (token) => { await api(`/tts/webhook/envois/${encodeURIComponent(id)}/rejouer`, { method: 'POST', token }); });

  return (
    <section aria-labelledby="titre-webhook" className="rounded-[1.75rem] bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8">
      <h2 id="titre-webhook" className="font-display text-2xl font-bold text-nuit-900">Webhook</h2>
      <p className="mt-2 text-nuit-700">Donnez l’adresse de votre serveur : Toloba lui envoie un message signé dès qu’une voix ou une transcription est prête, ou a échoué. Plus besoin d’interroger l’API en boucle.</p>
      <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); enregistrer(); }}>
        <label htmlFor="url-webhook" className="sr-only">Adresse du webhook</label>
        <input id="url-webhook" type="url" inputMode="url" required placeholder="https://votre-serveur.com/toloba/webhook" value={url} onChange={(e) => setUrl(e.target.value)}
          className="min-h-[48px] flex-1 rounded-2xl bg-creme px-4 font-mono text-sm text-nuit-900 ring-1 ring-nuit-900/10 focus:outline-none focus:ring-4 focus:ring-or-200" />
        <button type="submit" disabled={envoi || !url.trim()} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>{envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}Enregistrer</button>
      </form>
      {secret && (
        <p className="mt-4 break-all rounded-2xl bg-or-50 p-4 font-mono text-sm text-nuit-900">{secret}
          <span className="mt-2 block font-sans text-nuit-700">Votre secret de signature. Copiez-le maintenant : il ne sera plus affiché. Il sert à vérifier l’en-tête <code>Toloba-Signature</code>.</span>
        </p>
      )}
      {etat?.url && (
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={tester} disabled={envoi} className={`${bouton} bg-nuit-50 text-nuit-900 hover:bg-nuit-100`}>Envoyer un test</button>
          <button type="button" onClick={renouveler} disabled={envoi} className={`${bouton} bg-nuit-50 text-nuit-900 hover:bg-nuit-100`}>Nouveau secret</button>
          <button type="button" onClick={supprimer} disabled={envoi} className={`${bouton} bg-nuit-50 text-brique-600 hover:bg-nuit-100`}><Trash2 className="h-4 w-4" aria-hidden /> Supprimer</button>
          {etat.secretDebut && !secret && <p className="self-center text-sm text-nuit-700">Secret : <span className="font-mono">{etat.secretDebut}…</span></p>}
        </div>
      )}
      {message && <p role={message.ok ? 'status' : 'alert'} className={`mt-3 text-sm ${message.ok ? 'text-nuit-800' : 'text-brique-600'}`}>{message.texte}</p>}
      {etat?.envois?.length > 0 && (
        <div className="mt-6">
          <h3 className="font-display text-lg font-bold text-nuit-900">Derniers envois</h3>
          <ul className="mt-2 divide-y divide-nuit-900/5">
            {etat.envois.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                <span className="text-nuit-900">{NOMS_EVENEMENTS[e.evenement] || e.evenement}<span className="ml-2 text-nuit-700">{new Date(e.creeLe).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</span></span>
                <span className="flex items-center gap-3">
                  <span className={e.statut === 'ECHOUE' ? 'text-brique-600' : 'text-nuit-700'}>
                    {STATUTS_ENVOI[e.statut] || e.statut}
                    {e.dernierCode ? ` (${e.dernierCode})` : ''}
                    {e.statut !== 'LIVRE' && e.derniereErreur ? ` : ${e.derniereErreur}` : ''}
                    {e.tentatives > 1 ? `, ${e.tentatives} essais` : ''}
                  </span>
                  {e.statut === 'ECHOUE' && etat.url && <button type="button" onClick={() => rejouer(e.id)} disabled={envoi} className="font-semibold text-nuit-900 underline underline-offset-2">Rejouer</button>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-4 text-sm"><Link href="/voix-de-synthese/api#7-9-webhooks" className="font-semibold text-brique-600 underline underline-offset-2">Format des messages et vérification de la signature</Link></p>
    </section>
  );
}

// L'essai ne s'ouvre qu'a une adresse confirmee (02/01/2027).
function ConfirmerAdresse({ jetonFrais }) {
  const [etat, setEtat] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  async function envoyer() {
    setEnvoi(true);
    try {
      const r = await api('/auth/verifier-email/envoyer', { method: 'POST', token: await jetonFrais() });
      setEtat(r.data.dejaVerifie ? { ok: true, texte: 'Votre adresse est déjà confirmée : rechargez la page.' } : { ok: true, texte: `Lien envoyé à ${r.data.adresse}. Ouvrez-le pour ouvrir votre essai (pensez aux courriers indésirables).` });
    } catch (e) { setEtat({ ok: false, texte: e.message }); }
    setEnvoi(false);
  }
  return (
    <section aria-labelledby="titre-confirmer" className="mb-6 rounded-[1.75rem] bg-or-50 p-5 sm:p-6">
      <h2 id="titre-confirmer" className="font-display text-xl font-bold text-nuit-900">Confirmez votre adresse e-mail</h2>
      <p className="mt-1 text-nuit-800">Vos 2 000 caractères d’essai s’ouvrent dès que votre adresse est confirmée. Un clic sur le lien reçu suffit.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" onClick={envoyer} disabled={envoi} className={`${bouton} bg-nuit-900 text-creme hover:bg-nuit-800`}>{envoi ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}M’envoyer le lien</button>
        {etat && <p role={etat.ok ? 'status' : 'alert'} className={`text-sm ${etat.ok ? 'text-nuit-800' : 'text-brique-600'}`}>{etat.texte}</p>}
      </div>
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
const DUREE_MAX_S = 170; // deux paragraphes lus calmement : 45 a 90 s ; le serveur refuse au-dela de 180 s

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
      setMessage({ ok: false, texte: 'Le micro est inaccessible. Autorisez-le dans votre navigateur (l’icône près de l’adresse du site), puis réessayez.' });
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
          Lisez deux courts paragraphes à voix haute, et Toloba fera parler votre propre voix en lingala, en kiswahili, en kikongo et en tshiluba, avec les mêmes émotions que les autres voix.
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
          <p className="rounded-2xl bg-or-50 p-4 text-sm text-nuit-800">Le clonage de voix est réservé aux formules Créateur (3 voix) et Pro (10 voix). <a href="#formules" className="font-bold underline">Voir les formules</a></p>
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
              <p className="text-sm font-bold uppercase tracking-wider text-nuit-700">Lisez ce texte à voix haute, en entier</p>
              <div className="mt-2 space-y-3 font-display text-xl leading-relaxed text-nuit-900">
                {phrase.phrase.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <p className="mt-2 text-sm text-nuit-700">
                Au calme, à une main du micro, d’une voix naturelle, sans vous presser : une à deux minutes. Valable 30 minutes.
                {' '}Pour votre sécurité, la voix s’enregistre ici, au micro : on ne peut pas envoyer un fichier.
              </p>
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
              <button type="button" onClick={nouvellePhrase} className="text-sm font-bold text-nuit-700 underline underline-offset-4">Autre texte</button>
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
        {message && <p role="status" className={`rounded-2xl p-3 text-sm ${message.ok ? 'bg-teal-50 text-teal-900' : 'bg-brique-50 text-brique-600'}`}>{message.texte}{message.suivre && <> <a href="#titre-historique" className="font-bold underline underline-offset-4">Suivre mes voix</a></>}</p>}
      </div>
    </section>
  );
}
