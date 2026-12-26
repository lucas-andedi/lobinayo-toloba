// Niveau 4, unité 29 : L'amitié (contrat §13).
// Feuilleton : à Mbandaka, Larissa, 16 ans, écrit des chansons en secret et montre son cahier à son amie Falonne.
// En classe, poussée par Arsène et sa bande, Falonne lit le cahier à voix haute ; dispute, puis excuses au bord du fleuve.
// Mots et tournures relevés dans le corpus de textes traduits : moninga ya solosolo, boninga, kotiela (kotyela) motema, sembo,
// boyokani, matata, koyina, koboya, likunya, ata soki, kosenga bolimbisi, kotinda (pousser à).
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-soki',
    titre: 'Si tu me mens… : soki et la condition',
    resume: "Soki pose la condition (soki olingi, si tu veux), la suite se met souvent au futur (tokokende, nous irons) ; ata soki veut dire « même si ».",
    blocs: [
      tx("Entre amis, on passe son temps à poser des conditions : si tu viens, si tu gardes le secret, si tu me mens encore… En lingala, tout commence par soki, « si ». La phrase a deux morceaux : la condition, avec soki, et ce qui arrivera, le plus souvent au futur avec ko-."),
      tab(['Condition', 'Ce qui arrivera', 'Sens'], [
        ['Soki olingi,', 'tokokende elongo.', 'Si tu veux, nous irons ensemble.'],
        ['Soki obombi sekele,', 'nakosepela.', 'Si tu gardes le secret, je serai contente.'],
        ['Soki okokosa ngai,', 'nakotiela yo motema te.', 'Si tu me mens, je ne te ferai pas confiance.'],
        ['Soki ozali moninga na ngai,', 'bomba sekele.', 'Si tu es mon ami, garde le secret.'],
      ]),
      tx("Après soki, on trouve le présent (soki ozali), la forme en -i (soki obombi : si tu gardes, quand tu auras gardé) ou le futur (soki okokosa). La seconde moitié peut aussi être un ordre : soki ozali moninga na ngai, bomba sekele."),
      tx("Ata ajoute « même » : ata Falonne, même Falonne ; ata soki, même si. « Ata soki baswani, bazali baninga » : même si elles se sont disputées, elles restent amies. Et pour ce qui n'est pas arrivé, on met -aki après soki, puis nalingaki : « Soki nayebaki, nalingaki koloba te », si j'avais su, je n'aurais rien dit."),
      exs(
        ['Soki olingi, tokosolola lobi.', 'Si tu veux, on en parlera demain.'],
        ['Ata soki baswani, bazali baninga.', 'Même si elles se sont disputées, elles restent amies.'],
        ['Soki nayebaki, nalingaki koloba te.', "Si j'avais su, je n'aurais rien dit."],
        ['Nasengi ye alimbisa ngai.', 'Je lui ai demandé de me pardonner.'],
      ),
      ast("Kosenga et kotuna ne se remplacent pas. Kosenga, c'est demander une chose ou un service : nasengi mbongo, nasengi ye aya (je lui ai demandé de venir). Kotuna, c'est poser une question : natuni ye soki akoya."),
    ],
  },
];

export const images = {};

export const propres = ['Larissa', 'Falonne', 'Arsène'];

