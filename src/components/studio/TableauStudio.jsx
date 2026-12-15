'use client';

// LE TABLEAU DE BORD D'UN PARTICIPANT AU STUDIO (locuteur ou relecteur).
//
// Ce que la personne a fait, ou en est sa prestation, ce que les relecteurs
// lui demandent le plus souvent de refaire, et ce qui lui a ete verse. La paie
// est un forfait par prestation et par langue (decision du 15 decembre 2026) :
// le temps passe n'est donne que pour information.
//
// API : GET /langues/studio/tableau (lobinayo-backend, studio.controller.js).

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Headphones, Loader2, Mic, RotateCcw } from 'lucide-react';

import { api } from '@/lib/api';
import { LANGUES } from '@/lib/langues/langues';

const bouton = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-5 font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-40';

// Un conseil concret pour chaque motif de rejet du studio.
const CONSEILS = {
  'Bruit ou écho': 'Enregistre dans une pièce calme, porte fermée, loin de la rue, du ventilateur et de la télévision. Une pièce avec des rideaux, un lit ou des habits résonne moins. Tiens le téléphone à une vingtaine de centimètres de la bouche.',
  'Faute de prononciation': 'Lis la phrase une fois dans ta tête avant d’appuyer. Si un mot te paraît mal écrit, signale-le avec « Ce texte est faux » plutôt que de le dire autrement.',
  'Mauvais ton': 'Dis la phrase comme tu la dirais à quelqu’un en face de toi, avec la mélodie de ta langue. Les tons comptent : réécoute-toi avant d’envoyer.',
  Hésitation: 'Attends une seconde après avoir appuyé, puis dis la phrase d’un trait. Si tu butes, recommence : rien ne part tant que tu n’as pas appuyé sur « Envoyer ».',
  'Coupé au début ou à la fin': 'Laisse un petit silence avant de parler et après le dernier mot, puis seulement appuie sur le carré.',
  'Pas le bon texte': 'Lis exactement ce qui est écrit, sans ajouter ni changer de mot. Une phrase qui sonne faux se signale avec « Ce texte est faux ».',
  'Trop bas ou saturé': 'Regarde la barre de niveau pendant que tu parles : elle doit bouger nettement sans devenir rouge. Rapproche ou éloigne un peu le téléphone.',
};

/** 252.4 minutes -> « 4 h 12 » ; sous l'heure, « 45 min ». */
function duree(minutes) {
  const m = Math.max(0, Math.round(minutes || 0));
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
}
const dollars = (n) => `${new Intl.NumberFormat('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n || 0)} $`;
const nombre = (n) => new Intl.NumberFormat('fr-FR').format(n || 0);
const dateCourte = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });

function Barre({ valeur, max, couleur, libelle }) {
  const p = max > 0 ? Math.min(100, (valeur / max) * 100) : 0;
  return (
    <div className="h-4 w-full overflow-hidden rounded-full bg-sable" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p)} aria-label={libelle}>
      <div className="h-full rounded-full transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${p}%`, background: couleur }} />
    </div>
  );
}

function Chiffre({ valeur, libelle, detail, accent = 'text-nuit-900' }) {
  return (
    <div className="rounded-2xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
      <p className="text-xs font-bold uppercase tracking-wider text-ardoise">{libelle}</p>
      <p className={`mt-1 font-display text-3xl font-bold tabular-nums ${accent}`}>{valeur}</p>
      {detail && <p className="mt-1 text-xs text-ardoise">{detail}</p>}
    </div>
  );
}

