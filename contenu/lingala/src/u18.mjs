// Niveau 2, unité 18 : Transports et orientation (contrat §8).
// Feuilleton : Nathan et sa mère, Mama Esther, partent de Kinshasa rendre visite à la grand-mère, à Mbandaka.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-comparer',
    titre: 'Plus vite, plus loin : comparer avec koleka',
    resume: "Pour comparer, le lingala dit « dépasser » : mpepo eleki masuwa na mbangu, l'avion est plus rapide que le bateau.",
    blocs: [
      tx("Tu connais koleka : passer. « Moto aleki », quelqu'un est passé. C'est ce même verbe qui sert à comparer : celui qui est « plus » que l'autre le dépasse. On dit qui dépasse qui, puis na et le point sur lequel on compare. « Mpepo eleki masuwa na mbangu » : l'avion dépasse le bateau en vitesse, l'avion est plus rapide que le bateau."),
      tab(['Français', 'Lingala'], [
        ["l'avion est plus rapide que le bateau", 'mpepo eleki masuwa na mbangu'],
        ['Kinshasa est plus grande que Mbandaka', 'Kinshasa eleki Mbandaka na bonene'],
        ['mon frère est plus grand que moi', 'yaya aleki ngai na bolai'],
        ['ma sœur a trois ans de plus que moi', 'yaya aleki ngai na mibu misato'],
        ['le taxi est plus cher que le bus', 'taxi eleki bisi na ntalo'],
        ["l'avion est le plus rapide de tous", 'mpepo eleki nyonso na mbangu'],
      ]),
      tx("Le préfixe suit la règle habituelle : a- pour une personne (« yaya aleki ngai »), e- pour une chose (« taxi eleki bisi »). Après na, on met un nom : mbangu (la vitesse), ntalo (le prix), bonene (la grandeur, de monene), bolai (la longueur, la taille, de molai). Pour dire « le plus … de tous », il suffit de dépasser nyonso, tout le monde."),
      tx("Tout seul, « eleki » veut dire « c'est trop » : « ntalo eleki ! », c'est trop cher ! Pour l'égalité, on dit ndenge moko, de la même façon : « bazali ndenge moko », ils sont pareils ; ou lokola, comme : « azali molai lokola tata na ye », il est aussi grand que son père."),
      tx("Et pour l'heure, retrouve le petit ya des mois. « Ngonga ya mibale » : deux heures, l'heure qu'il est. « Ngonga mibale », sans ya : deux heures de temps, une durée. « Ezali ngonga ya misato », il est trois heures ; « mobembo ezali ngonga misato », le voyage dure trois heures."),
      exs(
        ['Mpepo eleki masuwa na mbangu.', "L'avion est plus rapide que le bateau."],
        ['Nathan aleki ngai na mibu misato.', 'Nathan a trois ans de plus que moi.'],
        ['Ntalo eleki!', "C'est trop cher !"],
        ['Ezali ngonga ya misato.', 'Il est trois heures.'],
      ),
      ast("Imagine une course sur le boulevard : celui qui passe devant « dépasse » l'autre. Mpepo eleki masuwa : l'avion double le bateau. Puis dis sur quoi : na mbangu, na ntalo, na bolai."),
    ],
  },
];

export const images = {
  taxi: 'taxi-bus', sofele: 'chauffeur', ngonga: 'horloge', masuwa: 'bateau', mpepo: 'avion', nkinga: 'velo',
};

export const propres = ['Nathan', 'Esther', 'Botende', 'Gombe'];

