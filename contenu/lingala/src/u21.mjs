// Niveau 3, unité 21 : Les fêtes (contrat §10).
// Feuilleton : à Lingwala (Kinshasa), Divine, 15 ans, vit le mariage de son grand frère Trésor avec Nancy :
// la dot chez les parents de Nancy, la fête du soir (et son propre anniversaire), les vœux aux mariés, puis le diplôme de son cousin Junior.
// Vocabulaire du programme national (livre de 3e année, « Milulu mya libala », « Milulu mya lipolome ») :
// libala, molongani, bokilo, makasu, ntaba, nkinga, koyamba, milulu, mbotama, dipolome (lipolome), kolonga.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-souhaits',
    titre: 'Que Dieu te bénisse ! Le subjonctif pour souhaiter',
    resume: "Pour souhaiter, inviter ou demander poliment, on met le préfixe devant le verbe nu, sans ko- : ozala na esengo, sois heureux ; Nzambe apambola yo, que Dieu te bénisse.",
    blocs: [
      tx("Aux mariages, aux anniversaires, à la sortie de l'église, tout le monde souhaite quelque chose : « que Dieu vous bénisse », « soyez heureux », « ayez beaucoup d'enfants ». En lingala, ces souhaits ont leur forme du verbe, le subjonctif. Elle est très simple : le préfixe de la personne, puis le verbe tel qu'il est après ko-, qui finit en -a. Rien au milieu, rien à la fin."),
      tab(['Personne', 'Subjonctif de kozala', 'Sens'], [
        ['ngai', 'nazala', 'que je sois'],
        ['yo', 'ozala', 'que tu sois, sois !'],
        ['ye', 'azala', "qu'il, qu'elle soit"],
        ['biso', 'tozala', 'soyons !'],
        ['bino', 'bozala', 'soyez !'],
        ['bango', 'bazala', "qu'ils soient"],
      ]),
      tx("Le même subjonctif sert à quatre choses. Souhaiter : Nzambe apambola bino, que Dieu vous bénisse. Inviter à faire ensemble : tobina, dansons ! Dire ce qu'on veut que l'autre fasse, après nalingi : nalingi oya, je veux que tu viennes. Et rassurer ou défendre doucement, avec te à la fin : obanga te, n'aie pas peur."),
      tab(['Tu veux…', 'Tu dis', 'Sens'], [
        ['souhaiter', 'Bozala na esengo libela!', 'Soyez heureux pour toujours !'],
        ['inviter', 'Tobina elongo!', 'Dansons ensemble !'],
        ['demander', 'Nalingi oya na feti.', 'Je veux que tu viennes à la fête.'],
        ['rassurer', 'Obanga te!', "N'aie pas peur !"],
      ]),
      tx("Pour un souhait solennel, on commence souvent par tika, « laisse » : tika Nzambe apambola yo, que Dieu te bénisse. C'est la phrase qu'on entend dans la bouche des grands-mères, la main posée sur la tête des mariés."),
      exs(
        ['Nzambe apambola bino!', 'Que Dieu vous bénisse !'],
        ['Bobota bana ebele!', "Ayez beaucoup d'enfants !"],
        ['Ozala na bomoi molai!', 'Longue vie à toi !'],
        ['Nalingi oya na feti na ngai.', 'Je veux que tu viennes à ma fête.'],
      ),
      ast("Ne confonds pas apambola (qu'il bénisse : un souhait) et apamboli (il a béni : c'est fait). Le souhait finit toujours en -a."),
    ],
  },
];

export const images = {};

export const propres = ['Divine', 'Trésor', 'Nancy', 'Ngoy', 'Mbala', 'Lingwala', 'Barumbu'];

