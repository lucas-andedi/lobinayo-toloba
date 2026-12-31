'use client';

// LE TRADUCTEUR DE TOLOBA (/traduire).
//
// L'ordre des sources, de la plus sure a la moins sure :
//   1. une phrase du cours (calculee ici, sans appel) ;
//   2. une traduction verifiee par l'equipe (l'API la sert avant le modele) ;
//   3. le modele, nourri du dictionnaire et des phrases du cours qui
//      ressemblent au texte (src/lib/langues/traducteur.js).
// Sans le modele (503 MODELE_INDISPONIBLE), la page reste utile : le mot a
// mot du dictionnaire et les phrases du cours les plus proches.
//
// L'adresse reprend la demande (?de=&vers=&t=) : on peut partager un lien.
//
// COMPTE PRO : le modele est reserve au compte Pro, avec 3 essais offerts par
// mois (fonction 'traducteur-toloba'). Pour ne pas bruler ces essais a chaque
// pause de frappe, la traduction automatique ne part, hors Pro, que sur un
// geste (bouton Traduire, Ctrl+Entree) ; les phrases du cours et le mot a mot
// restent instantanes et gratuits. Un refus 402 affiche AvisPro.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeftRight, BookOpen, Check, Copy, History, Loader2, PenLine, RotateCcw, Trash2, X } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { AvisPro, EssaisRestants, essaisDe, estRefusPro } from '@/components/pro/AvisPro';
import { InclusPro } from '@/components/pro/MarquePro';
import { LANGUES } from '@/lib/langues/langues';
import { normaliser } from '@/lib/langues/exercices';
import { analyser, indexerDictionnaire, indexerPhrases, lienMot, MAX_TEXTE, nationalesDe } from '@/lib/langues/traducteur';
import { suivre } from '@/lib/suivi';

const FRANCAIS = { cle: 'francais', nom: 'Français', couleur: '#0C2A3A', clair: '#EAF0F3' };
const FICHES = { francais: FRANCAIS, ...Object.fromEntries(LANGUES.map((l) => [l.cle, l])) };
// Les codes de langue (attribut lang) : lecteurs d'ecran et correcteurs.
const CODES = { francais: 'fr', lingala: 'ln', kiswahili: 'sw', kikongo: 'ktu', tshiluba: 'lua' };
const nomDe = (cle) => FICHES[cle]?.nom ?? cle;
const enMinuscule = (cle) => (cle === 'francais' ? 'français' : nomDe(cle).toLowerCase());

const CLE_HISTORIQUE = 'toloba-traductions';
const MAX_HISTORIQUE = 12;
const PAUSE_FRAPPE = 900;

// ------------------------------------------------------------ les donnees
// Le dictionnaire et les phrases du cours, telecharges une fois par langue.
const memoire = new Map();
function charger(type, langue) {
  const k = `${type}/${langue}`;
  if (!memoire.has(k)) {
    memoire.set(
      k,
      fetch(`/${k}`)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.json();
        })
        .then((d) => (type === 'phrases' ? indexerPhrases(d.p, langue) : indexerDictionnaire(d.e, langue)))
        .catch(() => {
          // Un echec (reseau) ne reste pas en memoire : la prochaine demande reessaie.
          memoire.delete(k);
          return null;
        }),
    );
  }
  return memoire.get(k);
}
async function savoir(langues) {
  const dicos = {};
  const phrases = {};
  await Promise.all(
    langues.flatMap((l) => [
      charger('dictionnaires', l).then((d) => d && (dicos[l] = d)),
      charger('phrases', l).then((p) => p && (phrases[l] = p)),
    ]),
  );
  return { dicos, phrases };
}

