'use client';

// LES OUTILS COMMUNS DE L'ADMINISTRATION DE TOLOBA.
//
// Chaque section (sections/*.jsx) recoit `api` (useAdmin) et s'appuie sur ces
// briques, pour que tout l'espace ait la meme allure : cartes blanches sur
// fond creme, chiffres en Lexend, tableaux qui defilent sur telephone.
//
// L'API : /api/langues/admin/... (lobinayo-backend, toloba-admin.controller.js).

import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { LANGUES } from '@/lib/langues/langues';

export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? '';

export const NOM_LANGUE = Object.fromEntries(LANGUES.map((l) => [l.cle, l.nom]));
export const COULEUR_LANGUE = Object.fromEntries(LANGUES.map((l) => [l.cle, l.couleur || '#0C2A3A']));
export const CLES_LANGUES = ['lingala', 'kiswahili', 'kikongo', 'tshiluba'];

export const VOIX = [
  { cle: 'jeune-f', nom: 'Jeune femme', court: 'J. femme' },
  { cle: 'jeune-m', nom: 'Jeune homme', court: 'J. homme' },
  { cle: 'aine-f', nom: 'Femme aînée', court: 'Aînée' },
  { cle: 'aine-m', nom: 'Homme aîné', court: 'Aîné' },
];
export const NOM_VOIX = { ...Object.fromEntries(VOIX.map((v) => [v.cle, v.nom])), 'a-preciser': 'Voix à préciser' };

// ---------------------------------------------------------------- formats
const nf = new Intl.NumberFormat('fr-FR');
export const nombre = (n) => (n == null ? '—' : nf.format(n));
export const dollars = (n) => (n == null ? '—' : `${new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} $`);
/** 125.4 minutes -> « 2 h 05 » ; sous l'heure, « 45 min ». */
export function duree(minutes) {
  if (minutes == null) return '—';
  const m = Math.round(minutes);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
}
export const heures = (h) => (h == null ? '—' : duree(h * 60));
export function date(d, avecHeure = false) {
  if (!d) return '—';
  const x = new Date(d);
  return x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', ...(avecHeure ? { hour: '2-digit', minute: '2-digit' } : {}) });
}
export const octets = (n) => (n == null ? '—' : n > 1e9 ? `${(n / 1e9).toFixed(2)} Go` : n > 1e6 ? `${(n / 1e6).toFixed(1)} Mo` : `${Math.round(n / 1e3)} Ko`);

// ---------------------------------------------------------------- l'API
/**
 * L'acces a l'API d'administration, avec un jeton toujours frais.
 *   const { get, envoyer } = useAdmin();
 *   const d = await get('/dataset');
 *   await envoyer('PUT', '/participants/3', { actif: false });
 */
export function useAdmin() {
  const { jetonFrais } = useAuth();
  const get = useCallback(async (chemin) => api(`/langues/admin${chemin}`, { token: await jetonFrais(), cache: 'no-store' }), [jetonFrais]);
  const envoyer = useCallback(async (method, chemin, body) => api(`/langues/admin${chemin}`, { method, body, token: await jetonFrais() }), [jetonFrais]);
  /** Pour les appels hors /admin (studio, signalements). */
  const brut = useCallback(async (chemin, opts = {}) => api(chemin, { ...opts, token: await jetonFrais(), cache: 'no-store' }), [jetonFrais]);
  return { get, envoyer, brut, jetonFrais };
}

/**
 * Charge une adresse et la recharge a la demande.
 *   const { donnees, erreur, chargement, recharger } = useCharger('/participants');
 */
export function useCharger(chemin, { brut = false } = {}) {
  const { get, brut: getBrut } = useAdmin();
  const [etat, setEtat] = useState({ donnees: null, erreur: null, chargement: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!chemin) return undefined;
    let vivant = true;
    setEtat((e) => ({ ...e, chargement: true }));
    (brut ? getBrut(chemin) : get(chemin))
      .then((r) => vivant && setEtat({ donnees: r, erreur: null, chargement: false }))
      .catch((e) => vivant && setEtat({ donnees: null, erreur: e.message, chargement: false }));
    return () => {
      vivant = false;
    };
  }, [chemin, n, get, getBrut, brut]);
  return { ...etat, recharger: () => setN((x) => x + 1) };
}

