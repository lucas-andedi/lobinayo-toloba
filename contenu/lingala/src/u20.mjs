// Niveau 2, unité 20 : Les idées (contrat §8).
// Feuilleton : au lycée, à Lemba, Naomi et Christian sont amis depuis l'enfance, jusqu'au jour où Christian lui ment.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-idees',
    titre: 'Ce que je pense : les noms en bo- et ete',
    resume: "Bo- fabrique des noms d'idées (ndeko → bondeko, l'amitié) ; nakanisi ete…, namoni ete…, na makanisi na ngai… servent à donner son avis.",
    blocs: [
      tx("Pour parler d'idées, le lingala a une fabrique de mots très simple : il prend un nom ou un adjectif, et il met bo- devant. Ndeko, le frère, l'ami → bondeko, l'amitié, la fraternité. Solo, vrai → bosolo, la vérité. Tu as déjà vu bonene (la grandeur) et bolai (la longueur) dans l'unité des transports : c'est le même moule."),
      tab(['Mot de départ', 'Nom en bo-', 'Français'], [
        ['ndeko (frère, ami)', 'bondeko', 'l\'amitié, la fraternité'],
        ['solo (vrai)', 'bosolo', 'la vérité'],
        ['kolinga (aimer)', 'bolingo', 'l\'amour'],
        ['kobanga (avoir peur)', 'bobangi', 'la peur'],
        ['monene (grand)', 'bonene', 'la grandeur'],
        ['molai (long)', 'bolai', 'la longueur'],
      ]),
      tx("Tous les mots d'idées ne sont pas en bo- : esengo (la joie), mpiko (le courage), kimia (la paix), nkanda (la colère), mawa (la tristesse, la pitié), lokuta (le mensonge). Pour dire qu'on ressent quelque chose, on « est avec » : « nazali na esengo », je suis heureux ; « azali na nkanda », il est en colère."),
      tx("Pour donner ton avis, trois tournures suffisent. « Nakanisi ete… » : je pense que… « Namoni ete… » : je trouve que…, mot à mot « je vois que ». « Na makanisi na ngai, … » : à mon avis. Ete est le « que » du français : il annonce la suite de la pensée. « Nayebi ete akoya » : je sais qu'il viendra. Pour répondre, « nandimi », je suis d'accord, je te crois ; « nandimi te », je ne suis pas d'accord ; « olobi solo », tu as raison."),
      exs(
        ['Nakanisi ete olobi solo.', 'Je pense que tu dis vrai.'],
        ['Namoni ete bondeko eleki mosolo.', "Je trouve que l'amitié vaut plus que l'argent."],
        ['Na makanisi na ngai, kimia eleki nyonso.', 'À mon avis, la paix passe avant tout.'],
        ['Nandimi te.', 'Je ne suis pas d’accord.'],
      ),
      ast("Pour fabriquer ton propre mot d'idée, cherche le mot simple et colle bo- devant. Mais vérifie qu'il existe : la langue n'a pas fabriqué tous les mots possibles, et certaines idées ont leur propre nom, comme esengo ou kimia."),
    ],
  },
];

export const images = {};

export const propres = ['Naomi', 'Christian', 'Mavungu'];

