'use client';

// L'EDITEUR DU CONTENU DE TOLOBA.
//
// Le cours vit en JSON dans le depot du site. On ne le modifie pas ici : on
// enregistre des CORRECTIONS (un chemin dans le fichier d'origine, la nouvelle
// valeur, ou « masque » pour retirer l'element), que la construction du site
// applique. « Publier » met les brouillons en ligne et relance la construction
// (crochet Vercel), sinon ils partent au prochain deploiement.
//
// Les donnees d'origine : /contenu-brut/<langue>/<fichier> (route statique du site).

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, Eye, EyeOff, RotateCcw, Search, Send, Undo2 } from 'lucide-react';

import {
  Badge, Bouton, Carte, Chargement, Choix, Erreur, Vide, classeChamp, CLES_LANGUES, NOM_LANGUE, nombre, useAdmin, useCharger,
} from '../outils';

const FICHIERS = [['cours', 'Le cours'], ['conversations', 'Conversations'], ['chansons', 'Chansons'], ['dictionnaire', 'Dictionnaire']];

const LIBELLES = {
  unites: 'Unités', lecons: 'Leçons', phrases: 'Phrases', nouveaux: 'Mots nouveaux', exercices: 'Exercices', situations: 'Situations',
  plusLoin: 'Pour aller plus loin', scene: 'Scène', lexique: 'Lexique', grammaire: 'Grammaire', proverbes: 'Proverbes', culture: 'Culture',
  presentation: 'Présentation', accroche: 'Accroche', prononciation: 'Prononciation', intro: 'Introduction', sons: 'Sons', tons: 'Tons',
  titre: 'Titre', texte: 'Texte', fr: 'Français', variantesFr: 'Autres traductions acceptées', objectif: 'Objectif', resume: 'Résumé',
  blocs: 'Blocs', sens: 'Sens', mot: 'Mot', nature: 'Nature', exemple: 'Exemple', note: 'Note', autresFr: 'Autres sens', pluriel: 'Pluriel',
  classe: 'Classe', conversations: 'Conversations', chansons: 'Chansons', vers: 'Vers', paroles: 'Paroles', entrees: 'Entrées',
  credits: 'Crédits', aVerifier: 'À vérifier', consigne: 'Consigne', reponse: 'Réponse', options: 'Choix', nom: 'Nom', autonyme: 'Nom dans la langue',
  personnages: 'Personnages', bulle: 'Bulle', repliques: 'Répliques', lignes: 'Répliques', qui: 'Qui parle', explication: 'Explication',
  exemples: 'Exemples', toi: 'Ton rôle', type: 'Type', id: 'Identifiant', cle: 'Clé', unite: 'Unité', langue: 'Langue', genre: 'Genre',
  melodie: 'Mélodie', source: 'Source', lien: 'Lien', licence: 'Licence', echange: 'Échange', question: 'Question', fin: 'Fin',
};
const libelle = (k) => (/^\d+$/.test(String(k)) ? `n° ${Number(k) + 1}` : LIBELLES[k] || k);

// Ce qui ne se corrige pas d'ici : identifiants et reglages techniques, dont le
// site depend pour relier les choses entre elles.
const LECTURE_SEULE = new Set(['id', 'cle', 'unite', 'melodie', 'type', 'source', 'lien', 'traduitDe', 'decor', 'moment', 'paysage', 'age', 'peau', 'coiffure', 'pose', 'regard', 'tient', 'tenue', 'image', 'nouveaux', 'langue', 'licence']);
// Les tableaux dont on peut retirer un element sans casser le reste.
const MASQUABLES = new Set(['lecons', 'proverbes', 'conversations', 'chansons', 'entrees', 'grammaire', 'situations', 'exemples']);
const PAR_PAGE = 40;

