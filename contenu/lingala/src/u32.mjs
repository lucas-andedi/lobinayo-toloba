// Niveau 4, unité 32 : Parents et ados (contrat §13).
// Feuilleton : à Lemba (Kinshasa), Nelly, 16 ans, veut aller samedi à l'anniversaire de son amie Kevine. Papa Mukendi hésite,
// Mama Fifi propose d'en parler ; Nelly obtient la permission jusqu'à neuf heures… et rentre à dix.
// Mots et tournures relevés dans le corpus de textes traduits : toli, kotosa, ndingisa, bonsomi, lokumu, kokebisa, kososola, ntina,
// kokanga motema, kokufa.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-permission',
    titre: 'Je peux sortir ? Demander et donner la permission',
    resume: "Nakoki + infinitif demande la permission (nakoki kokende ?) ; tika + subjonctif la réclame (tika nakende) ; osengeli + infinitif pose la condition (osengeli kozonga).",
    blocs: [
      tx("Entre parents et ados, une bonne partie des conversations tourne autour de trois questions : est-ce que je peux ? à quelle condition ? et qu'est-ce qui est interdit ? Le lingala a pour chacune une tournure simple, avec des verbes que tu connais déjà : kokoka, pouvoir ; kotika, laisser ; kosengela, falloir ; kopekisa, interdire."),
      tab(['Pour…', 'Tu dis', 'Sens'], [
        ['demander', 'Nakoki kokende na feti?', 'Je peux aller à la fête ?'],
        ['insister', 'Tika nakende, nabondeli yo.', "Laisse-moi y aller, je t'en prie."],
        ['permettre', 'Okoki kokende.', 'Tu peux y aller.'],
        ['poser une condition', 'Osengeli kozonga liboso ya ngonga libwa.', 'Tu dois rentrer avant neuf heures.'],
        ['refuser', 'Okoki kobima na butu te.', 'Tu ne peux pas sortir la nuit.'],
        ['interdire', 'Napekisi yo kokende.', "Je t'interdis d'y aller."],
      ]),
      tx("Après nakoki, okoki, osengeli, napekisi, le second verbe reste à l'infinitif avec ko-. Après tika, il passe au subjonctif, sans ko- : tika nakende, laisse-moi aller ; tika abima, laisse-le sortir. Et pour refuser, te va tout au bout : okoki kobima na butu te."),
      tx("La permission elle-même, c'est ndingisa : « kosenga ndingisa », demander la permission ; « kopesa ndingisa », la donner ; « kozwa ndingisa », l'obtenir."),
      exs(
        ['Tata, nakoki kokende na feti?', 'Papa, je peux aller à la fête ?'],
        ['Okoki kokende, kasi zonga noki.', 'Tu peux y aller, mais rentre tôt.'],
        ['Tika nakende epai ya Kevine.', 'Laisse-moi aller chez Kevine.'],
        ['Mama apekisi ngai kokende.', "Maman m'a interdit d'y aller."],
      ),
      ast("« Nakoki ? » tout seul, avec le ton de la question, suffit souvent : l'enfant montre le ballon et demande « Nakoki ? », je peux ? La réponse la plus redoutée tient en un mot : « Te. »"),
    ],
  },
];

export const images = {};

export const propres = ['Nelly', 'Mukendi', 'Fifi', 'Kevine'];

