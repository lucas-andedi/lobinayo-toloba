// LA COPIE PDF D'UN CONTRAT DE PRESTATION DES VOIX (Toloba).
//
// Fabriquee dans le navigateur (jsPDF, charge seulement au clic) a partir de la
// copie FIGEE gardee par le serveur : le texte est exactement celui qui a ete
// accepte, meme si le contrat a change depuis. La mise en page suit la charte
// des documents d'Idolo Technologies : bande decorative, en-tete Lobinayo
// « by idolotech », pied de page legal en trois colonnes.
//
// La copie porte la reference, l'empreinte SHA-256 du contrat accepte et la
// signature electronique d'Idolo Technologies : n'importe qui peut la verifier
// sur toloba.lobinayo.com/contrat/verifier.

import { libelleAge } from './lieux';

const NUIT = '#0C2A3A';
const ENCRE = '#13232C';
const TEAL = '#0F7C6C';
const OR = '#E0A93C';
const INDIGO = '#4B3DEB';
const GRIS = '#4A5A63';
const FILET = '#8C9AA3';
const FOND = '#EEF3F5';
const BORD = '#C5D0D6';
const CREME = '#FAF5EC';

const LARGEUR = 210;
const HAUTEUR = 297;
const MARGE = 19;
const UTILE = LARGEUR - 2 * MARGE;
const HAUT_CORPS = 36;
const BAS_CORPS = HAUTEUR - 36;

export const ADRESSE_VERIFICATION = 'https://toloba.lobinayo.com/contrat/verifier';

const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];

/** La date et l'heure d'acceptation, a l'heure de Kinshasa. */
export function dateKinshasa(iso) {
  const d = new Date(iso);
  const jour = d.toLocaleDateString('fr-FR', { timeZone: 'Africa/Kinshasa', day: 'numeric', month: 'long', year: 'numeric' });
  const heure = d.toLocaleTimeString('fr-FR', { timeZone: 'Africa/Kinshasa', hour: '2-digit', minute: '2-digit' });
  return `${jour} à ${heure} (heure de Kinshasa)`;
}

/**
 * La bande decorative de la charte (794 x 22 px), ramenee a la largeur A4.
 * inverse : la meme, retournee, en bas de page.
 */
function bande(doc, y, inverse = false) {
  const k = LARGEUR / 794;
  const h = 22 * k;
  const X = (x) => (inverse ? LARGEUR - x * k : x * k);
  const rect = (x, w, c) => {
    doc.setFillColor(...hex(c));
    doc.rect(inverse ? LARGEUR - (x + w) * k : x * k, y, w * k, h, 'F');
  };
  const rond = (cx, cy, r, c) => {
    doc.setFillColor(...hex(c));
    doc.circle(X(cx), y + cy * k, r * k, 'F');
  };
  const tri = (pts, c) => {
    doc.setFillColor(...hex(c));
    const [a, b, d] = pts.map(([px, py]) => [X(px), y + py * k]);
    doc.triangle(a[0], a[1], b[0], b[1], d[0], d[1], 'F');
  };
  // Les cercles debordent de la bande : on dessine dans l'ordre de la charte, puis on rogne.
  rect(0, 794, NUIT);
  rect(0, 64, OR);
  rond(104, 22, 17, TEAL);
  rect(150, 72, INDIGO);
  tri([[150, 22], [186, 0], [222, 22]], NUIT);
  rond(262, 0, 14, OR);
  rect(300, 92, TEAL);
  rond(346, 22, 11, CREME);
  rect(424, 58, OR);
  tri([[424, 0], [482, 0], [453, 22]], TEAL);
  rond(526, 11, 6, '#FDB421');
  rect(566, 80, INDIGO);
  rond(646, 22, 20, OR);
  rect(690, 104, TEAL);
  tri([[738, 22], [766, 0], [794, 22]], OR);
  // Rognage : blanc au-dessus et au-dessous de la bande.
  doc.setFillColor(255, 255, 255);
  doc.rect(0, y - 8, LARGEUR, 8, 'F');
  doc.rect(0, y + h, LARGEUR, 8, 'F');
  return h;
}

/** L'icone Lobinayo (carre arrondi bleu nuit, etoile creme, point or). */
function iconeLobinayo(doc, x, y, t) {
  const k = t / 512;
  doc.setFillColor(...hex(NUIT));
  doc.roundedRect(x, y, t, t, 112 * k, 112 * k, 'F');
  doc.setFillColor(...hex(CREME));
  const p = [[256, 96], [294, 218], [416, 256], [294, 294], [256, 416], [218, 294], [96, 256], [218, 218]].map(([a, b]) => [x + a * k, y + b * k]);
  for (let i = 0; i < p.length; i += 1) {
    const q = p[(i + 1) % p.length];
    doc.triangle(x + 256 * k, y + 256 * k, p[i][0], p[i][1], q[0], q[1], 'F');
  }
  doc.setFillColor(...hex(OR));
  doc.circle(x + 372 * k, y + 140 * k, 34 * k, 'F');
}

