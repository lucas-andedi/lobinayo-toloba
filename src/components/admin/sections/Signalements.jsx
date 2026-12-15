'use client';

// LES ERREURS SIGNALEES par les eleves (bouton « signaler » des lecons, et
// « ce texte est faux » du studio).

import { useEffect, useState } from 'react';
import { Check, PenLine, RotateCcw } from 'lucide-react';

import {
  Badge, Bouton, Chargement, Choix, Erreur, Vide, date, NOM_LANGUE, OPTIONS_LANGUES, useAdmin,
} from '../outils';

const MOTIFS = { traduction: 'Traduction fausse', orthographe: 'Orthographe', 'autre-reponse': 'Autre réponse possible', 'pas-naturel': 'Pas naturel', autre: 'Autre' };

export default function Signalements({ aller }) {
  const { brut } = useAdmin();
  const [langue, setLangue] = useState('');
  const [traite, setTraite] = useState('0');
  const [n, setN] = useState(0);
  const [etat, setEtat] = useState({ liste: null, erreur: null });

  useEffect(() => {
    let vivant = true;
    setEtat((e) => ({ ...e, erreur: null }));
    brut(`/langues/signalements?${new URLSearchParams({ ...(langue && { langue }), traite })}`)
      .then((r) => vivant && setEtat({ liste: r.data, erreur: null }))
      .catch((e) => vivant && setEtat({ liste: null, erreur: e.message }));
    return () => {
      vivant = false;
    };
  }, [brut, langue, traite, n]);

  const marquer = async (s, v) => {
    try {
      await brut(`/langues/signalements/${s.id}`, { method: 'PUT', body: { traite: v } });
      setN((x) => x + 1);
    } catch (e) {
      setEtat((x) => ({ ...x, erreur: e.message }));
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
        <Choix valeur={langue} onChange={setLangue} options={OPTIONS_LANGUES} aria-label="Langue" />
        <Choix valeur={traite} onChange={setTraite} options={[['0', 'À traiter'], ['1', 'Traités'], ['tous', 'Tous']]} aria-label="État" />
      </div>
      {etat.erreur && <Erreur message={etat.erreur} recharger={() => setN((x) => x + 1)} />}
      {!etat.liste ? <Chargement /> : !etat.liste.length ? (
        <Vide titre={traite === '0' ? 'Rien à traiter' : 'Aucun signalement'}>Les élèves signalent une erreur depuis une leçon ; les locuteurs, depuis le studio.</Vide>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {etat.liste.map((s) => {
            const el = s.element || {};
            const cherche = el.phrase?.texte || el.mot?.mot || el.reponse || el.trou || '';
            return (
              <article key={s.id} className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge ton="nuit">{NOM_LANGUE[s.langue] || s.langue}</Badge>
                  <Badge ton="or">{MOTIFS[s.motif] || s.motif}</Badge>
                  <span className="text-xs text-ardoise">{s.lecon === 'studio' ? 'Studio des voix' : `Leçon ${s.lecon}`} · {date(s.createdAt, true)}</span>
                  {s.traite && <Badge ton="vert">Traité</Badge>}
                </div>
                <div className="mt-3 space-y-1 text-sm">
                  {el.consigne && <p className="text-ardoise">Consigne : {el.consigne}</p>}
                  {el.phrase?.texte && <p><span className="text-ardoise">Phrase : </span><b className="font-display text-base text-nuit-900">{el.phrase.texte}</b>{el.phrase.fr ? <span className="text-ardoise"> · {el.phrase.fr}</span> : null}</p>}
                  {el.mot?.mot && <p><span className="text-ardoise">Mot : </span><b className="text-nuit-900">{el.mot.mot}</b>{el.mot.fr ? <span className="text-ardoise"> · {el.mot.fr}</span> : null}</p>}
                  {el.trou && <p className="text-ardoise">Trou : {el.trou}</p>}
                  {el.options?.length > 0 && <p className="text-ardoise">Choix proposés : {el.options.join(' / ')}</p>}
                  {el.reponse && <p><span className="text-ardoise">Réponse de l’élève : </span>{el.reponse}</p>}
                </div>
                {s.message && <p className="mt-3 whitespace-pre-line rounded-2xl bg-creme p-3 text-sm text-nuit-800">« {s.message} »</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  {cherche && <Bouton variante="principal" onClick={() => aller('contenus', { langue: s.langue, q: cherche })}><PenLine className="h-4 w-4" aria-hidden /> Corriger dans Contenus</Bouton>}
                  {s.traite
                    ? <Bouton variante="doux" onClick={() => marquer(s, false)}><RotateCcw className="h-4 w-4" aria-hidden /> Remettre à traiter</Bouton>
                    : <Bouton variante="vert" onClick={() => marquer(s, true)}><Check className="h-4 w-4" aria-hidden /> Traité</Bouton>}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