export default {
  id: 'u21',
  titre: 'Les fêtes',
  objectif: "Parler d'un mariage, d'un anniversaire et d'une remise de diplômes, féliciter et souhaiter le bonheur.",
  grammaire: ['g-souhaits'],
  culture: {
    titre: 'La dot, puis la fête',
    texte: "Au Congo, un mariage se fait en plusieurs fois. D'abord, la famille du garçon vient « frapper à la porte » de celle de la fille. Puis vient le grand jour de la dot : les deux familles se retrouvent dans la parcelle des parents de la fille, les oncles prennent la parole, et la famille du garçon apporte ce qu'on lui a demandé, souvent écrit sur une liste : de l'argent, des pagnes, des casiers de boissons, parfois une chèvre, un vélo ou des noix de cola dans les villages. Tant que la dot n'est pas versée, beaucoup de familles ne considèrent pas le couple comme marié, même après la mairie et l'église.\n\nLa fête dure jusque tard dans la nuit, avec la musique, les danses et les discours. On fête aussi les réussites : quand les résultats de l'Exetat tombent, les familles se réunissent autour de celui qui a réussi, et la remise des diplômes à l'université se termine en photos devant le portail. Les anniversaires, longtemps réservés aux enfants des villes, se fêtent aujourd'hui partout, avec un gâteau quand on le peut.",
  },
  lecons: [
    {
      id: 'u21-l1', titre: 'Le jour de la dot', type: 'vocabulaire',
      nouveaux: [
        L('biloko-ya-libala', 'biloko ya libala', 'la dot', 'expression', { autresFr: ['les biens de la dot'], note: "Mot à mot « les choses du mariage » : ce que la famille du garçon apporte à celle de la fille. On entend aussi « dote », du français." }),
        L('molongani', 'molongani', 'conjoint', 'nom', { autresFr: ['époux', 'épouse', 'mari', 'femme'], pluriel: 'balongani', classe: '1/2 (mo-/ba-)', note: "Le mot des cérémonies, de l'église et du livre de lecture. Dans la conversation, on dit plus souvent mobali na ngai, mwasi na ngai." }),
        L('makasu', 'makasu', 'noix de cola', 'nom', { autresFr: ['cola'], classe: '6 (ma-)', note: "Le fruit amer qu'on croque pour rester éveillé. Dans beaucoup de familles, il fait partie de la dot et se partage entre les anciens." }),
        L('koyamba', 'koyamba', 'accueillir', 'verbe', { autresFr: ['recevoir'], ex: ['Tata ayambi bapaya.', 'Papa a accueilli les invités.'] }),
        L('mopaya', 'mopaya', 'invité', 'nom', { autresFr: ['visiteur', 'étranger'], pluriel: 'bapaya', classe: '1/2 (mo-/ba-)' }),
        L('kosangana', 'kosangana', 'se réunir', 'verbe', { autresFr: ['se rassembler', "s'unir"], ex: ['Bandeko nyonso basangani.', 'Toute la famille est réunie.'] }),
        L('milulu', 'milulu', 'fête', 'nom', { autresFr: ['cérémonie', 'festivités'], classe: '4 (mi-)', note: "Presque toujours au pluriel : milulu ya libala, la fête du mariage. C'est le mot du livre de lecture de 3e année." }),
      ],
      phrases: [
        P('Lelo tokopesa biloko ya libala.', "Aujourd'hui, nous allons verser la dot."),
        P('Tata ayambi bapaya na esengo.', 'Papa a accueilli les invités avec joie.'),
        P('Bapaya bafandi na lopango.', 'Les invités sont assis dans la cour.'),
        P('Mobali apesi ntaba mibale.', 'Le garçon a donné deux chèvres.', { vfr: ['Le marié a donné deux chèvres.'] }),
        P('Bakoko bakaboli makasu.', 'Les grands-parents se sont partagé la cola.'),
        P('Nancy azali molongani ya Trésor.', "Nancy est l'épouse de Trésor."),
        P('Bandeko ya mwasi mpe ya mobali basangani.', 'La famille de la fille et celle du garçon se sont réunies.'),
        P('Tokosala milulu ya libala na mpokwa.', 'Nous ferons la fête du mariage ce soir.'),
        P('Mama abongisi bilei mpo na bapaya.', 'Maman a préparé à manger pour les invités.'),
        P('Bokilo ayambi biloko ya libala.', 'Le beau-père a reçu la dot.'),
      ],
      exercices: [],
    },
    {
      id: 'u21-l2', titre: 'La fête et les cadeaux', type: 'vocabulaire',
      nouveaux: [
        L('mbotama', 'mbotama', 'anniversaire', 'nom', { autresFr: ['naissance'], note: "« Mbotama na ngai » : mon anniversaire. Le mot veut aussi dire la naissance, et Noël (mbotama ya Yesu). À Kinshasa, on entend souvent « anniversaire » tel quel." }),
        L('likabo', 'likabo', 'cadeau', 'nom', { autresFr: ['don'], pluriel: 'makabo', classe: '5/6 (li-/ma-)' }),
        L('kokumisa', 'kokumisa', 'féliciter', 'verbe', { autresFr: ['honorer', 'louer'], ex: ['Nakumisi yo!', 'Je te félicite !'], note: "On entend aussi le mot français « félicitations ! », et « bravo ! »." }),
        L('mbonda', 'mbonda', 'tam-tam', 'nom', { autresFr: ['tambour'], pluriel: 'bambonda', classe: '9/10 (pluriel en ba-)', note: "« Kobeta mbonda » : jouer du tam-tam." }),
        L('mabina', 'mabina', 'danse', 'nom', { autresFr: ['les danses'], classe: '6 (ma-)', note: 'De kobina, danser.' }),
        L('dipolome', 'dipolome', 'diplôme', 'nom', { pluriel: 'badipolome', note: "Le livre de lecture de 3e année écrit lipolome. À l'oral, beaucoup disent « diplome », comme en français." }),
        L('kolonga', 'kolonga', 'réussir', 'verbe', { autresFr: ['gagner', 'vaincre'], ex: ['Alongi Exetat!', "Il a réussi l'Exetat !"], note: "Réussir un examen, et aussi gagner un match (unité 26)." }),
      ],
      phrases: [
        P('Lelo ezali mbotama na ngai.', "Aujourd'hui, c'est mon anniversaire."),
        P('Nakokisi mibu zomi na mitano.', "J'ai eu quinze ans.", { vfr: ["J'ai quinze ans aujourd'hui."] }),
        P('Ndeko na ngai apesi ngai likabo.', "Mon frère m'a offert un cadeau."),
        P('Bapaya bamemi makabo ebele.', 'Les invités ont apporté beaucoup de cadeaux.'),
        P('Bilenge bazali kobeta mbonda.', 'Les jeunes jouent du tam-tam.'),
        P('Mabina ezali kitoko mingi!', 'La danse est vraiment belle !'),
        P('Junior alongi Exetat.', "Junior a réussi l'Exetat."),
        P('Azwi dipolome na ye.', 'Il a reçu son diplôme.'),
        P('Tokumisi yo mingi!', 'Toutes nos félicitations !', { vfr: ['Nous te félicitons beaucoup !'] }),
        P('Mama akumisi mwana na ye.', 'Maman a félicité son enfant.'),
      ],
      exercices: [],
    },
    {
      id: 'u21-l3', titre: 'Soyez heureux !', type: 'grammaire', fiche: 'g-souhaits',
      nouveaux: [
        L('kopambola', 'kopambola', 'bénir', 'verbe', { ex: ['Nzambe apambola yo!', 'Que Dieu te bénisse !'] }),
        L('libela', 'libela', 'pour toujours', 'adverbe', { autresFr: ['toujours', 'à jamais'], ex: ['Bozala na esengo libela!', 'Soyez heureux pour toujours !'], note: "« Libela na libela » : pour les siècles des siècles." }),
        L('bomoi', 'bomoi', 'vie', 'nom', { classe: '14 (bo-)', ex: ['Ozala na bomoi molai!', 'Longue vie à toi !'] }),
        L('kobota', 'kobota', 'mettre au monde', 'verbe', { autresFr: ['avoir des enfants', 'accoucher'], ex: ['Abotaki mwana mobali.', 'Elle a eu un garçon.'], note: "Kobota, c'est donner naissance ; kobotama (unité 9), c'est naître." }),
        L('kotika', 'kotika', 'laisser', 'verbe', { autresFr: ['quitter', 'abandonner', 'arrêter de'], ex: ['Tika ngai!', 'Laisse-moi !'], note: "« Tika » suivi du subjonctif fait un souhait : tika Nzambe apambola yo, que Dieu te bénisse." }),
      ],
      phrases: [
        P('Nzambe apambola bino!', 'Que Dieu vous bénisse !'),
        P('Bozala na esengo libela!', 'Soyez heureux pour toujours !'),
        P('Bobota bana ebele!', "Ayez beaucoup d'enfants !"),
        P('Ozala na bomoi molai!', 'Longue vie à toi !', { vfr: ['Que tu aies une longue vie !'] }),
        P('Tika Nzambe apambola yo.', 'Que Dieu te bénisse.'),
        P('Nalingi oya na feti na ngai.', 'Je veux que tu viennes à ma fête.'),
        P('Tobina elongo!', 'Dansons ensemble !'),
        P('Obanga te, okolonga!', "N'aie pas peur, tu vas réussir !"),
      ],
      exercices: [
        C('Pour souhaiter « que Dieu te bénisse », on dit :', ['Nzambe apambola yo.', 'Nzambe apambolaki yo.', 'Nzambe akopambola yo.'], 0, "Le souhait se dit au subjonctif : a- + pambola, sans ko- ni -aki. Akopambola est un futur : « Dieu te bénira »."),
        T('___ na esengo libela!', 'Soyez heureux pour toujours !', ['Bozala', 'Bozalaki', 'Bokozala'], 0, "Un souhait à plusieurs : bo- + zala. Bozalaki voudrait dire « vous étiez »."),
        T('Nzambe ___ bino!', 'Que Dieu vous bénisse !', ['apambola', 'apamboli', 'apambolaki'], 0, "Le subjonctif finit en -a : apambola. Apamboli veut dire « il a béni »."),
        C('« Bobota bana ebele ! » se dit :', ['Aux nouveaux mariés', 'À un élève qui a réussi', 'À un malade'], 0, "C'est le souhait des mariages : ayez beaucoup d'enfants !"),
        T('Nalingi ___ na feti na ngai.', 'Je veux que tu viennes à ma fête.', ['oya', 'oyaki', 'okoya'], 0, "Après nalingi, le second verbe se met au subjonctif : o- + ya."),
        C("Comment dit-on « n'aie pas peur » ?", ['Obanga te.', 'Obangaki te.', 'Okobanga te.'], 0, "Au subjonctif, te se met à la fin, comme partout : obanga te. Obangaki te : tu n'as pas eu peur ; okobanga te : tu n'auras pas peur."),
        T('Ozala na bomoi ___!', 'Longue vie à toi !', ['molai', 'mokuse', 'moke'], 0, "Bomoi molai : une longue vie. Mokuse veut dire court."),
        C('« Tobina elongo ! » veut dire :', ['Dansons ensemble !', 'Nous avons dansé ensemble.', 'Nous danserons ensemble.'], 0, "To- + bina, rien d'autre : c'est une invitation, « dansons ! »."),
      ],
    },
    {
      id: 'u21-l4', titre: 'Le diplôme de Junior', type: 'dialogue',
      nouveaux: [
        L('nkembo', 'nkembo', 'gloire', 'nom', { ex: ['Nkembo!', 'Gloire à Dieu !'], note: "Crié tout seul, « Nkembo ! » salue une bonne nouvelle : c'est « gloire à Dieu ! »." }),
        L('mbano', 'mbano', 'récompense', 'nom', { autresFr: ['prix'], pluriel: 'bambano', note: "À l'école, « mbano ya liboso » : le premier prix.", aVerifier: true }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Samedi midi, dans la cour d'un lycée de Lingwala, le jour de la remise des diplômes d'État. Divine retrouve son cousin Junior, qui sort de la cérémonie son diplôme à la main.",
        personnes: { A: 'Divine', B: 'Junior' },
        repliques: [
          R('A', 'Junior! Nayoki ete olongi Exetat!', "Junior ! J'ai appris que tu as réussi l'Exetat !"),
          R('B', 'Ee, ndeko na ngai! Nazwi dipolome lelo.', "Oui, ma sœur ! J'ai reçu mon diplôme aujourd'hui."),
          R('A', 'Nkembo! Nakumisi yo mingi.', 'Gloire à Dieu ! Toutes mes félicitations.'),
          R('B', 'Matondi. Mpe nazwi mbano ya liboso!', "Merci. Et j'ai eu le premier prix !"),
          R('A', 'Solo? Ozali na mayele mpenza!', "C'est vrai ? Tu es vraiment intelligent !"),
          R('B', 'Nayekolaki butu na moi.', "J'ai étudié jour et nuit."),
          R('A', 'Tika Nzambe apambola yo. Likabo na yo oyo.', 'Que Dieu te bénisse. Voici ton cadeau.'),
          R('B', 'Buku ya sika! Matondi mingi, Divine.', 'Un livre neuf ! Merci beaucoup, Divine.'),
          R('A', 'Lobi tokosala feti na ndako.', 'Demain, on fait la fête à la maison.'),
          R('B', 'Bongo tokobina tii na ntongo!', "Alors on dansera jusqu'au matin !"),
        ],
      },
      exercices: [
        C("Qu'est-ce que Junior a reçu aujourd'hui ?", ['Son diplôme', 'Un vélo', 'Une chèvre'], 0, "« Nazwi dipolome lelo » : j'ai reçu mon diplôme aujourd'hui."),
        C('Quel prix a-t-il eu ?', ['Le premier prix', 'Le dernier prix', 'Aucun prix'], 0, "« Mbano ya liboso » : le premier prix."),
        C('Comment a-t-il réussi ?', ['Il a étudié jour et nuit', 'Il a eu de la chance', "Son père l'a aidé"], 0, "« Nayekolaki butu na moi » : j'ai étudié jour et nuit."),
        C('Que vont-ils faire demain ?', ['La fête à la maison', "Retourner à l'école", 'Partir en voyage'], 0, "« Lobi tokosala feti na ndako » : demain, on fait la fête à la maison."),
      ],
    },
  ],
};
