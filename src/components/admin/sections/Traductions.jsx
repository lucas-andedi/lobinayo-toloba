'use client';

// LE TRADUCTEUR, COTE EQUIPE (/traduire).
//
// Trois vues : les propositions des visiteurs, les traductions les plus
// demandees, celles deja verifiees. Une traduction corrigee ici, ou une
// proposition acceptee, devient « verifiee » : l'API la sert desormais a la
// place du modele (toloba-traducteur.controller.js).

import { useEffect, useState } from 'react';
import { Check, PenLine, Plus, RotateCcw, Trash2, X } from 'lucide-react';

import {
  Badge, Bouton, Carte, Champ, Chargement, Chiffre, Choix, Erreur, Fenetre, Tableau, Vide, classeChamp, date, nombre, NOM_LANGUE, useAdmin, useCharger,
} from '../outils';

const NOMS = { francais: 'Français', ...NOM_LANGUE };
const OPTIONS = ['francais', 'lingala', 'kiswahili', 'kikongo', 'tshiluba'].map((l) => [l, NOMS[l]]);
const VUES = [
  ['propositions', 'Propositions'],
  ['frequentes', 'Les plus demandées'],
  ['verifiees', 'Vérifiées'],
];
const STATUTS = [
  ['nouvelle', 'À relire'],
  ['acceptee', 'Acceptées'],
  ['refusee', 'Refusées'],
];

const sens = (x) => `${NOMS[x.de] ?? x.de} → ${NOMS[x.vers] ?? x.vers}`;

function BadgeConfiance({ t }) {
  if (t.verifiee) return <Badge ton="vert">Vérifiée</Badge>;
  const c = t.resultat?.confiance;
  if (c === 'haute') return <Badge ton="nuit">Haute</Badge>;
  if (c === 'moyenne') return <Badge ton="or">Moyenne</Badge>;
  return <Badge ton="rouge">À vérifier</Badge>;
}

/** Une proposition de visiteur : on peut retoucher le texte avant d'accepter. */
function Proposition({ p, decider }) {
  const [texte, setTexte] = useState(p.proposition);
  const [occupe, setOccupe] = useState('');
  const agir = async (statut) => {
    setOccupe(statut);
    try {
      await decider(p, statut, texte.trim());
    } finally {
      setOccupe('');
    }
  };
  return (
    <article className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge ton="nuit">{sens(p)}</Badge>
        {p.origine === 'studio-traduction' && <Badge ton="or">Studio : traduction corrigée</Badge>}
        {p.origine === 'studio-redaction' && <Badge ton="or">Studio : texte rédigé corrigé</Badge>}
        <span className="text-xs text-ardoise">{date(p.createdAt, true)}{p.userId ? ' · compte Lobinayo' : ' · visiteur'}</span>
        {p.statut === 'acceptee' && <Badge ton="vert">Acceptée</Badge>}
        {p.statut === 'refusee' && <Badge ton="rouge">Refusée</Badge>}
      </div>
      <dl className="mt-3 space-y-2 text-sm">
        <div><dt className="text-xs font-bold uppercase tracking-wider text-ardoise">Texte</dt><dd className="font-display text-base font-bold text-nuit-900">{p.texte}</dd></div>
        <div><dt className="text-xs font-bold uppercase tracking-wider text-ardoise">La machine</dt><dd className="text-nuit-800">{p.machine || <span className="text-ardoise">(aucune traduction automatique)</span>}</dd></div>
        {p.commentaire && <div><dt className="text-xs font-bold uppercase tracking-wider text-ardoise">Commentaire</dt><dd className="whitespace-pre-line rounded-2xl bg-creme p-3 text-nuit-800">« {p.commentaire} »</dd></div>}
      </dl>
      <label className="mt-3 block">
        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-ardoise">Proposition {p.statut === 'nouvelle' ? '(modifiable avant d’accepter)' : ''}</span>
        <textarea value={texte} onChange={(e) => setTexte(e.target.value)} rows={2} maxLength={1200} className={`${classeChamp} py-2 text-base`} />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {p.statut !== 'acceptee' && <Bouton variante="vert" occupe={occupe === 'acceptee'} disabled={!texte.trim()} onClick={() => agir('acceptee')}><Check className="h-4 w-4" aria-hidden /> Accepter</Bouton>}
        {p.statut === 'nouvelle' && <Bouton variante="rouge" occupe={occupe === 'refusee'} onClick={() => agir('refusee')}><X className="h-4 w-4" aria-hidden /> Refuser</Bouton>}
        {p.statut !== 'nouvelle' && <Bouton variante="doux" occupe={occupe === 'nouvelle'} onClick={() => agir('nouvelle')}><RotateCcw className="h-4 w-4" aria-hidden /> Remettre à relire</Bouton>}
      </div>
      {p.statut === 'acceptee' && <p className="mt-2 text-xs text-ardoise">Acceptée : c’est désormais la traduction vérifiée de ce texte. Pour la changer, corrige-la dans « Vérifiées ».</p>}
    </article>
  );
}