function entete(doc) {
  bande(doc, 0);
  const y = 11;
  iconeLobinayo(doc, MARGE, y, 13);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...hex('#081F2C'));
  doc.text('Lobina', MARGE + 16, y + 7.6);
  const w = doc.getTextWidth('Lobina');
  doc.setTextColor(...hex(TEAL));
  doc.text('yo', MARGE + 16 + w, y + 7.6);
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hex(GRIS));
  doc.text('by ', MARGE + 16.3, y + 12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...hex(INDIGO));
  doc.text('idolotech', MARGE + 16.3 + doc.getTextWidth('by '), y + 12);
  // A droite : le mot « idolo », sans inventer de logo.
  doc.setFontSize(18);
  doc.setTextColor(...hex('#6E5CF4'));
  doc.text('idolo', LARGEUR - MARGE, y + 8.5, { align: 'right' });
  const wi = doc.getTextWidth('idolo');
  doc.setFillColor(...hex('#FDB421'));
  doc.rect(LARGEUR - MARGE - wi + 0.9, y + 1.2, 1.5, 1.5, 'F');
  doc.setDrawColor(...hex(FILET));
  doc.setLineWidth(0.25);
  doc.line(MARGE, 29, LARGEUR - MARGE, 29);
}

function pied(doc, page, total) {
  const y = HAUTEUR - 31;
  doc.setDrawColor(...hex(ENCRE));
  doc.setLineWidth(0.3);
  doc.line(MARGE, y, LARGEUR - MARGE, y);
  doc.line(MARGE, y + 6, LARGEUR - MARGE, y + 6);
  doc.setFontSize(7.6);
  doc.setTextColor(...hex(ENCRE));
  doc.setFont('helvetica', 'bold');
  const nom = 'IDOLO TECHNOLOGIES SARL';
  const reste = `  ·  146, av. Colonel Mondjiba, Réf. Ambassade du Gabon, Kinshasa  ·  Page ${page} / ${total}`;
  doc.setFont('helvetica', 'normal');
  const wr = doc.getTextWidth(reste);
  doc.setFont('helvetica', 'bold');
  const wn = doc.getTextWidth(nom);
  const x0 = (LARGEUR - wn - wr) / 2;
  doc.text(nom, x0, y + 4.1);
  doc.setFont('helvetica', 'normal');
  doc.text(reste, x0 + wn, y + 4.1);
  const col = UTILE / 3;
  const lignes = [
    ['Tél : (+243) 825 144 699 / (+243) 828 583 243', 'Email : contact@idolotech.com'],
    ['RCCM : CD/KNM/RCCM/25-B-02090', 'Id. Nat. : 01-S9502-N79456M · N° Impôt : A2544482D'],
    ['www.idolotech.com · www.lobinayo.com', 'toloba.lobinayo.com'],
  ];
  doc.setFontSize(6.8);
  lignes.forEach((l, i) => {
    const cx = MARGE + i * col + col / 2;
    if (i === 2) {
      doc.setTextColor(...hex(TEAL));
      doc.setFont('helvetica', 'bold');
    } else {
      doc.setTextColor(...hex(ENCRE));
      doc.setFont('helvetica', 'normal');
    }
    doc.text(l[0], cx, y + 10.5, { align: 'center', maxWidth: col - 3 });
    doc.text(l[1], cx, y + 14, { align: 'center', maxWidth: col - 3 });
    if (i < 2) {
      doc.setDrawColor(...hex(ENCRE));
      doc.line(MARGE + (i + 1) * col, y + 8, MARGE + (i + 1) * col, y + 15.5);
    }
  });
  bande(doc, HAUTEUR - 22 * (LARGEUR / 794), true);
}

/** Telecharge la copie PDF (navigateur). */
export async function telechargerContrat(copie) {
  const doc = await fabriquerContrat(copie);
  doc.save(`Contrat-Toloba-${copie.reference}.pdf`);
}

/**
 * Fabrique la copie PDF (objet jsPDF).
 *   copie : { reference, version, document: { contrat, acceptation }, empreinte, signature, accepteLe }
 */