export default {
  id: 'u20',
  titre: 'Les idées',
  objectif: "Parler d'amitié, de vérité, de courage, de joie et de peur, et donner simplement son avis.",
  grammaire: ['g-idees'],
  culture: {
    titre: 'Les mots des chansons',
    texte: "Écoute dix chansons de rumba congolaise, et tu entendras bolingo dans presque toutes : l'amour heureux, l'amour trahi, l'amour qu'on attend. Les grands musiciens de Kinshasa ont aussi chanté la jalousie, l'argent, l'amitié qui se brise, et leurs paroles sont pleines de proverbes que tout le monde reprend ensuite dans la conversation. « Lokuta ekobomaka bolingo », le mensonge tue l'amour, en est un.\n\nCes mots d'idées sont partout dans la ville. Le grand club de football s'appelle Daring Club Motema Pembe, le cœur blanc ; il existe des écoles nommées Motema Mpiko, le cœur courageux. Et à l'église, le dimanche, on se souhaite kimia, la paix.",
  },
  lecons: [
    {
      id: 'u20-l1', titre: 'Amitié et vérité', type: 'vocabulaire',
      nouveaux: [
        L('bondeko', 'bondeko', 'amitié', 'nom', { autresFr: ['fraternité', 'parenté'], classe: '14 (bo-)', note: "De ndeko : le frère, la sœur, et aussi l'ami très proche." }),
        L('bolingo', 'bolingo', 'amour', 'nom', { autresFr: ['tendresse', 'affection'], classe: '14 (bo-)', note: "Le mot de toutes les chansons. « Bolingo na ngai » : mon amour." }),
        L('bosolo', 'bosolo', 'vérité', 'nom', { classe: '14 (bo-)', ex: ['Loba bosolo.', 'Dis la vérité.'], note: "De solo, vrai." }),
        L('lokuta', 'lokuta', 'mensonge', 'nom', { pluriel: 'balokuta', classe: '11 (lo-)', note: "« Koloba lokuta » : mentir." }),
        L('kokosa', 'kokosa', 'mentir', 'verbe', { autresFr: ['tromper'], ex: ['Okosi ngai!', 'Tu m’as menti !'], note: "On ment À quelqu'un : la personne suit le verbe. « Kokosa ngai te » : ne me mens pas." }),
        L('kondima', 'kondima', 'croire', 'verbe', { autresFr: ['être d’accord', 'accepter'], ex: ['Nandimi yo.', 'Je te crois.'], note: "« Nandimi » : je suis d'accord. « Nandimi te » : je ne suis pas d'accord, je ne te crois pas." }),
        L('bosembo', 'bosembo', 'justice', 'nom', { autresFr: ['honnêteté', 'droiture'], classe: '14 (bo-)' }),
        L('motema-malamu', 'motema malamu', 'bonté', 'expression', { autresFr: ['bon cœur', 'gentillesse'], ex: ['Azali na motema malamu.', 'Il a bon cœur.'], note: "Mot à mot « un bon cœur ». Le contraire : motema mabe, la méchanceté." }),
      ],
      phrases: [
        P('Bondeko na biso ezali makasi.', 'Notre amitié est solide.'),
        P('Loba bosolo.', 'Dis la vérité.'),
        P('Lokuta ezali malamu te.', "Mentir, ce n'est pas bien."),
        P('Okosi ngai!', 'Tu m’as menti !'),
        P('Nandimi yo.', 'Je te crois.'),
        P('Azali na motema malamu.', 'Il a bon cœur.', { vfr: ['Elle a bon cœur.'] }),
      ],
      exercices: [],
    },
    {
      id: 'u20-l2', titre: 'Joie et peur', type: 'vocabulaire',
      nouveaux: [
        L('esengo', 'esengo', 'joie', 'nom', { autresFr: ['bonheur'], pluriel: 'bisengo', classe: '7/8 (e-/bi-)', ex: ['Nazali na esengo mingi!', 'Je suis très heureux !'] }),
        L('bobangi', 'bobangi', 'peur', 'nom', { autresFr: ['crainte'], classe: '14 (bo-)', note: "Le nom de kobanga." }),
        L('mpiko', 'mpiko', 'courage', 'nom', { autresFr: ['persévérance', 'ténacité'], classe: '9/10', ex: ['Zala na mpiko!', 'Courage !'] }),
        L('kosepela', 'kosepela', 'se réjouir', 'verbe', { autresFr: ['être content', 'apprécier'], ex: ['Nasepeli mingi.', 'Je suis très content.'] }),
        L('mawa', 'mawa', 'tristesse', 'nom', { autresFr: ['pitié', 'chagrin', 'dommage'], classe: '6 (ma-)', ex: ['Ezali mawa!', "C'est triste !"], note: "« Nayoki mawa » : j'ai de la peine, j'ai pitié. Avec un autre ton, mawa est aussi le pluriel de liwa, la mort." }),
        L('kimia', 'kimia', 'paix', 'nom', { autresFr: ['calme', 'tranquillité'], classe: '9/10', ex: ['Fanda kimia.', 'Reste tranquille.'] }),
        L('kosilika', 'kosilika', 'se fâcher', 'verbe', { autresFr: ['se mettre en colère'], ex: ['Tata asiliki.', "Papa s'est fâché."] }),
        L('nkanda', 'nkanda', 'colère', 'nom', { classe: '9/10', ex: ['Azali na nkanda.', 'Il est en colère.'] }),
      ],
      phrases: [
        P('Nazali na esengo mingi!', 'Je suis très heureux !', { vfr: ['Je suis très heureuse !'] }),
        P('Zala na mpiko!', 'Courage !', { vfr: ['Aie du courage !'] }),
        P('Nasepeli mingi.', 'Je suis très content.', { vfr: ['Je suis très contente.'] }),
        P('Ezali mawa!', "C'est triste !", { vfr: ['Quel dommage !'] }),
        P('Tolingi kimia.', 'Nous voulons la paix.'),
        P('Tata asiliki.', "Papa s'est fâché."),
      ],
      exercices: [],
    },
    {
      id: 'u20-l3', titre: 'À mon avis', type: 'grammaire', fiche: 'g-idees',
      nouveaux: [
        L('ete', 'ete', 'que', 'mot-outil', { ex: ['Nayebi ete akoya.', "Je sais qu'il viendra."], note: "Annonce la suite d'une pensée ou d'une parole : nakanisi ete…, alobi ete…" }),
        L('makanisi', 'makanisi', 'avis', 'nom', { autresFr: ['pensées', 'idées', 'opinion'], classe: '5/6 (li-/ma-)', note: "Le pluriel de likanisi, une pensée ; de kokanisa, penser. « Na makanisi na ngai » : à mon avis." }),
        L('kolimbisa', 'kolimbisa', 'pardonner', 'verbe', { ex: ['Nalimbisi yo.', 'Je te pardonne.'], note: "Tu le connais depuis la première unité : « limbisa ngai », pardonne-moi." }),
      ],
      phrases: [
        P('Nakanisi ete olobi solo.', 'Je pense que tu dis vrai.'),
        P('Namoni ete bondeko eleki mosolo.', "Je trouve que l'amitié vaut plus que l'argent."),
        P('Na makanisi na ngai, kimia eleki nyonso.', 'À mon avis, la paix passe avant tout.'),
        P('Nayebi ete akoya.', "Je sais qu'il viendra.", { vfr: ["Je sais qu'elle viendra."] }),
        P('Nalimbisi yo.', 'Je te pardonne.'),
        P('Bolingo eleki bobangi.', "L'amour est plus fort que la peur."),
        P('Nandimi te.', "Je ne suis pas d'accord."),
      ],
      exercices: [
        T('Nakanisi ___ akoya.', "Je pense qu'il viendra.", ['ete', 'to', 'mpe'], 0, "Ete : que. To veut dire « ou », mpe « et, aussi »."),
        C("Quel nom d'idée vient de « ndeko » ?", ['bondeko', 'endeko', 'mandeko'], 0, "Bo- devant le mot : bondeko, l'amitié, la fraternité."),
        C("« Na makanisi na ngai » veut dire :", ['à mon avis', "j'ai mal à la tête", 'je ne sais pas'], 0, "Makanisi : les pensées, l'avis. « Dans mes pensées » : à mon avis."),
        T('Tata azali na ___.', 'Papa est en colère.', ['nkanda', 'esengo', 'kimia'], 0, "Nkanda : la colère. Esengo, c'est la joie, et kimia, la paix."),
        C("Comment dit-on « je suis d'accord » ?", ['Nandimi.', 'Nandimi te.', 'Nakosi.'], 0, "Kondima : croire, être d'accord. Avec te, c'est le contraire ; nakosi, c'est « j'ai menti »."),
        T('Loba ___, kokosa te.', 'Dis la vérité, ne mens pas.', ['bosolo', 'lokuta', 'nkanda'], 0, "Bosolo : la vérité, de solo, vrai."),
        C("« Bolingo eleki bobangi » veut dire :", ["L'amour est plus fort que la peur", "La peur est plus forte que l'amour", "L'amour et la peur sont pareils"], 0, "Bolingo dépasse (eleki) bobangi : l'amour l'emporte sur la peur."),
        T('Nalimbisi ___.', 'Je te pardonne.', ['yo', 'ngai', 'ete'], 0, "Celui qu'on pardonne vient après le verbe : nalimbisi yo."),
      ],
    },
    {
      id: 'u20-l4', titre: 'Pardonne-moi', type: 'dialogue',
      nouveaux: [
        L('kosolola', 'kosolola', 'bavarder', 'verbe', { autresFr: ['discuter', 'parler ensemble'], ex: ['Tokoki kosolola?', 'On peut parler ?'] }),
        L('lisolo', 'lisolo', 'conversation', 'nom', { autresFr: ['histoire', 'causerie'], pluriel: 'masolo', classe: '5/6 (li-/ma-)', note: "« Kosala lisolo » : bavarder, discuter." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "À la récréation, dans la cour du lycée, à Lemba. Depuis trois jours, Naomi ne parle plus à Christian : il a raconté à toute la classe un mensonge sur elle. Christian s'approche.",
        personnes: { A: 'Christian', B: 'Naomi' },
        repliques: [
          R('A', 'Naomi, tokoki kosolola mwa moke?', 'Naomi, on peut parler un peu ?'),
          R('B', 'Nalingi kosolola na yo te. Okosaki ngai.', "Je ne veux pas te parler. Tu m'as menti."),
          R('A', 'Ee, nasalaki mabe. Limbisa ngai.', "Oui, j'ai mal agi. Pardonne-moi."),
          R('B', 'Mpo na nini olobaki lokuta wana?', 'Pourquoi tu as raconté ce mensonge ?'),
          R('A', 'Nazalaki na bobangi. Kasi sikawa nazali na mpiko.', "J'avais peur. Mais maintenant, j'ai du courage."),
          R('B', 'Nakanisi ete bondeko ezali bosolo.', "Je pense que l'amitié, c'est la vérité."),
          R('A', 'Olobi solo. Nakokosa yo lisusu te.', 'Tu as raison. Je ne te mentirai plus jamais.'),
          R('B', 'Malamu. Nalimbisi yo.', "D'accord. Je te pardonne."),
          R('A', 'Matondi! Nazali na esengo mingi.', 'Merci ! Je suis vraiment content.'),
          R('B', 'Tokende na kelasi, ndeko na ngai!', 'Allons en classe, mon ami !'),
        ],
      },
      exercices: [
        C('Pourquoi Naomi ne veut-elle plus parler à Christian ?', ["Il lui a menti", 'Il lui a volé son cahier', 'Il est arrivé en retard'], 0, "« Okosaki ngai » : tu m'as menti."),
        C('Pourquoi Christian a-t-il menti ?', ['Il avait peur', 'Il voulait faire rire', 'Il était en colère'], 0, "« Nazalaki na bobangi » : j'avais peur."),
        C("Que pense Naomi de l'amitié ?", ["Que l'amitié, c'est la vérité", "Que l'amitié coûte cher", "Que l'amitié ne dure jamais"], 0, "« Nakanisi ete bondeko ezali bosolo »."),
        C('Comment finit la scène ?', ['Naomi pardonne à Christian', 'Naomi part fâchée', 'Ils vont chez le directeur'], 0, "« Nalimbisi yo » : je te pardonne."),
      ],
    },
  ],
};
