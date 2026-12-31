'use client';

// « MON PARCOURS » (/moi) : le tableau de bord de l'apprenant.
//
// Tout vient de la progression (lib/langues/progression.js), gardee sur
// l'appareil et, avec un compte, synchronisee (SynchroProgression). Les
// chiffres se calculent dans lib/langues/tableau.js (teste). Rien ne part
// ailleurs : cette page ne fait aucun appel au serveur.

import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Cloud, CloudOff, Flame, Gauge, Languages, RotateCcw, Star, Target, Trophy } from 'lucide-react';

import { useAuth } from '@/lib/auth-context';
import { OBJECTIFS, PLAFOND_REVISION } from '@/lib/langues/progression';
import { useDerniereSynchro } from '@/lib/langues/synchro';
import { chiffresTableau } from '@/lib/langues/tableau';
import { useProgression } from './useProgression';
import { Attestations } from './Attestations';
import { CarteMembrePro } from '@/components/pro/MarquePro';

const nf = new Intl.NumberFormat('fr-FR');
const jourLisible = (j) => {
  if (!j) return '';
  const [a, m, d] = j.split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
};
const jourCourt = (j) => {
  const [a, m, d] = j.split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
};

export function MonParcours({ langues }) {
  const { etat, changerObjectif } = useProgression();
  const { user, loading } = useAuth();
  const prenom = user ? String(user.prenom || '').split(/\s+/)[0] : '';

  if (!etat) return <div className="h-96 animate-pulse rounded-3xl bg-sable/50 motion-reduce:animate-none" aria-hidden />;
  const c = chiffresTableau(etat, langues);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Mon parcours</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-nuit-900 sm:text-4xl">
          {prenom ? `Bonjour ${prenom}` : 'Ta progression'}
        </h1>
        {!c.vide && (
          <p className="mt-2 max-w-2xl text-ardoise">
            {c.serie.faiteAujourdhui
              ? 'Ta leçon du jour est faite. Ta série continue.'
              : c.serie.jours
                ? `Une leçon aujourd’hui, et ta série passe à ${c.serie.jours + 1} jours.`
                : 'Une leçon aujourd’hui suffit pour lancer une série.'}
          </p>
        )}
      </header>

      {c.vide ? <Bienvenue langues={c.parLangue} /> : (
        <>
          <ChiffresCles c={c} />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div className="space-y-6">
              <section aria-labelledby="t-langues">
                <h2 id="t-langues" className="mb-3 font-display text-xl font-bold text-nuit-900">Tes langues</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {c.parLangue.map((l) => <CarteLangue key={l.cle} l={l} />)}
                </div>
              </section>
              <Activite activite={c.activite} objectif={c.objectif} />
              <Dernieres dernieres={c.dernieres} langues={langues} />
              <Attestations />
            </div>
            <aside className="space-y-4 lg:sticky lg:top-24">
              <Objectif c={c} changerObjectif={changerObjectif} />
              {/* Membre Pro seulement ; rien pour un compte gratuit. */}
              <CarteMembrePro />
              <EncartCompte connecte={Boolean(user)} chargement={loading} />
            </aside>
          </div>
        </>
      )}
      {c.vide && <EncartCompte connecte={Boolean(user)} chargement={loading} />}
      {c.vide && <CarteMembrePro />}
    </div>
  );
}

// ------------------------------------------------------------- les chiffres
function Tuile({ icone: Icone, valeur, libelle, detail, accent = 'text-nuit-900' }) {
  return (
    <div className="rounded-2xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-ardoise">{libelle}</p>
        <Icone className="h-4 w-4 text-ardoise" aria-hidden />
      </div>
      <p className={`mt-1 font-display text-3xl font-bold tabular-nums ${accent}`}>{valeur}</p>
      {detail && <p className="mt-1 text-xs text-ardoise">{detail}</p>}
    </div>
  );
}

