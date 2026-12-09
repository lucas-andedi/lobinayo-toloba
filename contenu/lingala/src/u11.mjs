// Niveau 2, unité 11 : Les urgences (contrat §8).
// Feuilleton : une semaine agitée pour Rachel, son petit frère Dieumerci et leur mère, Mama Rose, à Kalamu (Kinshasa).
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-complements',
    titre: 'Aide-moi ! Le complément après le verbe',
    resume: "Moi, toi, lui se placent après le verbe : salisa ngai, aide-moi ; namoni ye, je l'ai vu.",
    blocs: [
      tx("En français, « me », « te », « le » se glissent devant le verbe : il me voit, je t'aide. En lingala, tu gardes les pronoms que tu connais déjà, ngai, yo, ye, biso, bino, bango, et tu les mets APRÈS le verbe, à la place où le français mettrait un nom. « Amoni ngai » : il m'a vu. « Nakosalisa yo » : je vais t'aider. Dans une urgence, c'est la première chose à savoir crier : « Salisa ngai ! »"),
      tab(['Français', 'Lingala', 'Mot à mot'], [
        ['aide-moi !', 'salisa ngai !', 'aide moi'],
        ['aidez-nous !', 'bosalisa biso !', 'aidez nous'],
        ['je t\'aime', 'nalingi yo', 'j\'aime toi'],
        ['appelle-le, appelle-la', 'benga ye', 'appelle lui'],
        ['il nous a vus', 'amoni biso', 'il a vu nous'],
        ['je vais vous aider', 'nakosalisa bino', 'j\'aiderai vous'],
        ['attrapez-les !', 'bokanga bango !', 'attrapez eux'],
      ]),
      tx("Quand le verbe a deux compléments, la personne passe d'abord, la chose ensuite : « pesa ngai mai », donne-moi de l'eau ; « lakisa ye nzela », montre-lui le chemin. Pour une chose qu'on vient de nommer, on dit yango : « zwa yango », prends-le, prends-la."),
      tx("Le pronom ne change pas de forme : ngai est « je » quand il est devant (« ngai nazali awa ») et « moi, me » quand il est derrière (« salisa ngai »). C'est sa place qui dit son rôle. Pour soi-même, Kinshasa colle mi- au verbe : « azali komitala », elle se regarde."),
      exs(
        ['Bosalisa biso!', 'Aidez-nous !'],
        ['Polisi akangi ye.', "Le policier l'a arrêté."],
        ['Nakobenga yo lobi.', "Je t'appellerai demain."],
        ['Pesa ngai katini.', 'Donne-moi le seau.'],
        ['Mama alingi bino mingi.', 'Maman vous aime beaucoup.'],
      ),
      ast("Pars d'une phrase avec un nom : « nasalisi Rachel », j'ai aidé Rachel. Remplace Rachel par le pronom, sans rien déplacer : « nasalisi ye ». Le pronom prend la place du nom, jamais celle du « me » français."),
    ],
  },
];

export const images = {
  polisi: 'policier', telefone: 'telephone', 'moto-feu': 'feu', katini: 'seau',
};

export const propres = ['Rachel', 'Dieumerci', 'Rose', 'Ndombe', 'Gambela', 'Kalamu'];

