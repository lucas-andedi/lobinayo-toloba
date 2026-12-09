// Unité 3, version vivante : la famille de Bienvenu, à Ngiri-Ngiri.
// Glody découvre la famille, le mariage de Yaya Nadège, le soir de la fête, puis les photos.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u03-l1': {
    scene: Sc('parcelle', 'midi', 'aucun', [
      Pe('Glody', 'ado', 'm', 'tshirt', 'ebene', 'ras', 'parle', 'droite', null, 'Ozali na bandeko?'),
      Pe('Bienvenu', 'ado', 'm', 'tshirt', 'brun', 'courts', 'montre', 'gauche', null, 'Baboti na ngai bazali awa.'),
      Pe('Mama Claudine', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'assis', 'gauche'),
      Pe('Tata Léon', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'assis', 'gauche'),
    ], ['chaise'],
    "Dimanche après-midi à Ngiri-Ngiri. Glody vient pour la première fois chez son ami Bienvenu ; les parents de Bienvenu sont assis dans la cour, à l'ombre du manguier.",
    [
      R('Glody', 'Ozali na bandeko?', 'Tu as des frères et sœurs ?'),
      R('Bienvenu', 'Ee, nazali na yaya na leki ya mwasi.', "Oui, j'ai une grande sœur et une petite sœur."),
      R('Glody', 'Baboti na yo bazali awa?', 'Tes parents sont là ?'),
      R('Bienvenu', 'Ee, baboti na ngai bazali awa.', 'Oui, mes parents sont là.'),
    ]),
    phrases: [
      P('Libota na ngai ezali awa.', 'Ma famille est ici.'),
      P('Ndeko na ngai ya mobali afandi na Kikwit.', 'Mon frère habite à Kikwit.'),
      P('Bilenge bazali awa.', 'Les jeunes sont là.', { vfr: ['Les jeunes sont ici.'] }),
    ],
    situations: [
      Q("Ton oncle présente sa femme à un voisin qu'il croise devant la parcelle. Que dit-il ?",
        ['Ye azali mwasi na ngai.', 'Ye azali mobali na ngai.', 'Ye azali ndeko na ngai.'],
        "Sa femme : mwasi na ngai. Mobali na ngai, ce serait « mon mari », et ndeko na ngai « ma sœur » ou « ma cousine »."),
      Q("Une dame du quartier te demande où vivent tes parents. Ils sont restés à Kikwit.",
        ['Baboti na ngai bafandi na Kikwit.', 'Bana na ngai bafandi na Kikwit.', 'Nauti na Kikwit.'],
        "Tes parents : baboti na ngai. « Bana na ngai », ce sont tes enfants, et « nauti na Kikwit » parle de toi."),
      Q("Ton camarade te montre un garçon d'une vingtaine d'années qui joue au foot. C'est son frère. Comment te le présente-t-il ?",
        ['Elenge mobali oyo azali ndeko na ngai.', 'Elenge mwasi oyo azali ndeko na ngai.', 'Mwana oyo azali mwana na ngai.'],
        "Un jeune homme : elenge mobali. Elenge mwasi, c'est une jeune fille, et « mwana na ngai » serait son enfant."),
    ],
    plusLoin: [
      M('nkulutu', 'aîné, aînée'),
      M('mobange', 'vieillard, personne âgée'),
      M('etike', 'orphelin, orpheline'),
      M('bankoko', 'les ancêtres'),
      M('mwana mobali', 'fils, garçon'),
    ],
  },

  'u03-l2': {
    scene: Sc('eglise', 'midi', 'aucun', [
      Pe('Mama Solange', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'parle', 'droite', null, 'Bienvenu, yaya na yo abali!'),
      Pe('Bienvenu', 'ado', 'm', 'costume', 'brun', 'courts', 'rit', 'gauche', null, 'Libala ezali kitoko.'),
      Pe('Noko Didier', 'adulte', 'm', 'costume', 'cacao', 'ras', 'montre', 'gauche', null, 'Bana mapasa, bozali wapi?'),
    ], ['fleur', 'voiture'],
    "Samedi, devant une église de Ngiri-Ngiri. Yaya Nadège, la grande sœur de Bienvenu, vient de se marier ; toute la famille est sur les marches, et Noko Didier cherche ses jumeaux dans la foule.",
    [
      R('Mama Solange', 'Bienvenu, yaya na yo abali!', 'Bienvenu, ta grande sœur est mariée !'),
      R('Bienvenu', 'Ee, mama! Libala ezali kitoko.', 'Oui, maman ! Le mariage est beau.'),
      R('Noko Didier', 'Bana mapasa, bozali wapi?', 'Les jumeaux, vous êtes où ?'),
    ]),
    phrases: [
      P('Mama leki na ngai abali.', 'Ma tante est mariée.'),
      P('Libala ezali kitoko.', 'Le mariage est beau.', { vfr: ["C'est un beau mariage."] }),
      P('Noko azali na bana mapasa.', "L'oncle a des jumeaux.", { vfr: ['Mon oncle a des jumeaux.'] }),
    ],
    situations: [
      Q("Ta mère te présente sa petite sœur, que tu n'avais jamais vue. Tu la salues.",
        ['Mbote, mama leki.', 'Mbote, tata leki.', 'Mbote, mama bokilo.'],
        "La sœur cadette de ta mère, c'est mama leki (beaucoup disent aussi « tantine »). Tata leki est un homme, et mama bokilo une belle-mère."),
      Q("Ta cousine t'annonce qu'elle se marie samedi. Tu n'en reviens pas.",
        ['Ezali ya solo?', 'Libala ezali kitoko.', 'Bazali bana mapasa.'],
        "« Ezali ya solo ? » : c'est vrai ? Pour dire que le mariage était beau, il faudra attendre samedi."),
      Q("Ton ami te montre deux bébés qui se ressemblent comme deux gouttes d'eau.",
        ['Bazali bana mapasa?', 'Bazali babokilo?', 'Bazali banoko?'],
        "Bana mapasa : des jumeaux. Babokilo, ce sont des beaux-parents, et banoko des oncles : pas vraiment des bébés."),
    ],
    plusLoin: [
      M('tata mwasi', 'tante paternelle (la sœur de ton père)'),
      M('mama nkulutu', 'tante (la sœur aînée de ta mère)'),
      M('mwana noko', 'neveu, nièce'),
      M('mozenge', 'veuf, veuve'),
    ],
  },

  'u03-l3': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Mama Claudine', 'adulte', 'f', 'pagne', 'cacao', 'chignon', 'assis', 'droite', null, 'Nalingi libota na ngai!'),
      Pe('Bienvenu', 'ado', 'm', 'chemise', 'brun', 'courts', 'parle', 'gauche', null, 'Yaya azali na ndako na ye.'),
    ], ['chaise', 'television', 'lampe'],
    "Le soir du mariage, dans le salon. Les invités sont partis, Mama Claudine s'est enfin assise ; elle fait le compte de ses enfants des yeux.",
    [
      R('Mama Claudine', 'Bana na ngai nyonso bazali awa?', 'Tous mes enfants sont là ?'),
      R('Bienvenu', 'Te, mama. Yaya azali na ndako na ye.', 'Non, maman. Yaya est chez elle maintenant.'),
      R('Mama Claudine', 'Malamu. Nalingi libota na ngai!', "C'est bien. J'aime ma famille !"),
    ]),
    phrases: [
      P('Bana na ngai nyonso bazali awa.', 'Tous mes enfants sont ici.'),
      P('Yaya azali na ndako na ye.', 'Ma grande sœur est chez elle.', { vfr: ['Mon grand frère est chez lui.'] }),
      P('Ndako na bango ezali kuna.', 'Leur maison est là-bas.'),
    ],
    situations: [
      Q("Tu fais visiter ta parcelle à un ami et tu lui montres la maison de ta famille.",
        ['Oyo ezali ndako na biso.', 'Oyo ezali ndako na bino.', 'Oyo ezali ndako na bango.'],
        "Ta famille et toi, c'est biso : ndako na biso, notre maison. Na bino, ce serait la sienne ; na bango, celle des autres."),
      Q("Ta tante demande où est ton père. Il est au fond de la cour, près du portail.",
        ['Tata na ngai azali kuna.', 'Tata na yo azali kuna.', 'Tata na ngai azali awa.'],
        "Ton père : tata na ngai. Et il n'est pas à côté de toi : kuna, là-bas."),
      Q("Ta petite sœur te demande si tu aimes bien sa nouvelle amie. Oui, beaucoup.",
        ['Ee, nalingi ye.', 'Ee, nalingi yo.', 'Te, nalingi ye te.'],
        "Ye, c'est elle : nalingi ye. « Nalingi yo », je t'aime, s'adresserait à ta sœur elle-même."),
    ],
  },

  'u03-l4': {
    scene: Sc('salon', 'midi', 'aucun', [
      Pe('Bienvenu', 'ado', 'm', 'tshirt', 'brun', 'courts', 'montre', 'droite', 'telephone', 'Ee, ye wana.'),
      Pe('Glody', 'ado', 'm', 'tshirt', 'ebene', 'ras', 'rit', 'gauche', null, 'Libota na bino ezali monene!'),
    ], ['chaise', 'television'],
    "Une semaine après le mariage, Glody repasse chez Bienvenu. Bienvenu a emprunté le téléphone de sa mère pour lui montrer les photos de la fête."),
    situations: [
      Q("Tu as trouvé une vieille photo de ton grand-père. Tu veux que ton cousin la regarde.",
        ['Tala!', 'Ye wana.', 'Nani wana?'],
        "« Tala ! » : regarde ! « Ye wana », c'est lui, viendra quand ton cousin demandera qui c'est."),
      Q("Quelqu'un s'annonce au portail, mais tu ne vois pas qui c'est.",
        ['Nani wana?', 'Ye wana.', 'Tala foto.'],
        "« Nani wana ? » : qui est là ? C'est la réponse au « Kokoko ! » de celui qui arrive."),
      Q("Ton ami te montre une très grande maison à étage.",
        ['Ndako oyo ezali monene!', 'Ndako oyo ezali moke!', 'Libota na bino ezali monene!'],
        "Monene : grand. Moke dirait le contraire, et c'est la maison qui est grande, pas la famille."),
      Q("Ta camarade te dit qu'elle a eu 90 % à l'interrogation. Tu as du mal à la croire.",
        ['Ya solo?', 'Ye wana.', 'Tala!'],
        "« Ya solo ? » : c'est vrai ? vraiment ?"),
    ],
  },
};
