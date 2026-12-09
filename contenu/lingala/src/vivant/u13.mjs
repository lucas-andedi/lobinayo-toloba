// Unité 13, version vivante : les vacances de Josué chez Koko Bokele, près de Mbandaka.
// Les bêtes de la parcelle au réveil, la promenade au bord de la forêt, les moustiques du soir, puis le serpent de la nuit.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u13-l1': {
    scene: Sc('parcelle', 'matin', 'fleuve', [
      Pe('Koko Bokele', 'aine', 'm', 'chemise', 'ebene', 'gris', 'montre', 'droite', null, 'Tala bantaba na ngai!'),
      Pe('Josué', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'rit', 'gauche', null, 'Koko, obokolaka banyama boni?'),
      Pe('Bolumbu', 'ado', 'f', 'pagne', 'ebene', 'nattes', 'porte', 'gauche', 'bassine', null),
    ], ['chevre', 'poule', 'chien'],
    "Premier matin de vacances au village, à une heure de pirogue de Mbandaka. Koko Bokele fait le tour de sa parcelle avec son petit-fils Josué, arrivé de Kinshasa la veille ; sa cousine Bolumbu apporte l'eau pour les bêtes.",
    [
      R('Koko Bokele', 'Josué, tala bantaba na ngai!', 'Josué, regarde mes chèvres !'),
      R('Josué', 'Koko, obokolaka banyama boni?', "Grand-père, tu élèves combien d'animaux ?"),
      R('Koko Bokele', 'Bantaba minei, bangulu mibale, mpe mabata.', 'Quatre chèvres, deux cochons, et des canards.'),
      R('Josué', 'Mpe mbwa oyo? Nkombo na ye nini?', "Et ce chien ? Comment il s'appelle ?"),
    ]),
    phrases: [
      P('Mabata ezali na mai.', "Les canards sont dans l'eau."),
      P('Meme moko, bantaba mibale.', 'Un mouton, deux chèvres.'),
      P('Mbwa azali kolela makasi.', 'Le chien aboie fort.'),
      P('Pesa ngulu bilei.', 'Donne à manger au cochon.'),
    ],
    situations: [
      Q("Un animal traverse la cour en courant, trop vite pour que tu le voies. Tu demandes à ta cousine ce que c'était.",
        ['Oyo nyama nini?', 'Oyo nyama boni?', 'Oyo nyama ya nani?'],
        "« Nyama nini ? » : quel animal ? Boni demanderait combien, et « ya nani », à qui il est."),
      Q("Le chat du voisin a volé le poisson posé sur la table. Tu le racontes à ta mère.",
        ['Nyau alei mbisi.', 'Mbwa alei mbisi.', 'Nyau alei nsoso.'],
        "Nyau : le chat. Mbwa, c'est le chien, et nsoso, la poule."),
      Q("Ton ami te demande ce que fait ton oncle au village. Il élève des cochons.",
        ['Abokolaka bangulu.', 'Alyaka bangulu.', 'Atekaka bantaba.'],
        "Kobokola : élever. Les autres disent qu'il mange des cochons, ou qu'il vend des chèvres."),
      Q("Les bêtes crient depuis le matin. Ta grand-mère se demande pourquoi.",
        ['Bazali na nzala.', 'Bazali kolala.', 'Bazali na mposa ya kolala.'],
        "« Bazali na nzala » : elles ont faim. Une bête qui dort ne crie pas !"),
    ],
    plusLoin: [
      M('ebenga', 'pigeon, colombe'),
      M('nsimbiliki', 'aulacode (le « rat de Gambie » qu’on mange)'),
      M('mpate', 'mouton, brebis'),
      M('liseke', 'corne'),
      M('losala', 'plume'),
    ],
  },

  'u13-l2': {
    scene: Sc('champ', 'midi', 'fleuve', [
      Pe('Bolumbu', 'ado', 'f', 'pagne', 'ebene', 'nattes', 'montre', 'droite', null, 'Keba, nyoka!'),
      Pe('Josué', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'court', 'gauche', null, 'Nazali kobanga nyoka!'),
    ], ['serpent', 'arbre', 'singe'],
    "Midi, à la lisière de la forêt, derrière les champs de manioc du village. Bolumbu emmène son cousin de la ville voir les singes, quand quelque chose glisse dans les herbes juste devant eux.",
    [
      R('Bolumbu', 'Keba, nyoka!', 'Attention, un serpent !'),
      R('Josué', 'Nazali kobanga nyoka!', "J'ai peur des serpents !"),
      R('Bolumbu', 'Akei. Tala, nkema azali kuna!', "Il est parti. Regarde, il y a un singe là-bas !"),
      R('Josué', 'Banyama mingi bazali na zamba!', "Il y a beaucoup d'animaux dans la forêt !"),
    ]),
    phrases: [
      P('Ndeke azali koyemba.', "L'oiseau chante."),
      P('Namoni nkoi te.', "Je n'ai pas vu de léopard."),
      P('Nzoku azali nyama monene.', "L'éléphant est un gros animal."),
      P('Nkema azali likolo.', 'Le singe est là-haut.'),
    ],
    situations: [
      Q("Ton petit frère va poser le pied à côté d'un serpent dans l'herbe. Tu le préviens.",
        ['Keba, nyoka!', 'Tala, ndeke!', 'Yaka, nkema!'],
        "Keba : attention. Ce n'est pas le moment de lui montrer un oiseau."),
      Q("Au bord du fleuve, ton cousin veut se baigner. Tu as vu un crocodile hier à cet endroit.",
        ['Ngando azali na mai!', 'Mbisi ezali na mai!', 'Mabata ezali na mai!'],
        "Ngando : le crocodile. Des poissons ou des canards ne l'empêcheraient pas de se baigner."),
      Q("Ta petite sœur demande quel animal est le « roi de la forêt » dans les histoires.",
        ['Nkosi.', 'Ngulu.', 'Libata.'],
        "Nkosi : le lion. Un cochon ou un canard, ce serait un drôle de roi."),
      Q("Ton ami te demande si tu as vu un léopard pendant ta promenade. Tu n'en as pas vu.",
        ['Namoni nkoi te.', 'Namoni nkoi.', 'Nkoi amoni ngai.'],
        "Te à la fin : je n'ai pas vu. « Nkoi amoni ngai », c'est le léopard qui t'a vu !"),
    ],
    plusLoin: [
      M('ngubu', 'hippopotame'),
      M('ngembo', 'chauve-souris'),
      M('mokomboso', 'chimpanzé'),
      M('mondonga', 'okapi'),
      M('nguma', 'python, boa'),
      M('mpakasa', 'buffle'),
    ],
  },

  'u13-l3': {
    scene: Sc('chambre', 'nuit', 'aucun', [
      Pe('Josué', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'allonge', 'droite', null, 'Bangungi bazali mingi!'),
      Pe('Bolumbu', 'ado', 'f', 'pagne', 'ebene', 'nattes', 'parle', 'gauche', 'moustiquaire', 'Kobanga te.'),
    ], ['lit', 'moustique', 'lampe'],
    "La nuit, dans la case. Les moustiques du fleuve tournent autour de la lampe, et Josué, qui n'a pas l'habitude, ne trouve pas le sommeil.",
    [
      R('Josué', 'Bolumbu, bangungi bazali mingi!', 'Bolumbu, il y a plein de moustiques !'),
      R('Bolumbu', 'Ngungi moko te, bangungi nkama!', 'Pas un moustique : des centaines !'),
      R('Josué', 'Mpe mpuku azali na nse ya mbeto!', 'Et il y a un rat sous le lit !'),
      R('Bolumbu', 'Kobanga te. Kanga ekuke malamu!', "N'aie pas peur. Ferme bien la porte !"),
    ]),
    phrases: [],
    situations: [
      Q("Au marché, une vendeuse te demande combien de canards tu veux. Tu en veux deux.",
        ['Mabata mibale.', 'Libata mibale.', 'Mibale mabata.'],
        "Au pluriel, libata devient mabata, et le nombre vient après le nom."),
      Q("Ta grand-mère voit des mouches sur le poisson. Elle te demande de le couvrir. Que dit-elle ?",
        ['Banzinzi bazali likolo ya mbisi.', 'Banzoi bazali likolo ya mbisi.', 'Bangungi bazali likolo ya mbisi.'],
        "Nzinzi : la mouche. Nzoi, c'est l'abeille, et ngungi, le moustique."),
      Q("Tu racontes que le chien de ton voisin a mordu un enfant.",
        ['Mbwa aswi mwana.', 'Mwana aswi mbwa.', 'Mbwa alei mwana.'],
        "Celui qui mord d'abord, celui qui est mordu ensuite. Et kolya, c'est manger !"),
      Q("Ton petit frère compte les chèvres de la parcelle : il y en a trois.",
        ['Bantaba misato.', 'Ntaba moko.', 'Misato bantaba.'],
        "Ba- pour le pluriel, et le nombre après le nom : bantaba misato."),
    ],
  },

  'u13-l4': {
    scene: Sc('parcelle', 'nuit', 'fleuve', [
      Pe('Josué', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'ecoute', 'droite', null, 'Koko, obomi ye?'),
      Pe('Koko Bokele', 'aine', 'm', 'chemise', 'ebene', 'gris', 'montre', 'gauche', 'lampe', 'Ee, nabomi ye.'),
    ], ['serpent', 'chien', 'poule'],
    "Dix heures du soir. Le chien aboie derrière la case, du côté du poulailler. Koko Bokele se lève, prend la lampe et sort dans la nuit ; Josué le regarde depuis la porte."),
    situations: [
      Q("Un moustique t'a piqué toute la nuit. Le matin, tu montres ton bras à ta mère.",
        ['Ngungi aswi ngai.', 'Mbwa aswi ngai.', 'Nyoka aswi ngai.'],
        "Koswa : mordre ou piquer. Pour un moustique, pas besoin d'aller à l'hôpital comme pour un serpent !"),
      Q("Ta mère te demande d'aller chercher des œufs chez la voisine.",
        ['Nakei koluka maki.', 'Nakei koluka mabata.', 'Nakei koluka bilamba.'],
        "Liki : l'œuf, au pluriel maki."),
      Q("Ton cousin raconte que son oncle a tué un serpent derrière la maison.",
        ['Noko abomi nyoka.', 'Nyoka aswi noko.', 'Noko asombi nyoka.'],
        "Koboma : tuer. « Nyoka aswi noko », c'est le serpent qui a mordu l'oncle, et « asombi nyoka », il l'aurait acheté !"),
      Q("Le chien remue fort la queue chaque fois qu'il voit ton père. Tu expliques qu'il l'aime.",
        ['Mbwa alingi ye.', 'Mbwa abangi ye.', 'Mbwa aswi ye.'],
        "Kolinga : aimer. « Abangi ye », il a peur de lui ; « aswi ye », il l'a mordu."),
    ],
  },
};
