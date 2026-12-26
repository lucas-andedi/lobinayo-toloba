// Unité 34, version vivante : Rodrigue, 20 ans, sa tante Mama Makiese et Papa Kiala, le tailleur, à Matadi.
// Le projet annoncé sur la terrasse, la porte de l'atelier, l'argent mis de côté pour la machine, puis la chemise ratée.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u34-l1': {
    scene: Sc('parcelle', 'soir', 'fleuve', [
      Pe('Rodrigue', 'adulte', 'm', 'tshirt', 'brun', 'courts', 'parle', 'droite', null, 'Nalingi kokoma mosoni.'),
      Pe('Mama Makiese', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'assis', 'gauche', null, 'Ozali na likoki.'),
    ], ['chaise'],
    "Le soir à Matadi, sur la terrasse qui domine le port. Rodrigue, vingt ans, a son diplôme d'État depuis deux ans et passe ses journées à attendre. Ce soir, il annonce à sa tante qu'il a enfin un projet.",
    [
      R('Rodrigue', 'Mama, nazali na mwango.', "Tantine, j'ai un projet."),
      R('Mama Makiese', 'Mwango nini?', 'Quel projet ?'),
      R('Rodrigue', 'Nalingi kokoma mosoni.', 'Je veux devenir couturier.'),
      R('Mama Makiese', 'Malamu! Ozali na likoki.', 'Bien ! Tu en es capable.'),
    ]),
    situations: [
      Q("Ton ami te demande ce que tu veux faire plus tard. Tu rêves de soigner les gens.",
        ['Nalingi kokoma monganga.', 'Nalingi kokende na monganga.', 'Nazali monganga.'],
        "Kokoma : devenir. Aller chez le médecin, ce n'est pas le devenir !"),
      Q("Ton oncle propose de te payer une formation de mécanicien. Tu dis à ta mère que c'est une chance.",
        ['Ezali libaku ya malamu.', 'Ezali likama ya malamu.', 'Ezali libunga.'],
        "Libaku : l'occasion, la chance. Likama, c'est un accident ; libunga, une erreur."),
      Q("Ta petite sœur pense qu'elle n'arrivera jamais à comprendre les maths. Tu l'encourages.",
        ['Ozali na likoki ya kolonga.', 'Ozali na likoki te.', 'Ozali na libaku te.'],
        "Likoki : la capacité."),
    ],
    plusLoin: [
      M('ekateli', 'la décision'),
      M('kozwa ekateli', 'prendre une décision'),
      M('mikolo ekoya', "l'avenir, les jours à venir"),
      M('boyekoli', 'les études, l’apprentissage'),
    ],
  },

  'u34-l2': {
    scene: Sc('rue', 'matin', 'fleuve', [
      Pe('Rodrigue', 'adulte', 'm', 'chemise', 'brun', 'courts', 'salue', 'droite', null, 'Nazali koluka mosala.'),
      Pe('Papa Kiala', 'adulte', 'm', 'chemise', 'ebene', 'gris', 'ecoute', 'gauche', null, 'Oyebi kosalela masini?'),
    ], ['boutique', 'chemise', 'pantalon'],
    "Huit heures, dans une rue en pente près du port. Rodrigue, sa plus belle chemise sur le dos, s'arrête devant l'atelier de Papa Kiala, le tailleur le plus connu du quartier, où trois machines tournent déjà.",
    [
      R('Rodrigue', 'Mbote, patro. Nazali koluka mosala.', 'Bonjour, patron. Je cherche du travail.'),
      R('Papa Kiala', 'Oyebi kosalela masini?', "Tu sais te servir d'une machine ?"),
      R('Rodrigue', 'Moke, kasi nazali na molende.', 'Un peu, mais je suis travailleur.'),
      R('Papa Kiala', 'Bongo yaka lobi na ntongo.', 'Alors viens demain matin.'),
    ]),
    situations: [
      Q("Tu entres dans un garage et tu expliques au chef pourquoi tu es là.",
        ['Nazali koluka mosala.', 'Nazali koluka motuka.', 'Nazali na mosala mingi.'],
        "Koluka mosala : chercher du travail. Tu ne viens pas chercher une voiture !"),
      Q("Ton nouveau patron veut savoir quelle est ta qualité. Tu ne comptes jamais tes heures.",
        ['Nazali na molende.', 'Nazali na bolembu.', 'Nazali na mpongi.'],
        "Molende : l'ardeur au travail. Fatigue et sommeil ne sont pas des qualités !"),
      Q("Ta tante demande où se trouve ton nouveau travail.",
        ['Na atelie pene na libongo.', 'Na masini pene na libongo.', 'Na patro pene na libongo.'],
        "Atelie : l'atelier, le lieu."),
    ],
    plusLoin: [
      M('mosala ya ntango nyonso', 'le travail à plein temps'),
      M('kolongola na mosala', 'renvoyer, licencier'),
      M('matabisi', 'la prime, le pourboire'),
      M('mopao', 'le patron, le chef'),
    ],
  },

  'u34-l3': {
    scene: Sc('parcelle', 'soir', 'fleuve', [
      Pe('Mama Makiese', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Yika mpiko, okolonga.'),
      Pe('Rodrigue', 'adulte', 'm', 'tshirt', 'brun', 'courts', 'assis', 'gauche', 'argent', 'Mpo na kosomba masini.'),
    ], ['lampe', 'chaise'],
    "Un mois plus tard. Chaque soir, Rodrigue range dans une boîte en fer les billets que Papa Kiala lui donne le samedi. Mama Makiese le regarde compter, puis recompter.",
    [
      R('Mama Makiese', 'Ozali kobomba mbongo mpo na nini?', "Pourquoi tu mets de l'argent de côté ?"),
      R('Rodrigue', 'Mpo na kosomba masini na ngai moko.', 'Pour acheter ma propre machine.'),
      R('Mama Makiese', 'Yika mpiko, okolonga.', 'Persévère, tu réussiras.'),
    ]),
    situations: [
      Q("Ton ami se moque : tu révises même le dimanche. Tu lui expliques pourquoi.",
        ['Mpo na kolonga.', 'Mpo na kolala.', 'Mpo na nini?'],
        "Mpo na + infinitif : le but. Mpo na nini, c'est la question « pourquoi ? »."),
      Q("Ton frère a raté son permis une fois et veut tout abandonner.",
        ['Yika mpiko, banda lisusu!', 'Tika yango, kobanda lisusu te!', 'Kokweya ezali malamu!'],
        "Koyika mpiko : tenir bon. Kobanda lisusu : recommencer."),
      Q("Ta mère se demande pourquoi tu gardes tes pièces dans une bouteille.",
        ['Nabombaka mbongo mpo na kosomba nkinga.', 'Nabombaka mbongo nsima ya kosomba nkinga.', 'Nabimisaka mbongo mpo na kobomba.'],
        "Mpo na kosomba : pour acheter. Nsima ya, c'est « après »."),
    ],
  },

  'u34-l4': {
    scene: Sc('rue', 'soir', 'fleuve', [
      Pe('Papa Kiala', 'adulte', 'm', 'chemise', 'ebene', 'gris', 'montre', 'droite', 'chemise', 'Zongela yango, okokoka.'),
      Pe('Rodrigue', 'adulte', 'm', 'tshirt', 'brun', 'courts', 'ecoute', 'gauche', null, 'Bongo nakoyika mpiko!'),
    ], ['boutique'],
    "Six heures du soir, devant l'atelier. Papa Kiala tient la chemise par les épaules : la manche gauche descend presque jusqu'au genou. Les voisins qui passent ne peuvent pas s'empêcher de rire."),
    situations: [
      Q("Ton dessin est raté. Ton professeur te conseille de ne pas le jeter mais de recommencer.",
        ['Zongela yango.', 'Bwaka yango.', 'Tika yango.'],
        "Kozongela : refaire. Bwaka, c'est jeter ; tika, laisser tomber."),
      Q("Ton premier gâteau est brûlé. Ta mère te console en disant que ça lui est arrivé aussi.",
        ['Ngai mpe nakweyaki mbala ebele.', 'Ngai mpe nalongaki mbala ebele.', 'Ngai mpe nalambaki te.'],
        "Kokweya : échouer. Elle te dit qu'elle aussi a raté bien des fois."),
      Q("Ton ami a peur de ne jamais réussir. Tu lui répètes la phrase du patron.",
        ['Moto oyo ayikaka mpiko alongaka.', 'Moto oyo alalaka mingi alongaka.', 'Moto oyo akweyaka alongaka te.'],
        "Celui qui persévère réussit : moto oyo ayikaka mpiko alongaka."),
    ],
  },
};