/** La fenetre « Corriger » : la correction devient une traduction verifiee. */
function Correction({ t, fermer, enregistrer }) {
  const [traduction, setTraduction] = useState(t?.resultat?.traduction ?? '');
  const [note, setNote] = useState(t?.verifiee ? t?.resultat?.note ?? '' : '');
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState('');
  useEffect(() => {
    setTraduction(t?.resultat?.traduction ?? '');
    setNote(t?.verifiee ? t?.resultat?.note ?? '' : '');
    setErreur('');
  }, [t]);
  const envoyer = async (e) => {
    e.preventDefault();
    setOccupe(true);
    setErreur('');
    try {
      await enregistrer({ de: t.de, vers: t.vers, texte: t.texte, traduction: traduction.trim(), ...(note.trim() ? { note: note.trim() } : {}) });
      fermer();
    } catch (x) {
      setErreur(x.message);
    } finally {
      setOccupe(false);
    }
  };
  return (
    <Fenetre titre="Corriger la traduction" ouvert={Boolean(t)} fermer={fermer}>
      {t && (
        <form onSubmit={envoyer} className="space-y-4">
          <div>
            <Badge ton="nuit">{sens(t)}</Badge>
            <p className="mt-2 font-display text-lg font-bold text-nuit-900">{t.texte}</p>
            {!t.verifiee && t.resultat?.note && <p className="mt-1 text-sm text-ardoise">Note de la machine : {t.resultat.note}</p>}
          </div>
          <Champ libelle="Traduction juste">
            <textarea value={traduction} onChange={(e) => setTraduction(e.target.value)} required rows={3} maxLength={1200} className={`${classeChamp} py-2 text-base`} />
          </Champ>
          <Champ libelle="Note pour le visiteur (facultatif)" aide="Par exemple : se dit surtout entre amis.">
            <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={400} className={classeChamp} />
          </Champ>
          {erreur && <Erreur message={erreur} />}
          <div className="flex flex-wrap gap-2">
            <Bouton type="submit" variante="vert" occupe={occupe} disabled={!traduction.trim()}><Check className="h-4 w-4" aria-hidden /> Enregistrer comme vérifiée</Bouton>
            <Bouton variante="doux" onClick={fermer}>Annuler</Bouton>
          </div>
        </form>
      )}
    </Fenetre>
  );
}

