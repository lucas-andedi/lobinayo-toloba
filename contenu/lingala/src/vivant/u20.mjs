// Unité 20, version vivante : Naomi et Christian, au lycée de Lemba, et leur professeur, Monsieur Mavungu.
// Le mensonge de Christian, le jour des résultats, le débat en classe, puis le pardon dans la cour.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u20-l1': {
    scene: Sc('cour-ecole', 'matin', 'immeubles', [
      Pe('Naomi', 'ado', 'f', 'uniforme', 'cacao', 'tresses', 'parle', 'droite', 'cahier', 'Okosi ngai!'),
      Pe('Christian', 'ado', 'm', 'uniforme', 'brun', 'ras', 'ecoute', 'gauche', null, 'Te, nakosi yo te!'),
    ], ['ecole', 'cartable'],
    "Lundi matin, dans la cour du lycée, à Lemba. Toute la classe répète une histoire fausse sur Naomi, et elle vient d'apprendre que c'est Christian, son ami depuis la maternelle, qui l'a racontée.",
    [
      R('Naomi', 'Christian, okosi ngai!', 'Christian, tu m’as menti !'),
      R('Christian', 'Te, nakosi yo te!', "Non, je ne t'ai pas menti !"),
      R('Naomi', 'Loba bosolo!', 'Dis la vérité !'),
      R('Christian', 'Nandimi… nalobaki lokuta.', "Je l'avoue… j'ai raconté un mensonge."),
    ]),
    phrases: [
      P('Bolingo ezali eloko ya ntalo.', "L'amour est une chose précieuse."),
      P('Tolingi bosembo.', 'Nous voulons la justice.'),
      P('Kokosa moninga te.', 'Ne mens pas à ton ami.'),
      P('Nandimi te.', 'Je ne te crois pas.', { vfr: ["Je ne suis pas d'accord."] }),
    ],
    situations: [
      Q("Ton petit frère jure qu'il n'a pas mangé les beignets, mais il a du sucre plein la bouche.",
        ['Loba bosolo!', 'Loba lokuta!', 'Nandimi yo.'],
        "Bosolo : la vérité. « Nandimi yo », ce serait le croire, malgré le sucre !"),
      Q("Ton amie t'explique pourquoi elle est arrivée en retard, et son histoire tient debout. Tu la crois.",
        ['Nandimi yo.', 'Okosi ngai.', 'Nandimi te.'],
        "Kondima : croire. « Nandimi yo » : je te crois."),
      Q("Ta grand-mère parle de votre voisine qui aide tout le monde dans le quartier.",
        ['Azali na motema malamu.', 'Azali na motema mabe.', 'Azali na lokuta.'],
        "Motema malamu : un bon cœur. Motema mabe, c'est la méchanceté."),
      Q("Ton cousin et toi, vous êtes inséparables depuis l'enfance. Tu en parles à un nouvel ami.",
        ['Bondeko na biso ezali makasi.', 'Lokuta na biso ezali makasi.', 'Bosembo na biso ezali makasi.'],
        "Bondeko : l'amitié, la fraternité."),
    ],
    plusLoin: [
      M('bolamu', 'bonté'),
      M('boboto', 'douceur, gentillesse, paix'),
      M('lolendo', 'orgueil, fierté'),
      M('zuwa', 'jalousie'),
    ],
  },

  'u20-l2': {
    scene: Sc('cour-ecole', 'midi', 'immeubles', [
      Pe('Naomi', 'ado', 'f', 'uniforme', 'cacao', 'tresses', 'rit', 'droite', null, 'Nazali na esengo mingi!'),
      Pe('Monsieur Mavungu', 'adulte', 'm', 'costume', 'ebene', 'courts', 'montre', 'gauche', 'livre', 'Zala na mpiko!'),
      Pe('Christian', 'ado', 'm', 'uniforme', 'brun', 'ras', 'debout', 'gauche', null, 'Nazali na mawa.'),
    ], ['ecole', 'tableau-noir'],
    "Vendredi midi, jour des résultats du trimestre. Devant le tableau d'affichage, Naomi saute de joie ; Christian, lui, a raté les mathématiques, et Monsieur Mavungu, le professeur principal, vient lui parler.",
    [
      R('Naomi', 'Nazali na esengo mingi!', 'Je suis très heureuse !'),
      R('Christian', 'Ngai, nazali na mawa.', 'Moi, je suis triste.'),
      R('Monsieur Mavungu', 'Zala na mpiko! Okosala malamu.', 'Courage ! Tu y arriveras.'),
      R('Christian', 'Matondi, tata.', 'Merci, monsieur.'),
    ]),
    phrases: [
      P('Azali na nkanda makasi.', 'Il est très en colère.'),
      P('Fanda kimia.', 'Reste tranquille.'),
      P('Azali na bobangi te.', "Elle n'a pas peur."),
      P('Nayoki mawa mpo na ye.', "J'ai de la peine pour lui."),
    ],
    situations: [
      Q("Ton amie a réussi son examen d'État. Tu partages sa joie.",
        ['Nasepeli mingi mpo na yo!', 'Nasiliki mingi mpo na yo!', 'Nazali na bobangi mpo na yo!'],
        "Kosepela : se réjouir. « Nasiliki », ce serait être fâché contre elle."),
      Q("Ton frère part passer un examen difficile, l'air inquiet. Tu l'encourages.",
        ['Zala na mpiko!', 'Zala na nkanda!', 'Ezali mawa!'],
        "Mpiko : le courage. « Zala na mpiko ! » : courage !"),
      Q("Ton voisin a perdu sa grand-mère. Tu lui dis que tu partages sa peine.",
        ['Nayoki mawa mingi.', 'Nasepeli mingi.', 'Nazali na esengo.'],
        "Mawa : la peine, la tristesse. Les deux autres disent ta joie : surtout pas !"),
      Q("En classe, deux garçons se disputent bruyamment. Le professeur leur demande de se calmer.",
        ['Bofanda kimia!', 'Bosilika!', 'Bobina!'],
        "Kimia : le calme, la paix. « Bofanda kimia » : restez tranquilles."),
    ],
    plusLoin: [
      M('kolonga', 'gagner, réussir'),
      M('molongi', 'vainqueur, champion'),
      M('elonga', 'victoire, réussite'),
      M('bolembu', 'fatigue, faiblesse'),
    ],
  },

  'u20-l3': {
    scene: Sc('salle-de-classe', 'matin', 'aucun', [
      Pe('Monsieur Mavungu', 'adulte', 'm', 'costume', 'ebene', 'courts', 'parle', 'droite', 'craie', 'Bondeko to mosolo?'),
      Pe('Naomi', 'ado', 'f', 'uniforme', 'cacao', 'tresses', 'salue', 'gauche', null, 'Namoni ete bondeko eleki.'),
      Pe('Christian', 'ado', 'm', 'uniforme', 'brun', 'ras', 'assis', 'gauche', null, null),
    ], ['tableau-noir', 'craie'],
    "Mercredi, cours de morale. Monsieur Mavungu a écrit au tableau une question pour le débat : vaut-il mieux avoir des amis ou de l'argent ? Les mains se lèvent.",
    [
      R('Monsieur Mavungu', 'Bana, bondeko to mosolo?', "Les enfants, l'amitié ou l'argent ?"),
      R('Naomi', 'Namoni ete bondeko eleki mosolo.', "Je trouve que l'amitié vaut plus que l'argent."),
      R('Monsieur Mavungu', 'Mpe yo, Christian? Okanisi nini?', "Et toi, Christian ? Qu'en penses-tu ?"),
      R('Christian', 'Nandimi na Naomi.', "Je suis d'accord avec Naomi."),
    ]),
    phrases: [],
    situations: [
      Q("Ton ami affirme que Kinshasa est plus grande que Brazzaville. Tu es d'accord.",
        ['Nandimi, olobi solo.', 'Nandimi te, okosi.', 'Nayebi te.'],
        "Nandimi : je suis d'accord. Olobi solo : tu as raison."),
      Q("Le professeur te demande ton avis sur le débat. Tu commences ta phrase.",
        ['Na makanisi na ngai…', 'Na nkanda na ngai…', 'Na lokuta na ngai…'],
        "Na makanisi na ngai : à mon avis."),
      Q("Ta sœur t'a cassé ton stylo, mais elle vient s'excuser sincèrement.",
        ['Nalimbisi yo.', 'Nasiliki na yo.', 'Okosi ngai.'],
        "Kolimbisa : pardonner. Nalimbisi yo : je te pardonne."),
      Q("Ta mère se demande si ton oncle viendra dimanche. Il te l'a promis.",
        ['Nayebi ete akoya.', 'Nayebi te soki akoya.', 'Nakanisi ete akoya te.'],
        "Nayebi ete akoya : je sais qu'il viendra. Ete annonce ce que tu sais."),
    ],
  },

  'u20-l4': {
    scene: Sc('cour-ecole', 'midi', 'immeubles', [
      Pe('Christian', 'ado', 'm', 'uniforme', 'brun', 'ras', 'parle', 'droite', null, 'Limbisa ngai.'),
      Pe('Naomi', 'ado', 'f', 'uniforme', 'cacao', 'tresses', 'ecoute', 'gauche', 'cahier', 'Nalimbisi yo.'),
    ], ['ecole', 'arbre'],
    "Jeudi, à la récréation. Sous le manguier de la cour, Naomi révise seule. Christian tourne autour d'elle depuis dix minutes, puis il s'approche enfin."),
    situations: [
      Q("Ton ami semble avoir un souci. Tu lui proposes de parler un peu.",
        ['Tokoki kosolola mwa moke?', 'Tokoki kobina mwa moke?', 'Tokoki kolala mwa moke?'],
        "Kosolola : bavarder, discuter."),
      Q("Ta grand-mère demande ce que vous faisiez, tes cousins et toi, assis sous le manguier depuis une heure. Vous bavardiez.",
        ['Tozalaki kosala lisolo, koko.', 'Tozalaki kokosa, koko.', 'Tozalaki kosilika, koko.'],
        "Kosala lisolo : bavarder. Lisolo, c'est la conversation."),
      Q("Tu as menti à ton ami et tu le regrettes. Tu lui demandes pardon.",
        ['Limbisa ngai, nasalaki mabe.', 'Nalimbisi yo, osalaki mabe.', 'Kokosa ngai te.'],
        "« Limbisa ngai » : pardonne-moi. La deuxième phrase, c'est lui qui la dirait."),
      Q("Ton amie te promet de ne plus jamais te mentir. Que dit-elle ?",
        ['Nakokosa yo lisusu te.', 'Nakokosa yo lisusu.', 'Nakosaki yo lisusu te.'],
        "Futur + lisusu te : plus jamais. Sans te, elle promettrait de recommencer !"),
    ],
  },
};