export default {
  id: 'u32',
  titre: 'Parents et ados',
  objectif: "Demander la permission, comprendre une règle et la discuter, s'excuser auprès de ses parents et leur dire qu'on a compris.",
  grammaire: ['g-permission'],
  culture: {
    titre: 'Le respect, et la discussion',
    texte: "Dans une famille congolaise, on ne répond pas à son père comme à un camarade. On baisse un peu la voix, on dit « tata », on ne coupe pas la parole, et beaucoup d'enfants n'osent pas contredire en face. Le conseil des aînés, toli, se donne souvent le soir, dans la cour, ou au détour d'une histoire racontée par une grand-mère. Les règles sont claires : rentrer avant la nuit, aider aux travaux de la maison, demander avant de sortir, surtout pour les filles.\n\nMais les choses changent. Beaucoup de parents de Kinshasa disent aujourd'hui qu'ils préfèrent un ado qui parle à un ado qui ment, et la discussion à la maison remplace peu à peu le silence. Les moments où l'on se dit qu'on est fier existent aussi : le jour de la proclamation des résultats à la fin de l'année, quand un père lit à voix haute le bulletin de son enfant devant toute la famille.",
  },
  lecons: [
    {
      id: 'u32-l1', titre: 'Les règles de la maison', type: 'vocabulaire',
      nouveaux: [
        L('toli', 'toli', 'conseil', 'nom', { autresFr: ['avis', 'recommandation'], pluriel: 'batoli', note: "« Kopesa toli » : conseiller. « Koyoka toli » : écouter un conseil." }),
        L('kotosa', 'kotosa', 'obéir', 'verbe', { autresFr: ['respecter'], ex: ['Tosa baboti na yo.', 'Obéis à tes parents.'] }),
        L('ndingisa', 'ndingisa', 'permission', 'nom', { autresFr: ['autorisation'], note: "« Kosenga ndingisa » : demander la permission. « Kopesa ndingisa » : la donner." }),
        L('bonsomi', 'bonsomi', 'liberté', 'nom', { autresFr: ['indépendance'], classe: '14 (bo-)' }),
        L('lokumu', 'lokumu', 'respect', 'nom', { autresFr: ['honneur'], note: "« Kopesa moto lokumu » : respecter quelqu'un, l'honorer." }),
        L('kokebisa', 'kokebisa', 'avertir', 'verbe', { autresFr: ['mettre en garde', 'prévenir'], note: "De kokeba, faire attention (unité 11) : rendre quelqu'un attentif." }),
      ],
      phrases: [
        P('Tata apesi ngai toli ya malamu.', "Papa m'a donné un bon conseil."),
        P('Bana basengeli kotosa baboti.', 'Les enfants doivent obéir aux parents.'),
        P('Nasengi ndingisa ya kobima.', "J'ai demandé la permission de sortir."),
        P('Mama apesi ngai ndingisa.', "Maman m'a donné la permission."),
        P('Nelly alingi bonsomi.', 'Nelly veut de la liberté.'),
        P('Pesa baboti na yo lokumu.', 'Respecte tes parents.'),
        P('Tata akebisi ngai: kozonga na butu te.', "Papa m'a prévenue : pas question de rentrer la nuit."),
        P('Mobeko ya ndako ezali makasi.', 'La règle de la maison est stricte.'),
        P('Ayokaka toli ya mama na ye.', 'Elle écoute les conseils de sa mère.'),
        P('Bonsomi ezali na ndelo.', 'La liberté a des limites.'),
      ],
      exercices: [],
    },
    {
      id: 'u32-l2', titre: 'Parler ensemble', type: 'vocabulaire',
      nouveaux: [
        L('kososola', 'kososola', 'comprendre', 'verbe', { autresFr: ['saisir'], ex: ['Nasosoli.', "J'ai compris."], note: "« Nasosoli te » : je ne comprends pas. On entend aussi koyoka, entendre, dans ce sens." }),
        L('kolimbola', 'kolimbola', 'expliquer', 'verbe', { autresFr: ['signifier'], ex: ['Limbola ngai.', 'Explique-moi.'], note: "« Elimboli nini ? » : qu'est-ce que ça veut dire ?", aVerifier: true }),
        L('ntina', 'ntina', 'raison', 'nom', { autresFr: ['importance', 'cause'], note: "« Ntina na yango » : la raison de cela. « Ezali na ntina » : c'est important." }),
        L('kokanga-motema', 'kokanga motema', 'patienter', 'verbe', { autresFr: ['être patient', 'se retenir'], ex: ['Kanga motema!', 'Patience !'], note: "Mot à mot « fermer le cœur », le tenir. Kokanga tout seul (unité 11) : attraper, fermer." }),
      ],
      phrases: [
        P('Nasosoli te mpo na nini.', 'Je ne comprends pas pourquoi.'),
        P('Limbola ngai ntina ya mobeko oyo.', 'Explique-moi la raison de cette règle.'),
        P('Tata alimboli ntina na yango.', 'Papa a expliqué pourquoi.'),
        P('Kanga motema, mwana na ngai.', 'Patience, mon enfant.'),
        P('Tosolola elongo na kimia.', 'Parlons ensemble calmement.'),
        P('Baboti basosolaka bana na bango te.', 'Les parents ne comprennent pas leurs enfants.'),
        P('Ezali na ntina mingi.', "C'est très important."),
        P('Nayoki yo, kasi nasosoli te.', "Je t'entends, mais je ne comprends pas."),
        P('Mama akangaka motema mingi.', 'Maman est très patiente.'),
        P('Loba malembe, nasosola.', 'Parle lentement, que je comprenne.'),
      ],
      exercices: [],
    },
    {
      id: 'u32-l3', titre: 'Je peux y aller ?', type: 'grammaire', fiche: 'g-permission',
      nouveaux: [
        L('botosi', 'botosi', 'obéissance', 'nom', { autresFr: ['respect'], classe: '14 (bo-)', note: "De kotosa, obéir.", aVerifier: true }),
      ],
      phrases: [
        P('Tata, nakoki kokende na feti?', 'Papa, je peux aller à la fête ?'),
        P('Okoki kokende, kasi zonga noki.', 'Tu peux y aller, mais rentre tôt.'),
        P('Okoki kobima na butu te.', 'Tu ne peux pas sortir la nuit.'),
        P('Tika nakende epai ya Kevine.', 'Laisse-moi aller chez Kevine.'),
        P('Osengeli kozonga liboso ya ngonga libwa.', 'Tu dois rentrer avant neuf heures.'),
        P('Pesa ngai ndingisa, nabondeli yo.', "Donne-moi la permission, s'il te plaît."),
        P('Mama apekisi ngai kokende.', "Maman m'a interdit d'y aller."),
        P('Botosi na yo esepelisi ngai.', 'Ton obéissance me fait plaisir.'),
      ],
      exercices: [
        T('Tata, ___ kokende na feti?', 'Papa, je peux aller à la fête ?', ['nakoki', 'okoki', 'akoki'], 0, "Je : na-. Nakoki, je peux."),
        C('« Okoki kobima na butu te » veut dire :', ['Tu ne peux pas sortir la nuit', 'Tu peux sortir la nuit', 'Tu es sorti la nuit'], 0, "Te à la fin : la négation porte sur toute la phrase."),
        T('Tika ___ epai ya Kevine.', 'Laisse-moi aller chez Kevine.', ['nakende', 'kokende', 'nakei'], 0, "Après tika, le subjonctif : na- + kende, sans ko-."),
        T('Osengeli ___ liboso ya ngonga libwa.', 'Tu dois rentrer avant neuf heures.', ['kozonga', 'kozongisa', 'kozala'], 0, "Kozonga : revenir, rentrer. Kozongisa, c'est rendre quelque chose."),
        C('Pour demander poliment la permission, on dit :', ['Pesa ngai ndingisa, nabondeli yo.', 'Pesa ngai ndingisa noki!', 'Nakokende, kaka.'], 0, "Nabondeli yo adoucit la demande. « Nakokende, kaka », c'est annoncer qu'on part, pas demander."),
        C('« Mama apekisi ngai » veut dire :', ["Maman me l'a interdit", "Maman me l'a permis", "Maman m'a aidée"], 0, "Kopekisa : interdire (unité 23)."),
        C('Pour dire « je peux », on emploie :', ['kokoka : nakoki', 'kozala : nazali', 'kosala : nasali'], 0, "Kokoka : pouvoir. Nakoki kokende : je peux y aller."),
      ],
    },
    {
      id: 'u32-l4', titre: 'Dix heures du soir', type: 'dialogue',
      nouveaux: [
        L('kokufa', 'kokufa', 'mourir', 'verbe', { autresFr: ["s'éteindre (un appareil)", 'tomber en panne'], ex: ['Telefone ekufi.', "Le téléphone s'est éteint."], note: "Pour un téléphone, une lampe, un moteur : ne plus marcher. « Batri ekufi » : la batterie est morte." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Samedi, dix heures du soir, dans la parcelle à Lemba. Nelly avait la permission jusqu'à neuf heures. Le portail grince : son père l'attend dans la cour, une lampe à ses pieds.",
        personnes: { A: 'Nelly', B: 'Papa Mukendi' },
        repliques: [
          R('B', 'Nelly, ngonga nini sikawa?', 'Nelly, quelle heure est-il ?'),
          R('A', 'Ngonga zomi… Limbisa ngai, tata.', 'Dix heures… Pardon, papa.'),
          R('B', 'Tolobaki liboso ya ngonga libwa.', 'On avait dit avant neuf heures.'),
          R('A', 'Taxi ezangaki, nazelaki mingi.', "Il n'y avait pas de taxi, j'ai attendu longtemps."),
          R('B', 'Mpo na nini obengaki ngai te?', "Pourquoi tu ne m'as pas appelé ?"),
          R('A', 'Telefone na ngai ekufaki.', "Mon téléphone s'était éteint."),
          R('B', 'Namitungisaki mingi mpo na yo.', "Je me suis beaucoup inquiété pour toi."),
          R('A', 'Nasosoli, tata. Ekosalema lisusu te.', "Je comprends, papa. Ça n'arrivera plus."),
          R('B', 'Malamu. Natieli yo motema, Nelly.', 'Bien. Je te fais confiance, Nelly.'),
          R('A', 'Matondi, tata. Lala malamu.', 'Merci, papa. Bonne nuit.'),
        ],
      },
      exercices: [
        C('À quelle heure Nelly devait-elle rentrer ?', ['Avant neuf heures', 'Avant dix heures', 'À minuit'], 0, "« Tolobaki liboso ya ngonga libwa »."),
        C('Pourquoi est-elle en retard ?', ["Il n'y avait pas de taxi", 'Elle dansait encore', 'Elle avait oublié l’heure'], 0, "« Taxi ezangaki, nazelaki mingi »."),
        C("Pourquoi n'a-t-elle pas appelé ?", ["Son téléphone s'était éteint", "Elle n'avait pas le numéro", 'Elle avait peur'], 0, "« Telefone na ngai ekufaki »."),
        C('Comment se termine la discussion ?', ['Son père lui dit qu’il lui fait confiance', 'Son père la punit', 'Sa mère se fâche'], 0, "« Natieli yo motema, Nelly »."),
      ],
    },
  ],
};
