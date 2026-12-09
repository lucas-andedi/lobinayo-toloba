// Unité 19, version vivante : Joël dans la boutique de son oncle, Noko Kabongo, à Masina, avec son petit cousin Merdi.
// La caisse du soir, le partage des beignets, les devoirs de calcul de Merdi, puis le cahier des dettes.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u19-l1': {
    scene: Sc('rue', 'soir', 'immeubles', [
      Pe('Noko Kabongo', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'montre', 'droite', 'argent', 'Tanga mbongo moko moko.'),
      Pe('Joël', 'ado', 'm', 'tshirt', 'brun', 'ras', 'assis', 'gauche', null, 'Nyonso elongo nkoto zomi!'),
    ], ['boutique', 'argent', 'lampe'],
    "Huit heures du soir, devant la petite boutique de Noko Kabongo, à Masina. La journée est finie ; sous l'ampoule, l'oncle vide la caisse et demande à son neveu Joël de compter la recette.",
    [
      R('Noko Kabongo', 'Joël, tanga mbongo moko moko.', "Joël, compte l'argent billet par billet."),
      R('Joël', 'Nyonso elongo nkoto zomi!', 'En tout, dix mille !'),
      R('Noko Kabongo', 'Mpe badolare?', 'Et les dollars ?'),
      R('Joël', 'Dolare mibale. Ezali malamu, noko!', "Deux dollars. C'est bien, tonton !"),
    ]),
    phrases: [
      P('Nkoto nkama moko.', 'Cent mille.'),
      P('Pesa ngai dolare moko.', 'Donne-moi un dollar.'),
      P('Bato koleka milio zomi bafandi na Kinshasa.', 'Plus de dix millions de personnes habitent à Kinshasa.'),
      P('Kokokisa mbongo ya kelasi ezali makasi.', "Réunir l'argent de l'école, c'est difficile."),
    ],
    situations: [
      Q("Au marché, tu as acheté trois choses. Tu demandes à la vendeuse combien ça fait en tout.",
        ['Nyonso elongo ezali boni?', 'Moko moko ezali boni?', 'Ezali ya nani?'],
        "Nyonso elongo : tout ensemble, au total. « Moko moko », ce serait le prix de chaque chose."),
      Q("Ton petit frère compte les billets trop vite et se trompe. Tu lui dis de les compter un par un.",
        ['Tanga yango moko moko.', 'Tanga yango mbangu.', 'Zwa yango.'],
        "Moko moko : un par un. Mbangu, c'est justement ce qui le fait se tromper !"),
      Q("Ton oncle veut savoir si tu as réuni l'argent pour ton uniforme. Pas encore : tu l'auras demain.",
        ['Nakokokisa yango lobi.', 'Nakokisaki yango lobi.', 'Nakokisi yango.'],
        "Lobi avec un futur : demain. Nakokokisa : je compléterai."),
      Q("Le vendeur de téléphones annonce le prix en dollars. Tu répètes pour être sûr : cinquante dollars.",
        ['Dolare ntuku mitano?', 'Dolare mitano?', 'Dolare nkama mitano?'],
        "Cinquante : ntuku mitano, cinq dizaines."),
    ],
    plusLoin: [
      M('likelemba', 'tontine (épargne tournante entre amis)', { aVerifier: true }),
      M('mobongoli', 'changeur de monnaie'),
      M('nkoto nkama', 'cent mille'),
      M('falanga ya Kongo', 'franc congolais'),
    ],
  },

  'u19-l2': {
    scene: Sc('parcelle', 'midi', 'immeubles', [
      Pe('Joël', 'ado', 'm', 'tshirt', 'brun', 'ras', 'parle', 'droite', null, 'Tokabola yango na bato minei.'),
      Pe('Merdi', 'enfant', 'm', 'tshirt', 'brun', 'ras', 'mange', 'gauche', null, 'Moko na moko boni?'),
    ], ['assiette', 'pain'],
    "Dimanche midi, dans la parcelle. Noko Kabongo a rapporté une assiette de beignets pour les enfants. Il y en a huit, et ils sont quatre à les attendre.",
    [
      R('Joël', 'Tokabola yango na bato minei.', 'On les partage entre quatre personnes.'),
      R('Merdi', 'Moko na moko boni?', 'Combien chacun ?'),
      R('Joël', 'Mibale. Kasi Merdi, olei misato!', 'Deux. Mais Merdi, tu en as mangé trois !'),
      R('Merdi', 'Bongo etikali boni?', 'Alors il en reste combien ?'),
    ]),
    phrases: [
      P('Misato mbala mibale ezali motoba.', 'Trois fois deux font six.'),
      P('Longola mibale, etikali misato.', 'Enlève deux, il en reste trois.'),
      P('Litomba ezali moke lelo.', "Le bénéfice est petit aujourd'hui."),
      P('Nazongisi yo nkama mitano.', "Je t'ai rendu cinq cents."),
    ],
    situations: [
      Q("Tu as payé avec un billet de mille un pain à cinq cents. Le vendeur part sans rien te donner. Tu réclames.",
        ['Zongisa ngai nkama mitano.', 'Pesa ngai lipa mosusu.', 'Bomba mbongo na yo.'],
        "Kozongisa : rendre. Il te doit cinq cents de monnaie."),
      Q("Ta sœur a reçu une grande mangue. Tu lui demandes de la partager avec toi.",
        ['Kabola yango na ngai.', 'Bungisa yango.', 'Bomba yango.'],
        "Kokabola : partager. Kobomba, c'est la garder pour elle !"),
      Q("Tu fouilles tes poches partout : ton billet a disparu. Tu le dis à ta mère.",
        ['Nabungisi mbongo.', 'Nabombi mbongo.', 'Nazongisi mbongo.'],
        "Kobungisa : perdre. « Nabombi », ce serait l'avoir mis de côté."),
      Q("Ton cousin veut acheter un ballon et te demande comment faire. Tu lui conseilles de mettre de l'argent de côté.",
        ['Bomba mbongo mwa moke mokolo na mokolo.', 'Bungisa mbongo mokolo na mokolo.', 'Kabola mbongo na bato nyonso.'],
        "Kobomba : garder, mettre de côté. Un peu chaque jour, et le ballon arrivera."),
    ],
    plusLoin: [
      M('mbongo ya kozongisa', 'la monnaie à rendre'),
      M('kosomba na nyongo', 'acheter à crédit'),
      M('kobakisama', 's’ajouter'),
      M('kokabolama', 'être partagé, être divisé'),
    ],
  },

  'u19-l3': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Merdi', 'enfant', 'm', 'uniforme', 'brun', 'ras', 'ecrit', 'droite', 'cahier', 'Misato mbala minei?'),
      Pe('Joël', 'ado', 'm', 'tshirt', 'brun', 'ras', 'montre', 'gauche', null, 'Osali libunga!'),
    ], ['cahier', 'stylo', 'table'],
    "Le soir, au salon. Merdi, en troisième primaire, fait ses devoirs de calcul ; Joël vérifie par-dessus son épaule et lui explique en lingala, parce que c'est plus facile que dans le livre.",
    [
      R('Merdi', 'Yaya, misato mbala minei ezali zomi?', "Grand frère, trois fois quatre, ça fait dix ?"),
      R('Joël', 'Te, osali libunga! Ezali zomi na mibale.', 'Non, tu t’es trompé ! Ça fait douze.'),
      R('Merdi', 'Mpe ya nsuka?', 'Et la dernière ?'),
      R('Joël', 'Soki olongoli misato na mitano, etikali mibale.', 'Si tu enlèves trois de cinq, il reste deux.'),
    ]),
    phrases: [],
    situations: [
      Q("Au stade, on fait la queue pour les billets. Ton ami demande ta place dans la file : tu es tout devant.",
        ['Nazali ya liboso.', 'Nazali ya nsuka.', 'Nazali moko.'],
        "Ya liboso : le premier. Ya nsuka, c'est le dernier."),
      Q("Ton petit frère dit que deux plus deux font cinq. Tu le corriges.",
        ['Osali libunga, ezali minei.', 'Ezali malamu, ezali mitano.', 'Nasali libunga.'],
        "Kosala libunga : se tromper. Et c'est lui qui s'est trompé, pas toi !"),
      Q("Un visiteur cherche la maison de ta tante. C'est la deuxième maison à gauche.",
        ['Ndako ya mibale na loboko ya mwasi.', 'Ndako mibale na loboko ya mwasi.', 'Ndako ya liboso na loboko ya mobali.'],
        "Ya mibale : la deuxième. Sans ya, « ndako mibale », ce sont deux maisons."),
      Q("Trois amis ont neuf mille francs à se partager. L'un d'eux annonce ce que chacun aura.",
        ['Moko na moko akozwa nkoto misato.', 'Moko akozwa nkoto libwa.', 'Bato misato bakozwa nkoto moko.'],
        "Moko na moko : chacun. Neuf mille partagé entre trois, trois mille chacun."),
    ],
  },

  'u19-l4': {
    scene: Sc('rue', 'soir', 'immeubles', [
      Pe('Joël', 'ado', 'm', 'tshirt', 'brun', 'ras', 'ecrit', 'droite', 'cahier', 'Nyongo ezali te.'),
      Pe('Mama Pétronie', 'adulte', 'f', 'pagne', 'noisette', 'foulard', 'parle', 'gauche', 'argent', 'Defisa ngai nkama motoba.'),
    ], ['boutique', 'pain', 'huile'],
    "Samedi soir, devant la boutique de Noko Kabongo. L'oncle est parti à un deuil ; Joël tient seul le comptoir, le cahier des dettes ouvert devant lui."),
    situations: [
      Q("Tu n'as pas assez pour le taxi. Tu demandes à ton ami de te prêter cinq cents francs.",
        ['Defisa ngai nkama mitano.', 'Defa ngai nkama mitano.', 'Zongisa ngai nkama mitano.'],
        "Kodefisa : prêter. Ton ami te prête ; c'est toi qui empruntes (kodefa)."),
      Q("Ton voisin demande pourquoi tu vas chez le boutiquier : tu lui dois encore de l'argent.",
        ['Nazali na nyongo epai na ye.', 'Nazali na litomba epai na ye.', 'Nazali na mosolo epai na ye.'],
        "Nyongo : la dette. « Kozala na nyongo » : devoir de l'argent."),
      Q("Ta mère demande où tu as trouvé l'argent du cahier neuf. Tu l'as emprunté à ton grand frère.",
        ['Nadefi yango epai ya yaya.', 'Nadefisi yaya.', 'Nabombi yango epai ya yaya.'],
        "Kodefa : emprunter. « Nadefisi yaya », ce serait toi qui lui as prêté."),
      Q("Le boutiquier te rend la monnaie et se trompe à ton avantage. Tu le préviens.",
        ['Osali libunga, tata.', 'Nasali libunga, tata.', 'Ezali malamu, tata.'],
        "Osali libunga : tu t'es trompé. Il appréciera ton honnêteté."),
    ],
  },
};