function ChiffresCles({ c }) {
  return (
    <section aria-label="Tes chiffres" className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Tuile
        icone={Flame}
        libelle="Série"
        valeur={`${c.serie.jours} j`}
        accent={c.serie.faiteAujourdhui ? 'text-brique-500' : 'text-nuit-900'}
        detail={c.serie.pardonnes ? `dont ${c.serie.pardonnes} jour${c.serie.pardonnes > 1 ? 's' : ''} pardonné${c.serie.pardonnes > 1 ? 's' : ''}` : c.serie.faiteAujourdhui ? 'faite aujourd’hui' : 'pas encore aujourd’hui'}
      />
      <Tuile icone={Star} libelle="Points" valeur={nf.format(c.points)} detail={`${nf.format(c.pointsJour)} aujourd’hui`} />
      <Tuile icone={BookOpen} libelle="Leçons" valeur={nf.format(c.leconsFaites)} detail={`sur ${nf.format(c.leconsTotal)} dans les ${c.parLangue.length} langues`} />
      <Tuile icone={Languages} libelle="Mots appris" valeur={nf.format(c.motsAppris)} detail={`${nf.format(c.motsAncres)} bien ancrés`} />
      <Tuile icone={RotateCcw} libelle="À réviser" valeur={nf.format(c.revisionsDues)} accent={c.revisionsDues ? 'text-teal-700' : 'text-nuit-900'} detail={c.revisionsDues ? 'mots à revoir aujourd’hui' : 'rien de dû aujourd’hui'} />
      <Tuile icone={Gauge} libelle="Précision" valeur={c.precision == null ? '—' : `${c.precision} %`} detail="moyenne de tes meilleures leçons" />
      <Tuile icone={CalendarDays} libelle="Jours actifs" valeur={nf.format(c.joursActifs)} detail="depuis le début" />
      <Tuile icone={Target} libelle="Objectif du jour" valeur={`${c.objectifPct} %`} accent={c.objectifPct >= 100 ? 'text-teal-700' : 'text-nuit-900'} detail={`${c.pointsJour} / ${c.objectif} points`} />
    </section>
  );
}