export default {
  id: 'u29',
  titre: "L'amitié",
  objectif: "Parler d'un vrai ami, de la confiance et des secrets, se disputer, demander pardon et se réconcilier.",
  grammaire: ['g-soki'],
  culture: {
    titre: 'Les amis du quartier',
    texte: "Au Congo, on grandit rarement seul : les amis du quartier, ceux du banc de l'école, les cousins qui passent les vacances à la maison forment une petite bande qui se retrouve chaque soir. On s'appelle « moninga », mais aussi « ndeko », frère, sœur, même sans lien de sang. Un vrai ami, c'est celui qui vient quand tu es malade, qui te prête son cahier la veille de l'interrogation, et qui sait se taire.\n\nLa bande a aussi son revers : la pression du groupe. Pour ne pas passer pour le trop sage de la bande, ou pour ne pas être mis de côté, un ado fait parfois ce qu'il n'aurait jamais fait seul. Quand une amitié se brise, on demande souvent à un tiers, un ami commun, une grande sœur, d'arranger les choses. Et la réconciliation se fête simplement : une bouteille de sucré partagée, un plat de beignets, un « tokomonana lobi » comme avant.",
  },
  lecons: [
    {
      id: 'u29-l1', titre: 'Un vrai ami', type: 'vocabulaire',
      nouveaux: [
        L('solosolo', 'solosolo', 'véritable', 'adjectif', { autresFr: ['vrai', 'pour de vrai'], ex: ['Moninga ya solosolo.', 'Un vrai ami.'], note: "Solo (unité 3) redoublé : « ya solosolo », vraiment vrai." }),
        L('boninga', 'boninga', 'amitié', 'nom', { classe: '14 (bo-)', note: "De moninga, ami. « Kosala boninga » : se lier d'amitié. Bondeko (unité 20) dit aussi l'amitié, avec l'idée de fraternité." }),
        L('kotiela-motema', 'kotiela motema', 'faire confiance', 'verbe', { autresFr: ['avoir confiance en'], ex: ['Natieli yo motema.', "J'ai confiance en toi."], note: "Mot à mot « mettre le cœur pour » quelqu'un. Les livres écrivent kotyela motema." }),
        L('sembo', 'sembo', 'fidèle', 'adjectif', { autresFr: ['honnête', 'loyal'], ex: ['Moto ya sembo.', 'Une personne fidèle.'], note: "« Kozala sembo » : être fidèle, honnête." }),
        L('sekele', 'sekele', 'secret', 'nom', { pluriel: 'basekele', note: "Du français. « Kobomba sekele » : garder un secret.", aVerifier: true }),
        L('boyokani', 'boyokani', 'bonne entente', 'nom', { autresFr: ['relation', 'accord'], classe: '14 (bo-)', note: "De koyokana, s'entendre (unité 26)." }),
      ],
      phrases: [
        P('Larissa azali moninga na ngai ya solosolo.', 'Larissa est ma vraie amie.'),
        P('Boninga na biso ezali makasi.', 'Notre amitié est solide.'),
        P('Natieli yo motema.', "J'ai confiance en toi."),
        P('Moninga ya sembo akosaka te.', 'Un ami fidèle ne ment pas.'),
        P('Bomba sekele oyo, nabondeli yo.', "Garde ce secret, s'il te plaît."),
        P('Boyokani na bango ezali malamu.', "Ils s'entendent bien.", { vfr: ['Elles s’entendent bien.'] }),
        P('Falonne ayebi sekele na ngai.', 'Falonne connaît mon secret.'),
        P('Okoki kotiela ye motema.', 'Tu peux lui faire confiance.'),
        P('Baninga ya solosolo basalisanaka.', "Les vrais amis s'entraident."),
        P('Bazali baninga banda kala.', 'Elles sont amies depuis longtemps.', { vfr: ['Ils sont amis depuis longtemps.'] }),
      ],
      exercices: [],
    },
    {
      id: 'u29-l2', titre: 'La dispute', type: 'vocabulaire',
      nouveaux: [
        L('koswana', 'koswana', 'se disputer', 'verbe', { autresFr: ['se quereller'], ex: ['Baswani.', 'Ils se sont disputés.'], aVerifier: true }),
        L('matata', 'matata', 'problèmes', 'nom', { autresFr: ['histoires', 'désaccords', 'disputes'], classe: '6 (ma-)', note: "« Kozala na matata na moto » : être en froid avec quelqu'un. « Naboyi matata » : je ne veux pas d'histoires." }),
        L('koyina', 'koyina', 'détester', 'verbe', { autresFr: ['haïr'], ex: ['Nayini lokuta.', 'Je déteste le mensonge.'] }),
        L('kofinga', 'kofinga', 'insulter', 'verbe', { autresFr: ['injurier'], aVerifier: true }),
        L('koboya', 'koboya', 'refuser', 'verbe', { autresFr: ['ne pas vouloir', 'rejeter'], ex: ['Aboyi koloba.', 'Il refuse de parler.'] }),
        L('likunya', 'likunya', 'rancune', 'nom', { autresFr: ['envie', 'amertume'], classe: '5 (li-)' }),
      ],
      phrases: [
        P('Larissa na Falonne baswani.', 'Larissa et Falonne se sont disputées.'),
        P('Tozali na matata na baninga.', 'Nous avons des problèmes avec les copains.'),
        P('Nayini lokuta.', 'Je déteste le mensonge.'),
        P('Kofinga moninga na yo te.', "N'insulte pas ton ami."),
        P('Aboyi koloba na ngai.', 'Elle refuse de me parler.', { vfr: ['Il refuse de me parler.'] }),
        P('Kobomba likunya na motema te.', 'Ne garde pas de rancune dans ton cœur.'),
        P('Matata ebandi na kelasi.', 'Les problèmes ont commencé en classe.'),
        P('Mpo na nini ozali kofinga ngai?', "Pourquoi est-ce que tu m'insultes ?"),
        P('Naboyi matata.', "Je ne veux pas d'histoires."),
        P('Bayinaka moto ya lokuta.', 'On déteste les menteurs.', { vfr: ['Ils détestent les menteurs.'] }),
      ],
      exercices: [],
    },
    {
      id: 'u29-l3', titre: 'Si tu es mon amie…', type: 'grammaire', fiche: 'g-soki',
      nouveaux: [
        L('ata', 'ata', 'même', 'mot-outil', { autresFr: ['même si'], ex: ['Ata soki baswani, bazali baninga.', 'Même si elles se sont disputées, elles restent amies.'] }),
        L('kosenga', 'kosenga', 'demander', 'verbe', { autresFr: ['réclamer', 'solliciter'], ex: ['Nasengi ye aya.', "Je lui ai demandé de venir."], note: "Demander une chose ou un service. Pour poser une question : kotuna (unité 10)." }),
      ],
      phrases: [
        P('Soki ozali moninga na ngai, bomba sekele.', 'Si tu es mon amie, garde le secret.', { vfr: ['Si tu es mon ami, garde le secret.'] }),
        P('Soki okokosa ngai, nakotiela yo motema te.', 'Si tu me mens, je ne te ferai pas confiance.'),
        P('Soki olingi, tokosolola lobi.', 'Si tu veux, on en parlera demain.'),
        P('Ata soki baswani, bazali baninga.', 'Même si elles se sont disputées, elles restent amies.'),
        P('Nasengi ye alimbisa ngai.', 'Je lui ai demandé de me pardonner.'),
        P('Ata Falonne ayebi yango te.', 'Même Falonne ne le sait pas.'),
        P('Soki obombi sekele, nakosepela.', 'Si tu gardes le secret, je serai contente.'),
        P('Soki nayebaki, nalingaki koloba te.', "Si j'avais su, je n'aurais rien dit."),
      ],
      exercices: [
        T('___ olingi, tokokende elongo.', 'Si tu veux, nous irons ensemble.', ['Soki', 'Ata', 'Mpo'], 0, "Soki : si. Ata : même."),
        C('« Ata soki » veut dire :', ['même si', 'seulement si', 'parce que'], 0, "Ata ajoute « même » : ata soki, même si."),
        T('Soki okokosa ngai, nakotiela yo motema ___.', 'Si tu me mens, je ne te ferai pas confiance.', ['te', 'mingi', 'lisusu'], 0, "La négation te se met à la toute fin de la phrase."),
        C('Dans « Soki obombi sekele, nakosepela », le second verbe est :', ['au futur', 'au passé', "à l'impératif"], 0, "Na-ko-sepela : le futur, ce qui arrivera si la condition est remplie."),
        T('Nasengi ye ___ ngai.', 'Je lui ai demandé de me pardonner.', ['alimbisa', 'alimbisaki', 'akolimbisa'], 0, "Après kosenga, le verbe qui suit se met au subjonctif : a- + limbisa."),
        C("Comment dit-on « si j'avais su » ?", ['Soki nayebaki', 'Soki nayebi', 'Soki nakoyeba'], 0, "Pour ce qui n'est pas arrivé : soki + -aki, puis nalingaki. Soki nayebaki, nalingaki koloba te."),
        C('Kosenga et kotuna :', ['Kosenga demande une chose, kotuna pose une question', 'Les deux veulent dire répondre', 'Kosenga veut dire refuser'], 0, "Nasengi mbongo : je demande de l'argent. Natuni ye : je lui pose une question."),
      ],
    },
    {
      id: 'u29-l4', titre: 'Pardon, Larissa', type: 'dialogue',
      nouveaux: [
        L('bolimbisi', 'bolimbisi', 'pardon', 'nom', { autresFr: ['excuses'], classe: '14 (bo-)', ex: ['Nayei kosenga bolimbisi.', 'Je viens demander pardon.'], note: "« Kosenga bolimbisi » : demander pardon, s'excuser. De kolimbisa, pardonner (unité 20)." }),
        L('kotinda', 'kotinda', 'pousser à', 'verbe', { autresFr: ['envoyer', 'inciter'], ex: ['Baninga batindaki ngai.', "Les copains m'ont poussé."], note: "Deux sens : envoyer quelqu'un ou quelque chose (un message, unité 33), et pousser quelqu'un à faire quelque chose." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Jeudi, cinq heures du soir, au bord du fleuve à Mbandaka. Ce matin, en classe, Falonne a lu à voix haute le cahier de chansons de Larissa, et toute la classe a ri. Elle vient la retrouver.",
        personnes: { A: 'Falonne', B: 'Larissa' },
        repliques: [
          R('A', 'Larissa, nayei kosenga bolimbisi.', 'Larissa, je suis venue te demander pardon.'),
          R('B', 'Otangaki kaye na ngai na kelasi mobimba!', "Tu as lu mon cahier devant toute la classe !"),
          R('A', 'Arsène na baninga na ye batindaki ngai.', "Arsène et ses copains m'ont poussée."),
          R('B', 'Mpe yo, olandaki bango?', 'Et toi, tu les as suivis ?'),
          R('A', 'Ee. Nayoki nsoni mingi.', "Oui. J'ai très honte."),
          R('B', 'Natielaki yo motema, Falonne.', 'Je te faisais confiance, Falonne.'),
          R('A', 'Nayebi. Limbisa ngai, nabondeli yo.', "Je sais. Pardonne-moi, je t'en prie."),
          R('B', 'Nalimbisi yo. Kasi kosala bongo lisusu te.', 'Je te pardonne. Mais ne refais plus jamais ça.'),
          R('A', 'Ata bango basekaki, mpo na ngai ezali kitoko.', "Même s'ils ont ri, moi je trouve ça beau."),
          R('B', 'Solo? Bongo yaka koyemba elongo na ngai!', 'Vrai ? Alors viens chanter avec moi !'),
        ],
      },
      exercices: [
        C('Pourquoi Falonne vient-elle voir Larissa ?', ['Pour demander pardon', 'Pour lui rendre son argent', 'Pour aller au marché'], 0, "« Nayei kosenga bolimbisi »."),
        C("Qu'a fait Falonne en classe ?", ['Elle a lu le cahier de Larissa', 'Elle a frappé Larissa', 'Elle a volé un livre'], 0, "« Otangaki kaye na ngai na kelasi mobimba ! »"),
        C('Qui a poussé Falonne ?', ['Arsène et ses copains', 'Le professeur', 'La mère de Larissa'], 0, "« Arsène na baninga na ye batindaki ngai »."),
        C('Comment finit la scène ?', ['Larissa pardonne et propose de chanter ensemble', 'Larissa ne veut plus la voir', 'Elles se battent'], 0, "« Nalimbisi yo… Yaka koyemba elongo na ngai ! »"),
      ],
    },
  ],
};