/** « Ajouter une traduction verifiee » : de, vers, texte, traduction. */
function Ajout({ enregistrer }) {
  const [f, setF] = useState({ de: 'francais', vers: 'lingala', texte: '', traduction: '', note: '' });
  const [etat, setEtat] = useState({ occupe: false, message: '', erreur: '' });
  const changer = (k) => (v) => setF((x) => {
    const n = { ...x, [k]: v };
    // Deux langues differentes : choisir la meme echange les deux.
    if (k === 'de' && v === x.vers) n.vers = x.de;
    if (k === 'vers' && v === x.de) n.de = x.vers;
    return n;
  });
  const envoyer = async (e) => {
    e.preventDefault();
    setEtat({ occupe: true, message: '', erreur: '' });
    try {
      await enregistrer({ de: f.de, vers: f.vers, texte: f.texte.trim(), traduction: f.traduction.trim(), ...(f.note.trim() ? { note: f.note.trim() } : {}) });
      setEtat({ occupe: false, message: `Enregistrée : « ${f.texte.trim()} ».`, erreur: '' });
      setF((x) => ({ ...x, texte: '', traduction: '', note: '' }));
    } catch (x) {
      setEtat({ occupe: false, message: '', erreur: x.message });
    }
  };
  return (
    <Carte titre="Ajouter une traduction vérifiée">
      <form onSubmit={envoyer} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Champ libelle="De"><Choix valeur={f.de} onChange={changer('de')} options={OPTIONS} /></Champ>
          <Champ libelle="Vers"><Choix valeur={f.vers} onChange={changer('vers')} options={OPTIONS} /></Champ>
        </div>
        <Champ libelle="Texte" aide="Tel qu’un visiteur le taperait : la casse et les espaces ne comptent pas.">
          <textarea value={f.texte} onChange={(e) => changer('texte')(e.target.value)} required rows={2} maxLength={600} className={`${classeChamp} py-2 text-base`} />
        </Champ>
        <Champ libelle="Traduction">
          <textarea value={f.traduction} onChange={(e) => changer('traduction')(e.target.value)} required rows={2} maxLength={1200} className={`${classeChamp} py-2 text-base`} />
        </Champ>
        <Champ libelle="Note (facultatif)">
          <input value={f.note} onChange={(e) => changer('note')(e.target.value)} maxLength={400} className={classeChamp} />
        </Champ>
        {etat.erreur && <Erreur message={etat.erreur} />}
        {etat.message && <p role="status" className="text-sm font-semibold text-teal-700">{etat.message}</p>}
        <Bouton type="submit" variante="principal" occupe={etat.occupe} disabled={!f.texte.trim() || !f.traduction.trim()}><Plus className="h-4 w-4" aria-hidden /> Ajouter</Bouton>
      </form>
    </Carte>
  );
}

function Pages({ page, total, parPage, aller }) {
  const n = Math.max(1, Math.ceil((total || 0) / (parPage || 30)));
  if (n <= 1) return null;
  return (
    <div className="mt-4 flex items-center justify-between gap-3 text-sm text-ardoise">
      <Bouton variante="doux" disabled={page <= 1} onClick={() => aller(page - 1)}>Précédente</Bouton>
      <span>Page {page} sur {n}</span>
      <Bouton variante="doux" disabled={page >= n} onClick={() => aller(page + 1)}>Suivante</Bouton>
    </div>
  );
}