const lire = (obj, chemin) => chemin.reduce((o, k) => (o == null ? undefined : o[k]), obj);
const sansAccents = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Le nom d'un element : son titre, son texte, son mot… */
function titreDe(v) {
  if (v == null) return '—';
  if (typeof v !== 'object') return String(v);
  if (Array.isArray(v)) return `${v.length} élément${v.length > 1 ? 's' : ''}`;
  const t = v.titre || v.texte || v.mot || v.paroles || v.nom || v.question || v.consigne || v.id || v.cle || Object.values(v).find((x) => typeof x === 'string');
  return t ? String(t) : '—';
}
const court = (s, n = 90) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

export default function Contenus({ params }) {
  const { envoyer } = useAdmin();
  const [langue, setLangue] = useState(params?.get('langue') && CLES_LANGUES.includes(params.get('langue')) ? params.get('langue') : 'lingala');
  const [fichier, setFichier] = useState('cours');
  const [brut, setBrut] = useState({ data: null, erreur: null, chargement: true });
  const [chemin, setChemin] = useState([]);
  const [page, setPage] = useState(0);
  const [recherche, setRecherche] = useState(params?.get('q') || '');
  const [resultats, setResultats] = useState(null);
  const [surligne, setSurligne] = useState(null);
  const [publication, setPublication] = useState(null);
  const qInitiale = useRef(params?.get('q') || '');

  const corrFichier = useCharger(`/corrections?langue=${langue}&fichier=${fichier}`);
  const corrToutes = useCharger('/corrections');
  const recharger = () => {
    corrFichier.recharger();
    corrToutes.recharger();
  };
  const corrections = useMemo(() => new Map((corrFichier.donnees?.data || []).map((c) => [c.chemin, c])), [corrFichier.donnees]);
  const enAttente = (corrToutes.donnees?.data || []).filter((c) => c.enAttente);
  const publiees = (corrToutes.donnees?.data || []).filter((c) => c.publieLe && !c.enAttente).length;

  useEffect(() => {
    let vivant = true;
    setBrut({ data: null, erreur: null, chargement: true });
    setChemin([]);
    setPage(0);
    setResultats(null);
    fetch(`/contenu-brut/${langue}/${fichier}`)
      .then((r) => {
        if (r.status === 404) throw new Error('Ce fichier n’existe pas encore pour cette langue.');
        if (!r.ok) throw new Error(`Erreur ${r.status}`);
        return r.json();
      })
      .then((d) => vivant && setBrut({ data: d, erreur: null, chargement: false }))
      .catch((e) => vivant && setBrut({ data: null, erreur: e.message, chargement: false }));
    return () => {
      vivant = false;
    };
  }, [langue, fichier]);

  const chercher = useCallback((q) => {
    const d = brut.data;
    const cible = sansAccents(q.trim());
    if (!d || cible.length < 2) {
      setResultats(null);
      return;
    }
    const trouves = [];
    const parcourir = (v, c) => {
      if (trouves.length >= 80) return;
      if (typeof v === 'string') {
        if (sansAccents(v).includes(cible)) trouves.push({ chemin: c, valeur: v });
      } else if (Array.isArray(v)) v.forEach((x, i) => parcourir(x, [...c, String(i)]));
      else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => parcourir(x, [...c, k]));
    };
    parcourir(d, []);
    setResultats(trouves);
  }, [brut.data]);

  // Venu d'un signalement : la recherche est lancee des que le fichier est la.
  useEffect(() => {
    if (brut.data && qInitiale.current) {
      chercher(qInitiale.current);
      qInitiale.current = '';
    }
  }, [brut.data, chercher]);

  const allerA = (c, champ = null) => {
    setChemin(c);
    setPage(0);
    setSurligne(champ);
  };
  const ouvrirResultat = (r) => {
    // On ouvre l'objet qui contient le champ, et on le montre.
    const parent = r.chemin.slice(0, -1);
    const dernier = r.chemin[r.chemin.length - 1];
    if (/^\d+$/.test(dernier) && Array.isArray(lire(brut.data, parent))) {
      // une chaine dans une liste (ex. variantesFr) : on ouvre l'objet au-dessus
      allerA(parent.slice(0, -1), parent[parent.length - 1]);
    } else {
      allerA(parent, dernier);
    }
  };

  const sauver = async (c, avant, valeur, masque = false) => {
    await envoyer('PUT', '/corrections', { langue, fichier, chemin: c.join('/'), avant, ...(masque ? { masque: true } : { valeur }) });
    recharger();
  };
  const annuler = async (corr) => {
    await envoyer('DELETE', `/corrections/${corr.id}`);
    recharger();
  };
  const publier = async () => {
    if (!window.confirm(`Publier ${enAttente.length} correction${enAttente.length > 1 ? 's' : ''} ? Elles seront visibles par tous les élèves.`)) return;
    setPublication({ etat: 'envoi' });
    try {
      const r = await envoyer('POST', '/corrections/publier');
      setPublication({ etat: 'fait', ...r.data });
      recharger();
    } catch (e) {
      setPublication({ etat: 'erreur', message: e.message });
    }
  };

  const noeud = brut.data ? lire(brut.data, chemin) : null;

  return (
    <div className="space-y-5">
      <Carte
        titre={`Corrections en attente de publication (${enAttente.length})`}
        action={<Bouton variante="vert" disabled={!enAttente.length} occupe={publication?.etat === 'envoi'} onClick={publier}><Send className="h-4 w-4" aria-hidden /> Publier</Bouton>}
      >
        {publication?.etat === 'fait' && (
          <p className="mb-3 rounded-2xl bg-teal-50 p-3 text-sm text-teal-800 ring-1 ring-teal-200">
            {publication.publiees} correction{publication.publiees > 1 ? 's' : ''} publiée{publication.publiees > 1 ? 's' : ''}{publication.retirees ? `, ${publication.retirees} retour${publication.retirees > 1 ? 's' : ''} à l’original` : ''}.{' '}
            {publication.deploiement === 'lance'
              ? 'Le site se reconstruit : les changements seront en ligne dans quelques minutes.'
              : publication.deploiement === 'sans-crochet'
                ? 'Elles partiront au prochain déploiement du site. Pour une mise en ligne immédiate, il faut ajouter TOLOBA_DEPLOY_HOOK (crochet de déploiement Vercel) dans la configuration du serveur.'
                : `La reconstruction du site n’a pas pu être lancée (${publication.deploiement}) : les corrections partiront au prochain déploiement.`}
          </p>
        )}
        {publication?.etat === 'erreur' && <div className="mb-3"><Erreur message={publication.message} /></div>}
        {corrToutes.erreur && <Erreur message={corrToutes.erreur} recharger={corrToutes.recharger} />}
        {!enAttente.length ? (
          <p className="text-sm text-ardoise">Rien en attente. {publiees ? `${nombre(publiees)} correction${publiees > 1 ? 's' : ''} déjà en ligne.` : ''}</p>
        ) : (
          <ul className="divide-y divide-nuit-900/10 text-sm">
            {enAttente.map((c) => (
              <li key={c.id} className="flex flex-wrap items-start justify-between gap-2 py-2">
                <button type="button" className="min-h-[40px] flex-1 text-left" onClick={() => { setLangue(c.langue); setFichier(c.fichier); setTimeout(() => allerA(c.chemin.split('/').slice(0, -1), c.chemin.split('/').pop()), 400); }}>
                  <span className="text-xs text-ardoise">{NOM_LANGUE[c.langue] || c.langue} · {c.fichier} · {c.chemin.split('/').map(libelle).join(' › ')}</span>
                  <span className="block">
                    {c.masque ? <Badge ton="rouge">Masqué du site</Badge>
                      : c.valeur === null ? <Badge>Retour à l’original</Badge>
                        : <><s className="text-ardoise">{court(String(typeof c.avant === 'object' ? JSON.stringify(c.avant) : c.avant ?? ''), 60)}</s> → <b>{court(String(typeof c.valeur === 'object' ? JSON.stringify(c.valeur) : c.valeur), 80)}</b></>}
                  </span>
                </button>
                <Bouton variante="doux" onClick={() => annuler(c)}><Undo2 className="h-4 w-4" aria-hidden /> Annuler</Bouton>
              </li>
            ))}
          </ul>
        )}
      </Carte>

      <Carte>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_2fr]">
          <Choix valeur={langue} onChange={setLangue} options={CLES_LANGUES.map((l) => [l, NOM_LANGUE[l] || l])} aria-label="Langue" />
          <Choix valeur={fichier} onChange={setFichier} options={FICHIERS} aria-label="Fichier" />
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); chercher(recherche); }}>
            <input value={recherche} onChange={(e) => setRecherche(e.target.value)} className={classeChamp} placeholder="Chercher un mot, une phrase, une traduction…" aria-label="Chercher dans le fichier" />
            <Bouton type="submit"><Search className="h-4 w-4" aria-hidden /><span className="sr-only">Chercher</span></Bouton>
          </form>
        </div>

        {resultats && (
          <div className="mt-4 rounded-2xl bg-creme p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-bold text-nuit-900">{resultats.length >= 80 ? 'Plus de 80 résultats (les 80 premiers)' : `${resultats.length} résultat${resultats.length > 1 ? 's' : ''}`}</p>
              <button type="button" onClick={() => setResultats(null)} className="min-h-[40px] px-2 text-sm font-semibold text-ardoise">Fermer</button>
            </div>
            <ul className="max-h-72 space-y-1 overflow-y-auto">
              {resultats.map((r) => (
                <li key={r.chemin.join('/')}>
                  <button type="button" onClick={() => ouvrirResultat(r)} className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-sable/60">
                    <span className="block text-xs text-ardoise">{cheminLisible(brut.data, r.chemin)}</span>
                    <span className="text-nuit-900">{court(r.valeur, 140)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav aria-label="Position dans le fichier" className="mt-4 flex flex-wrap items-center gap-1 text-sm">
          <button type="button" onClick={() => allerA([])} className="min-h-[36px] rounded-lg px-2 font-bold text-teal-700 hover:bg-sable/60">{FICHIERS.find((f) => f[0] === fichier)?.[1]}</button>
          {chemin.map((k, i) => (
            <span key={`${i}-${k}`} className="inline-flex items-center gap-1">
              <ChevronRight className="h-4 w-4 text-ardoise" aria-hidden />
              <button type="button" onClick={() => allerA(chemin.slice(0, i + 1))} className="min-h-[36px] max-w-[14rem] truncate rounded-lg px-2 font-semibold text-nuit-800 hover:bg-sable/60">
                {/^\d+$/.test(k) ? court(titreDe(lire(brut.data, chemin.slice(0, i + 1))), 30) : libelle(k)}
              </button>
            </span>
          ))}
        </nav>

        <div className="mt-4">
          {brut.erreur && <Erreur message={brut.erreur} />}
          {brut.chargement ? <Chargement texte="Lecture du fichier…" /> : brut.data && (
            masqueAuDessus(corrections, chemin)
              ? <Vide titre="Cet élément est masqué du site">Reviens au niveau au-dessus pour le rétablir.</Vide>
              : Array.isArray(noeud)
                ? <VueListe noeud={noeud} chemin={chemin} page={page} setPage={setPage} corrections={corrections} allerA={allerA} sauver={sauver} annuler={annuler} />
                : noeud && typeof noeud === 'object'
                  ? <VueObjet noeud={noeud} chemin={chemin} corrections={corrections} allerA={allerA} sauver={sauver} annuler={annuler} surligne={surligne} />
                  : <Vide titre="Rien ici" />
          )}
        </div>
      </Carte>
    </div>
  );
}

function cheminLisible(data, c) {
  const parts = [];
  for (let i = 0; i < c.length; i += 1) {
    const k = c[i];
    parts.push(/^\d+$/.test(k) ? court(titreDe(lire(data, c.slice(0, i + 1))), 24) : libelle(k));
  }
  return parts.join(' › ');
}

function masqueAuDessus(corrections, chemin) {
  for (let i = 1; i <= chemin.length; i += 1) {
    const c = corrections.get(chemin.slice(0, i).join('/'));
    if (c?.masque) return true;
  }
  return false;
}

function VueListe({ noeud, chemin, page, setPage, corrections, allerA, sauver, annuler }) {
  const cle = chemin[chemin.length - 1];
  const primitifs = noeud.every((x) => x === null || typeof x !== 'object');
  if (primitifs) {
    return <ChampListe chemin={chemin} original={noeud} correction={corrections.get(chemin.join('/'))} sauver={sauver} annuler={annuler} lectureSeule={LECTURE_SEULE.has(cle)} />;
  }
  const pages = Math.ceil(noeud.length / PAR_PAGE);
  const debut = page * PAR_PAGE;
  const masquable = MASQUABLES.has(cle);
  return (
    <div>
      <p className="mb-2 text-sm text-ardoise">{libelle(cle)} : {nombre(noeud.length)} élément{noeud.length > 1 ? 's' : ''}{pages > 1 ? `, page ${page + 1} sur ${pages}` : ''}.</p>
      <ul className="divide-y divide-nuit-900/10 rounded-2xl bg-white ring-1 ring-nuit-900/10">
        {noeud.slice(debut, debut + PAR_PAGE).map((x, j) => {
          const i = debut + j;
          const c = [...chemin, String(i)];
          const corr = corrections.get(c.join('/'));
          const masque = corr?.masque;
          const modifie = [...corrections.keys()].some((k) => k.startsWith(`${c.join('/')}/`));
          return (
            <li key={i} className={`flex items-center gap-2 px-3 py-1.5 ${masque ? 'bg-brique-50' : ''}`}>
              <button type="button" disabled={masque} onClick={() => allerA(c)} className="flex min-h-[44px] flex-1 items-center gap-3 text-left disabled:cursor-not-allowed">
                <span className="w-10 shrink-0 text-xs tabular-nums text-ardoise">{i + 1}</span>
                <span className={`flex-1 ${masque ? 'text-ardoise line-through' : 'text-nuit-900'}`}>{court(titreDe(x))}</span>
                {modifie && <Badge ton="or">corrigé</Badge>}
                {!masque && <ChevronRight className="h-4 w-4 text-ardoise" aria-hidden />}
              </button>
              {masquable && (masque
                ? <Bouton variante="doux" onClick={() => annuler(corr)} title="Remettre sur le site"><Eye className="h-4 w-4" aria-hidden /> Rétablir</Bouton>
                : <button type="button" onClick={() => window.confirm(`Masquer « ${court(titreDe(x), 50)} » du site ?`) && sauver(c, null, null, true)} className="inline-flex h-10 items-center gap-1 rounded-xl px-2 text-xs font-bold text-brique-600 hover:bg-brique-50" title="Masquer du site"><EyeOff className="h-4 w-4" aria-hidden /><span className="hidden sm:inline">Masquer</span></button>)}
            </li>
          );
        })}
      </ul>
      {pages > 1 && (
        <div className="mt-3 flex items-center justify-between">
          <Bouton variante="doux" disabled={page === 0} onClick={() => setPage(page - 1)}>Précédent</Bouton>
          <span className="text-sm text-ardoise">{debut + 1} à {Math.min(noeud.length, debut + PAR_PAGE)}</span>
          <Bouton variante="doux" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Suivant</Bouton>
        </div>
      )}
    </div>
  );
}

function VueObjet({ noeud, chemin, corrections, allerA, sauver, annuler, surligne }) {
  const entrees = Object.entries(noeud);
  const simples = entrees.filter(([, v]) => v === null || typeof v !== 'object');
  const listesSimples = entrees.filter(([, v]) => Array.isArray(v) && v.length <= 12 && v.every((x) => x === null || typeof x !== 'object'));
  const composes = entrees.filter(([k, v]) => v && typeof v === 'object' && !listesSimples.some(([k2]) => k2 === k));
  return (
    <div className="space-y-4">
      {simples.length > 0 && (
        <div className="space-y-3">
          {simples.map(([k, v]) => {
            const c = [...chemin, k];
            return <ChampContenu key={k} cle={k} chemin={c} original={v} correction={corrections.get(c.join('/'))} sauver={sauver} annuler={annuler} surligne={surligne === k} />;
          })}
        </div>
      )}
      {listesSimples.map(([k, v]) => {
        const c = [...chemin, k];
        return (
          <div key={k} className={surligne === k ? 'rounded-2xl ring-4 ring-or-200' : ''}>
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-ardoise">{libelle(k)}</p>
            <ChampListe chemin={c} original={v} correction={corrections.get(c.join('/'))} sauver={sauver} annuler={annuler} lectureSeule={LECTURE_SEULE.has(k)} />
          </div>
        );
      })}
      {composes.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ardoise">À l’intérieur</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {composes.map(([k, v]) => {
              const c = [...chemin, k];
              const modifie = [...corrections.keys()].some((x) => x === c.join('/') || x.startsWith(`${c.join('/')}/`));
              return (
                <button key={k} type="button" onClick={() => allerA(c)} className="flex min-h-[52px] items-center gap-3 rounded-2xl bg-white px-4 py-2 text-left ring-1 ring-nuit-900/10 hover:bg-sable/40">
                  <span className="flex-1">
                    <span className="block font-semibold text-nuit-900">{libelle(k)}</span>
                    <span className="block text-xs text-ardoise">{Array.isArray(v) ? `${nombre(v.length)} élément${v.length > 1 ? 's' : ''}` : court(titreDe(v), 60)}</span>
                  </span>
                  {modifie && <Badge ton="or">corrigé</Badge>}
                  <ChevronRight className="h-4 w-4 text-ardoise" aria-hidden />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/** Un champ simple (texte, nombre, vrai/faux) avec sa correction eventuelle. */
function ChampContenu({ cle, chemin, original, correction, sauver, annuler, surligne }) {
  const corrige = correction && !correction.masque && correction.valeur !== null;
  const retourEnAttente = correction && !correction.masque && correction.valeur === null;
  const actuel = corrige ? correction.valeur : original;
  const [brouillon, setBrouillon] = useState(actuel ?? '');
  const [etat, setEtat] = useState(null);
  const ref = useRef(null);
  useEffect(() => setBrouillon(actuel ?? ''), [actuel]);
  useEffect(() => {
    if (surligne) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [surligne]);
  const lectureSeule = LECTURE_SEULE.has(cle);
  const typeNombre = typeof original === 'number';
  const change = String(brouillon) !== String(actuel ?? '');

  const enregistrer = async (valeur) => {
    setEtat('envoi');
    try {
      await sauver(chemin, original, valeur);
      setEtat(null);
    } catch (e) {
      setEtat(e.message);
    }
  };

  return (
    <div ref={ref} className={`rounded-2xl p-3 ring-1 ${corrige ? 'bg-or-50 ring-or-200' : 'bg-white ring-nuit-900/10'} ${surligne ? 'ring-4 ring-or-300' : ''}`}>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-ardoise">{libelle(cle)}</span>
        <span className="flex items-center gap-2">
          {corrige && <Badge ton="or">{correction.enAttente ? 'corrigé, à publier' : 'corrigé, en ligne'}</Badge>}
          {retourEnAttente && <Badge>retour à l’original, à publier</Badge>}
        </span>
      </div>
      {typeof original === 'boolean' ? (
        <label className="flex min-h-[40px] items-center gap-3 text-sm">
          <input type="checkbox" checked={Boolean(actuel)} disabled={lectureSeule || etat === 'envoi'} onChange={(e) => enregistrer(e.target.checked)} className="h-5 w-5" />
          {actuel ? 'Oui' : 'Non'}
        </label>
      ) : lectureSeule ? (
        <p className="text-sm text-nuit-800">{original === null ? '—' : String(original)}</p>
      ) : (
        <>
          {String(actuel ?? '').length > 70 || String(actuel ?? '').includes('\n') ? (
            <textarea value={brouillon} onChange={(e) => setBrouillon(e.target.value)} rows={Math.min(14, Math.max(3, Math.ceil(String(brouillon).length / 80)))} className={`${classeChamp} py-2 leading-relaxed`} />
          ) : (
            <input value={brouillon} inputMode={typeNombre ? 'decimal' : undefined} onChange={(e) => setBrouillon(e.target.value)} className={classeChamp} />
          )}
          {corrige && <p className="mt-1 text-xs text-ardoise">Original : <span className="text-nuit-800">{original === null ? '—' : String(original)}</span></p>}
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            {(corrige || retourEnAttente) && (
              <Bouton variante="doux" onClick={() => (retourEnAttente ? enregistrer(correction.publieValeur) : !correction.publieLe ? annuler(correction) : enregistrer(original))}>
                <RotateCcw className="h-4 w-4" aria-hidden /> {retourEnAttente ? 'Garder la correction' : 'Revenir à l’original'}
              </Bouton>
            )}
            {change && <Bouton variante="doux" onClick={() => setBrouillon(actuel ?? '')}>Annuler</Bouton>}
            {change && (
              <Bouton variante="vert" occupe={etat === 'envoi'} onClick={() => enregistrer(typeNombre && brouillon !== '' && !Number.isNaN(Number(brouillon)) ? Number(brouillon) : brouillon)}>
                Enregistrer
              </Bouton>
            )}
          </div>
        </>
      )}
      {etat && etat !== 'envoi' && <div className="mt-2"><Erreur message={etat} /></div>}
    </div>
  );
}

/** Une liste de textes (traductions acceptees, sens…) : une ligne par element. */
function ChampListe({ chemin, original, correction, sauver, annuler, lectureSeule }) {
  const corrige = correction && !correction.masque && correction.valeur !== null;
  const actuel = corrige ? correction.valeur : original;
  const texte = (actuel || []).map((x) => (x == null ? '' : String(x))).join('\n');
  const [brouillon, setBrouillon] = useState(texte);
  const [etat, setEtat] = useState(null);
  useEffect(() => setBrouillon(texte), [texte]);
  if (lectureSeule) return <p className="text-sm text-nuit-800">{(original || []).join(', ') || '—'}</p>;
  const enregistrer = async () => {
    setEtat('envoi');
    try {
      await sauver(chemin, original, brouillon.split('\n').map((s) => s.trim()).filter(Boolean));
      setEtat(null);
    } catch (e) {
      setEtat(e.message);
    }
  };
  return (
    <div className={`rounded-2xl p-3 ring-1 ${corrige ? 'bg-or-50 ring-or-200' : 'bg-white ring-nuit-900/10'}`}>
      <textarea value={brouillon} onChange={(e) => setBrouillon(e.target.value)} rows={Math.min(10, Math.max(2, brouillon.split('\n').length + 1))} className={`${classeChamp} py-2`} aria-label="Un élément par ligne" />
      <p className="mt-1 text-xs text-ardoise">Un élément par ligne.{corrige ? ` Original : ${(original || []).join(' / ')}` : ''}</p>
      <div className="mt-2 flex flex-wrap justify-end gap-2">
        {corrige && <Bouton variante="doux" onClick={() => (!correction.publieLe ? annuler(correction) : sauver(chemin, original, original))}><RotateCcw className="h-4 w-4" aria-hidden /> Revenir à l’original</Bouton>}
        {brouillon !== texte && <Bouton variante="vert" occupe={etat === 'envoi'} onClick={enregistrer}>Enregistrer</Bouton>}
      </div>
      {etat && etat !== 'envoi' && <div className="mt-2"><Erreur message={etat} /></div>}
    </div>
  );
}

