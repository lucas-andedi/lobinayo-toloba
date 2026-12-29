'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, RotateCcw } from 'lucide-react';

import { choisirMots, jouable, modeDe, SOURCES } from '@/lib/langues/pratique';
import { suivre } from '@/lib/suivi';
import { jouerSon, prechargerSons } from '@/lib/langues/sons';
import { FournisseurVoix } from '../Voix';
import { useProgression } from '../useProgression';
import { btnClair, btnVert, Cartes, Ecoute, Ecriture, LettresMelees, MotsMeles, Paires, Parler } from './Jeux';

const JEUX = { cartes: Cartes, ecoute: Ecoute, ecriture: Ecriture, parler: Parler, meles: MotsMeles, lettres: LettresMelees, paires: Paires };

/**
 * Une seance de pratique : choisit les mots (source dans l'adresse,
 * ?mots=jour|difficiles|favoris|appris|niveau-N|unite-uXX), lance le jeu,
 * puis enregistre le resultat comme une revision.
 */
export function Activite({ langue, lexique, audios, mode }) {
  const def = modeDe(mode);
  const { etat, enregistrer } = useProgression();
  const [mots, setMots] = useState(null);
  const [bilan, setBilan] = useState(null);
  const [partie, setPartie] = useState(0);
  const [source, setSource] = useState('jour');

  useEffect(() => {
    setSource(new URLSearchParams(window.location.search).get('mots') || 'jour');
    prechargerSons();
  }, []);

  useEffect(() => {
    if (!etat || mots) return;
    const filtre = (m) => (!def.voix || Boolean(audios[m.mot])) && (mode !== 'meles' && mode !== 'lettres' ? true : jouable(m, mode === 'meles' ? 9 : 10));
    let choisis = choisirMots(etat, langue.cle, lexique, source, def.n, filtre);
    if (mode === 'parler') choisis = choisis.map((m) => (m.exemple && audios[m.exemple.texte] && Math.random() < 0.5 ? { ...m, texteParle: m.exemple.texte } : m));
    setMots(choisis);
  }, [etat, mots, partie, source]); // eslint-disable-line react-hooks/exhaustive-deps

  const finir = (resultats) => {
    const ids = Object.keys(resultats);
    const justes = ids.filter((id) => resultats[id]).length;
    const precision = ids.length ? justes / ids.length : 1;
    enregistrer({ langue: langue.cle, lecon: null, gagnes: Math.min(15, 3 + justes), precision, resultats });
    suivre('pratique-fin', { l: langue.cle, k: mode, n: Math.round(precision * 100) });
    jouerSon('fin');
    setBilan({ resultats, justes, total: ids.length });
  };
  const rejouer = () => { setBilan(null); setMots(null); setPartie((p) => p + 1); };

  const Jeu = JEUX[mode];
  const nomSource = SOURCES.find((s) => s.cle === source)?.nom;
  return (
    <FournisseurVoix audios={audios}>
      <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-4 sm:px-6">
        <div className="mb-5 flex items-center gap-3">
          <Link href={`/${langue.cle}/pratiquer`} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-nuit-800 hover:bg-sable/60" aria-label="Retour à Pratiquer"><ArrowLeft className="h-6 w-6" aria-hidden /></Link>
          <div>
            <p className="font-display text-xl font-bold text-nuit-900">{def.nom}</p>
            {nomSource && <p className="text-sm text-ardoise">{nomSource}</p>}
          </div>
        </div>
        {!mots && <p className="py-20 text-center text-ardoise">Je prépare tes mots…</p>}
        {mots && !mots.length && (
          <div className="rounded-3xl bg-paper p-6 text-center shadow-soft">
            <p className="font-display text-2xl font-bold text-nuit-900">Pas de mots ici pour l’instant</p>
            <p className="mt-2 text-nuit-700">{source === 'favoris' ? 'Ajoute des mots à tes favoris avec l’étoile.' : def.voix ? 'Ces mots n’ont pas encore de son.' : 'Fais une leçon, tes mots arriveront ici.'}</p>
            <Link href={`/${langue.cle}/pratiquer`} className={`${btnVert} mt-5`}>Choisir autre chose</Link>
          </div>
        )}
        {mots && mots.length > 0 && !bilan && <Jeu key={partie} mots={mots} langue={langue} lexique={lexique} finir={finir} />}
        {bilan && (
          <div className="rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-nuit-900/5">
            <p className="text-center font-display text-3xl font-bold text-nuit-900">{bilan.justes === bilan.total ? 'Sans faute !' : 'Séance terminée'}</p>
            <p className="mt-1 text-center text-lg text-nuit-700">{bilan.justes} sur {bilan.total} · chaque mot reviendra au bon moment</p>
            <ul className="mt-5 divide-y divide-nuit-900/5">
              {mots.filter((m) => bilan.resultats[m.id] !== undefined).map((m) => (
                <li key={m.id} className="flex items-center gap-3 py-2">
                  <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${bilan.resultats[m.id] ? 'bg-teal-500 text-white' : 'bg-or-200 text-nuit-900'}`}>
                    {bilan.resultats[m.id] ? <Check className="h-4 w-4" aria-hidden /> : <RotateCcw className="h-4 w-4" aria-hidden />}
                  </span>
                  <span lang="x-cible" className="font-bold text-nuit-900">{m.mot}</span>
                  <span className="text-ardoise">{m.fr}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" className={btnVert} onClick={rejouer}>Rejouer</button>
              <Link href={`/${langue.cle}/pratiquer`} className={btnClair}>Autre activité</Link>
            </div>
          </div>
        )}
      </div>
    </FournisseurVoix>
  );
}
