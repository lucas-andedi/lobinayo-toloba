'use client';

// LA PROGRESSION SUIT LE COMPTE.
//
// Le site garde la progression sur l'appareil (lib/langues/progression.js) :
// sans compte, rien ne change. Avec un compte, ce composant (monte une fois,
// dans le layout) la confie aussi au serveur, qui la fusionne avec celle des
// autres appareils (PUT /langues/progression) :
//   - a la connexion : on envoie l'etat local, le serveur rend la fusion, on
//     l'ecrit sur l'appareil ;
//   - ensuite, apres chaque lecon (evenement « langues-progres »), un envoi
//     3 s apres le dernier changement.
// La reponse est refusionnee avec l'etat local du moment : une lecon finie
// pendant l'aller-retour n'est jamais effacee. Toute erreur reste silencieuse :
// la progression de l'appareil fait foi, et le prochain envoi rattrapera.

import { useCallback, useEffect, useRef } from 'react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { ecrire, estVide, fusionner, lire } from '@/lib/langues/progression';
import { inscrireVidange, noterSynchro } from '@/lib/langues/synchro';

const ATTENTE = 3000;

export function SynchroProgression() {
  const { user, jetonFrais } = useAuth();
  const nous = useRef(false); // vrai pendant que NOUS ecrivons (pour ignorer notre propre evenement)
  const minuteur = useRef(null);
  const enCours = useRef(null);
  const serveurConnu = useRef(false); // le compte a deja une progression sur le serveur
  const userId = user?.id ?? null;

  const ecrireNous = (etat) => {
    nous.current = true;
    try {
      ecrire(etat);
    } finally {
      nous.current = false;
    }
  };

  const envoyer = useCallback(async () => {
    if (enCours.current) return enCours.current;
    enCours.current = (async () => {
      try {
        const jeton = await jetonFrais();
        if (!jeton) return;
        const local = lire();
        if (estVide(local) && !serveurConnu.current) return;
        const r = await api('/langues/progression', { method: 'PUT', token: jeton, body: { etat: local } });
        const fusion = r?.data?.etat;
        if (fusion) {
          serveurConnu.current = true;
          const maintenant = lire();
          // L'objectif reste celui de l'appareil.
          ecrireNous({ ...fusionner(fusion, maintenant), objectif: maintenant.objectif });
          noterSynchro(r.data.maj || new Date().toISOString());
        }
      } catch {
        // hors ligne, session finie : on reessaiera au prochain changement
      } finally {
        enCours.current = null;
      }
    })();
    return enCours.current;
  }, [jetonFrais]);

  // A la connexion (ou au changement de compte) : recuperer, fusionner, renvoyer.
  useEffect(() => {
    if (!userId) {
      serveurConnu.current = false;
      return undefined;
    }
    let vivant = true;
    (async () => {
      try {
        const jeton = await jetonFrais();
        if (!jeton || !vivant) return;
        const r = await api('/langues/progression', { token: jeton, cache: 'no-store' });
        if (!vivant) return;
        const distant = r?.data?.etat ?? null;
        serveurConnu.current = Boolean(distant);
        const local = lire();
        if (!distant && estVide(local)) return;
        if (distant) {
          ecrireNous({ ...fusionner(distant, local), objectif: local.objectif ?? distant.objectif });
          noterSynchro(r.data.maj);
        }
        // Le serveur n'a peut-etre pas ce que l'appareil a fait hors connexion.
        if (!estVide(local)) await envoyer();
      } catch {
        // silencieux
      }
    })();
    return () => {
      vivant = false;
    };
  }, [userId, jetonFrais, envoyer]);

  // Apres chaque lecon : un envoi groupe, 3 s apres le dernier changement.
  useEffect(() => {
    if (!userId) return undefined;
    const surChangement = () => {
      if (nous.current) return;
      clearTimeout(minuteur.current);
      minuteur.current = setTimeout(envoyer, ATTENTE);
    };
    window.addEventListener('langues-progres', surChangement);
    const desinscrire = inscrireVidange(async () => {
      clearTimeout(minuteur.current);
      await envoyer();
    });
    return () => {
      window.removeEventListener('langues-progres', surChangement);
      clearTimeout(minuteur.current);
      desinscrire();
    };
  }, [userId, envoyer]);

  return null;
}

export default SynchroProgression;
