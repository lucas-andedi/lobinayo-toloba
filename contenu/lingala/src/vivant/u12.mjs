// Unité 12, version vivante : Ornella et le mariage de sa cousine, à Bandal.
// Le pagne au marché de la Liberté, le dimanche matin avant l'église, les habits trop grands de la grande sœur, puis le couturier.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u12-l1': {
    scene: Sc('marche', 'matin', 'aucun', [
      Pe('La vendeuse', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'montre', 'droite', 'pagne', 'Bolingi langi nini?'),
      Pe('Ornella', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'parle', 'gauche', null, 'Nalingi liputa ya bule!'),
      Pe('Mama Blandine', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'ecoute', 'gauche', null, 'Bule to motane?'),
    ], ['pagne', 'argent'],
    "Samedi matin, au marché de la Liberté. Mama Blandine et sa fille Ornella cherchent un pagne pour le mariage d'une cousine ; la vendeuse déplie ses tissus un par un sur l'étal.",
    [
      R('La vendeuse', 'Bolingi langi nini?', 'Vous voulez quelle couleur ?'),
      R('Ornella', 'Nalingi liputa ya bule!', 'Je veux un pagne bleu !'),
      R('Mama Blandine', 'Bule to motane?', 'Bleu ou rouge ?'),
      R('Ornella', 'Bule, mama. Ezali kitoko mingi!', "Bleu, maman. Il est très beau !"),
    ]),
    phrases: [
      P('Nalingi langi ya pondu te.', "Je n'aime pas le vert."),
      P('Motuka ya motane ezali kuna.', 'La voiture rouge est là-bas.'),
      P('Tata alati elamba ya moindo.', 'Papa porte un habit noir.', { vfr: ['Papa est habillé en noir.'] }),
      P('Ndako na biso ezali mpembe.', 'Notre maison est blanche.'),
    ],
    situations: [
      Q("La vendeuse te montre un pagne rouge et un pagne blanc et te demande lequel tu veux. Tu veux le blanc.",
        ['Nalingi ya mpembe.', 'Nalingi ya motane.', 'Nalingi ya moindo.'],
        "Mpembe : blanc. Motane, c'est rouge, et moindo, noir."),
      Q("Ta tante veut t'offrir un tee-shirt. Avant de l'acheter, tu lui demandes quelle couleur elle a choisie.",
        ['Langi nini?', 'Ntalo boni?', 'Ezali wapi?'],
        "« Langi nini ? » : quelle couleur ? « Ntalo boni ? » demande le prix."),
      Q("Ton ami hésite entre une casquette bleue et une casquette verte. Tu lui demandes laquelle il préfère.",
        ['Bule to langi ya pondu?', 'Bule mpe langi ya pondu.', 'Bule te.'],
        "To : ou. Avec mpe, tu dirais « bleu et vert », comme s'il prenait les deux."),
      Q("Ton petit frère dessine le drapeau et te demande la couleur du ciel. Tu réponds.",
        ['Bule.', 'Moindo.', 'Motane.'],
        "Le ciel de midi est bleu : bule. Moindo, c'est noir, la couleur du ciel la nuit."),
    ],
    plusLoin: [
      M('mbwe', 'gris'),
      M('longondo', 'violet'),
      M('bondobo', 'jaune'),
      M('langi ya malala', 'orange (la couleur des oranges)'),
      M('langi ya mapata', 'bleu clair (la couleur des nuages)'),
      M('bozinga', 'bleu foncé'),
    ],
  },

  'u12-l2': {
    scene: Sc('parcelle', 'matin', 'fleuve', [
      Pe('Mama Blandine', 'adulte', 'f', 'robe', 'brun', 'foulard', 'montre', 'droite', null, 'Longola mapapa. Lata sapato!'),
      Pe('Cédric', 'ado', 'm', 'chemise', 'cannelle', 'casquette', 'parle', 'gauche', null, 'Nalingi ekoti na ngai!'),
      Pe('Ornella', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'rit', 'gauche', null, null),
    ], ['chaussures', 'chapeau'],
    "Dimanche, sept heures du matin, dans la parcelle de Bandal. Toute la famille se prépare pour l'église ; Cédric, le frère d'Ornella, veut y aller en sandales, avec sa casquette rouge.",
    [
      R('Mama Blandine', 'Cédric, longola mapapa. Lata sapato!', 'Cédric, enlève tes sandales. Mets des chaussures !'),
      R('Cédric', 'Mama, nalingi ekoti na ngai ya motane.', 'Maman, je veux ma casquette rouge.'),
      R('Ornella', 'Te! Tozali kokende na ndako ya Nzambe!', "Non ! On va à l'église !"),
      R('Mama Blandine', 'Lata semisi ya mpembe mpe pantalo ya moindo.', 'Mets la chemise blanche et le pantalon noir.'),
    ]),
    phrases: [
      P('Tata alingi kitendi mingi.', 'Papa adore les beaux habits.', { vfr: ['Papa aime beaucoup la sape.'] }),
      P('Semisi ya mpembe na pantalo ya moindo.', 'Une chemise blanche et un pantalon noir.'),
      P('Longola kitambala na yo.', 'Enlève ton foulard.'),
    ],
    situations: [
      Q("Tu entres chez ta grand-mère, qui vient de laver le carrelage. Elle te fait signe de retirer tes chaussures. Tu dis à ton petit frère de faire pareil.",
        ['Longola sapato na yo.', 'Lata sapato na yo.', 'Sukola sapato na yo.'],
        "Kolongola : enlever. Kolata, c'est mettre un habit, et kosukola, laver."),
      Q("Ta mère cherche partout son foulard rouge. Tu l'as vu sur la chaise.",
        ['Kitambala ezali likolo ya kiti.', 'Ekoti ezali likolo ya kiti.', 'Sapato ezali na nse ya kiti.'],
        "Kitambala : le foulard. Ekoti, c'est le chapeau."),
      Q("Ton cousin est arrivé à la fête en costume clair, chaussures cirées. Tu lui fais un compliment.",
        ['Olati kitoko!', 'Olati mabe!', 'Longola yango!'],
        "« Olati kitoko ! » : tu es bien habillé ! « Olati mabe », c'est le contraire, et « longola yango », enlève ça : il serait vexé."),
      Q("Ton père te demande à qui est le pantalon qui traîne dans le salon.",
        ['Ya Cédric.', 'Ya mpembe.', 'Ya moindo.'],
        "Ya nani ? À qui ? On répond avec ya et le nom : ya Cédric. « Ya mpembe », ce serait dire sa couleur."),
    ],
    plusLoin: [
      M('soseti', 'chaussette'),
      M('kazaka', 'veste, manteau'),
      M('kalavati', 'cravate'),
      M('mpete', 'bague'),
      M('felo', 'fer à repasser'),
      M('ntonga', 'aiguille'),
    ],
  },

  'u12-l3': {
    scene: Sc('chambre', 'soir', 'aucun', [
      Pe('Ornella', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'montre', 'droite', null, 'Ezali molai mingi!'),
      Pe('Nadège', 'adulte', 'f', 'tshirt', 'cannelle', 'chignon', 'rit', 'gauche', 'pagne', 'Lata oyo.'),
    ], ['lit', 'chaussures'],
    "Le soir, dans la chambre des filles. Pour la fête de fiançailles, Ornella essaie les habits de sa grande sœur Nadège, qui la dépasse d'une tête.",
    [
      R('Ornella', 'Yaya, pantalo na yo ezali molai mingi!', 'Grande sœur, ton pantalon est trop long !'),
      R('Nadège', 'Lata oyo. Ezali mokuse.', 'Mets celui-ci. Il est court.'),
      R('Ornella', 'Oyo ezali monene mingi!', 'Celui-là est beaucoup trop grand !'),
      R('Nadège', 'Bongo kende epai ya tata Mbuyi.', 'Alors va chez papa Mbuyi.'),
    ]),
    phrases: [],
    situations: [
      Q("Tu essaies une chemise au marché ; elle te tombe sur les genoux. Tu le dis au vendeur.",
        ['Ezali monene mingi.', 'Ezali moke mingi.', 'Ezali peto mingi.'],
        "Monene mingi : trop grand. Moke mingi, ce serait trop petit."),
      Q("Le vendeur te montre deux paires de chaussures, une sur la table, une au fond de la boutique. Tu veux celle qui est tout près.",
        ['Nalingi oyo.', 'Nalingi wana.', 'Nalingi mosusu.'],
        "Oyo : celui-ci, tout près de toi. Wana désigne ce qui est un peu plus loin."),
      Q("Ton petit frère revient du foot, son maillot plein de terre. Tu le lui fais remarquer.",
        ['Elamba na yo ezali mbindo.', 'Elamba na yo ezali peto.', 'Elamba na yo ezali sika.'],
        "Mbindo : la saleté. Peto, c'est propre, et sika, neuf."),
      Q("Ta cousine te demande comment est ton nouveau professeur. Il est très grand.",
        ['Azali molai mingi.', 'Azali mokuse mingi.', 'Azali moke mingi.'],
        "Pour une personne, molai veut dire grand de taille. Mokuse, c'est petit de taille."),
    ],
  },

  'u12-l4': {
    scene: Sc('rue', 'midi', 'fleuve', [
      Pe('Papa Mbuyi', 'aine', 'm', 'chemise', 'ebene', 'gris', 'assis', 'droite', null, 'Ee, meka yango.'),
      Pe('Ornella', 'ado', 'f', 'robe', 'cannelle', 'tresses', 'parle', 'gauche', 'pagne', 'Nakoki komeka yango?'),
    ], ['chaise', 'pagne', 'boutique'],
    "Lundi midi, à Bandal. Devant son atelier, Papa Mbuyi pédale sur sa vieille machine à coudre au bord de la rue ; Ornella arrive en courant, impatiente de voir son habit."),
    situations: [
      Q("Au marché, tu vois une belle chemise. Tu demandes au vendeur si tu peux l'essayer.",
        ['Nakoki komeka yango?', 'Nakoki kosona yango?', 'Nakoki kolongola yango?'],
        "Komeka : essayer. Kosona, c'est coudre ; tu n'es pas venu travailler !"),
      Q("Ta mère verse du riz dans ton assiette. Tu en as assez.",
        ['Ekoki, mama. Matondi!', 'Pesa ngai lisusu, mama!', 'Nazali na nzala, mama.'],
        "« Ekoki » : ça suffit, c'est bon. On ajoute matondi pour remercier."),
      Q("Ta chemise préférée est déchirée. Ton oncle te conseille de l'apporter à quelqu'un. À qui ?",
        ['Epai ya mosoni.', 'Epai ya monganga.', 'Epai ya molakisi.'],
        "Mosoni : le couturier. Le monganga soigne les gens, pas les chemises !"),
      Q("Le couturier te promet de retoucher ton pantalon. Il te dit :",
        ['Nakobongisa yango.', 'Nakolata yango.', 'Nakoyiba yango.'],
        "Kobongisa : arranger, réparer. Qu'il le porte lui-même ou qu'il le vole, le client ne serait pas très content !"),
    ],
  },
};
