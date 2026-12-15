'use client';

// TOUS LES ENREGISTREMENTS DU STUDIO, toutes langues : ecouter, valider, faire
// refaire, supprimer. La « relecture rapide » enchaine ceux qui attendent un
// verdict, au clavier (V : bon, R : a refaire, 1 a 7 : le motif).

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, FastForward, Search, Trash2, X } from 'lucide-react';

import {
  Bouton, Carte, Champ, Chargement, Choix, classeChamp, date, Erreur, Fenetre, LecteurAudio, NOM_LANGUE, NOM_VOIX, nombre, OPTIONS_LANGUES,
  OPTIONS_VOIX, Statut, Tableau, useAdmin, useCharger,
} from '../outils';

export const MOTIFS = ['Bruit ou écho', 'Faute de prononciation', 'Mauvais ton', 'Hésitation', 'Coupé au début ou à la fin', 'Pas le bon texte', 'Trop bas ou saturé'];
const OPTIONS_STATUT = [['', 'Tous les statuts'], ['nouveau', 'À relire'], ['valide', 'Validés'], ['rejete', 'À refaire']];
const secondes = (s) => (s == null ? '—' : `${Number(s).toFixed(1)} s`);

function useVerdict() {
  const { brut } = useAdmin();
  return useCallback((id, statut, motif) => brut(`/langues/studio/enregistrements/${id}/avis`, { method: 'PUT', body: { statut, ...(motif ? { motif } : {}) } }), [brut]);
}

function ChoixMotif({ motif, setMotif, numeros = false }) {
  return (
    <div className="flex flex-wrap gap-2">
      {MOTIFS.map((m, i) => (
        <button key={m} type="button" onClick={() => setMotif(m)} aria-pressed={motif === m} className={`min-h-[40px] rounded-full px-3 text-sm font-semibold ${motif === m ? 'bg-brique-500 text-white' : 'bg-sable/60 text-nuit-800 hover:bg-sable'}`}>
          {numeros && <span className="mr-1 opacity-60">{i + 1}</span>}{m}
        </button>
      ))}
    </div>
  );
}

