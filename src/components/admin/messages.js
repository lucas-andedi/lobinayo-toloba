// Les messages prets a envoyer aux participants (invitations, rappels).

const NOMS_LANGUES = { lingala: 'lingala', kiswahili: 'kiswahili', kikongo: 'kikongo ya leta', tshiluba: 'tshiluba' };
export const ADRESSE_STUDIO = 'https://toloba.lobinayo.com/studio';

/** Le numero pour wa.me : chiffres seuls, indicatif 243 ajoute a un numero local. */
export function numeroWhatsapp(tel) {
  let n = String(tel || '').replace(/[^\d+]/g, '');
  if (n.startsWith('+')) n = n.slice(1);
  else if (n.startsWith('00')) n = n.slice(2);
  else if (n.startsWith('0')) n = `243${n.slice(1)}`;
  return n;
}

export function lienWhatsapp(tel, texte) {
  const n = numeroWhatsapp(tel);
  return `https://wa.me/${n}${texte ? `?text=${encodeURIComponent(texte)}` : ''}`;
}

export function messageInvitation(inv) {
  const prenom = String(inv.nom || '').trim().split(/\s+/)[0];
  const langue = NOMS_LANGUES[inv.langue] || inv.langue;
  const quoi = inv.role === 'relecteur' ? `pour enregistrer et relire les voix en ${langue}` : `pour enregistrer ta voix en ${langue}`;
  const fin = inv.expireLe ? ` Il est valable jusqu’au ${new Date(inv.expireLe).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}.` : '';
  return [
    `Bonjour${prenom ? ` ${prenom}` : ''}, c’est l’équipe Toloba (Lobinayo).`,
    `Merci de prêter ta voix à ta langue. Voici ton code d’entrée au studio, ${quoi} : ${inv.code}`,
    '',
    `1. Ouvre ${ADRESSE_STUDIO} sur ton téléphone.`,
    '2. Connecte-toi avec ton compte Lobinayo, ou crée-en un (c’est gratuit).',
    '3. Entre le code ci-dessus, remplis ta fiche et accepte les conditions.',
    '',
    `Installe-toi dans une pièce calme, sans ventilateur ni télévision. Ce code est personnel.${fin}`,
  ].join('\n');
}

export function messageContact(c) {
  const prenom = String(c.nom || '').trim().split(/\s+/)[0];
  return `Bonjour${prenom ? ` ${prenom}` : ''}, c’est l’équipe Toloba (Lobinayo). Merci pour ta candidature pour prêter ta voix. Est-ce que tu as quelques minutes pour qu’on en parle ?`;
}
