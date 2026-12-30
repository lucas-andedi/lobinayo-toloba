'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

import { api } from './api';
import { effacer as effacerProgression } from './langues/progression';
import { noterSynchro, viderAvantDeconnexion } from './langues/synchro';
import { LOBINAYO_URL } from './seo';

/**
 * LA SESSION, VUE DEPUIS LEARNING.
 *
 * Ici on ne se connecte pas : il n'y a ni formulaire de connexion, ni
 * inscription. Les comptes vivent sur le site d'orientation, et Learning se
 * contente de reconnaitre celui qui est deja entre, le cookie de session est
 * pose sur « .lobinayo.com », donc il franchit le sous-domaine.
 *
 * CONSEQUENCE, ET C'EST VOULU : ne pas etre connecte n'est pas une erreur. Un
 * visiteur anonyme lit, joue, se teste. Le compte n'apporte que ce qui demande
 * de la memoire, reprendre ou l'on s'etait arrete, garder ses points. Ce
 * module ne redirige donc JAMAIS vers une page de connexion : il renvoie
 * `user: null` et laisse chaque ecran decider quoi proposer.
 */

const AuthContext = createContext(null);

// Niveau inconnu : tout s'ouvre (lib/acces-learning.js, « quand on ne sait
// pas, on ouvre »). C'est l'etat quand l'API ne repond pas.
const ACCES_INCONNU = { niveau: null, source: null, fin: null, creditsIA: null };

// Une minute de marge : un appel parti a la derniere seconde arrive perime.
const MARGE_EXPIRATION_MS = 60 * 1000;

/** L'instant d'expiration d'un jeton d'acces, en millisecondes, ou null. */
function expirationDe(jeton) {
  try {
    const charge = jeton.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const { exp } = JSON.parse(atob(charge));
    return typeof exp === 'number' ? exp * 1000 : null;
  } catch {
    return null;
  }
}

function dansApplication() {
  return typeof window !== 'undefined' && !!window.lobinayo?.horsLigne;
}

// Une reponse de GET /acces/moi, ou l'etat inconnu si elle est illisible.
function normaliser(a) {
  return a && typeof a === 'object' && a.niveau ? a : ACCES_INCONNU;
}

/*
 * DANS L'APPLICATION DE BUREAU, rien de special a faire pour LIRE le niveau :
 * sa facade (bureau/routes-compte.cjs) sert elle-meme GET /api/acces/moi,
 * calcule hors ligne depuis la licence signee, au meme format que le serveur.
 * Deux differences seulement :
 *   - la session du site n'y existe pas (pas de cookie .lobinayo.com) : on ne
 *     tente pas /auth/refresh, qui ne ferait qu'un 503 de plus ;
 *   - la connexion ne passe pas par un lien vers lobinayo.com, mais par le
 *     pont du preload (window.lobinayo.compte), qui ouvre le navigateur et
 *     previent la fenetre une fois la licence recue.
 * Une ancienne application, sans ces adresses, repond une erreur : le niveau
 * reste inconnu et tout s'ouvre, comme avant les licences.
 */