export default function Traductions({ params }) {
  const { envoyer } = useAdmin();
  const [vue, setVue] = useState(() => (VUES.some(([v]) => v === params?.get('vue')) ? params.get('vue') : 'propositions'));
  const [statut, setStatut] = useState('nouvelle');
  const [page, setPage] = useState(1);
  const [corriger, setCorriger] = useState(null);
  const [erreur, setErreur] = useState('');
  const chemin = `/traductions?${new URLSearchParams({ vue, ...(vue === 'propositions' ? { statut } : {}), page: String(page) })}`;
  const { donnees, erreur: erreurChargement, chargement, recharger } = useCharger(chemin);
  const d = donnees;

  const changerVue = (v) => {
    setVue(v);
    setPage(1);
    setErreur('');
  };

  const decider = async (p, s, proposition) => {
    setErreur('');
    try {
      await envoyer('PUT', `/traductions/propositions/${p.id}`, { statut: s, ...(proposition && proposition !== p.proposition ? { proposition } : {}) });
      recharger();
    } catch (e) {
      setErreur(e.message);
    }
  };
  const enregistrer = async (corps) => {
    await envoyer('PUT', '/traductions', corps);
    recharger();
  };
  const oublier = async (t) => {
    if (!window.confirm(`Oublier la traduction de « ${t.texte} » ? La prochaine demande la refera${t.verifiee ? ', et la vérification de l’équipe sera perdue' : ''}.`)) return;
    setErreur('');
    try {
      await envoyer('DELETE', `/traductions/${t.id}`);
      recharger();
    } catch (e) {
      setErreur(e.message);
    }
  };

  const colonnes = [
    { titre: 'Langues', rendu: (t) => <span className="whitespace-nowrap text-xs font-bold text-ardoise">{sens(t)}</span> },
    { titre: 'Texte', rendu: (t) => <span className="font-semibold text-nuit-900">{t.texte}</span> },
    ...(vue === 'frequentes' ? [{ titre: 'Demandes', droite: true, rendu: (t) => nombre(t.demandes) }] : []),
    { titre: 'Traduction', rendu: (t) => <span className="text-nuit-800">{t.resultat?.traduction}</span> },
    { titre: 'Confiance', rendu: (t) => <BadgeConfiance t={t} /> },
    ...(vue === 'verifiees' ? [{ titre: 'Le', rendu: (t) => <span className="whitespace-nowrap text-xs text-ardoise">{date(t.updatedAt)}</span> }] : []),
    {
      titre: 'Actions',
      rendu: (t) => (
        <span className="flex flex-wrap gap-1.5">
          <Bouton variante="principal" onClick={() => setCorriger(t)}><PenLine className="h-4 w-4" aria-hidden /> Corriger</Bouton>
          <Bouton variante="doux" onClick={() => oublier(t)}><Trash2 className="h-4 w-4" aria-hidden /> Oublier</Bouton>
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Vue">
        {VUES.map(([v, nom]) => (
          <button key={v} type="button" onClick={() => changerVue(v)} aria-pressed={vue === v} className={`inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-bold ${vue === v ? 'bg-nuit-900 text-creme' : 'bg-paper text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-sable/60'}`}>
            {nom}
          </button>
        ))}
      </div>

      {erreur && <Erreur message={erreur} />}
      {erreurChargement && <Erreur message={erreurChargement} recharger={recharger} />}

      {vue === 'propositions' && (
        <>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Statut">
            {STATUTS.map(([s, nom]) => (
              <button key={s} type="button" onClick={() => { setStatut(s); setPage(1); }} aria-pressed={statut === s} className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3 text-sm font-semibold ${statut === s ? 'bg-teal-500 text-white' : 'bg-sable/70 text-nuit-900 hover:bg-sable'}`}>
                {nom}
                {d?.compte?.[s] > 0 && <span className={`rounded-full px-2 text-xs font-bold ${statut === s ? 'bg-white/25' : 'bg-paper'}`}>{nombre(d.compte[s])}</span>}
              </button>
            ))}
          </div>
          {chargement && !d ? <Chargement /> : !d?.data?.length ? (
            <Vide titre={statut === 'nouvelle' ? 'Aucune proposition à relire' : 'Rien ici'}>Les visiteurs proposent une traduction depuis la page Traduire.</Vide>
          ) : (
            <>
              <div className="grid gap-4 xl:grid-cols-2">
                {d.data.map((p) => <Proposition key={`${p.id}-${p.statut}`} p={p} decider={decider} />)}
              </div>
              <Pages page={page} total={d.total} parPage={d.parPage} aller={setPage} />
            </>
          )}
        </>
      )}

      {vue !== 'propositions' && (
        <>
          {vue === 'frequentes' && d?.resume && (
            <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
              <Chiffre valeur={nombre(d.resume.textes)} libelle="Textes traduits" detail="gardés en mémoire" />
              <Chiffre valeur={nombre(d.resume.demandes)} libelle="Demandes" detail="depuis le début" />
            </div>
          )}
          <Carte titre={vue === 'frequentes' ? 'Les traductions les plus demandées' : 'Les traductions vérifiées'}>
            {chargement && !d ? <Chargement /> : (
              <>
                <Tableau colonnes={colonnes} lignes={d?.data ?? []} vide={vue === 'verifiees' ? 'Aucune traduction vérifiée pour l’instant.' : 'Aucune traduction demandée pour l’instant.'} />
                <Pages page={page} total={d?.total} parPage={d?.parPage} aller={setPage} />
              </>
            )}
          </Carte>
        </>
      )}

      <Ajout enregistrer={enregistrer} />
      <Correction t={corriger} fermer={() => setCorriger(null)} enregistrer={enregistrer} />
    </div>
  );
}