export default {
  id: 'u11',
  titre: 'Les urgences',
  objectif: "Appeler à l'aide, crier au voleur ou au feu, dire qu'on est blessé et retrouver un enfant perdu.",
  grammaire: ['g-complements'],
  culture: {
    titre: 'Un cri, et toute la rue se retourne',
    texte: "À Kinshasa, dans une urgence, ce sont d'abord les voisins qui arrivent. Un cri de « moyibi ! » dans un marché, et des dizaines de têtes se tournent ; les vendeurs se connaissent tous et le voleur ne va pas loin. Le voleur attrapé par la foule passe souvent un très mauvais moment avant que la police n'arrive, et c'est pour cela que beaucoup de gens préfèrent appeler un policier tout de suite.\n\nQuand le feu prend dans une cuisine, la parcelle entière fait la chaîne avec des seaux d'eau et du sable. Pour un blessé, on n'attend pas l'ambulance : on l'emmène au centre de santé le plus proche en taxi ou à moto. Et quand un enfant se perd au Grand Marché, il passe d'étal en étal jusqu'à ce qu'une maman le reconnaisse ; si la famille ne le retrouve pas, elle fait lire un avis de recherche à la radio ou à la télévision.",
  },
  lecons: [
    {
      id: 'u11-l1', titre: 'Au voleur !', type: 'vocabulaire',
      nouveaux: [
        L('moyibi', 'moyibi', 'voleur', 'nom', { autresFr: ['voleuse', 'cambrioleur'], pluriel: 'bayibi', classe: '1/2 (mo-/ba-)', note: "« Moyibi ! Moyibi ! » : c'est le cri qu'on lance pour alerter tout le marché." }),
        L('koyiba', 'koyiba', 'voler', 'verbe', { autresFr: ['dérober'], ex: ['Bayibi telefone na ngai.', "On m'a volé mon téléphone."], note: "Voler un objet. Pour l'oiseau qui vole, c'est un autre verbe, kopumbwa." }),
        L('koganga', 'koganga', 'crier', 'verbe', { autresFr: ['hurler', 'appeler fort'], note: "« Kogangela » : crier sur quelqu'un, le gronder." }),
        L('kokima', 'kokima', 's\'enfuir', 'verbe', { autresFr: ['fuir', 'courir', 'se sauver'], ex: ['Moyibi akimi.', "Le voleur s'est enfui."] }),
        L('kokanga', 'kokanga', 'attraper', 'verbe', { autresFr: ['arrêter', 'saisir', 'fermer'], note: "Plusieurs sens : attraper un voleur, arrêter quelqu'un (la police), fermer une porte (« kanga ekuke »)." }),
        L('polisi', 'polisi', 'policier', 'nom', { autresFr: ['police', 'policière'], pluriel: 'bapolisi', classe: '1a/2 (ba-)', note: "On entend aussi pulusi. Pour un policier, le verbe prend a- : « polisi ayei », le policier est arrivé." }),
        L('telefone', 'telefone', 'téléphone', 'nom', { autresFr: ['portable'], pluriel: 'batelefone', classe: '9/10 (pluriel en ba-)', note: "Venu du français. Beaucoup de Kinois disent aussi « portable ».", aVerifier: true }),
        L('kobanga', 'kobanga', 'avoir peur', 'verbe', { autresFr: ['craindre'], ex: ['Kobanga te!', "N'aie pas peur !"], note: "« Kobanga te ! » : n'aie pas peur. On l'entend partout, de la cour de l'école jusqu'à l'église." }),
      ],
      phrases: [
        P('Moyibi! Moyibi!', 'Au voleur ! Au voleur !'),
        P('Bayibi telefone na ngai.', "On m'a volé mon téléphone.", { vfr: ['Ils ont volé mon téléphone.'] }),
        P('Moyibi akimi.', "Le voleur s'est enfui."),
        P('Bato bazali koganga.', 'Les gens crient.'),
        P('Bapolisi bakangi moyibi.', 'Les policiers ont attrapé le voleur.', { vfr: ['La police a arrêté le voleur.'] }),
        P('Kobanga te.', "N'aie pas peur.", { vfr: ["N'ayez pas peur."] }),
      ],
      exercices: [],
    },
    {
      id: 'u11-l2', titre: 'Au feu !', type: 'vocabulaire',
      nouveaux: [
        L('moto-feu', 'moto', 'feu', 'nom', { autresFr: ['incendie', 'chaleur'], classe: '3 (mo-)', note: "Le troisième moto du cours, après moto (la personne) et moto (la tête) : seul le ton change. Le cri d'alarme, c'est « Moto ! Moto ! »." }),
        L('kozika', 'kozika', 'brûler', 'verbe', { autresFr: ['prendre feu'], ex: ['Kuku ezali kozika!', 'La cuisine brûle !'], note: "La chose qui brûle est le sujet : « ndako eziki », la maison a brûlé." }),
        L('molinga', 'molinga', 'fumée', 'nom', { autresFr: ['vapeur'], pluriel: 'milinga', classe: '3/4 (mo-/mi-)' }),
        L('kozimisa', 'kozimisa', 'éteindre', 'verbe', { ex: ['Zimisa mwinda.', 'Éteins la lumière.'], note: "Pour le feu comme pour la lumière. Le feu qui s'éteint tout seul : « moto ezimi »." }),
        L('likama', 'likama', 'accident', 'nom', { autresFr: ['danger', 'catastrophe'], pluriel: 'makama', classe: '5/6 (li-/ma-)', note: "« Likama ya motuka » : un accident de voiture." }),
        L('mbangu', 'mbangu', 'vite', 'adverbe', { autresFr: ['en vitesse', 'à toute allure'], ex: ['Yaka mbangu!', 'Viens vite !'], note: "Plus pressé que noki : c'est le mot de l'urgence." }),
        L('katini', 'katini', 'seau', 'nom', { pluriel: 'bakatini', classe: '9/10 (pluriel en ba-)', note: "On dit aussi kantini." }),
        L('zelo', 'zelo', 'sable', 'nom', { pluriel: 'bazelo', classe: '9/10 (pluriel en ba-)' }),
        L('kotia', 'kotia', 'mettre', 'verbe', { autresFr: ['poser', 'placer'], formes: ['natie', 'otie', 'atie', 'totie', 'botie', 'batie', 'etie'], ex: ['Tia yango awa.', 'Mets-le ici.'], note: "Un des verbes les plus employés : « tia mungwa », mets du sel ; « tia moto », allume le feu. On l'écrit aussi kotya. Attention à la forme en -i : « natie », j'ai mis." }),
      ],
      phrases: [
        P('Moto! Moto!', 'Au feu ! Au feu !'),
        P('Kuku ezali kozika.', 'La cuisine brûle.', { vfr: ['La cuisine est en feu.'] }),
        P('Molinga ezali mingi.', 'Il y a beaucoup de fumée.'),
        P('Pesa ngai katini ya mai.', "Donne-moi un seau d'eau."),
        P('Yaka mbangu!', 'Viens vite !'),
        P('Tia zelo na moto.', 'Mets du sable sur le feu.'),
        P('Tozimisi moto.', 'Nous avons éteint le feu.', { vfr: ['On a éteint le feu.'] }),
      ],
      exercices: [],
    },
    {
      id: 'u11-l3', titre: 'Aide-moi !', type: 'grammaire', fiche: 'g-complements',
      nouveaux: [
        L('kozoka', 'kozoka', 'se blesser', 'verbe', { autresFr: ['être blessé'], ex: ['Nazoki na lokolo.', 'Je me suis blessé au pied.'], note: "« Nazoki » : je suis blessé, je me suis fait mal. « Kozokisa » : blesser quelqu'un." }),
        L('makila', 'makila', 'sang', 'nom', { classe: '6 (ma-)', note: "Toujours au pluriel, comme mai, l'eau : « makila ezali kobima », ça saigne." }),
        L('kokweya', 'kokweya', 'tomber', 'verbe', { autresFr: ['faire une chute'], formes: ['akwei', 'nakwei', 'okwei', 'ekwei', 'bakwei'], note: "Au passé récent : « akwei », il est tombé." }),
        L('kolela', 'kolela', 'pleurer', 'verbe', { autresFr: ['crier (un animal)'], ex: ['Kolela te.', 'Ne pleure pas.'], note: "Se dit aussi du cri des animaux : le chien qui aboie, la chèvre qui bêle." }),
        L('kokeba', 'kokeba', 'faire attention', 'verbe', { autresFr: ['prendre garde', 'se méfier'], ex: ['Keba! Motuka!', 'Attention ! Une voiture !'], note: "« Keba ! » : attention ! C'est le cri qu'on lance à l'enfant qui traverse sans regarder." }),
      ],
      phrases: [
        P('Salisa ngai!', 'Aide-moi !', { vfr: ['Aidez-moi !'] }),
        P('Bosalisa biso!', 'Aidez-nous !'),
        P('Mwana akwei, azoki.', "L'enfant est tombé, il s'est blessé."),
        P('Makila ezali kobima.', 'Ça saigne.', { vfr: ['Le sang coule.'] }),
        P('Keba! Motuka!', 'Attention ! Une voiture !'),
        P('Kolela te, nakosalisa yo.', "Ne pleure pas, je vais t'aider."),
        P('Namoni ye na zando.', "Je l'ai vu au marché.", { vfr: ["Je l'ai vue au marché."] }),
        P('Benga ngai lobi.', 'Appelle-moi demain.'),
      ],
      exercices: [
        C("Comment dit-on « aide-moi ! » ?", ['Salisa ngai!', 'Ngai salisa!', 'Nasalisi!'], 0, "Le verbe d'abord, le pronom après : salisa (aide), ngai (moi)."),
        T('Kolela te, nakosalisa ___.', "Ne pleure pas, je vais t'aider.", ['yo', 'ngai', 'bango'], 0, "« Te » se dit yo, placé après le verbe : nakosalisa yo."),
        C("« Amoni ngai » veut dire :", ["Il m'a vu", "Je l'ai vu", "Je me suis vu"], 0, "a- au début : c'est « il » qui voit. Ngai, derrière le verbe, c'est « moi » : il m'a vu."),
        T('Yaya, pesa ___ mai!', "Grand frère, donne-moi de l'eau !", ['ngai', 'ye', 'bino'], 0, "Pesa ngai mai : la personne (ngai) d'abord, la chose (mai) ensuite."),
        C("Pour dire « je t'aime », on dit :", ['Nalingi yo.', 'Olingi ngai.', 'Nalingi ye.'], 0, "na- (je) + lingi (aime) + yo (toi). « Olingi ngai », c'est « tu m'aimes » ; « nalingi ye », « je l'aime »."),
        T('Polisi akangi ___.', 'Le policier les a attrapés.', ['bango', 'biso', 'yo'], 0, "« Les » se dit bango, après le verbe : akangi bango."),
        C("« Keba ! » se crie pour dire :", ['Attention !', 'Au voleur !', 'Au feu !'], 0, "Kokeba : faire attention. Au voleur, c'est « moyibi ! », au feu, « moto ! »."),
        C("Dans « Lakisa ye nzela », que veut dire ye ?", ['lui (à qui on montre)', 'il (celui qui montre)', 'le chemin'], 0, "Lakisa ye nzela : montre-lui le chemin. La personne (ye) vient avant la chose (nzela)."),
      ],
    },
    {
      id: 'u11-l4', titre: 'Perdu au Grand Marché', type: 'dialogue',
      nouveaux: [
        L('kobunga', 'kobunga', 'se perdre', 'verbe', { autresFr: ['disparaître', 'oublier', 'se tromper'], ex: ['Mwana abungi.', "L'enfant s'est perdu."], note: "« Nabungi nzela » : je me suis trompé de chemin. « Kobungisa » : perdre quelque chose." }),
        L('koluka', 'koluka', 'chercher', 'verbe', { ex: ['Nazali koluka leki na ngai.', 'Je cherche mon petit frère.'] }),
        L('kolanda', 'kolanda', 'suivre', 'verbe', { ex: ['Landa ngai.', 'Suis-moi.'] }),
        L('kosimba', 'kosimba', 'tenir', 'verbe', { autresFr: ['saisir', 'toucher'], ex: ['Simba loboko na ngai.', 'Tiens-moi la main.'] }),
        L('mbala-moko', 'mbala moko', 'tout de suite', 'expression', { autresFr: ['immédiatement', 'une fois'], note: "Mot à mot « une fois ». « Yaka mbala moko ! » : viens tout de suite !" }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Au Grand Marché de Kinshasa, que tout le monde appelle Zando. Mama Rose a lâché la main de Dieumerci le temps de payer ; quand elle se retourne, il n'est plus là. Elle court vers un policier.",
        personnes: { A: 'Mama Rose', B: 'Le policier' },
        repliques: [
          R('A', 'Tata, nabondeli yo, salisa ngai!', "Monsieur, je vous en prie, aidez-moi !"),
          R('B', 'Likambo nini, mama?', "Qu'est-ce qui se passe, madame ?"),
          R('A', 'Mwana na ngai abungi!', "Mon enfant s'est perdu !"),
          R('B', 'Kobanga te. Azali na mibu boni?', "N'ayez pas peur. Il a quel âge ?"),
          R('A', 'Mibu motoba. Nkombo na ye Dieumerci.', 'Six ans. Il s’appelle Dieumerci.'),
          R('B', 'Tokoluka ye mbala moko. Landa ngai.', 'On va le chercher tout de suite. Suivez-moi.'),
          R('B', 'Mama, tala! Mwana wana azali kolela.', 'Madame, regardez ! Cet enfant-là pleure.'),
          R('A', 'Ee, ye wana! Matondi mingi, tata!', "Oui, c'est lui ! Merci beaucoup, monsieur !"),
          R('B', 'Simba loboko na ye malamu.', 'Tenez-lui bien la main.'),
          R('A', 'Ee, tata. Lisusu te!', 'Oui, monsieur. Plus jamais ça !'),
        ],
      },
      exercices: [
        C('Pourquoi Mama Rose court-elle vers le policier ?', ["Son fils s'est perdu", 'On lui a volé son argent', 'Le feu a pris au marché'], 0, "« Mwana na ngai abungi » : mon enfant s'est perdu."),
        C('Quel âge a Dieumerci ?', ['Six ans', 'Huit ans', 'Dix ans'], 0, "« Mibu motoba » : six ans."),
        C('Que fait Dieumerci quand on le retrouve ?', ['Il pleure', 'Il mange', 'Il joue au ballon'], 0, "« Mwana wana azali kolela » : cet enfant-là pleure."),
        C('Que conseille le policier à la fin ?', ['De bien lui tenir la main', 'De rentrer en taxi', "D'aller à l'hôpital"], 0, "« Simba loboko na ye malamu » : tenez-lui bien la main."),
      ],
    },
  ],
};