function Bloc({ titre, children, action }) {
  return (
    <section className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold text-nuit-900">{titre}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/** L'activite des 30 derniers jours : une barre par jour (envois, ou verdicts pour un relecteur). */
function Activite({ jours, relecteur, couleur }) {
  const max = Math.max(1, ...jours.map((j) => j.envois + j.verdicts));
  const actifs = jours.filter((j) => j.envois + j.verdicts > 0).length;
  const total = jours.reduce((s, j) => s + j.envois + j.verdicts, 0);
  return (
    <div>
      <div className="flex h-28 items-end gap-[3px]" aria-hidden>
        {jours.map((j) => {
          const n = j.envois + j.verdicts;
          return (
            <div key={j.jour} className="flex h-full flex-1 flex-col justify-end" title={`${dateCourte(j.jour)} : ${j.envois} envoi${j.envois > 1 ? 's' : ''}${relecteur ? `, ${j.verdicts} verdict${j.verdicts > 1 ? 's' : ''}` : ''}`}>
              {j.verdicts > 0 && <div className="w-full rounded-t-sm bg-nuit-700" style={{ height: `${(j.verdicts / max) * 100}%` }} />}
              {j.envois > 0 && <div className={`w-full ${j.verdicts ? '' : 'rounded-t-sm'}`} style={{ height: `${(j.envois / max) * 100}%`, background: couleur }} />}
              {n === 0 && <div className="h-[3px] w-full rounded-full bg-sable" />}
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between text-xs text-ardoise">
        <span>{dateCourte(jours[0]?.jour)}</span>
        <span>aujourd’hui</span>
      </div>
      <p className="mt-3 text-sm text-nuit-800">
        {actifs ? `${actifs} jour${actifs > 1 ? 's' : ''} d’activité sur les 30 derniers, ${nombre(total)} ${relecteur ? 'actions (envois et verdicts)' : `envoi${total > 1 ? 's' : ''}`}.` : 'Aucune activité ces 30 derniers jours.'}
      </p>
      {relecteur && (
        <p className="mt-2 flex flex-wrap gap-4 text-xs text-ardoise">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: couleur }} /> Envois</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-nuit-700" /> Verdicts</span>
        </p>
      )}
    </div>
  );
}

function Remuneration({ paie }) {
  return (
    <Bloc titre="Ma rémunération">
      <div className="grid gap-3 sm:grid-cols-3">
        <div><p className="text-xs font-bold uppercase tracking-wider text-ardoise">Forfait</p><p className="mt-1 font-display text-2xl font-bold tabular-nums text-nuit-900">{dollars(paie.forfait)}</p></div>
        <div><p className="text-xs font-bold uppercase tracking-wider text-ardoise">Déjà versé</p><p className="mt-1 font-display text-2xl font-bold tabular-nums text-teal-700">{dollars(paie.verse)}</p></div>
        <div><p className="text-xs font-bold uppercase tracking-wider text-ardoise">Reste à verser</p><p className="mt-1 font-display text-2xl font-bold tabular-nums text-nuit-900">{dollars(paie.reste)}</p></div>
      </div>
      <div className="mt-4"><Barre valeur={paie.verse} max={paie.forfait} couleur="#1FA58C" libelle="Part du forfait déjà versée" /></div>
      <p className="mt-2 text-xs text-ardoise">Le forfait couvre ta prestation dans cette langue. Les versements se font par mobile money, comme convenu par écrit avec l’équipe.</p>
      {paie.versements.length > 0 ? (
        <ul className="mt-4 divide-y divide-nuit-900/5">
          {paie.versements.map((v, i) => (
            <li key={i} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm">
              <span className="text-nuit-800">{dateCourte(v.le)}{v.moyen ? ` · ${v.moyen}` : ''}{v.reference ? <span className="text-ardoise"> · réf. {v.reference}</span> : null}</span>
              <span className="font-bold tabular-nums text-nuit-900">{dollars(v.montant)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-ardoise">Aucun versement pour l’instant.</p>
      )}
    </Bloc>
  );
}

function TableauLocuteur({ t, couleur, totalTextes, onAller }) {
  const e = t.enregistrements;
  const restant = Math.max(0, t.objectifMinutes - e.minutesValidees);
  const fini = restant <= 0;
  return (
    <div className="space-y-5">
      <Bloc titre="Ma prestation">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-4xl font-bold tabular-nums text-nuit-900">{t.prestation} %</p>
          <p className="text-sm text-ardoise">{duree(e.minutesValidees)} validées sur {duree(t.objectifMinutes)}</p>
        </div>
        <div className="mt-3"><Barre valeur={e.minutesValidees} max={t.objectifMinutes} couleur={couleur} libelle="Avancée de la prestation" /></div>
        <p className="mt-3 text-nuit-800">
          {fini
            ? 'Tu as atteint l’objectif de voix validée. Merci : ta voix est prête pour l’entraînement.'
            : `Il te reste ${duree(restant)} de voix validée pour terminer.${e.minutesEnAttente > 0 ? ` ${duree(e.minutesEnAttente)} attendent encore la relecture.` : ''}`}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {e.aRefaire > 0 ? (
            <button type="button" onClick={() => onAller('enregistrer')} className={`${bouton} bg-brique-500 text-white`}>
              <RotateCcw className="h-5 w-5" aria-hidden /> Refaire {e.aRefaire} texte{e.aRefaire > 1 ? 's' : ''}, puis continuer
            </button>
          ) : (
            <button type="button" onClick={() => onAller('enregistrer')} className={`${bouton} bg-teal-500 text-white`}>
              <Mic className="h-5 w-5" aria-hidden /> Reprendre l’enregistrement
            </button>
          )}
        </div>
      </Bloc>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Chiffre libelle="Envoyés" valeur={nombre(e.total)} detail={totalTextes ? `sur ${nombre(totalTextes)} textes de la liste` : 'textes enregistrés'} />
        <Chiffre libelle="Validés" valeur={nombre(e.valides)} accent="text-teal-700" detail={duree(e.minutesValidees)} />
        <Chiffre libelle="En relecture" valeur={nombre(e.aRelire)} detail="pas encore écoutés" />
        <Chiffre libelle="À refaire" valeur={nombre(e.aRefaire)} accent={e.aRefaire ? 'text-brique-600' : 'text-nuit-900'} detail="la raison est indiquée" />
      </div>

      {totalTextes > 0 && (
        <Bloc titre="La liste des textes">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-nuit-800">{nombre(e.total)} enregistrés sur {nombre(totalTextes)}</span>
            <span className="font-bold tabular-nums text-nuit-900">{Math.min(100, Math.round((e.total / totalTextes) * 100))} %</span>
          </div>
          <div className="mt-2"><Barre valeur={e.total} max={totalTextes} couleur="#0C2A3A" libelle="Textes enregistrés" /></div>
          <p className="mt-2 text-xs text-ardoise">La liste suit l’ordre du cours : les mots et les phrases les plus utiles d’abord.</p>
        </Bloc>
      )}

      {t.motifsFrequents.length > 0 && (
        <Bloc titre="Ce que les relecteurs te demandent le plus souvent">
          <ul className="space-y-4">
            {t.motifsFrequents.map((m) => (
              <li key={m.motif}>
                <p className="font-bold text-nuit-900">{m.motif} <span className="font-normal text-ardoise">· {m.n} fois</span></p>
                <p className="mt-1 text-sm leading-relaxed text-nuit-800">{CONSEILS[m.motif] || 'Réécoute-toi avant d’envoyer, et compare avec ce que tu dirais naturellement.'}</p>
              </li>
            ))}
          </ul>
        </Bloc>
      )}
    </div>
  );
}

function TableauRelecteur({ t, onAller }) {
  const r = t.relecture;
  return (
    <div className="space-y-5">
      <Bloc titre="Ma relecture">
        <p className="text-nuit-800">
          {r.enAttente > 0
            ? `${nombre(r.enAttente)} enregistrement${r.enAttente > 1 ? 's attendent' : ' attend'} une relecture dans ta langue.`
            : 'Aucun enregistrement n’attend de relecture pour l’instant. Reviens un peu plus tard.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={() => onAller('relire')} disabled={!r.enAttente} className={`${bouton} bg-teal-500 text-white`}>
            <Headphones className="h-5 w-5" aria-hidden /> Relire maintenant
          </button>
          <button type="button" onClick={() => onAller('tous')} className={`${bouton} bg-sable text-nuit-900`}>
            Tous les enregistrements <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </Bloc>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Chiffre libelle="Verdicts donnés" valeur={nombre(r.verdicts)} />
        <Chiffre libelle="Validés" valeur={nombre(r.valides)} accent="text-teal-700" />
        <Chiffre libelle="À refaire" valeur={nombre(r.rejetes)} accent="text-brique-600" />
        <Chiffre libelle="Écoutées" valeur={duree(r.minutesEcoutees)} detail="de voix relue" />
      </div>
    </div>
  );
}

/** Le tableau de bord du studio, une langue a la fois. `onAller(langue, mode)` ouvre une tache. */
export function TableauStudio({ token, onAller }) {
  const [liste, setListe] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [langue, setLangue] = useState(null);
  const [totaux, setTotaux] = useState({});

  useEffect(() => {
    let vivant = true;
    api('/langues/studio/tableau', { token, cache: 'no-store' })
      .then((r) => {
        if (!vivant) return;
        const actifs = r.data.filter((x) => x.actif);
        setListe(actifs);
        if (actifs.length) setLangue((l) => l ?? actifs[0].langue);
      })
      .catch((e) => vivant && setErreur(e.message));
    return () => {
      vivant = false;
    };
  }, [token]);

  // Le nombre de textes de la liste, pour situer le locuteur dans la liste.
  useEffect(() => {
    if (!langue || totaux[langue] !== undefined) return;
    let vivant = true;
    fetch(`/studio/textes/${langue}`)
      .then((r) => r.json())
      .then((x) => vivant && setTotaux((t) => ({ ...t, [langue]: Array.isArray(x.t) ? x.t.length : 0 })))
      .catch(() => vivant && setTotaux((t) => ({ ...t, [langue]: 0 })));
    return () => {
      vivant = false;
    };
  }, [langue, totaux]);

  const t = useMemo(() => liste?.find((x) => x.langue === langue) ?? null, [liste, langue]);

  if (erreur) return <p className="rounded-2xl bg-brique-50 p-4 text-sm text-brique-600 ring-1 ring-brique-200">Le tableau de bord ne répond pas : {erreur}</p>;
  if (!liste) return <div className="grid min-h-[30vh] place-items-center"><Loader2 className="h-7 w-7 animate-spin text-ardoise motion-reduce:animate-none" aria-label="Chargement" /></div>;
  if (!t) return null;

  const meta = LANGUES.find((x) => x.cle === t.langue);
  const couleur = meta?.couleur ?? '#1FA58C';
  const relecteur = t.role === 'relecteur';
  const aller = (mode) => onAller(t.langue, mode);
  const rienFait = t.enregistrements.total === 0 && (t.relecture?.verdicts ?? 0) === 0 && t.paie.versements.length === 0;

  return (
    <section className="space-y-5" aria-label="Mon tableau de bord">
      {liste.length > 1 && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Langue">
          {liste.map((x) => {
            const m = LANGUES.find((l) => l.cle === x.langue);
            const actif = x.langue === langue;
            return (
              <button key={x.langue} type="button" role="tab" aria-selected={actif} onClick={() => setLangue(x.langue)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${actif ? 'text-white' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/15'}`} style={actif ? { background: m?.couleur } : undefined}>
                {m?.nom ?? x.langue} · {x.role === 'relecteur' ? 'relecteur' : 'locuteur'}
              </button>
            );
          })}
        </div>
      )}

      <div className="rounded-3xl p-5 text-white sm:p-6" style={{ background: couleur }}>
        <p className="text-xs font-bold uppercase tracking-wider text-white/80">{relecteur ? 'Relecteur' : 'Locuteur'} · {meta?.nom ?? t.langue}</p>
        <p className="mt-1 font-display text-2xl font-bold">{t.nom}</p>
        <p className="mt-1 text-sm text-white/85">Au studio depuis le {dateCourte(t.depuis)}. Temps passé, pour information : {duree((t.tempsPasse?.heures || 0) * 60)} en {nombre(t.tempsPasse?.seances)} séance{t.tempsPasse?.seances > 1 ? 's' : ''}.</p>
      </div>

      {rienFait ? (
        <Bloc titre="Pour commencer">
          <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-nuit-800">
            {relecteur ? (
              <>
                <li>Mets des écouteurs, dans un endroit calme.</li>
                <li>Écoute chaque enregistrement en entier, en suivant le texte des yeux.</li>
                <li>« Bon » s’il est juste et propre ; sinon « À refaire », avec la raison : le locuteur la verra.</li>
              </>
            ) : (
              <>
                <li>Installe-toi dans une pièce calme, sans ventilateur ni télévision.</li>
                <li>Appuie sur le micro, attends une seconde, dis le texte, puis appuie sur le carré.</li>
                <li>Réécoute, puis envoie. Les relecteurs valident ; ce qui est à refaire revient avec la raison.</li>
              </>
            )}
          </ol>
          <button type="button" onClick={() => aller(relecteur ? 'relire' : 'enregistrer')} className={`${bouton} mt-5 bg-teal-500 text-white`}>
            {relecteur ? <Headphones className="h-5 w-5" aria-hidden /> : <Mic className="h-5 w-5" aria-hidden />}
            {relecteur ? 'Commencer la relecture' : 'Commencer à enregistrer'}
          </button>
          <p className="mt-4 text-sm text-ardoise">Ton forfait pour cette prestation : {dollars(t.paie.forfait)}.</p>
        </Bloc>
      ) : (
        <>
          {relecteur ? <TableauRelecteur t={t} onAller={aller} /> : <TableauLocuteur t={t} couleur={couleur} totalTextes={totaux[t.langue]} onAller={aller} />}
          <Bloc titre="Mon activité, 30 derniers jours">
            <Activite jours={t.activite} relecteur={relecteur} couleur={couleur} />
          </Bloc>
          <Remuneration paie={t.paie} />
        </>
      )}
    </section>
  );
}
