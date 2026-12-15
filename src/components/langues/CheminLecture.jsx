'use client';

import Link from 'next/link';
import { AlignLeft, BookOpen, Check, Type } from 'lucide-react';

import { leconFaite } from '@/lib/langues/progression';
import { NIVEAUX, NOMS_NIVEAUX, cleLecture } from '@/lib/langues/lecture';
import { useProgression } from './useProgression';

const ICONES = { mots: Type, phrases: AlignLeft, textes: BookOpen };
const DECALAGES = ['translate-x-0', 'translate-x-10 sm:translate-x-16', 'translate-x-0', '-translate-x-10 sm:-translate-x-16'];

/**
 * LE CHEMIN DE « LIRE ET ÉCRIRE ». Comme celui des leçons : tout est ouvert,
 * le chemin conseille l'étape suivante (elle porte « Commencer » ou
 * « Continuer »), il n'enferme personne. Un adulte qui connaît déjà ses
 * lettres peut aller droit aux syllabes.
 *
 * etapes : [{ id, niveau, titre, lettres: ['a', 'b'] }]
 */
export function CheminLecture({ langue, etapes }) {
  const { etat } = useProgression();
  const fait = (e) => (etat ? leconFaite(etat, langue.cle, cleLecture(e.id)) : false);
  const prochaine = etat ? etapes.find((e) => !fait(e))?.id : etapes[0]?.id;
  const nbFaites = etat ? etapes.filter(fait).length : 0;

  return (
    <div>
      <div className="mb-8 max-w-md">
        <div className="flex justify-between text-sm font-semibold text-nuit-800">
          <span>Ton avancée</span>
          <span>{nbFaites} / {etapes.length} étapes</span>
        </div>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-sable" role="progressbar" aria-valuemin={0} aria-valuemax={etapes.length} aria-valuenow={nbFaites} aria-label="Étapes faites">
          <div className="h-full rounded-full bg-teal-500" style={{ width: `${(nbFaites / Math.max(1, etapes.length)) * 100}%` }} />
        </div>
      </div>
      <ol className="space-y-10" aria-label="Les étapes">
        {NIVEAUX.map((n) => {
          const du = etapes.filter((e) => e.niveau === n);
          if (!du.length) return null;
          return (
            <li key={n}>
              <h2 className="rounded-2xl px-4 py-3 font-display text-xl font-bold text-creme shadow-card" style={{ background: langue.couleur }}>
                {NOMS_NIVEAUX[n]} <span className="text-sm font-semibold text-creme/85">· {du.filter(fait).length}/{du.length}</span>
              </h2>
              <ol className="mt-6 flex flex-col items-center gap-5">
                {du.map((e, k) => {
                  const f = fait(e);
                  const conseillee = e.id === prochaine;
                  const Icone = ICONES[e.niveau];
                  const lettres = (e.lettres ?? []).join(' ');
                  return (
                    <li key={e.id} className={`flex flex-col items-center ${DECALAGES[k % 4]}`}>
                      {conseillee && (
                        <span className="mb-2 animate-bounce rounded-xl bg-paper px-3 py-1 text-sm font-bold shadow-soft ring-1 ring-nuit-900/10 motion-reduce:animate-none" style={{ color: langue.couleur }}>
                          {nbFaites ? 'Continuer' : 'Commencer'}
                        </span>
                      )}
                      <Link
                        href={`/${langue.cle}/lire/${e.id}`}
                        className={`relative inline-flex h-[84px] w-[84px] items-center justify-center rounded-full font-lecture font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 active:translate-y-[3px] motion-reduce:transition-none ${
                          f ? 'bg-or-400 text-nuit-900 shadow-[0_6px_0_#A8761C]' : conseillee ? 'text-white shadow-[0_6px_0_rgba(0,0,0,0.25)] ring-4 ring-offset-4 ring-offset-creme' : 'bg-sable text-nuit-700 shadow-[0_6px_0_#D9CDB4] hover:bg-[#E6DAC2]'
                        } ${lettres.length > 5 ? 'text-xl' : 'text-3xl'}`}
                        style={conseillee && !f ? { background: langue.couleur, '--tw-ring-color': `${langue.couleur}55` } : undefined}
                        aria-label={`Étape ${Number(e.id.slice(1))} : ${e.titre}${f ? ', faite' : ''}${conseillee ? ', conseillée' : ''}`}
                      >
                        {lettres ? <span aria-hidden>{lettres}</span> : Icone ? <Icone className="h-9 w-9" aria-hidden /> : null}
                        {f && (
                          <span className="absolute -right-1 -top-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal-500 text-white ring-2 ring-creme" aria-hidden>
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                      </Link>
                      <span className="mt-2 max-w-[12rem] text-center text-sm font-semibold leading-tight text-nuit-800">{e.titre}</span>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