export async function fabriquerContrat(copie) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const { contrat, acceptation } = copie.document;
  let y = HAUT_CORPS;

  const nouvellePage = () => {
    doc.addPage();
    entete(doc);
    y = HAUT_CORPS;
  };
  const place = (h) => {
    if (y + h > BAS_CORPS) nouvellePage();
  };
  /** Un paragraphe justifie ; renvoie la hauteur ecrite. */
  const paragraphe = (texte, { taille = 9.8, couleur = ENCRE, gras = false, retrait = 0, interligne = 1.32, apres = 2.2, justifie = true } = {}) => {
    doc.setFont('helvetica', gras ? 'bold' : 'normal');
    doc.setFontSize(taille);
    doc.setTextColor(...hex(couleur));
    const largeur = UTILE - retrait;
    const lignes = doc.splitTextToSize(texte, largeur);
    const pas = (taille * 0.3528) * interligne;
    for (let i = 0; i < lignes.length; i += 1) {
      place(pas);
      // Un changement de page redessine l'en-tete, qui change la police : on la remet.
      doc.setFont('helvetica', gras ? 'bold' : 'normal');
      doc.setFontSize(taille);
      doc.setTextColor(...hex(couleur));
      const derniere = i === lignes.length - 1;
      doc.text(lignes[i], MARGE + retrait, y + pas * 0.78, justifie && !derniere ? { align: 'justify', maxWidth: largeur } : {});
      y += pas;
    }
    y += apres;
  };

  entete(doc);

  // Titre
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(...hex(NUIT));
  doc.text(contrat.titre, MARGE, y + 5);
  y += 10;
  doc.setFontSize(11.5);
  doc.setTextColor(...hex(TEAL));
  doc.text(contrat.sousTitre, MARGE, y + 3);
  y += 5.5;
  doc.setDrawColor(...hex(OR));
  doc.setLineWidth(0.55);
  doc.line(MARGE, y, MARGE + 60, y);
  y += 5;
  paragraphe(`Référence ${copie.reference}  ·  Version ${contrat.version} du ${contrat.dateVersion}  ·  Accepté le ${dateKinshasa(copie.accepteLe)}`, { taille: 8.4, couleur: GRIS, justifie: false, apres: 4 });

  // Les parties, en deux colonnes
  const p = contrat.parties;
  const blocs = [
    ['Entre', [`${p.idolo.nom}`, p.idolo.adresse, `RCCM : ${p.idolo.rccm}`, `Id. Nat. : ${p.idolo.idnat} · N° Impôt : ${p.idolo.impot}`, `Représentée par ${p.idolo.representant}, ${p.idolo.qualite}`, '(ci-après « Idolo Technologies »)']],
    ['Et', [p.prestataire.nom, p.prestataire.email ? `Compte Lobinayo : ${p.prestataire.email}` : null, p.prestataire.telephone ? `Téléphone : ${p.prestataire.telephone}` : null, p.prestataire.anneeNaissance ? `Né(e) en ${p.prestataire.anneeNaissance}` : null, !p.prestataire.anneeNaissance && p.prestataire.trancheAge ? `Âge : ${libelleAge(p.prestataire.trancheAge)}` : null, p.prestataire.region ? `Région : ${p.prestataire.region}` : null, `${p.prestataire.role === 'relecteur' ? 'Relecteur' : 'Locuteur'} de ${p.prestataire.langue}${p.prestataire.voix ? ` (voix : ${p.prestataire.voix})` : ''}`, '(ci-après « le Prestataire »)'].filter(Boolean)],
  ];
  const colL = (UTILE - 6) / 2;
  doc.setFontSize(8.6);
  const hauteurs = blocs.map(([, l]) => l.reduce((s, t) => s + doc.splitTextToSize(t, colL - 6).length, 0) * 3.9 + 10);
  const hb = Math.max(...hauteurs);
  place(hb);
  blocs.forEach(([titre, l], i) => {
    const x = MARGE + i * (colL + 6);
    doc.setFillColor(...hex(FOND));
    doc.setDrawColor(...hex(BORD));
    doc.roundedRect(x, y, colL, hb, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...hex(TEAL));
    doc.text(titre.toUpperCase(), x + 3, y + 5);
    let yy = y + 9.5;
    l.forEach((t, j) => {
      doc.setFont('helvetica', j === 0 ? 'bold' : 'normal');
      doc.setFontSize(j === 0 ? 9 : 8.4);
      doc.setTextColor(...hex(j === 0 ? NUIT : ENCRE));
      for (const ligne of doc.splitTextToSize(t, colL - 6)) {
        doc.text(ligne, x + 3, yy);
        yy += 3.9;
      }
    });
  });
  y += hb + 6;

  // En bref
  doc.setFontSize(9.2);
  const lignesResume = contrat.resume.map((t) => doc.splitTextToSize(t, UTILE - 12));
  const hr = lignesResume.reduce((s, l) => s + l.length * 4.2 + 1.6, 0) + 11;
  place(hr);
  doc.setFillColor(...hex(FOND));
  doc.roundedRect(MARGE, y, UTILE, hr, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...hex(NUIT));
  doc.text('En bref', MARGE + 4, y + 6.5);
  let yr = y + 12;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  lignesResume.forEach((l) => {
    doc.setFillColor(...hex(TEAL));
    doc.circle(MARGE + 5.2, yr - 1.1, 0.75, 'F');
    doc.setTextColor(...hex(ENCRE));
    l.forEach((ligne) => {
      doc.text(ligne, MARGE + 8, yr);
      yr += 4.2;
    });
    yr += 1.6;
  });
  y += hr + 3;
  paragraphe('Ce résumé aide à la lecture ; en cas de différence, ce sont les articles qui font foi.', { taille: 8, couleur: GRIS, justifie: false, apres: 5 });

  // Les articles
  for (const a of contrat.articles) {
    place(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.2);
    doc.setTextColor(...hex(NUIT));
    doc.text(`Article ${a.numero}. ${a.titre}`, MARGE, y + 4);
    y += 6.2;
    doc.setDrawColor(...hex(BORD));
    doc.setLineWidth(0.2);
    doc.line(MARGE, y, LARGEUR - MARGE, y);
    y += 3;
    a.paragraphes.forEach((t, i) => paragraphe(a.paragraphes.length > 1 ? `${a.numero}.${i + 1}  ${t}` : t));
    y += 2;
  }

  // Les signatures
  place(62);
  y += 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.2);
  doc.setTextColor(...hex(NUIT));
  doc.text('Signatures', MARGE, y + 4);
  y += 8;
  const hs = 34;
  const sig = [
    ['Le Prestataire', ['Lu et approuvé.', `Signé électroniquement par ${acceptation.nomSaisi}`, `le ${dateKinshasa(acceptation.le)}`, acceptation.ip ? `depuis l'adresse IP ${acceptation.ip}` : null].filter(Boolean)],
    ['Pour IDOLO TECHNOLOGIES SARL', [`${p.idolo.representant}, ${p.idolo.qualite}`, 'Signature électronique automatique de la société', `apposée le ${dateKinshasa(acceptation.le)}`, 'Algorithme Ed25519 (voir l\'encadré de vérification)']],
  ];
  sig.forEach(([titre, l], i) => {
    const x = MARGE + i * (colL + 6);
    doc.setDrawColor(...hex(BORD));
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, colL, hs, 1.5, 1.5, 'S');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...hex(TEAL));
    doc.text(titre, x + 3, y + 5.5);
    let yy = y + 11;
    l.forEach((t, j) => {
      doc.setFont('helvetica', j === 1 ? 'bold' : 'normal');
      doc.setFontSize(8.4);
      doc.setTextColor(...hex(j === 1 ? NUIT : ENCRE));
      for (const ligne of doc.splitTextToSize(t, colL - 6)) {
        doc.text(ligne, x + 3, yy);
        yy += 4;
      }
    });
  });
  y += hs + 6;

  // L'encadre de verification
  const lignesSig = doc.splitTextToSize(copie.signature, UTILE - 8);
  const hv = 30 + lignesSig.length * 3.4;
  place(hv);
  doc.setFillColor(...hex(FOND));
  doc.roundedRect(MARGE, y, UTILE, hv, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...hex(NUIT));
  doc.text('Vérifier cette copie', MARGE + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...hex(ENCRE));
  doc.text(`Sur ${ADRESSE_VERIFICATION}, entrez la référence ${copie.reference} : la page confirme que ce contrat existe,`, MARGE + 4, y + 11);
  doc.text('que son texte n\'a pas été modifié et que la signature d\'Idolo Technologies est valide.', MARGE + 4, y + 14.6);
  doc.setFont('helvetica', 'bold');
  doc.text('Empreinte SHA-256', MARGE + 4, y + 19.8);
  doc.setFont('courier', 'normal');
  doc.setFontSize(7.6);
  doc.text(copie.empreinte, MARGE + 4, y + 23.3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.text('Signature d\'Idolo Technologies (Ed25519)', MARGE + 4, y + 27.8);
  doc.setFont('courier', 'normal');
  doc.setFontSize(7.6);
  lignesSig.forEach((l, i) => doc.text(l, MARGE + 4, y + 31.3 + i * 3.4));
  y += hv;

  // Pieds de page, maintenant que le nombre de pages est connu
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i += 1) {
    doc.setPage(i);
    pied(doc, i, total);
  }
  doc.setProperties({ title: `${contrat.titre} (${copie.reference})`, author: 'Idolo Technologies SARL', subject: contrat.sousTitre, creator: 'Toloba' });
  return doc;
}