export default {
  id: 'u18',
  titre: 'Transports et orientation',
  objectif: "Prendre le taxi-bus, le bateau ou l'avion, demander l'heure et la durée, s'orienter et comparer.",
  grammaire: ['g-comparer'],
  culture: {
    titre: 'Taxi-bus, fula-fula et wewa',
    texte: "À Kinshasa, on se déplace surtout en taxi-bus, ces minibus peints en jaune et bleu. Le receveur, penché à la portière, crie la destination à chaque arrêt : « Victoire ! Victoire ! », « Gombe ! Gombe ! ». Les plus vieux minibus, cabossés et pleins à craquer, ont reçu un surnom qui fait rire et frémir à la fois : « esprit de mort ». Il y a aussi les fula-fula, des camions aménagés pour transporter des passagers, les grands bus de Transco, et partout les wewa, les motos-taxis, qui se faufilent entre les voitures quand la circulation est bloquée.\n\nPour aller plus loin, à Mbandaka ou à Kisangani, deux choix : l'avion, rapide mais cher, ou le bateau sur le fleuve, qui met plusieurs jours, parfois plus d'une semaine, avec des passagers, des marchandises et souvent des animaux à bord.",
  },
  lecons: [
    {
      id: 'u18-l1', titre: 'Le taxi-bus', type: 'vocabulaire',
      nouveaux: [
        L('taxi', 'taxi', 'taxi', 'nom', { autresFr: ['taxi-bus', 'minibus'], pluriel: 'bataxi', classe: '9/10 (pluriel en ba-)', note: "Le mot sert pour le taxi comme pour le taxi-bus jaune et bleu." }),
        L('kokota', 'kokota', 'monter', 'verbe', { autresFr: ['entrer'], ex: ['Tokota na taxi.', 'Montons dans le taxi.'], note: "Entrer dans une maison, monter dans un véhicule : « kota ! », entre ! Le contraire est kokita, descendre." }),
        L('sofele', 'sofele', 'chauffeur', 'nom', { pluriel: 'basofele', classe: '1a/2 (ba-)', note: "Du français « chauffeur »." }),
        L('tike', 'tike', 'ticket', 'nom', { autresFr: ['billet'], pluriel: 'batike', classe: '9/10 (pluriel en ba-)' }),
        L('ngonga', 'ngonga', 'heure', 'nom', { autresFr: ['cloche', 'sonnerie', 'montre'], pluriel: 'bangonga', classe: '9/10 (pluriel en ba-)', note: "« Ezali ngonga boni ? » : quelle heure est-il ? Le même mot veut aussi dire « cloche »." }),
        L('miniti', 'miniti', 'minute', 'nom', { pluriel: 'baminiti', classe: '9/10 (pluriel en ba-)' }),
        L('kotambwisa', 'kotambwisa', 'conduire', 'verbe', { autresFr: ['piloter', 'diriger'], ex: ['Sofele azali kotambwisa malembe.', 'Le chauffeur conduit lentement.'], note: "Mot à mot « faire marcher », de kotambola. On dit aussi kotambusa." }),
        L('bisi', 'bisi', 'bus', 'nom', { autresFr: ['autobus'], pluriel: 'babisi', classe: '9/10 (pluriel en ba-)', note: "Les grands bus de la ville, comme ceux de Transco." }),
      ],
      phrases: [
        P('Tokota na taxi.', 'Montons dans le taxi.'),
        P('Nakokita awa, sofele!', 'Je descends ici, chauffeur !'),
        P('Tike ezali ntalo boni?', 'Combien coûte le ticket ?'),
        P('Ezali ngonga boni?', 'Quelle heure est-il ?'),
        P('Tozela miniti zomi.', 'Attendons dix minutes.'),
        P('Sofele azali kotambwisa malembe.', 'Le chauffeur conduit lentement.'),
      ],
      exercices: [],
    },
    {
      id: 'u18-l2', titre: 'Bateau ou avion ?', type: 'vocabulaire',
      nouveaux: [
        L('masuwa', 'masuwa', 'bateau', 'nom', { autresFr: ['navire'], classe: '6 (ma-)', note: "Les grands bateaux et les barges du fleuve. Une pirogue, c'est bwato." }),
        L('mpepo', 'mpepo', 'avion', 'nom', { pluriel: 'bampepo', classe: '9/10 (pluriel en ba-)', note: "À ne pas confondre avec mopepe, le vent." }),
        L('mobembo', 'mobembo', 'voyage', 'nom', { pluriel: 'mibembo', classe: '3/4 (mo-/mi-)', note: "« Mobembo malamu ! » : bon voyage ! « Kosala mobembo » : voyager." }),
        L('kopumbwa', 'kopumbwa', 's\'envoler', 'verbe', { autresFr: ['voler (oiseau, avion)', 'sauter'], ex: ['Mpepo ezali kopumbwa.', "L'avion décolle."] }),
        L('nkinga', 'nkinga', 'vélo', 'nom', { autresFr: ['bicyclette'], pluriel: 'bankinga', classe: '9/10 (pluriel en ba-)' }),
        L('moleki', 'moleki', 'passager', 'nom', { autresFr: ['passant', 'voyageur'], pluriel: 'baleki', classe: '1/2 (mo-/ba-)', note: "Celui qui passe : vient de koleka." }),
        L('libanda-ya-mpepo', 'libanda ya mpepo', 'aéroport', 'expression', { note: "Mot à mot « la cour des avions ». Beaucoup de Kinois disent simplement « aéroport » : celui de Kinshasa est à Ndjili." }),
      ],
      phrases: [
        P('Mpepo ezali kopumbwa.', "L'avion décolle.", { vfr: ["L'avion s'envole."] }),
        P('Mobembo ya masuwa ezali molai.', 'Le voyage en bateau est long.'),
        P('Tokosala mobembo na mpepo.', 'Nous voyagerons en avion.'),
        P('Leki na ngai azali na nkinga sika.', 'Mon petit frère a un vélo neuf.'),
        P('Baleki bazali kozela masuwa.', 'Les passagers attendent le bateau.'),
        P('Mobembo malamu!', 'Bon voyage !'),
      ],
      exercices: [],
    },
    {
      id: 'u18-l3', titre: 'Plus vite que le bateau', type: 'grammaire', fiche: 'g-comparer',
      nouveaux: [
        L('bonene', 'bonene', 'grandeur', 'nom', { autresFr: ['grosseur', 'taille'], classe: '14 (bo-)', note: "Le nom de monene. « Na bonene » : en taille." }),
        L('bolai', 'bolai', 'longueur', 'nom', { autresFr: ['hauteur', 'taille (d\'une personne)'], classe: '14 (bo-)', note: "Le nom de molai." }),
        L('ndenge-moko', 'ndenge moko', 'pareil', 'expression', { autresFr: ['de la même façon', 'identique'], ex: ['Bazali ndenge moko.', 'Ils sont pareils.'] }),
      ],
      phrases: [
        P('Mpepo eleki masuwa na mbangu.', "L'avion est plus rapide que le bateau."),
        P('Kinshasa eleki Mbandaka na bonene.', 'Kinshasa est plus grande que Mbandaka.'),
        P('Yaya aleki ngai na bolai.', 'Mon grand frère est plus grand que moi.', { vfr: ['Ma grande sœur est plus grande que moi.'] }),
        P('Nathan aleki ngai na mibu misato.', 'Nathan a trois ans de plus que moi.'),
        P('Taxi eleki bisi na ntalo.', 'Le taxi est plus cher que le bus.'),
        P('Mpepo eleki nyonso na mbangu.', "L'avion est le plus rapide de tous."),
        P('Bazali ndenge moko.', 'Ils sont pareils.'),
        P('Mobembo ezali ngonga mibale.', 'Le voyage dure deux heures.'),
      ],
      exercices: [
        C("« Mpepo eleki masuwa na mbangu » veut dire :", ["L'avion est plus rapide que le bateau", "Le bateau est plus rapide que l'avion", "L'avion est aussi rapide que le bateau"], 0, "Celui qui est devant eleki (mpepo) dépasse l'autre (masuwa) en vitesse (na mbangu)."),
        T('Yaya ___ ngai na bolai.', 'Mon grand frère est plus grand que moi.', ['aleki', 'eleki', 'naleki'], 0, "Pour une personne, a- : aleki. Eleki, c'est pour une chose."),
        T('Taxi ___ bisi na ntalo.', 'Le taxi est plus cher que le bus.', ['eleki', 'aleki', 'oleki'], 0, "Pour une chose, e- : eleki."),
        C("Comment dit-on « il est deux heures » ?", ['Ezali ngonga ya mibale.', 'Ezali ngonga mibale.', 'Ngonga ezali ya mibale.'], 0, "L'heure qu'il est prend ya : ngonga ya mibale. Sans ya, ngonga mibale, c'est une durée de deux heures."),
        C("« Mobembo ezali ngonga misato » veut dire :", ['Le voyage dure trois heures', 'Le voyage part à trois heures', 'Il est trois heures'], 0, "Ngonga misato, sans ya : une durée de trois heures."),
        T('Mpepo eleki ___ na mbangu.', "L'avion est le plus rapide de tous.", ['nyonso', 'moko', 'te'], 0, "Dépasser nyonso, tout le monde : c'est le superlatif."),
        C('Pour dire « ils sont pareils » :', ['Bazali ndenge moko.', 'Bazali ndenge nini?', 'Baleki ndenge moko.'], 0, "Ndenge moko : de la même façon. Ndenge nini ? demande comment."),
        T('Kinshasa eleki Mbandaka na ___.', 'Kinshasa est plus grande que Mbandaka.', ['bonene', 'monene', 'minene'], 0, "Après na, il faut le nom : bonene, la grandeur. Monene est l'adjectif."),
      ],
    },
    {
      id: 'u18-l4', titre: 'En wewa à Mbandaka', type: 'dialogue',
      nouveaux: [
        L('nordi', 'nordi', 'nord', 'nom', { note: "Du français. On dit aussi likolo, le haut. Le sud se dit sudi, l'est esti, l'ouest westi." }),
        L('sudi', 'sudi', 'sud', 'nom', { note: "Du français. On dit aussi ngele." }),
        L('esti', 'esti', 'est', 'nom', { note: "Du français. On dit aussi monyele, le côté où le soleil se lève." }),
        L('westi', 'westi', 'ouest', 'nom', { note: "Du français. On l'écrit aussi wesiti ; on dit aussi eloli." }),
        L('kobaluka', 'kobaluka', 'tourner', 'verbe', { autresFr: ['se retourner', 'virer'], ex: ['Baluka na loboko ya mobali.', 'Tourne à droite.'] }),
        L('katikati', 'katikati', 'milieu', 'nom', { autresFr: ['centre', 'au milieu de'], ex: ['Na katikati ya balabala.', "Au milieu de l'avenue."] }),
      ],
      phrases: [],
      dialogue: {
        contexte: "À la sortie de l'aéroport de Mbandaka. Nathan et sa mère, Mama Esther, doivent aller chez la grand-mère, Koko Botende, qui habite près du marché. Nathan arrête un conducteur de moto-taxi, un wewa.",
        personnes: { A: 'Nathan', B: 'Le wewa' },
        repliques: [
          R('A', 'Wewa! Okoki komema biso epai ya koko?', 'Wewa ! Tu peux nous emmener chez ma grand-mère ?'),
          R('B', 'Ee. Afandi wapi?', 'Oui. Elle habite où ?'),
          R('A', 'Pene na zando. Ezali mosika?', "Près du marché. C'est loin ?"),
          R('B', 'Te. Zando ezali na nordi, na katikati ya Mbandaka.', "Non. Le marché est au nord, au centre de Mbandaka."),
          R('A', 'Ekozwa miniti boni?', 'Ça prend combien de minutes ?', { aVerifier: true }),
          R('B', 'Miniti zomi. Tokobaluka na loboko ya mobali.', 'Dix minutes. On tournera à droite.'),
          R('A', 'Ntalo boni?', "C'est combien ?"),
          R('B', 'Nkoto moko.', 'Mille francs.'),
          R('A', 'Malamu. Kasi tambwisa malembe, tozali na basaki.', "D'accord. Mais conduis doucement, on a des sacs."),
          R('B', 'Kobanga te! Natambwisaka malamu.', "N'aie pas peur ! Je conduis bien."),
        ],
      },
      exercices: [
        C('Où habite la grand-mère de Nathan ?', ['Près du marché', "Près de l'aéroport", 'Au bord du fleuve'], 0, "« Pene na zando » : près du marché."),
        C('Combien de temps dure le trajet ?', ['Dix minutes', 'Une heure', 'Deux heures'], 0, "« Miniti zomi » : dix minutes."),
        C('Combien coûte la course ?', ['Mille francs', 'Dix mille francs', 'Cent francs'], 0, "« Nkoto moko » : mille."),
        C('Que demande Nathan au conducteur ?', ['De conduire doucement', 'De rouler vite', "D'attendre sa mère"], 0, "« Tambwisa malembe » : conduis doucement."),
      ],
    },
  ],
};