// ------------------------------------------------------------ l'historique
function lireHistorique() {
  try {
    const t = JSON.parse(window.localStorage.getItem(CLE_HISTORIQUE) || '[]');
    return Array.isArray(t) ? t.filter((x) => x && x.de && x.vers && x.texte).slice(0, MAX_HISTORIQUE) : [];
  } catch {
    return [];
  }
}
function ecrireHistorique(t) {
  try {
    if (t.length) window.localStorage.setItem(CLE_HISTORIQUE, JSON.stringify(t));
    else window.localStorage.removeItem(CLE_HISTORIQUE);
  } catch {
    // stockage refuse (navigation privee) : l'historique vit le temps de la visite
  }
}

/** Le badge de confiance, en clair. */
function Confiance({ resultat }) {
  let ton = 'bg-or-50 text-or-700 ring-or-200';
  let texte = 'À vérifier';
  if (resultat.source === 'cours') {
    ton = 'bg-teal-50 text-teal-700 ring-teal-200';
    texte = 'Phrase du cours de Toloba';
  } else if (resultat.verifiee) {
    ton = 'bg-teal-50 text-teal-700 ring-teal-200';
    texte = 'Traduction vérifiée par l’équipe';
  } else if (resultat.confiance === 'haute') {
    ton = 'bg-nuit-50 text-nuit-800 ring-nuit-200';
    texte = 'Confiance haute';
  } else if (resultat.confiance === 'moyenne') {
    ton = 'bg-sable text-nuit-900 ring-nuit-900/10';
    texte = 'Confiance moyenne';
  }
  const sur = resultat.source === 'cours' || resultat.verifiee;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${ton}`}>
      {sur && <Check className="h-3.5 w-3.5" aria-hidden />}
      {texte}
    </span>
  );
}

function BoutonCopier({ texte }) {
  const [fait, setFait] = useState(false);
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(texte);
    } catch {
      const z = document.createElement('textarea');
      z.value = texte;
      z.setAttribute('readonly', '');
      z.style.position = 'fixed';
      z.style.opacity = '0';
      document.body.appendChild(z);
      z.select();
      try {
        document.execCommand('copy');
      } catch {
        // rien de plus a tenter
      }
      z.remove();
    }
    setFait(true);
    setTimeout(() => setFait(false), 1800);
  };
  return (
    <button type="button" onClick={copier} className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-paper px-4 text-sm font-bold text-nuit-900 ring-1 ring-nuit-900/15 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
      {fait ? <Check className="h-4 w-4 text-teal-700" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      <span aria-live="polite">{fait ? 'Copié' : 'Copier'}</span>
    </button>
  );
}

/** Un mot du dictionnaire, avec le lien vers sa page. */
function LienMot({ entree }) {
  return (
    <Link href={lienMot(entree.langue, entree.mot)} lang={CODES[entree.langue]} className="font-bold text-nuit-900 underline decoration-nuit-900/25 underline-offset-4 hover:decoration-teal-500">
      {entree.mot}
    </Link>
  );
}

/** Le mot a mot du dictionnaire, sous la traduction. */
function MotAMot({ mots, demande }) {
  if (!mots.length) return null;
  const langueDico = demande.de === 'francais' ? demande.vers : demande.de;
  return (
    <section aria-labelledby="titre-mot-a-mot" className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
      <h2 id="titre-mot-a-mot" className="flex items-center gap-2 font-display text-lg font-bold text-nuit-900">
        <BookOpen className="h-5 w-5 text-teal-700" aria-hidden /> Mot à mot
      </h2>
      <p className="mt-1 text-sm text-ardoise">Les mots de ton texte trouvés au dictionnaire {enMinuscule(langueDico) === 'français' ? '' : `de ${enMinuscule(langueDico)}`}. Touche un mot pour ouvrir sa page.</p>
      <ul className="mt-3 divide-y divide-nuit-900/10">
        {mots.map((x) => (
          <li key={x.forme} className="py-2.5">
            {x.inverse ? (
              <p>
                <span className="font-semibold text-nuit-900" lang="fr">{x.forme}</span>
                <span className="mx-2 text-ardoise" aria-hidden>→</span>
                <span className="sr-only"> se dit </span>
                {x.entrees.map((e, i) => (
                  <span key={`${e.mot}-${i}`}>
                    {i > 0 && <span className="text-ardoise"> ou </span>}
                    <LienMot entree={e} />
                  </span>
                ))}
                <span className="mt-0.5 block text-sm text-ardoise">{x.entrees[0].sens}</span>
              </p>
            ) : (
              <p>
                {x.entrees.slice(0, 1).map((e) => <LienMot key={e.mot} entree={e} />)}
                {x.forme !== normaliser(x.entrees[0].mot) && x.forme !== normaliser(x.entrees[0].standard ?? '') && <span className="ml-2 text-sm text-ardoise">(tu as écrit « {x.forme} »)</span>}
                {x.entrees[0].standard && x.entrees[0].standard !== x.entrees[0].mot && <span className="ml-2 text-sm text-ardoise">ailleurs en Afrique de l’Est : {x.entrees[0].standard}</span>}
                <span className="mt-0.5 block text-nuit-800" lang="fr">{x.entrees.map((e) => e.sens).filter((s, i, t) => t.indexOf(s) === i).slice(0, 2).join(' ; ')}</span>
                {x.cible?.length > 0 && (
                  <span className="mt-0.5 block text-sm text-ardoise">
                    En {enMinuscule(demande.vers)} :{' '}
                    {x.cible.map((e, i) => (
                      <span key={`${e.mot}-${i}`}>{i > 0 && ', '}<LienMot entree={e} /></span>
                    ))}
                  </span>
                )}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Les phrases du cours qui ressemblent au texte. */
function Proches({ proches }) {
  if (!proches.length) return null;
  return (
    <section aria-labelledby="titre-proches" className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
      <h2 id="titre-proches" className="font-display text-lg font-bold text-nuit-900">Dans le cours de Toloba</h2>
      <p className="mt-1 text-sm text-ardoise">Des phrases du cours qui partagent des mots avec ton texte.</p>
      <ul className="mt-3 space-y-3">
        {proches.map((x) => (
          <li key={`${x.langue}-${x.texte}`} className="rounded-2xl bg-creme p-3">
            <p className="flex items-baseline gap-2 font-semibold text-nuit-900" lang={CODES[x.langue]}><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: FICHES[x.langue]?.couleur ?? '#0C2A3A' }} aria-hidden />{x.texte}</p>
            <p className="text-sm text-nuit-800" lang="fr">{x.fr}</p>
            <p className="mt-0.5 text-xs text-ardoise">{nomDe(x.langue)}{x.aVerifier ? ' · attend la relecture d’un locuteur' : ''}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** « Proposer une meilleure traduction » : un petit formulaire, puis un merci. */
function Proposer({ demande, machine }) {
  const { jetonFrais } = useAuth();
  const [ouvert, setOuvert] = useState(false);
  const [proposition, setProposition] = useState('');
  const [commentaire, setCommentaire] = useState('');
  const [etat, setEtat] = useState('repos'); // repos | envoi | merci | erreur
  const [erreur, setErreur] = useState('');
  const envoyer = async (ev) => {
    ev.preventDefault();
    if (!proposition.trim()) return;
    setEtat('envoi');
    try {
      let token = null;
      try {
        token = await jetonFrais();
      } catch {
        token = null;
      }
      await api('/langues/traduire/proposition', {
        method: 'POST',
        token,
        body: {
          de: demande.de,
          vers: demande.vers,
          texte: demande.texte,
          ...(machine ? { machine } : {}),
          proposition: proposition.trim(),
          ...(commentaire.trim() ? { commentaire: commentaire.trim() } : {}),
        },
      });
      setEtat('merci');
    } catch (e) {
      setErreur(e?.status ? e.message : 'L’envoi n’a pas abouti. Vérifie ta connexion et réessaie.');
      setEtat('erreur');
    }
  };
  if (etat === 'merci') {
    return (
      <p role="status" className="rounded-2xl bg-teal-50 p-4 text-sm font-semibold text-teal-800 ring-1 ring-teal-200">
        Merci. L’équipe relira ta proposition ; une fois acceptée, c’est elle que Toloba donnera.
      </p>
    );
  }
  if (!ouvert) {
    return (
      <button type="button" onClick={() => setOuvert(true)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 text-sm font-bold text-teal-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
        <PenLine className="h-4 w-4" aria-hidden /> {machine ? 'Proposer une meilleure traduction' : 'Tu connais la traduction ? Propose-la'}
      </button>
    );
  }
  return (
    <form onSubmit={envoyer} className="space-y-3 rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
      <h2 className="font-display text-lg font-bold text-nuit-900">{machine ? 'Proposer une meilleure traduction' : 'Proposer une traduction'}</h2>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-nuit-900">Ta traduction en {enMinuscule(demande.vers)}</span>
        <textarea
          value={proposition}
          onChange={(e) => setProposition(e.target.value)}
          required
          maxLength={1200}
          rows={3}
          lang={CODES[demande.vers]}
          className="w-full rounded-2xl border-2 border-nuit-900/10 bg-white p-3 text-base focus:border-teal-500 focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-nuit-900">Un commentaire <span className="font-normal text-ardoise">(facultatif)</span></span>
        <input
          value={commentaire}
          onChange={(e) => setCommentaire(e.target.value)}
          maxLength={500}
          placeholder="Par exemple : on le dit ainsi à Mbuji-Mayi"
          className="min-h-[44px] w-full rounded-2xl border-2 border-nuit-900/10 bg-white px-3 text-base focus:border-teal-500 focus:outline-none"
        />
      </label>
      {etat === 'erreur' && <p role="alert" className="text-sm font-semibold text-brique-600">{erreur}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={etat === 'envoi' || !proposition.trim()} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-nuit-900 px-5 text-sm font-bold text-creme hover:bg-nuit-800 disabled:opacity-50">
          {etat === 'envoi' && <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />} Envoyer
        </button>
        <button type="button" onClick={() => setOuvert(false)} className="inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-bold text-ardoise hover:bg-sable/60">
          Annuler
        </button>
      </div>
    </form>
  );
}

/** Un selecteur de langue, avec la pastille de sa couleur. */
function ChoixLangue({ id, libelle, valeur, onChange, options }) {
  const f = FICHES[valeur];
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="mb-1 block text-xs font-bold uppercase tracking-wider text-ardoise">{libelle}</label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full" style={{ background: f?.couleur }} aria-hidden />
        <select
          id={id}
          value={valeur}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[48px] w-full appearance-none rounded-2xl border-2 bg-paper pl-9 pr-8 text-base font-bold text-nuit-900 focus:outline-none focus-visible:ring-4 focus-visible:ring-or-200"
          style={{ borderColor: f?.couleur ?? '#0C2A3A' }}
        >
          {options.map((o) => <option key={o} value={o}>{nomDe(o)}</option>)}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ardoise" aria-hidden>▾</span>
      </div>
    </div>
  );
}

export function Traducteur({ ouvertes = [] }) {
  const params = useSearchParams();
  const options = useMemo(() => ['francais', ...LANGUES.map((l) => l.cle).filter((c) => ouvertes.includes(c))], [ouvertes]);
  const valide = (v) => (options.includes(v) ? v : null);

  const [de, setDe] = useState(() => valide(params.get('de')) || 'francais');
  const [vers, setVers] = useState(() => {
    const v = valide(params.get('vers'));
    const d = valide(params.get('de')) || 'francais';
    if (v && v !== d) return v;
    return d === 'francais' ? options[1] ?? 'lingala' : 'francais';
  });
  const [texte, setTexte] = useState(() => String(params.get('t') || '').slice(0, MAX_TEXTE));
  const [etat, setEtat] = useState({ phase: 'vide' });
  const [historique, setHistorique] = useState([]);
  const { jetonFrais, licencesActives, pro, essaisIA } = useAuth();
  // Essais offerts restants (en-tete X-Essais-Restants), sinon ceux lus par
  // /acces/moi au chargement.
  const [essais, setEssais] = useState(null);
  const essaisAffiches = essais ?? essaisIA?.['traducteur-toloba'] ?? null;
  // Hors Pro, licences ouvertes : pas d'appel au modele sans geste. Une
  // reference, pour ne pas recreer lancer (et relancer l'effet) a chaque
  // lecture du niveau.
  const surGeste = useRef(false);
  surGeste.current = licencesActives && !pro;

  const derniere = useRef(null);
  const numero = useRef(0);
  const minuteur = useRef(null);

  useEffect(() => setHistorique(lireHistorique()), []);

  const memoriser = useCallback((entree) => {
    setHistorique((h) => {
      const t = [entree, ...h.filter((x) => !(x.de === entree.de && x.vers === entree.vers && x.texte === entree.texte))].slice(0, MAX_HISTORIQUE);
      ecrireHistorique(t);
      return t;
    });
  }, []);

  const lancer = useCallback(async (d, { force = false, auto = false } = {}) => {
    clearTimeout(minuteur.current);
    const t = d.texte.trim();
    const cle = `${d.de}|${d.vers}|${t}`;
    // L'adresse suit la demande, pour qu'on puisse la partager.
    try {
      if (t || new URLSearchParams(window.location.search).has('t')) {
        const q = new URLSearchParams({ de: d.de, vers: d.vers, ...(t ? { t } : {}) });
        window.history.replaceState(window.history.state, '', `${window.location.pathname}?${q.toString()}`);
      }
    } catch {
      // rien : l'adresse reste ce qu'elle etait
    }
    if (!t) {
      derniere.current = null;
      numero.current += 1;
      setEtat({ phase: 'vide' });
      return;
    }
    if (!force && cle === derniere.current) return;
    derniere.current = cle;
    const n = ++numero.current;
    const demande = { de: d.de, vers: d.vers, texte: t };
    setEtat((e) => ({ ...e, phase: 'charge', demande }));

    const s = await savoir(nationalesDe(d.de, d.vers));
    if (n !== numero.current) return;
    const analyse = analyser(demande, s);
    const noter = (traduction) => {
      suivre('traduction', { l: d.vers !== 'francais' ? d.vers : d.de, k: `${d.de}-${d.vers}` });
      memoriser({ ...demande, traduction });
    };

    if (analyse.cours) {
      const resultat = {
        source: 'cours',
        traduction: analyse.cours.traduction,
        variantes: analyse.cours.variantes,
        note: analyse.cours.aVerifier ? 'Cette phrase du cours attend encore la relecture d’un locuteur.' : '',
      };
      setEtat({ phase: 'pret', demande, analyse, resultat });
      noter(resultat.traduction);
      return;
    }

    if (auto && surGeste.current) {
      // Rien n'est parti : le prochain geste doit pouvoir lancer cette demande.
      derniere.current = null;
      setEtat({ phase: 'a-lancer', demande, analyse });
      return;
    }

    try {
      const r = await api('/langues/traduire', {
        method: 'POST',
        token: await jetonFrais(),
        surReponse: (res) => {
          const k = essaisDe(res);
          if (k !== null) setEssais(k);
        },
        body: {
          ...demande,
          ...(analyse.glossaire.length ? { glossaire: analyse.glossaire } : {}),
          ...(analyse.exemples.length ? { exemples: analyse.exemples } : {}),
        },
      });
      if (n !== numero.current) return;
      const resultat = { source: 'api', ...r.data };
      setEtat({ phase: 'pret', demande, analyse, resultat });
      noter(resultat.traduction);
    } catch (e) {
      if (n !== numero.current) return;
      // Une demande qui a echoue peut se refaire telle quelle.
      derniere.current = null;
      if (estRefusPro(e)) {
        if (e.code === 'PRO_REQUIS') setEssais(0);
        setEtat({ phase: 'pro', demande, analyse, refus: e });
      } else if (e?.code === 'MODELE_INDISPONIBLE' || e?.status === 503) {
        setEtat({ phase: 'indisponible', demande, analyse });
      } else {
        const message = e?.status === 429
          ? e.message || 'Beaucoup de traductions en peu de temps. Réessaie dans un moment.'
          : e?.status
            ? e.message || 'La traduction n’a pas abouti. Réessaie dans un instant.'
            : 'Pas de réponse du serveur. Vérifie ta connexion et réessaie.';
        setEtat({ phase: 'erreur', demande, analyse, message });
      }
    }
  }, [memoriser, jetonFrais]);

  // La traduction part apres une pause de frappe.
  useEffect(() => {
    clearTimeout(minuteur.current);
    minuteur.current = setTimeout(() => lancer({ de, vers, texte }, { auto: true }), texte.trim() ? PAUSE_FRAPPE : 0);
    return () => clearTimeout(minuteur.current);
  }, [de, vers, texte, lancer]);

  // Les donnees de la langue se telechargent des qu'on s'apprete a ecrire.
  const prechauffer = () => {
    savoir(nationalesDe(de, vers));
  };

  const choisirDe = (v) => {
    if (v === vers) setVers(de);
    setDe(v);
  };
  const choisirVers = (v) => {
    if (v === de) setDe(vers);
    setVers(v);
  };
  const inverser = () => {
    const traduite = etat.phase === 'pret' && etat.demande?.de === de && etat.demande?.vers === vers ? etat.resultat?.traduction : null;
    const nouveau = { de: vers, vers: de, texte: (traduite || texte).slice(0, MAX_TEXTE) };
    setDe(nouveau.de);
    setVers(nouveau.vers);
    setTexte(nouveau.texte);
    lancer(nouveau);
  };
  const reprendre = (x) => {
    if (!options.includes(x.de) || !options.includes(x.vers)) return;
    setDe(x.de);
    setVers(x.vers);
    setTexte(x.texte);
    lancer(x, { force: true });
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const effacerHistorique = () => {
    setHistorique([]);
    ecrireHistorique([]);
  };

  const { phase, demande, analyse, resultat } = etat;
  const fVers = FICHES[vers];
  const reste = MAX_TEXTE - texte.length;

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-2">
        {/* ------------------------------------------- la saisie */}
        <div className="rounded-3xl bg-paper p-4 shadow-card ring-1 ring-nuit-900/5 sm:p-5">
          <div className="flex items-end gap-2">
            <ChoixLangue id="langue-de" libelle="De" valeur={de} onChange={choisirDe} options={options} />
            <button
              type="button"
              onClick={inverser}
              className="mb-0.5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-nuit-900 text-creme hover:bg-nuit-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200"
              aria-label="Inverser les langues"
              title="Inverser les langues"
            >
              <ArrowLeftRight className="h-5 w-5" aria-hidden />
            </button>
            <ChoixLangue id="langue-vers" libelle="Vers" valeur={vers} onChange={choisirVers} options={options} />
          </div>
          <form
            className="mt-4"
            onSubmit={(e) => {
              e.preventDefault();
              lancer({ de, vers, texte }, { force: true });
            }}
          >
            <label htmlFor="texte-a-traduire" className="sr-only">Texte en {enMinuscule(de)}</label>
            <div className="relative">
              <textarea
                id="texte-a-traduire"
                value={texte}
                onChange={(e) => setTexte(e.target.value.slice(0, MAX_TEXTE))}
                onFocus={prechauffer}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    lancer({ de, vers, texte }, { force: true });
                  }
                }}
                maxLength={MAX_TEXTE}
                rows={5}
                lang={CODES[de]}
                placeholder={de === 'francais' ? 'Écris une phrase en français' : `Écris en ${enMinuscule(de)}`}
                aria-describedby="compteur-texte"
                className="block min-h-[9rem] w-full resize-y rounded-2xl border-2 border-nuit-900/10 bg-white p-4 pr-12 text-lg leading-relaxed text-nuit-900 placeholder:text-ardoise/80 focus:border-teal-500 focus:outline-none"
              />
              {texte && (
                <button
                  type="button"
                  onClick={() => setTexte('')}
                  className="absolute right-1.5 top-1.5 inline-flex h-10 w-10 items-center justify-center rounded-full text-ardoise hover:bg-sable/60 hover:text-nuit-900"
                  aria-label="Effacer le texte"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p id="compteur-texte" className={`text-sm tabular-nums ${reste < 40 ? 'font-bold text-brique-600' : 'text-ardoise'}`}>
                {texte.length} / {MAX_TEXTE}<span className="sr-only"> signes</span>
              </p>
              <button type="submit" disabled={!texte.trim()} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 disabled:opacity-50">
                Traduire
              </button>
            </div>
          </form>
        </div>

        {/* ------------------------------------------- le resultat */}
        <div
          className="min-h-[12rem] rounded-3xl p-4 shadow-card ring-1 ring-nuit-900/5 sm:p-5"
          style={{ background: fVers?.clair ?? '#FFFDF8' }}
          aria-live="polite"
          aria-busy={phase === 'charge'}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-nuit-900">
            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: fVers?.couleur }} aria-hidden />
            {nomDe(vers)}
          </p>
          {phase === 'vide' && <p className="mt-4 text-lg text-ardoise">La traduction s’affiche ici.</p>}
          {phase === 'charge' && (
            <p className="mt-4 flex items-center gap-2 text-ardoise">
              <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden /> Traduction…
            </p>
          )}
          {phase === 'pret' && resultat && (
            <div className="mt-3">
              <p className="whitespace-pre-line font-display text-2xl font-bold leading-snug text-nuit-900 sm:text-3xl" lang={CODES[demande.vers]}>
                {resultat.traduction}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Confiance resultat={resultat} />
                <BoutonCopier texte={resultat.traduction} />
              </div>
              {resultat.variantes?.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-nuit-900">Autres façons de dire</p>
                  <ul className="mt-1 space-y-1">
                    {resultat.variantes.map((v) => <li key={v} className="text-lg text-nuit-800" lang={CODES[demande.vers]}>{v}</li>)}
                  </ul>
                </div>
              )}
              {resultat.note && <p className="mt-4 rounded-2xl bg-paper/80 p-3 text-sm text-nuit-800 ring-1 ring-nuit-900/10">{resultat.note}</p>}
            </div>
          )}
          {phase === 'indisponible' && (
            <div className="mt-3">
              <p className="font-display text-xl font-bold text-nuit-900">La traduction automatique revient bientôt.</p>
              <p className="mt-2 text-nuit-800">
                Elle est arrêtée pour le moment. En attendant, voici ce que le dictionnaire et le cours de Toloba disent de ton texte.
              </p>
              <button type="button" onClick={() => lancer({ de, vers, texte }, { force: true })} className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-paper px-4 text-sm font-bold text-nuit-900 ring-1 ring-nuit-900/15 hover:bg-white">
                <RotateCcw className="h-4 w-4" aria-hidden /> Réessayer
              </button>
            </div>
          )}
          {phase === 'a-lancer' && (
            <div className="mt-4">
              <p className="text-lg text-ardoise">Appuie sur Traduire pour lancer la traduction automatique.</p>
              <EssaisRestants n={essaisAffiches} className="mt-2" />
            </div>
          )}
          {phase === 'pro' && (
            <AvisPro className="mt-3" retour="/traduire" message={etat.refus?.code === 'CONNEXION_REQUISE' ? etat.refus.message : undefined} pub={etat.refus?.corps?.pub} fonction={etat.refus?.corps?.fonction} />
          )}
          {phase === 'pret' && resultat?.source === 'api' && essais !== null && <EssaisRestants n={essais} className="mt-4" />}
          {phase === 'pret' && resultat?.source === 'api' && <InclusPro className="mt-4">Traduction incluse dans ton compte Pro</InclusPro>}
          {phase === 'erreur' && (
            <div className="mt-3">
              <p role="alert" className="font-semibold text-brique-600">{etat.message}</p>
              <button type="button" onClick={() => lancer({ de, vers, texte }, { force: true })} className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-paper px-4 text-sm font-bold text-nuit-900 ring-1 ring-nuit-900/15 hover:bg-white">
                <RotateCcw className="h-4 w-4" aria-hidden /> Réessayer
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-nuit-700">
        La traduction automatique peut se tromper, surtout en tshiluba et en kikongo ya leta. Les traductions vérifiées par l’équipe passent avant la machine, et chacun peut en proposer une meilleure.
      </p>

      {/* ------------------------------------------- ce que Toloba sait */}
      {analyse && demande && phase !== 'charge' && phase !== 'vide' && (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            {(phase === 'pret' || phase === 'indisponible') && (
              <Proposer key={`${demande.de}|${demande.vers}|${demande.texte}`} demande={demande} machine={phase === 'pret' && resultat?.source === 'api' ? resultat.traduction : ''} />
            )}
            <MotAMot mots={analyse.mots} demande={demande} />
            {phase === 'indisponible' && !analyse.mots.length && !analyse.proches.length && (
              <p className="rounded-3xl bg-paper p-5 text-nuit-800 shadow-soft ring-1 ring-nuit-900/5">
                Aucun mot de ce texte n’est encore au dictionnaire de Toloba. Essaie une phrase plus courte, ou cherche mot par mot dans le{' '}
                <Link href={`/${demande.de === 'francais' ? demande.vers : demande.de}/dictionnaire`} className="font-bold text-teal-700 underline">dictionnaire</Link>.
              </p>
            )}
          </div>
          {!analyse.cours && <Proches proches={analyse.proches} />}
        </div>
      )}

      {/* ------------------------------------------- l'historique */}
      {historique.length > 0 && (
        <section aria-labelledby="titre-historique" className="mt-8">
          <div className="flex items-center justify-between gap-3">
            <h2 id="titre-historique" className="flex items-center gap-2 font-display text-lg font-bold text-nuit-900">
              <History className="h-5 w-5 text-ardoise" aria-hidden /> Tes dernières traductions
            </h2>
            <button type="button" onClick={effacerHistorique} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ardoise hover:bg-sable/60 hover:text-nuit-900">
              <Trash2 className="h-4 w-4" aria-hidden /> Effacer
            </button>
          </div>
          <p className="text-xs text-ardoise">Gardées sur cet appareil seulement.</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {historique.map((x) => (
              <li key={`${x.de}|${x.vers}|${x.texte}`}>
                <button type="button" onClick={() => reprendre(x)} className="block min-h-[48px] w-full rounded-2xl bg-paper px-4 py-2.5 text-left ring-1 ring-nuit-900/10 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
                  <span className="block text-xs font-bold text-ardoise">{nomDe(x.de)} → {nomDe(x.vers)}</span>
                  <span className="block truncate text-nuit-900" lang={CODES[x.de]}>{x.texte}</span>
                  {x.traduction && <span className="mt-0.5 flex items-baseline gap-2 truncate text-sm font-semibold text-nuit-800" lang={CODES[x.vers]}><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: FICHES[x.vers]?.couleur }} aria-hidden /><span className="truncate">{x.traduction}</span></span>}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default Traducteur;
