// Unité 4, version vivante : Mado, à Masina.
// Elle compte les enfants de la parcelle, regarde sa mère compter la recette, part au marché avec mille francs, et marchande chez Maman Bijou.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u04-l1': {
    scene: Sc('parcelle', 'matin', 'aucun', [
      Pe('Mama Odette', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'droite', null, 'Bazali minei!'),
      Pe('Mado', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'montre', 'gauche', null, 'Moko, mibale, misato...'),
      Pe('Prince', 'enfant', 'm', 'chemise', 'brun', 'ras', 'debout', 'gauche'),
      Pe('Bénie', 'enfant', 'f', 'robe', 'cacao', 'nattes', 'debout', 'gauche'),
    ], ['maison'],
    "Dimanche matin à Masina, juste avant de partir à l'église. Mama Odette demande à Mado de compter les enfants de la parcelle ; Mado compte ses petits frères et sœurs, et s'oublie elle-même.",
    [
      R('Mama Odette', 'Mado, bana boni bazali awa?', "Mado, combien d'enfants y a-t-il ici ?"),
      R('Mado', 'Moko, mibale, misato... bana misato.', 'Un, deux, trois… trois enfants.'),
      R('Mama Odette', 'Misato? Bazali minei!', 'Trois ? Ils sont quatre !'),
      R('Mado', 'Limbisa ngai, mama: minei!', 'Pardon, maman : quatre !'),
    ]),
    phrases: [
      P('Nazali na leki mibale.', "J'ai deux petits frères.", { vfr: ["J'ai deux petites sœurs.", "J'ai deux cadets."] }),
      P('Bana mitano bazali awa.', 'Il y a cinq enfants ici.', { vfr: ['Cinq enfants sont ici.'] }),
      P('Mama azali na bana libwa.', 'Maman a neuf enfants.'),
    ],
    situations: [
      Q("Le préfet de ton école demande combien vous êtes à la maison. Vous êtes six.",
        ['Tozali bato motoba.', 'Tozali bato mitano.', 'Tozali bato nsambo.'],
        "Six, c'est motoba. Mitano, c'est cinq, et nsambo, sept."),
      Q("Une maman du quartier te demande combien de frères et sœurs tu as. Tu en as deux.",
        ['Nazali na bandeko mibale.', 'Nazali na bana mibale.', 'Nazali na bandeko zomi.'],
        "Frères et sœurs : bandeko. « Bana mibale », ce seraient deux enfants à toi ! Et zomi, c'est dix."),
      Q("Ton petit frère compte ses billes et s'arrête après sept. Tu continues pour lui.",
        ['Mwambe, libwa, zomi.', 'Motoba, nsambo, mwambe.', 'Misato, minei, mitano.'],
        "Après nsambo (7) viennent mwambe (8), libwa (9) et zomi (10)."),
    ],
    plusLoin: [
      M('zomi na moko', 'onze'),
      M('zomi na mibale', 'douze'),
      M('zomi na misato', 'treize'),
      M('zomi na mitano', 'quinze'),
      M('zomi na libwa', 'dix-neuf'),
    ],
  },

  'u04-l2': {
    scene: Sc('parcelle', 'soir', 'aucun', [
      Pe('Mado', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'parle', 'droite', null, 'Mama, mbongo boni?'),
      Pe('Mama Odette', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'assis', 'gauche', 'argent', 'Nkoto mibale na nkama mitano.'),
    ], ['lampe', 'bidon', 'chaise'],
    "Le soir, à la lumière d'une petite lampe. Mama Odette vend de l'huile de palme au marché de la Liberté ; assise devant la maison, elle compte les billets de la journée.",
    [
      R('Mado', 'Mama, mbongo boni?', 'Maman, ça fait combien ?'),
      R('Mama Odette', 'Nkoto mibale na nkama mitano.', 'Deux mille cinq cents.'),
      R('Mado', 'Mbongo mingi!', "Ça fait beaucoup d'argent !"),
      R('Mama Odette', 'Te, ezali mingi te.', "Non, ce n'est pas beaucoup."),
    ]),
    phrases: [
      P('Nazali na falanga nkama mitano.', "J'ai cinq cents francs."),
      P('Ntalo ezali nkoto moko.', 'Le prix est de mille francs.', { vfr: ['Ça coûte mille francs.'] }),
      P('Mbongo ezali mingi te.', "Ce n'est pas beaucoup d'argent."),
    ],
    situations: [
      Q("Au marché, un pagne te plaît. Tu veux savoir combien il coûte.",
        ['Ntalo boni?', 'Nazali na mbongo te.', 'Ezali nkoto mibale.'],
        "« Ntalo boni ? » : c'est combien ? « Ezali nkoto mibale », c'est la vendeuse qui le dira."),
      Q("Ton petit frère veut que tu lui achètes des bonbons, mais ta poche est vide.",
        ['Nazali na mbongo te.', 'Ntalo boni?', 'Nalingi kosomba.'],
        "« Nazali na mbongo te » : je n'ai pas d'argent. Les deux autres phrases font croire que tu vas acheter."),
      Q("La vendeuse te demande combien tu lui donnes. Tu tends un billet de mille.",
        ['Nkoto moko.', 'Nkama moko.', 'Ntuku moko.'],
        "Mille, c'est nkoto. Nkama, c'est cent, et ntuku, une dizaine."),
    ],
    plusLoin: [
      M('mosombi', 'client, acheteur'),
      M('nyongo', 'dette'),
      M('kodefa', 'emprunter'),
      M('kodefisa', 'prêter'),
      M('matabisi', 'pourboire, petit cadeau'),
      M('mobongoli', 'cambiste, agent de change'),
    ],
  },

  'u04-l3': {
    scene: Sc('parcelle', 'midi', 'aucun', [
      Pe('Mama Odette', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'droite', 'argent', 'Tala nkoto moko.'),
      Pe('Mado', 'ado', 'f', 'uniforme', 'cannelle', 'tresses', 'ecoute', 'gauche', 'cartable', 'Pesa ngai mbongo, mama.'),
    ], ['marmite', 'mbabula'],
    "Lundi, Mado rentre de l'école. Sa mère est occupée à la cuisine : c'est Mado qui ira acheter les tomates de la sauce du soir au marché de la Liberté.",
    [
      R('Mama Odette', 'Mado, kende na zando.', 'Mado, va au marché.'),
      R('Mado', 'Pesa ngai mbongo, mama.', "Donne-moi de l'argent, maman."),
      R('Mama Odette', 'Tala nkoto moko.', 'Voici mille francs.'),
      R('Mado', 'Malamu, mama.', "D'accord, maman."),
    ]),
    phrases: [
      P('Kende na zando.', 'Va au marché.'),
      P('Pesa ngai mbongo, mama.', "Donne-moi de l'argent, maman."),
      P('Leki na ngai azali na mibu motoba.', 'Mon petit frère a six ans.', { vfr: ['Ma petite sœur a six ans.'] }),
    ],
    situations: [
      Q("Un monsieur te demande ton âge. Tu as quatorze ans.",
        ['Nazali na mibu zomi na minei.', 'Nazali na mibu minei.', 'Nazali na bandeko zomi na minei.'],
        "Quatorze : zomi na minei, dix et quatre. Et l'âge se compte en mibu, en années."),
      Q("La vendeuse t'annonce un prix bien trop élevé.",
        ['Ezali ntalo makasi!', 'Ezali ntalo makasi te.', 'Pesa ngai mbongo.'],
        "« Ntalo makasi » : très cher. Avec te à la fin, tu dirais que ce n'est pas cher."),
      Q("Tu n'as pas de quoi payer le taxi-bus. Tu demandes un peu d'argent à ton grand frère.",
        ['Yaya, pesa ngai mbongo.', 'Yaya, ntalo boni?', 'Yaya, ozali na mibu boni?'],
        "Kopesa, donner : pesa ngai, donne-moi. Les deux autres questions demandent un prix et un âge."),
    ],
  },

  'u04-l4': {
    scene: Sc('marche', 'midi', 'aucun', [
      Pe('Maman Bijou', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'assis', 'droite', null, 'Liboke moko, nkama mitano.'),
      Pe('Mado', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'montre', 'gauche', 'argent', 'Tomati ntalo boni?'),
    ], ['tomate', 'bassine', 'oignon', 'piment'],
    "Fin d'après-midi au marché de la Liberté, à Masina. Maman Bijou a rangé ses tomates en petits tas sur une planche ; Mado arrive avec le billet de mille de sa mère serré dans la main."),
    situations: [
      Q("La vendeuse t'annonce son prix. C'est un peu trop pour toi : tu demandes une petite baisse.",
        ['Kitisa mwa moke, mama.', 'Pesa ngai maboke mibale.', 'Matondi, mama.'],
        "« Kitisa mwa moke » : baisse un peu. C'est le mot du marchandage."),
      Q("Vous êtes d'accord sur le prix. Tu tends ton billet de mille à la vendeuse.",
        ['Tala nkoto moko.', 'Ntalo boni?', 'Kitisa mwa moke.'],
        "« Tala nkoto moko » : voici mille francs. Le moment de marchander est passé."),
      Q("Tu veux deux tas de tomates.",
        ['Pesa ngai maboke mibale.', 'Pesa ngai liboke moko.', 'Tomati ntalo boni?'],
        "Deux tas : maboke mibale. Liboke au singulier, maboke au pluriel."),
      Q("La vendeuse vient de baisser son prix. Ça te va.",
        ['Malamu.', 'Ezali ntalo makasi!', 'Kitisa mwa moke.'],
        "« Malamu », bien, d'accord : tu acceptes. Les deux autres relanceraient le marchandage."),
    ],
  },
};