function pontCompte() {
  return typeof window !== 'undefined' ? window.lobinayo?.compte ?? null : null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  // Le niveau d'acces (GET /acces/moi) : anonyme, gratuit ou abonne, avec ce
  // qu'il ouvre et les credits de Boussole. null tant qu'il n'est pas lu.
  const [acces, setAcces] = useState(null);
  // Quand le jeton d'acces a ete obtenu, et le renouvellement en cours s'il y
  // en a un (voir jetonFrais).
  const jetonObtenuLe = useRef(0);
  const renouvellement = useRef(null);
  const jetonCourant = useRef(null);

  const chargerAcces = useCallback(async (jeton) => {
    try {
      const a = await api('/acces/moi', { token: jeton || undefined, cache: 'no-store' });
      setAcces(normaliser(a));
    } catch {
      setAcces(ACCES_INCONNU);
    }
  }, []);

  const reconnaitre = useCallback(async () => {
    let jeton = null;
    if (dansApplication()) {
      setLoading(false);
      await chargerAcces(null);
      return;
    }
    try {
      const r = await api('/auth/refresh', { method: 'POST' });
      jeton = r?.accessToken || null;
      if (!jeton) throw new Error('aucun jeton');
      jetonObtenuLe.current = Date.now();
      jetonCourant.current = jeton;
      setToken(jeton);
      setUser(r.user ?? (await api('/auth/me', { token: jeton }))?.user ?? null);
    } catch {
      // Personne n'est connecte. C'est le cas le plus frequent, et il est
      // normal : on ne journalise rien et on n'affiche rien.
      jeton = null;
      jetonCourant.current = null;
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
    // Apres la session : le niveau depend du compte. Un anonyme recoit aussi
    // une reponse, qui porte l'essai sans compte et les rubriques gratuites.
    await chargerAcces(jeton);
  }, [chargerAcces]);

  // L'application previent quand le compte change (connexion terminee dans le
  // navigateur, deconnexion, synchronisation) : on applique le nouveau niveau
  // sans recharger la page.
  useEffect(() => {
    const pont = pontCompte();
    if (typeof pont?.surChangement !== 'function') return undefined;
    try {
      const arreter = pont.surChangement((a) => setAcces(normaliser(a)));
      return typeof arreter === 'function' ? arreter : undefined;
    } catch {
      return undefined;
    }
  }, []);

  useEffect(() => {
    reconnaitre();
  }, [reconnaitre]);

  /*
   * UN JETON ENCORE VALABLE, AU MOMENT DE CREDITER DES POINTS.
   *
   * Le jeton d'acces vit quinze minutes (JWT_ACCESS_EXPIRES), et il n'est lu
   * qu'une fois, a l'ouverture de la page. Un eleve qui lit un long article
   * puis fait son quiz l'envoie donc souvent perime : les corrections, qui
   * acceptent l'anonyme, le corrigeraient SANS lui compter ses points, sans
   * rien dire. Avant chaque appel qui credite, on renouvelle le jeton s'il a
   * plus de dix minutes (le cookie de session du site sert a ca, sans
   * rotation cote serveur). Un seul renouvellement a la fois.
   *
   * Renvoie null sans compte ; si la session a vraiment pris fin (le serveur
   * refuse le renouvellement), l'eleve redevient visiteur.
   */
  const jetonFrais = useCallback(async () => {
    const actuel = jetonCourant.current;
    if (!actuel) return null;
    // On lit l'expiration DANS le jeton plutot que de supposer sa duree de vie.
    // La regle d'avant (« renouveler apres dix minutes ») n'etait juste que tant
    // que le jeton vivait quinze minutes : regle a cinq, elle rendait des
    // jetons deja perimes. L'ancienne regle ne sert plus que de repli, pour un
    // jeton dont l'expiration serait illisible.
    const exp = expirationDe(actuel);
    const toujoursBon = exp
      ? exp - Date.now() > MARGE_EXPIRATION_MS
      : Date.now() - jetonObtenuLe.current < 10 * 60 * 1000;
    if (toujoursBon) return actuel;
    if (!renouvellement.current) {
      renouvellement.current = api('/auth/refresh', { method: 'POST' })
        .then((r) => {
          const neuf = r?.accessToken || null;
          if (!neuf) throw Object.assign(new Error('aucun jeton'), { status: 401 });
          jetonObtenuLe.current = Date.now();
          jetonCourant.current = neuf;
          setToken(neuf);
          if (r.user) setUser(r.user);
          return neuf;
        })
        .catch((e) => {
          if (e?.status === 401) {
            jetonCourant.current = null;
            setToken(null);
            setUser(null);
            return null;
          }
          // Reseau coupe : on tente quand meme avec l'ancien.
          return actuel;
        })
        .finally(() => {
          renouvellement.current = null;
        });
    }
    return renouvellement.current;
  }, []);

  /*
   * SE DECONNECTER. Dans l'ordre :
   *   1. la progression pas encore envoyee part sur le compte (4 s au plus) ;
   *   2. le serveur oublie la session (POST /auth/logout efface le cookie de
   *      session, pose sur « .lobinayo.com » : il faut l'appel direct, avec
   *      les cookies) ;
   *   3. la progression du compte quitte l'appareil : sur un telephone
   *      partage, la personne suivante ne doit ni la voir ni la melanger a la
   *      sienne. Elle revient a la prochaine connexion ;
   *   4. retour a l'accueil, page rechargee (plus rien de l'ancien compte en
   *      memoire).
   */
  const deconnecter = useCallback(async () => {
    const avaitCompte = Boolean(jetonCourant.current);
    if (avaitCompte) await viderAvantDeconnexion();
    try {
      await api('/auth/logout', { method: 'POST' });
    } catch {
      // deja deconnecte cote serveur, ou reseau coupe : on nettoie quand meme ici
    }
    jetonCourant.current = null;
    setToken(null);
    setUser(null);
    if (avaitCompte) {
      effacerProgression();
      noterSynchro(null);
    }
    await chargerAcces(null);
    if (typeof window !== 'undefined') window.location.assign('/');
  }, [chargerAcces]);

  const valeur = useMemo(
    () => ({
      user,
      token,
      loading,
      rafraichir: reconnaitre,
      /** Ferme la session (voir plus haut) et revient a l'accueil. */
      deconnecter,
      /** Un jeton d'acces valable (renouvele au besoin), ou null sans compte. */
      jetonFrais,
      acces,
      accesPret: acces !== null,
      /*
       * COMPTE PRO (licence individuelle). Tant que licencesActives est faux,
       * rien de ce qui touche au Pro ne s'affiche. essaisIA : les essais
       * offerts restants ce mois-ci, par fonction ({ 'tuteur-toloba': 2 }),
       * ou null (Pro, ou interrupteur ferme).
       */
      licencesActives: acces?.licencesActives === true,
      pro: acces?.pro === true,
      essaisIA: acces?.essaisIA ?? null,
      /**
       * Relit le niveau (apres un paiement, par exemple).
       *
       * Avec un jeton frais : l'appel est a authentification facultative, donc
       * un jeton perime y est pris pour un visiteur. Un eleve qui vient de payer
       * se serait vu rendre le niveau « anonyme », c'est-a-dire l'inverse de ce
       * qu'il attendait.
       */
      rafraichirAcces: async () => chargerAcces(await jetonFrais()),
      /**
       * Boussole rend l'etat des credits a chaque reponse : on le reporte ici
       * sans relire tout le niveau, pour que la page d'abonnement et la
       * Boussole disent le meme nombre.
       */
      majCredits(creditsIA) {
        if (!creditsIA) return;
        setAcces((a) => (a ? { ...a, creditsIA: { ...(a.creditsIA || {}), ...creditsIA } } : a));
      },
      /**
       * Dans l'application de bureau : ouvre la connexion par le navigateur
       * (pont du preload). null sur le site, ou les liens ci-dessous servent.
       */
      seConnecterApplication:
        typeof pontCompte()?.seConnecter === 'function'
          ? () => {
              try {
                return pontCompte().seConnecter();
              } catch {
                return null;
              }
            }
          : null,
      /** Le lien d'entree, avec retour ici une fois la connexion faite. */
      lienConnexion(retour) {
        const cible = typeof window !== 'undefined' ? window.location.origin + (retour ?? window.location.pathname) : '';
        return `${LOBINAYO_URL}/connexion?redirect=${encodeURIComponent(cible)}`;
      },
      lienInscription(retour) {
        const cible = typeof window !== 'undefined' ? window.location.origin + (retour ?? window.location.pathname) : '';
        return `${LOBINAYO_URL}/inscription?redirect=${encodeURIComponent(cible)}`;
      },
    }),
    [user, token, loading, reconnaitre, jetonFrais, acces, chargerAcces, deconnecter],
  );

  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return ctx;
}
