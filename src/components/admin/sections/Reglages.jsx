'use client';

// Les reglages de Toloba : objectif de la collecte, forfaits, calcul du temps
// passe (pour information), contact donne aux candidats.

import { useEffect, useState } from 'react';

import { Bouton, Carte, Champ, Chargement, classeChamp, Erreur, useAdmin, useCharger } from '../outils';

const CHAMPS = [
  { cle: 'objectifMinutes', libelle: 'Objectif par voix (minutes validées)', type: 'number', min: 30, max: 6000, pas: 10, aide: 'Ce qu’il faut atteindre pour chacune des quatre voix d’une langue. 300 minutes (5 h) suffisent pour une première voix de synthèse ; 600 (10 h) donnent une voix propre.' },
  { cle: 'forfaitLocuteur', libelle: 'Forfait d’un locuteur (dollars)', type: 'number', min: 0, max: 10000, pas: 1, aide: 'Ce que reçoit un locuteur pour sa prestation dans une langue. L’onglet Locuteurs calcule le reste à verser : forfait moins les versements déjà notés.' },
  { cle: 'forfaitRelecteur', libelle: 'Forfait d’un relecteur (dollars)', type: 'number', min: 0, max: 10000, pas: 1, aide: 'Ce que reçoit un relecteur pour sa prestation dans une langue.' },
  { cle: 'pauseSessionMinutes', libelle: 'Pause qui coupe une séance (minutes)', type: 'number', min: 2, max: 60, pas: 1, aide: 'Le temps de travail se compte par séances : deux envois séparés de plus que cette pause appartiennent à deux séances, et le temps entre les deux n’est pas compté. Ce temps est donné pour information : la paie est un forfait.' },
  { cle: 'margeSessionMinutes', libelle: 'Temps ajouté à chaque séance (minutes)', type: 'number', min: 0, max: 10, pas: 0.5, aide: 'Le temps de lire et d’enregistrer le dernier texte d’une séance, qui n’a pas d’envoi après lui pour en marquer la fin.' },
  { cle: 'contactWhatsapp', libelle: 'Numéro WhatsApp de l’équipe', type: 'text', aide: 'Donné aux candidats dans le message d’invitation, pour qu’ils puissent poser leurs questions. Format international, par exemple +243 81 234 5678.' },
];

export default function Reglages() {
  const { envoyer } = useAdmin();
  const { donnees, erreur, chargement, recharger } = useCharger('/reglages');
  const [f, setF] = useState(null);
  const [etat, setEtat] = useState({ occupe: false, message: null, erreur: null });

  useEffect(() => {
    if (donnees?.data) setF(donnees.data);
  }, [donnees]);

  if (erreur) return <Erreur message={erreur} recharger={recharger} />;
  if (!f || chargement) return <Chargement />;

  const enregistrer = async (ev) => {
    ev.preventDefault();
    setEtat({ occupe: true, message: null, erreur: null });
    try {
      const corps = Object.fromEntries(CHAMPS.map((c) => [c.cle, c.type === 'number' ? Number(f[c.cle]) : String(f[c.cle] ?? '')]));
      const r = await envoyer('PUT', '/reglages', corps);
      setF(r.data);
      setEtat({ occupe: false, message: 'Réglages enregistrés.', erreur: null });
    } catch (e) {
      setEtat({ occupe: false, message: null, erreur: e.details?.map((d) => `${d.champ} : ${d.message}`).join(' · ') || e.message });
    }
  };
  const defauts = donnees?.defauts || {};

  return (
    <Carte>
      <form onSubmit={enregistrer} className="space-y-5">
        {CHAMPS.map((c) => (
          <Champ key={c.cle} libelle={c.libelle} aide={`${c.aide}${defauts[c.cle] !== undefined && defauts[c.cle] !== '' ? ` Par défaut : ${defauts[c.cle]}.` : ''}`}>
            <input
              type={c.type}
              inputMode={c.type === 'number' ? 'decimal' : 'tel'}
              min={c.min}
              max={c.max}
              step={c.pas}
              value={f[c.cle] ?? ''}
              onChange={(e) => setF({ ...f, [c.cle]: e.target.value })}
              className={`${classeChamp} max-w-xs`}
            />
          </Champ>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <Bouton type="submit" occupe={etat.occupe}>Enregistrer</Bouton>
          {etat.message && <span className="text-sm font-semibold text-teal-700">{etat.message}</span>}
        </div>
        {etat.erreur && <Erreur message={etat.erreur} />}
      </form>
    </Carte>
  );
}