/** La relecture rapide : un enregistrement a la fois, lecture automatique. */
function RelectureRapide({ langue, fermer, fini }) {
  const { get } = useAdmin();
  const verdict = useVerdict();
  const [liste, setListe] = useState(null);
  const [i, setI] = useState(0);
  const [motif, setMotif] = useState('');
  const [message, setMessage] = useState(null);
  const [faits, setFaits] = useState(0);
  const [occupe, setOccupe] = useState(false);

  useEffect(() => {
    get(`/enregistrements?statut=nouveau${langue ? `&langue=${langue}` : ''}&page=1`)
      .then((r) => setListe([...r.data].reverse())) // les plus anciens d'abord
      .catch((e) => setMessage(e.message));
  }, [get, langue]);

  const e = liste?.[i];
  const juger = useCallback(async (statut) => {
    if (!e || occupe) return;
    if (statut === 'rejete' && !motif) {
      setMessage('Choisis d’abord un motif (touches 1 à 7).');
      return;
    }
    setOccupe(true);
    try {
      await verdict(e.id, statut, statut === 'rejete' ? motif : undefined);
      setFaits((n) => n + 1);
      setMotif('');
      setMessage(null);
      setI((x) => x + 1);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setOccupe(false);
    }
  }, [e, motif, occupe, verdict]);

  useEffect(() => {
    const touche = (ev) => {
      if (ev.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ev.target.tagName)) return;
      if (ev.key === 'v' || ev.key === 'V') juger('valide');
      else if (ev.key === 'r' || ev.key === 'R') juger('rejete');
      else if (/^[1-7]$/.test(ev.key)) setMotif(MOTIFS[Number(ev.key) - 1]);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [juger]);

  const terminer = () => {
    if (faits) fini();
    fermer();
  };

  return (
    <Fenetre titre="Relecture rapide" ouvert fermer={terminer} large>
      {!liste && !message && <Chargement />}
      {liste && !e && (
        <div className="space-y-3">
          <p className="text-nuit-800">{faits ? `${nombre(faits)} verdict${faits > 1 ? 's' : ''} donné${faits > 1 ? 's' : ''}. ` : ''}Plus rien à relire{langue ? ` en ${NOM_LANGUE[langue]}` : ''} dans cette série.</p>
          <Bouton onClick={terminer}>Fermer</Bouton>
        </div>
      )}
      {e && (
        <div className="space-y-4">
          <p className="text-sm text-ardoise">{i + 1} sur {liste.length} · {NOM_LANGUE[e.langue]} · {NOM_VOIX[e.voix]} · {e.locuteur.nom} · {secondes(e.duree)}</p>
          <p className="font-display text-3xl font-bold leading-snug text-nuit-900">{e.texte}</p>
          <LecteurAudio key={e.id} id={e.id} auto />
          <div>
            <p className="mb-2 text-sm font-semibold text-nuit-800">Si c’est à refaire, pourquoi ?</p>
            <ChoixMotif motif={motif} setMotif={setMotif} numeros />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Bouton variante="rouge" className="min-h-[52px]" occupe={occupe} onClick={() => juger('rejete')}><X className="h-5 w-5" aria-hidden /> À refaire (R)</Bouton>
            <Bouton variante="vert" className="min-h-[52px]" occupe={occupe} onClick={() => juger('valide')}><Check className="h-5 w-5" aria-hidden /> Bon (V)</Bouton>
          </div>
          <div className="flex justify-between text-sm">
            <Bouton variante="lien" onClick={() => { setMotif(''); setMessage(null); setI((x) => x + 1); }}>Passer sans juger</Bouton>
            <span className="self-center text-ardoise">{nombre(faits)} fait{faits > 1 ? 's' : ''}</span>
          </div>
        </div>
      )}
      {message && <p className="mt-3 text-sm font-semibold text-brique-600">{message}</p>}
    </Fenetre>
  );
}

export default function Enregistrements({ params, rechargerResume }) {
  const { envoyer } = useAdmin();
  const verdict = useVerdict();
  const [f, setF] = useState({
    langue: params?.get('langue') || '',
    voix: params?.get('voix') || '',
    statut: params?.get('statut') || '',
    locuteur: params?.get('locuteur') || '',
    q: '',
  });
  const [saisie, setSaisie] = useState('');
  const [page, setPage] = useState(1);
  const [rapide, setRapide] = useState(false);
  const [aRefaire, setARefaire] = useState(null); // l'enregistrement dont on choisit le motif
  const [motif, setMotif] = useState('');
  const [erreurAction, setErreurAction] = useState(null);

  const chemin = useMemo(() => {
    const p = new URLSearchParams({ page: String(page) });
    for (const [k, v] of Object.entries(f)) if (v) p.set(k, v);
    return `/enregistrements?${p.toString()}`;
  }, [f, page]);
  const { donnees, erreur, chargement, recharger } = useCharger(chemin);
  const filtrer = (k, v) => { setPage(1); setF((x) => ({ ...x, [k]: v })); };

  const apres = () => { recharger(); rechargerResume?.(); };
  const juger = async (e, statut, m) => {
    setErreurAction(null);
    try {
      await verdict(e.id, statut, m);
      apres();
    } catch (err) {
      setErreurAction(err.message);
    }
  };
  const supprimer = async (e) => {
    if (!window.confirm(`Supprimer définitivement l’enregistrement « ${e.texte} » de ${e.locuteur.nom} ? Le fichier son sera effacé.`)) return;
    setErreurAction(null);
    try {
      await envoyer('DELETE', `/enregistrements/${e.id}`);
      apres();
    } catch (err) {
      setErreurAction(err.message);
    }
  };

  const d = donnees;
  const pages = d ? Math.max(1, Math.ceil(d.total / d.parPage)) : 1;

  return (
    <div className="space-y-5">
      <Carte>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Champ libelle="Langue"><Choix valeur={f.langue} onChange={(v) => filtrer('langue', v)} options={OPTIONS_LANGUES} /></Champ>
          <Champ libelle="Voix"><Choix valeur={f.voix} onChange={(v) => filtrer('voix', v)} options={OPTIONS_VOIX} /></Champ>
          <Champ libelle="Statut"><Choix valeur={f.statut} onChange={(v) => filtrer('statut', v)} options={OPTIONS_STATUT} /></Champ>
          <Champ libelle="Texte ou identifiant">
            <form onSubmit={(ev) => { ev.preventDefault(); filtrer('q', saisie.trim()); }} className="flex gap-2">
              <input value={saisie} onChange={(ev) => setSaisie(ev.target.value)} className={classeChamp} placeholder="mbote, 44030d4176…" />
              <Bouton type="submit" variante="doux" aria-label="Chercher"><Search className="h-4 w-4" aria-hidden /></Bouton>
            </form>
          </Champ>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Bouton variante="vert" onClick={() => setRapide(true)}><FastForward className="h-4 w-4" aria-hidden /> Relecture rapide{f.langue ? ` (${NOM_LANGUE[f.langue]})` : ''}</Bouton>
          {f.locuteur && <Bouton variante="doux" onClick={() => filtrer('locuteur', '')}>Un seul locuteur (n° {f.locuteur}) : tout afficher</Bouton>}
          {d && <span className="text-sm text-ardoise">{nombre(d.total)} enregistrement{d.total > 1 ? 's' : ''}</span>}
        </div>
      </Carte>

      {erreurAction && <Erreur message={erreurAction} />}
      {erreur && <Erreur message={erreur} recharger={recharger} />}
      {!d && chargement && <Chargement />}
      {d && (
        <Carte>
          <Tableau
            lignes={d.data}
            vide="Aucun enregistrement pour ce choix."
            colonnes={[
              { titre: '', rendu: (e) => <LecteurAudio id={e.id} compact /> },
              { titre: 'Texte', rendu: (e) => <div className="max-w-xs"><p className="font-semibold text-nuit-900">{e.texte}</p><p className="text-xs text-ardoise">{NOM_LANGUE[e.langue]} · {e.texteId}</p></div> },
              { titre: 'Voix', rendu: (e) => <div><p>{NOM_VOIX[e.voix]}</p><button type="button" className="text-xs font-semibold text-teal-700 underline-offset-4 hover:underline" onClick={() => filtrer('locuteur', String(e.locuteur.id))}>{e.locuteur.nom}</button></div> },
              { titre: 'Durée', droite: true, rendu: (e) => secondes(e.duree) },
              { titre: 'Statut', rendu: (e) => <div><Statut statut={e.statut} />{e.motif && <p className="mt-1 max-w-[12rem] text-xs text-brique-600">{e.motif}</p>}</div> },
              { titre: 'Date', rendu: (e) => <span className="whitespace-nowrap text-xs text-ardoise">{date(e.updatedAt, true)}</span> },
              {
                titre: 'Actions',
                rendu: (e) => (
                  <div className="flex gap-1.5">
                    {e.statut !== 'valide' && <Bouton variante="vert" className="px-3" aria-label="Valider" title="Valider" onClick={() => juger(e, 'valide')}><Check className="h-4 w-4" aria-hidden /></Bouton>}
                    {e.statut !== 'rejete' && <Bouton variante="doux" className="px-3" aria-label="À refaire" title="À refaire" onClick={() => { setMotif(''); setARefaire(e); }}><X className="h-4 w-4" aria-hidden /></Bouton>}
                    <Bouton variante="doux" className="px-3 text-brique-600" aria-label="Supprimer" title="Supprimer" onClick={() => supprimer(e)}><Trash2 className="h-4 w-4" aria-hidden /></Bouton>
                  </div>
                ),
              },
            ]}
          />
          {pages > 1 && (
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <Bouton variante="doux" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Précédents</Bouton>
              <span className="text-ardoise">Page {page} sur {pages}</span>
              <Bouton variante="doux" disabled={page >= pages} onClick={() => setPage((p) => p + 1)}>Suivants</Bouton>
            </div>
          )}
        </Carte>
      )}

      <Fenetre titre="À refaire : pourquoi ?" ouvert={Boolean(aRefaire)} fermer={() => setARefaire(null)}>
        {aRefaire && (
          <div className="space-y-4">
            <p className="font-display text-xl font-bold text-nuit-900">{aRefaire.texte}</p>
            <LecteurAudio id={aRefaire.id} auto />
            <ChoixMotif motif={motif} setMotif={setMotif} />
            <Bouton variante="rouge" disabled={!motif} onClick={async () => { const e = aRefaire; setARefaire(null); await juger(e, 'rejete', motif); }}>Renvoyer au locuteur</Bouton>
            <p className="text-xs text-ardoise">Le texte revient en tête de sa liste au studio, avec le motif.</p>
          </div>
        )}
      </Fenetre>

      {rapide && <RelectureRapide langue={f.langue} fermer={() => setRapide(false)} fini={apres} />}
    </div>
  );
}