// ---------------------------------------------------------------- briques
export const classeBouton = 'inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-40';
export const STYLES_BOUTON = {
  principal: 'bg-nuit-900 text-creme hover:bg-nuit-800',
  vert: 'bg-teal-500 text-white hover:bg-teal-600',
  rouge: 'bg-brique-500 text-white hover:bg-brique-600',
  doux: 'bg-sable/70 text-nuit-900 hover:bg-sable',
  lien: 'bg-transparent px-2 text-teal-700 underline-offset-4 hover:underline',
};
export function Bouton({ variante = 'principal', className = '', occupe = false, children, ...p }) {
  return (
    <button type="button" {...p} disabled={p.disabled || occupe} className={`${classeBouton} ${STYLES_BOUTON[variante]} ${className}`}>
      {occupe && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export function Carte({ titre, action, children, className = '' }) {
  return (
    <section className={`rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5 sm:p-6 ${className}`}>
      {(titre || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {titre && <h2 className="font-display text-lg font-bold text-nuit-900">{titre}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** Un chiffre cle : grand nombre, libelle, et un detail en dessous. */
export function Chiffre({ valeur, libelle, detail, accent = 'text-nuit-900', icone: Icone }) {
  return (
    <div className="rounded-2xl bg-paper p-4 shadow-soft ring-1 ring-nuit-900/5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-ardoise">{libelle}</p>
        {Icone && <Icone className="h-4 w-4 text-ardoise" aria-hidden />}
      </div>
      <p className={`mt-1 font-display text-3xl font-bold tabular-nums ${accent}`}>{valeur}</p>
      {detail && <p className="mt-1 text-xs text-ardoise">{detail}</p>}
    </div>
  );
}

export function Badge({ ton = 'neutre', children }) {
  const tons = {
    neutre: 'bg-sable/70 text-nuit-800',
    vert: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200',
    rouge: 'bg-brique-50 text-brique-600 ring-1 ring-brique-200',
    or: 'bg-or-50 text-or-700 ring-1 ring-or-200',
    nuit: 'bg-nuit-900 text-creme',
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${tons[ton]}`}>{children}</span>;
}

export const BADGE_STATUT = { nouveau: ['or', 'À relire'], valide: ['vert', 'Validé'], rejete: ['rouge', 'À refaire'] };
export function Statut({ statut }) {
  const [ton, lib] = BADGE_STATUT[statut] || ['neutre', statut];
  return <Badge ton={ton}>{lib}</Badge>;
}

export function Chargement({ texte = 'Chargement…' }) {
  return (
    <div className="grid min-h-[20vh] place-items-center text-ardoise">
      <span className="inline-flex items-center gap-2 text-sm"><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {texte}</span>
    </div>
  );
}

export function Erreur({ message, recharger }) {
  return (
    <div className="rounded-2xl bg-brique-50 p-4 text-sm text-brique-600 ring-1 ring-brique-200">
      {message}
      {recharger && <button type="button" onClick={recharger} className="ml-2 font-bold underline">Réessayer</button>}
    </div>
  );
}

export function Vide({ titre, children }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-nuit-900/10 p-6 text-center">
      <p className="font-display font-bold text-nuit-900">{titre}</p>
      {children && <div className="mt-1 text-sm text-ardoise">{children}</div>}
    </div>
  );
}

/** Un tableau qui defile horizontalement sur telephone. */
export function Tableau({ colonnes, lignes, cle = (l, i) => l.id ?? i, vide = 'Rien à afficher.', onLigne, etroit = false }) {
  if (!lignes?.length) return <Vide titre={vide} />;
  return (
    <div className="-mx-5 overflow-x-auto sm:mx-0">
      <table className={`w-full ${etroit ? '' : 'min-w-[640px]'} text-left text-sm`}>
        <thead>
          <tr className="border-b border-nuit-900/10 text-xs uppercase tracking-wider text-ardoise">
            {colonnes.map((c) => <th key={c.titre} className={`px-3 py-2 font-bold ${c.droite ? 'text-right' : ''}`}>{c.titre}</th>)}
          </tr>
        </thead>
        <tbody>
          {lignes.map((l, i) => (
            <tr key={cle(l, i)} onClick={onLigne ? () => onLigne(l) : undefined} className={`border-b border-nuit-900/5 align-top ${onLigne ? 'cursor-pointer hover:bg-sable/30' : ''}`}>
              {colonnes.map((c) => <td key={c.titre} className={`px-3 py-2.5 ${c.droite ? 'text-right tabular-nums' : ''}`}>{c.rendu(l)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const classeChamp = 'min-h-[40px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100';
export function Champ({ libelle, aide, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-ardoise">{libelle}</span>
      {children}
      {aide && <span className="mt-1 block text-xs text-ardoise">{aide}</span>}
    </label>
  );
}
export function Choix({ valeur, onChange, options, className = '', ...p }) {
  return (
    <select value={valeur ?? ''} onChange={(e) => onChange(e.target.value)} className={`${classeChamp} ${className}`} {...p}>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );
}
export const OPTIONS_LANGUES = [['', 'Toutes les langues'], ...CLES_LANGUES.map((l) => [l, NOM_LANGUE[l] || l])];
export const OPTIONS_VOIX = [['', 'Toutes les voix'], ...VOIX.map((v) => [v.cle, v.nom]), ['a-preciser', 'Voix à préciser']];

/** Une barre de progression (objectif de minutes, par exemple). */
export function Barre({ valeur, max, couleur = '#1FA58C', hauteur = 'h-2.5' }) {
  const p = max ? Math.min(100, (valeur / max) * 100) : 0;
  return (
    <div className={`${hauteur} w-full overflow-hidden rounded-full bg-sable`} role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={valeur}>
      <div className="h-full rounded-full" style={{ width: `${p}%`, background: couleur }} />
    </div>
  );
}

/** Une fenetre de dialogue simple (formulaires d'ajout, details). */
export function Fenetre({ titre, ouvert, fermer, children, large = false }) {
  useEffect(() => {
    if (!ouvert) return undefined;
    const k = (e) => e.key === 'Escape' && fermer();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [ouvert, fermer]);
  if (!ouvert) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-nuit-900/50 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={titre} onClick={fermer}>
      <div onClick={(e) => e.stopPropagation()} className={`max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-creme p-5 shadow-lift sm:rounded-3xl sm:p-6 ${large ? 'max-w-4xl' : 'max-w-xl'}`}>
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-nuit-900">{titre}</h2>
          <button type="button" onClick={fermer} className="rounded-full px-3 py-1 text-sm font-bold text-ardoise hover:bg-sable" aria-label="Fermer">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/**
 * Le lecteur d'un enregistrement prive : le fichier se demande avec le jeton
 * (GET /api/langues/studio/audio/:id), puis se joue depuis la memoire.
 */
export function LecteurAudio({ id, auto = false, compact = false }) {
  const { jetonFrais } = useAuth();
  const [url, setUrl] = useState(null);
  const [etat, setEtat] = useState('repos'); // repos | charge | joue | erreur
  const audio = useRef(null);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);
  useEffect(() => {
    setUrl(null);
    setEtat('repos');
  }, [id]);
  const charger = useCallback(async () => {
    setEtat('charge');
    try {
      const r = await fetch(`${API_BASE}/api/langues/studio/audio/${id}`, { headers: { Authorization: `Bearer ${await jetonFrais()}` }, credentials: 'include' });
      if (!r.ok) throw new Error(String(r.status));
      const u = URL.createObjectURL(await r.blob());
      setUrl(u);
      return u;
    } catch {
      setEtat('erreur');
      return null;
    }
  }, [id, jetonFrais]);
  useEffect(() => {
    if (auto) charger();
  }, [auto, charger]);
  const basculer = async () => {
    if (etat === 'joue') {
      audio.current?.pause();
      return;
    }
    const u = url || (await charger());
    if (!u) return;
    if (audio.current) {
      audio.current.src = u;
      audio.current.play().catch(() => setEtat('erreur'));
    }
  };
  if (!compact && url) return <audio src={url} controls autoPlay={auto} className="w-full" />;
  return (
    <>
      <audio ref={audio} onPlay={() => setEtat('joue')} onPause={() => setEtat('repos')} onEnded={() => setEtat('repos')} />
      <button type="button" onClick={basculer} aria-label={etat === 'joue' ? 'Pause' : 'Écouter'} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-white hover:bg-teal-600 disabled:opacity-40">
        {etat === 'charge' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : etat === 'joue' ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
      </button>
      {etat === 'erreur' && <span className="ml-1 text-xs text-brique-600">introuvable</span>}
    </>
  );
}

/**
 * Une courbe ou des barres en SVG, sans bibliotheque.
 *   <Graphique points={[{ x: '2026-12-01', y: 3 }]} type="barres" />
 *   series : [{ nom, couleur, points }] pour plusieurs courbes.
 */
export function Graphique({ series, type = 'ligne', hauteur = 180, formatY = nombre, formatX = (x) => x }) {
  const tous = series.flatMap((s) => s.points);
  if (!tous.length) return <Vide titre="Pas encore de données" />;
  const n = Math.max(...series.map((s) => s.points.length));
  const max = Math.max(1, ...tous.map((p) => p.y));
  const L = 640;
  const H = hauteur;
  const g = 36;
  const b = 22;
  const larg = L - g - 8;
  const haut = H - b - 8;
  const xDe = (i) => g + (n <= 1 ? larg / 2 : (i / (n - 1)) * larg);
  const yDe = (v) => 8 + haut - (v / max) * haut;
  const graduations = [0, max / 2, max];
  const etiquettes = series[0].points.map((p, i) => ({ i, x: p.x })).filter((_, i, a) => a.length <= 8 || i % Math.ceil(a.length / 7) === 0 || i === a.length - 1);
  return (
    <div>
      <svg viewBox={`0 0 ${L} ${H}`} className="h-auto w-full" role="img" aria-label="Graphique">
        {graduations.map((v) => (
          <g key={v}>
            <line x1={g} x2={L - 8} y1={yDe(v)} y2={yDe(v)} stroke="#0C2A3A" strokeOpacity="0.08" />
            <text x={g - 6} y={yDe(v) + 4} textAnchor="end" fontSize="10" fill="#5B6B73">{formatY(Math.round(v * 10) / 10)}</text>
          </g>
        ))}
        {series.map((s) =>
          type === 'barres' ? (
            s.points.map((p, i) => {
              const w = Math.max(2, (larg / n) * 0.7);
              return <rect key={i} x={xDe(i) - w / 2} y={yDe(p.y)} width={w} height={Math.max(0, 8 + haut - yDe(p.y))} rx="2" fill={s.couleur}><title>{`${formatX(p.x)} : ${formatY(p.y)}`}</title></rect>;
            })
          ) : (
            <g key={s.nom}>
              <polyline fill="none" stroke={s.couleur} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={s.points.map((p, i) => `${xDe(i)},${yDe(p.y)}`).join(' ')} />
              {s.points.length <= 40 && s.points.map((p, i) => <circle key={i} cx={xDe(i)} cy={yDe(p.y)} r="3" fill={s.couleur}><title>{`${s.nom ? `${s.nom}, ` : ''}${formatX(p.x)} : ${formatY(p.y)}`}</title></circle>)}
            </g>
          ),
        )}
        {etiquettes.map(({ i, x }) => <text key={i} x={xDe(i)} y={H - 6} textAnchor="middle" fontSize="10" fill="#5B6B73">{formatX(x)}</text>)}
      </svg>
      {series.length > 1 && (
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-ardoise">
          {series.map((s) => <span key={s.nom} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: s.couleur }} />{s.nom}</span>)}
        </div>
      )}
    </div>
  );
}

export const jourCourt = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });

/** Copie un texte dans le presse-papiers et le dit. */
export function BoutonCopier({ texte, libelle = 'Copier' }) {
  const [fait, setFait] = useState(false);
  return (
    <Bouton variante="doux" onClick={async () => { try { await navigator.clipboard.writeText(texte); setFait(true); setTimeout(() => setFait(false), 1800); } catch { window.prompt('Copie ce texte :', texte); } }}>
      {fait ? 'Copié !' : libelle}
    </Bouton>
  );
}
