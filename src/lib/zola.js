/**
 * CE QUE DIT ZOLA, la mascotte (components/mascotte/Zola.jsx).
 *
 * Un perroquet taquin, fier de ses eleves, qui ne culpabilise jamais : Toloba
 * a choisi une serie bienveillante (progression.js), Zola reste dans cet
 * esprit. Il glisse un mot de la langue apprise, pris dans le lexique relu du
 * cours (pas de mot invente).
 */

// Mots verifies dans les cours (lexique) : bien, courage, felicitations, bonjour, merci.
const MOTS = {
  lingala: { bien: 'Malamu', courage: 'Mpiko', bonjour: 'Mbote', merci: 'Matondi', encore: 'Lisusu' },
  kiswahili: { bien: 'Nzuri', courage: 'Pole', bravo: 'Hongera', bonjour: 'Jambo', merci: 'Asante', encore: 'Tena' },
  kikongo: { courage: 'Kikesa', bonjour: 'Mbote', merci: 'Matondo', encore: 'Diaka' },
  tshiluba: { bien: 'Bimpe', courage: 'Dikima', bravo: 'Kalumbandi', bonjour: 'Moyo', merci: 'Tuasakidila' },
};

const hasard = (t) => t[Math.floor(Math.random() * t.length)];

/** Le mot de la langue (« Malamu »), ou null s'il manque. */
export function mot(langue, cle) {
  return MOTS[langue]?.[cle] ?? null;
}

/** Une bonne reponse. combo : le nombre de bonnes reponses d'affilee. */
export function bonneReponse(langue, combo = 1) {
  const bravo = mot(langue, 'bravo') || mot(langue, 'bien');
  if (combo === 3) return 'Trois d’affilée ! J’ai du mal à te suivre.';
  if (combo === 5) return 'Cinq de suite ! Je vais le répéter à tout le quartier.';
  if (combo === 10) return 'Dix ! Là, c’est toi le perroquet.';
  if (combo === 15 || combo === 20) return `${combo} d’affilée. Je n’ai plus de mots, et pour un perroquet, c’est grave.`;
  const t = [
    'Exact !',
    'C’est ça !',
    'Parfait, je n’aurais pas mieux dit.',
    'Tu l’as !',
    'Bien joué !',
    'Je répète, c’est mon métier : bravo !',
  ];
  if (bravo) t.push(`${bravo} !`, `${bravo} ! Tu parles déjà comme au marché.`);
  return hasard(t);
}

/** Une erreur : jamais de reproche, une raison d'y retourner. */
export function erreur(langue) {
  const c = mot(langue, 'courage');
  const t = [
    'Pas grave, on la reverra à la fin.',
    'Une erreur, c’est un mot qui va mieux tenir.',
    'Moi aussi je me trompe. Rarement, mais ça arrive.',
    'Regarde bien la bonne réponse, tu l’auras la prochaine fois.',
  ];
  if (c) t.push(`${c} ! Ça vient.`, `${c} ! On la retente tout à l’heure.`);
  return hasard(t);
}

/** Le bilan de fin de lecon. */
export function finDeLecon({ precision, serieAllongee, jours, revision }) {
  if (precision >= 1) return revision ? 'Tout juste ! Ces mots ne te quitteront plus.' : 'Sans une seule faute. Je le raconte à toute la forêt !';
  if (serieAllongee && jours > 1) return `${jours} jours d’affilée ! Je t’attendais, tu sais.`;
  if (serieAllongee) return 'Première journée de ta série. Je garde la place pour demain.';
  if (precision >= 0.8) return 'Très belle leçon. On continue ?';
  if (precision >= 0.5) return 'C’était costaud, et tu es allé au bout. Bravo.';
  return 'C’était difficile, mais tu n’as rien lâché. Demain, ce sera plus facile.';
}

/**
 * L'accueil sur la page d'une langue. e : l'etat de progression (ou null),
 * s : serie(e), heure : 0 a 23. Rend { humeur, texte }.
 */
export function accueil({ langue, nom, faites = 0, s, heure, dernierJour }) {
  const b = mot(langue, 'bonjour');
  const salut = b ? `${b} !` : 'Salut !';
  if (!faites) {
    return { humeur: 'salut', texte: `${salut} Moi, c’est Zola. Je répète tout, alors apprenons le ${nom.toLowerCase()} ensemble : une première leçon, cinq minutes.` };
  }
  if (s?.faiteAujourdhui) {
    return hasard([
      { humeur: 'fier', texte: `Leçon du jour faite ! ${s.jours > 1 ? `${s.jours} jours d’affilée, ` : ''}je suis fier de toi.` },
      { humeur: 'content', texte: 'Ta leçon du jour est faite. Une de plus pour le plaisir ?' },
    ]);
  }
  const absent = dernierJour ? Math.round((Date.now() - new Date(dernierJour).getTime()) / 86400000) : 0;
  if (absent >= 3) return { humeur: 'parle', texte: `${salut} Te revoilà ! Je commençais à parler tout seul.` };
  if (s?.jours > 0) {
    return { humeur: 'parle', texte: `${salut} Ta série de ${s.jours} jour${s.jours > 1 ? 's' : ''} t’attend. Une petite leçon et elle continue.` };
  }
  if (heure < 11) return { humeur: 'parle', texte: `${salut} Le matin, la mémoire est fraîche. On commence ?` };
  if (heure >= 21) return { humeur: 'pense', texte: `${salut} Une leçon avant de dormir ? Le cerveau range les mots pendant la nuit.` };
  return { humeur: 'parle', texte: `${salut} Cinq minutes de ${nom.toLowerCase()} ? Je t’attends sur le chemin.` };
}
