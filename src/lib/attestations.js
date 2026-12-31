// LES ATTESTATIONS, cote client : ce que partagent la liste de « Mon parcours »,
// l'examen final d'un niveau et la page de verification.
//
// Le serveur (lobinayo-backend, services/attestations.service.js) decide de
// tout : il corrige l'examen, verifie le nom, delivre et retire. Ici, on ne
// fait que preparer la demande et lire ses refus.

import { fichierUrl } from './api';

/** Le code d'un refus du serveur, qu'il soit a plat ({ code }) ou range dans « details ». */
export function codeErreur(e) {
  return e?.code || e?.details?.code || e?.corps?.details?.code || null;
}

/** Le prenom et le nom du compte, pour preremplir le nom imprime. */
export function nomDuCompte(user) {
  return `${String(user?.prenom || '').trim()} ${String(user?.nom || '').trim()}`.replace(/\s+/g, ' ').trim().slice(0, 120);
}

// La meme regle que le serveur (nomChoisi) : des lettres, des espaces,
// l'apostrophe, le point, le tiret ; 3 a 120 caracteres.
const MOTIF_NOM = /^\p{L}[\p{L}\p{M} '’.-]*$/u;

/** Le nom nettoye, ou une phrase qui dit ce qui ne va pas. */
export function lireNom(brut) {
  const nom = String(brut ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
  if (nom.length < 3) return { nom, erreur: 'Écris au moins trois lettres.' };
  if (nom.length > 120) return { nom, erreur: 'Ce nom est trop long : 120 caractères au plus.' };
  if (!MOTIF_NOM.test(nom)) return { nom, erreur: 'Des lettres seulement, avec au besoin des espaces, une apostrophe, un point ou un tiret.' };
  return { nom, erreur: null };
}

/** Telecharge le PDF d'une attestation (route reservee a son titulaire). */
export async function telechargerAttestation(code, jeton) {
  const res = await fetch(fichierUrl(`/api/attestations/${code}/pdf`), { headers: { Authorization: `Bearer ${jeton}` }, credentials: 'include' });
  if (!res.ok) throw new Error('Le téléchargement n’a pas abouti. Réessaie.');
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = url;
  a.download = `attestation-toloba-${code}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** « lingala/N1 » -> { langue: 'lingala', niveau: 'N1' }. */
export function lireCible(cible) {
  const [langue, niveau] = String(cible || '').split('/');
  return { langue, niveau };
}