// -------------------------------------------------------------- les langues
function CarteLangue({ l }) {
  const lien = l.prochaine ? `/${l.cle}/lecon/${l.prochaine.id}` : `/${l.cle}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-paper shadow-soft ring-1 ring-nuit-900/5">
      <div className="p-5 text-creme" style={{ background: l.couleur }}>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl font-bold text-creme">{l.nom}</h3>
          <span className="text-sm font-semibold text-creme/85">{l.pct} %</span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-black/20" role="progressbar" aria-valuemin={0} aria-valuemax={l.total} aria-valuenow={l.faites} aria-label={`Leçons faites en ${l.nom}`}>
          <div className="h-full rounded-full bg-creme" style={{ width: `${l.pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-creme/90">
          {l.commencee ? `${l.faites} leçon${l.faites > 1 ? 's' : ''} sur ${l.total}` : 'Pas encore commencé'}
          {l.commencee && l.uniteEnCours ? ` · unité « ${l.uniteEnCours} »` : ''}
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {l.commencee && (
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-sable/50 px-2 py-2"><dt className="text-[11px] font-bold uppercase tracking-wider text-ardoise">Mots</dt><dd className="font-display text-lg font-bold tabular-nums text-nuit-900">{l.appris}</dd></div>
            <div className="rounded-xl bg-sable/50 px-2 py-2"><dt className="text-[11px] font-bold uppercase tracking-wider text-ardoise">Ancrés</dt><dd className="font-display text-lg font-bold tabular-nums text-nuit-900">{l.ancres}</dd></div>
            <div className="rounded-xl bg-sable/50 px-2 py-2"><dt className="text-[11px] font-bold uppercase tracking-wider text-ardoise">Précision</dt><dd className="font-display text-lg font-bold tabular-nums text-nuit-900">{l.precision == null ? '—' : `${l.precision} %`}</dd></div>
          </dl>
        )}
        {l.prochaine && (
          <p className="text-sm text-nuit-800">
            <span className="text-ardoise">{l.commencee ? 'Prochaine leçon : ' : 'Première leçon : '}</span>
            <strong>{l.prochaine.titre}</strong>
          </p>
        )}
        {!l.prochaine && <p className="text-sm font-semibold text-teal-700">Toutes les leçons sont faites. Bravo !</p>}
        {l.lire && (
          <Link href={l.lire.prochaine ? `/${l.cle}/lire/${l.lire.prochaine.id}` : `/${l.cle}/lire`} className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl bg-sable/50 px-3 text-sm text-nuit-800 hover:bg-sable">
            <span><strong className="text-nuit-900">Lire et écrire</strong> · {l.lire.faites} étape{l.lire.faites > 1 ? 's' : ''} sur {l.lire.total}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        )}
        <div className="mt-auto flex flex-wrap gap-2">
          <Link href={lien} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-bold text-white hover:opacity-90" style={{ background: l.couleur }}>
            {l.prochaine ? (l.commencee ? 'Continuer' : 'Commencer') : 'Revoir le chemin'} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          {l.dues > 0 && (
            <Link href={`/${l.cle}/revision`} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-teal-500 px-4 text-sm font-bold text-white hover:bg-teal-600">
              <RotateCcw className="h-4 w-4" aria-hidden /> Réviser ({Math.min(l.dues, PLAFOND_REVISION)})
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

// -------------------------------------------------------------- l'activite
function Activite({ activite, objectif }) {
  const max = Math.max(objectif, ...activite.map((a) => a.points));
  const actifs = activite.filter((a) => a.points > 0).length;
  const total = activite.reduce((s, a) => s + a.points, 0);
  return (
    <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="t-activite">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="t-activite" className="font-display text-xl font-bold text-nuit-900">Les 30 derniers jours</h2>
        <p className="text-sm text-ardoise">{actifs} jour{actifs > 1 ? 's' : ''} actif{actifs > 1 ? 's' : ''} · {nf.format(total)} points</p>
      </div>
      <div className="relative mt-4">
        {/* La ligne de l'objectif du jour. */}
        <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-teal-500/60" style={{ bottom: `${(objectif / max) * 100}%` }} aria-hidden />
        <ol className="flex h-32 items-end gap-[3px]" aria-label="Points gagnés chaque jour">
          {activite.map((a) => (
            <li key={a.jour} className="flex h-full flex-1 flex-col justify-end" title={`${jourCourt(a.jour)} : ${a.points} points`}>
              <span
                className={`block w-full rounded-t ${a.points >= objectif ? 'bg-or-400' : a.points ? 'bg-or-300/70' : 'bg-sable'}`}
                style={{ height: a.points ? `${Math.max(6, (a.points / max) * 100)}%` : '4px' }}
              />
              <span className="sr-only">{jourCourt(a.jour)} : {a.points} points</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-ardoise" aria-hidden>
        <span>{jourCourt(activite[0].jour)}</span>
        <span>aujourd’hui</span>
      </div>
      <p className="mt-2 text-xs text-ardoise">Le trait pointillé marque ton objectif du jour ({objectif} points). Les barres dorées l’ont atteint.</p>
    </section>
  );
}

function Dernieres({ dernieres, langues }) {
  if (!dernieres.length) return null;
  const nom = Object.fromEntries(langues.map((l) => [l.cle, l]));
  return (
    <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="t-dernieres">
      <h2 id="t-dernieres" className="font-display text-xl font-bold text-nuit-900">Tes dernières leçons</h2>
      <ul className="mt-3 divide-y divide-nuit-900/5">
        {dernieres.map((d) => (
          <li key={d.cle}>
            <Link href={d.lien ?? `/${d.langue}/lecon/${d.id}`} className="flex min-h-[52px] items-center gap-3 py-2 hover:bg-sable/30">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: nom[d.langue]?.couleur }} aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-nuit-900">{d.titre}</span>
                <span className="block text-xs text-ardoise">{nom[d.langue]?.nom} · {d.uniteTitre}{d.date ? ` · ${jourLisible(d.date)}` : ''}{d.fois > 1 ? ` · faite ${d.fois} fois` : ''}</span>
              </span>
              <span className={`inline-flex items-center gap-1 text-sm font-bold tabular-nums ${d.meilleure >= 90 ? 'text-teal-700' : 'text-nuit-800'}`}>
                {d.meilleure >= 100 && <Trophy className="h-4 w-4 text-or-500" aria-hidden />}{d.meilleure} %
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// --------------------------------------------------------- objectif, compte
function Objectif({ c, changerObjectif }) {
  return (
    <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5" aria-labelledby="t-objectif">
      <div className="flex items-center gap-2">
        <Target className="h-5 w-5 text-teal-700" aria-hidden />
        <h2 id="t-objectif" className="font-display text-lg font-bold text-nuit-900">Objectif du jour</h2>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-sable" role="progressbar" aria-valuemin={0} aria-valuemax={c.objectif} aria-valuenow={c.pointsJour} aria-label="Points du jour">
        <div className="h-full rounded-full bg-or-400" style={{ width: `${c.objectifPct}%` }} />
      </div>
      <p className="mt-2 text-sm text-nuit-800"><strong>{c.pointsJour}</strong> / {c.objectif} points{c.objectifPct >= 100 ? ' · atteint' : ''}</p>
      <label className="mt-3 block text-sm">
        <span className="mb-1 block text-ardoise">Ton rythme</span>
        <select value={c.objectif} onChange={(e) => changerObjectif(Number(e.target.value))} className="min-h-[44px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-sm text-nuit-900">
          {OBJECTIFS.map((o) => <option key={o.points} value={o.points}>{o.nom} : {o.points} points ({o.detail})</option>)}
        </select>
      </label>
    </section>
  );
}

function EncartCompte({ connecte, chargement }) {
  const { lienConnexion, lienInscription } = useAuth();
  const synchro = useDerniereSynchro();
  if (chargement) return null;
  if (connecte) {
    return (
      <section className="flex gap-3 rounded-3xl bg-teal-50 p-5 ring-1 ring-teal-200">
        <Cloud className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden />
        <div className="text-sm text-nuit-800">
          <p className="font-semibold text-nuit-900">Ta progression est enregistrée sur ton compte.</p>
          <p className="mt-1">Connecte-toi sur un autre téléphone ou un ordinateur : tu la retrouveras.{synchro ? ` Dernier enregistrement : ${new Date(synchro).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.` : ''}</p>
        </div>
      </section>
    );
  }
  return (
    <section className="flex gap-3 rounded-3xl bg-or-50 p-5 ring-1 ring-or-200">
      <CloudOff className="mt-0.5 h-5 w-5 shrink-0 text-or-700" aria-hidden />
      <div className="text-sm text-nuit-800">
        <p className="font-semibold text-nuit-900">Ta progression reste sur cet appareil.</p>
        <p className="mt-1">Connecte-toi pour la retrouver sur tous tes appareils. Ce que tu as déjà fait ici sera gardé.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={lienConnexion('/moi')} className="inline-flex min-h-[44px] items-center rounded-xl bg-nuit-900 px-4 font-bold text-creme hover:bg-nuit-800">Se connecter</a>
          <a href={lienInscription('/moi')} className="inline-flex min-h-[44px] items-center rounded-xl bg-paper px-4 font-bold text-nuit-900 ring-1 ring-nuit-900/15 hover:bg-sable/40">Créer un compte</a>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- l'accueil
function Bienvenue({ langues }) {
  return (
    <section className="rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-or-100 text-or-700"><CheckCircle2 className="h-6 w-6" aria-hidden /></span>
        <h2 className="font-display text-2xl font-bold text-nuit-900">Ton parcours commence ici</h2>
      </div>
      <p className="mt-3 max-w-2xl leading-relaxed text-nuit-800">
        Choisis une langue et fais ta première leçon : cinq minutes suffisent. Ensuite, cette page te montrera ta série de jours, les mots que tu as appris, ceux à revoir et ta progression leçon après leçon.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {langues.map((l) => (
          <Link key={l.cle} href={l.prochaine ? `/${l.cle}/lecon/${l.prochaine.id}` : `/${l.cle}`} className="group flex min-h-[88px] flex-col justify-between rounded-2xl p-4 text-creme hover:opacity-95" style={{ background: l.couleur }}>
            <span className="font-display text-xl font-bold text-creme">{l.nom}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-creme/90">Commencer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default MonParcours;
