// Unité 7, version vivante : Exaucé, quinze ans, à Kintambo.
// La première dent de sa petite sœur, une chute au foot, la fièvre du dimanche soir, puis le centre de santé.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u07-l1': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Exaucé', 'ado', 'm', 'tshirt', 'cacao', 'courts', 'porte', 'droite', 'bebe', 'Mwana azali na lino moko!'),
      Pe('Mama Rachel', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'assis', 'gauche', null, 'Ya solo?'),
    ], ['television', 'chaise'],
    "Un soir à Kintambo, dans le salon. Exaucé fait rire sa petite sœur de huit mois, et voit tout à coup quelque chose de blanc briller dans sa bouche.",
    [
      R('Exaucé', 'Mama, tala! Mwana azali na lino moko!', 'Maman, regarde ! Le bébé a une dent !'),
      R('Mama Rachel', 'Ya solo?', 'C’est vrai ?'),
      R('Exaucé', 'Ee, tala monoko na ye!', 'Oui, regarde sa bouche !'),
    ]),
    phrases: [
      P('Elongi na ye ezali kitoko.', 'Elle a un joli visage.', { vfr: ['Son visage est beau.', 'Il a un joli visage.'] }),
      P('Mwana azali na miso minene.', "L'enfant a de grands yeux.", { vfr: ['Le bébé a de grands yeux.'] }),
      P('Zolo na ngai ezali moke.', "J'ai un petit nez.", { vfr: ['Mon nez est petit.'] }),
      P('Tala matoyi na ye!', 'Regarde ses oreilles !'),
    ],
    situations: [
      Q("Ton petit frère rentre du foot, le visage couvert de poussière rouge.",
        ['Sukola elongi na yo.', 'Tala zolo na ye!', 'Nazali na matoyi mibale.'],
        "« Sukola elongi na yo » : lave-toi le visage. Le reste est juste, mais ne le décrasse pas."),
      Q("Ta petite sœur de deux ans montre toutes ses dents en riant. Tu veux que maman voie.",
        ['Mama, tala mino na ye!', 'Mama, tala miso na ye!', 'Mama, sukola elongi na ye!'],
        "Les dents : mino, pluriel de lino. Miso, ce sont les yeux."),
      Q("Tu apprends le corps à ton petit cousin. Tu touches tes deux oreilles.",
        ['Nazali na matoyi mibale.', 'Nazali na miso mibale.', 'Nazali na lino moko.'],
        "Litoyi, une oreille ; matoyi, les oreilles. Miso, ce sont les yeux."),
    ],
    plusLoin: [
      M('lolemo', 'langue (dans la bouche)'),
      M('litama', 'joue'),
      M('lobebu', 'lèvre'),
      M('mbanga', 'mâchoire'),
      M('mandefu', 'barbe'),
      M('lokiki', 'sourcil'),
    ],
  },

  'u07-l2': {
    scene: Sc('terrain-foot', 'matin', 'fleuve', [
      Pe('Exaucé', 'ado', 'm', 'sport', 'cacao', 'courts', 'allonge', 'droite', null, 'Lokolo na ngai!'),
      Pe('Héritier', 'ado', 'm', 'sport', 'ebene', 'ras', 'serre-main', 'gauche', null, 'Pesa ngai loboko.'),
    ], ['ballon'],
    "Samedi matin, sur le terrain de terre près du fleuve. Exaucé tente un retourné, retombe lourdement sur le dos, et Héritier accourt.",
    [
      R('Héritier', 'Exaucé! Pesa ngai loboko.', 'Exaucé ! Donne-moi la main.'),
      R('Exaucé', 'Lokolo na ngai! Mokongo mpe!', 'Mon pied ! Et mon dos aussi !'),
      R('Héritier', 'Nzoto na yo ezali malamu?', 'Ça va, tu tiens debout ?'),
      R('Exaucé', 'Ee, nazali malamu.', 'Oui, ça va.'),
    ]),
    phrases: [
      P('Lokolo na ngai ezali malamu te.', "Mon pied ne va pas bien.", { vfr: ["J'ai mal au pied."] }),
      P('Sukola makolo na yo.', 'Lave-toi les pieds.'),
      P('Azali na motema malamu.', 'Il a bon cœur.', { vfr: ['Elle a bon cœur.'] }),
    ],
    situations: [
      Q("Avant le repas, ta mère dit à ton petit frère de se laver les mains.",
        ['Sukola maboko na yo.', 'Sukola makolo na yo.', 'Pesa ngai loboko.'],
        "Les mains : maboko. Makolo, ce sont les pieds : utile aussi, mais pas avant de manger."),
      Q("Ton camarade est tombé. Tu lui tends la main pour qu'il se relève.",
        ['Pesa ngai loboko.', 'Tala suki na ye!', 'Sukola maboko.'],
        "« Pesa ngai loboko » : donne-moi la main."),
      Q("La voisine aide tout le monde dans la parcelle. Tu dis d'elle qu'elle a bon cœur.",
        ['Azali na motema malamu.', 'Azali na motema mabe.', 'Azali na misapi zomi.'],
        "Motema malamu : un bon cœur. Motema mabe, c'est le contraire, et les dix doigts, tout le monde les a."),
    ],
    plusLoin: [
      M('lipeka', 'épaule'),
      M('libolongo', 'genou'),
      M('loposo', 'peau'),
      M('makila', 'sang'),
      M('mokuwa', 'os'),
      M('ntolo', 'poitrine'),
      M('linzaka', 'ongle'),
    ],
  },

  'u07-l3': {
    scene: Sc('chambre', 'soir', 'aucun', [
      Pe('Mama Rachel', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'parle', 'droite', null, 'Exaucé, ozali kobela?'),
      Pe('Exaucé', 'ado', 'm', 'tshirt', 'cacao', 'courts', 'allonge', 'gauche', null, 'Moto ezali kosala ngai mpasi.'),
    ], ['lit', 'moustiquaire', 'lampe'],
    "Dimanche soir, Exaucé, qui riait encore sur le terrain la veille, grelotte sous deux pagnes. Mama Rachel pose la main sur son front : il est brûlant. Demain matin, ce sera le centre de santé.",
    [
      R('Mama Rachel', 'Exaucé, ozali kobela?', 'Exaucé, tu es malade ?'),
      R('Exaucé', 'Ee, mama. Moto ezali kosala ngai mpasi.', "Oui, maman. J'ai mal à la tête."),
      R('Mama Rachel', 'Mela nkisi oyo, mwana na ngai.', 'Prends ce médicament, mon enfant.'),
    ]),
    phrases: [
      P('Monganga azali awa te.', "Le docteur n'est pas là."),
      P('Lokolo ezali kosala ngai mpasi.', "J'ai mal au pied."),
      P('Mama azali kobela te.', "Maman n'est pas malade."),
    ],
    situations: [
      Q("Tu te tiens le ventre depuis le repas. Ta tante te demande ce qui ne va pas.",
        ['Libumu ezali kosala ngai mpasi.', 'Moto ezali kosala ngai mpasi.', 'Nazali na nzala.'],
        "Le ventre : libumu. Moto, c'est la tête, et « nazali na nzala » voudrait dire que tu as faim."),
      Q("Ton petit frère a de la fièvre. Tu préviens ta mère.",
        ['Leki azali kobela.', 'Leki azali kolala.', 'Leki azali kolya.'],
        "Kobela : être malade. Qu'il dorme ou qu'il mange n'inquiéterait personne."),
      Q("Tu racontes à ton ami ta visite chez le docteur, qui t'a donné des comprimés.",
        ['Monganga apesi ngai nkisi.', 'Monganga azali kobela.', 'Nalingi nkisi te.'],
        "Kopesa, donner : apesi ngai nkisi, il m'a donné un médicament."),
    ],
  },

  'u07-l4': {
    scene: Sc('centre-de-sante', 'matin', 'aucun', [
      Pe('Le docteur', 'adulte', 'm', 'blouse', 'ebene', 'courts', 'parle', 'droite', null, 'Ozali na nini?'),
      Pe('Exaucé', 'ado', 'm', 'tshirt', 'cacao', 'courts', 'assis', 'gauche', null, 'Nalali malamu te.'),
      Pe('Mama Rachel', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'ecoute', 'gauche'),
    ], ['hopital'],
    "Lundi matin, au centre de santé de Kintambo. Exaucé attend sur le banc avec sa mère depuis une heure ; enfin, le docteur l'appelle."),
    situations: [
      Q("Le docteur te demande ce que tu as. Tu tousses depuis trois jours.",
        ['Nazali kokosola.', 'Nazali kopema.', 'Nabiki.'],
        "Kokosola : tousser. « Nabiki », je suis guéri, tu le diras dans quelques jours."),
      Q("Ton ami était malade la semaine passée. Tu le croises dans la rue : il a l'air en forme. Tu lui demandes s'il est guéri.",
        ['Obiki?', 'Ozali kokosola?', 'Pema malamu.'],
        "« Obiki ? » : tu es guéri ? « Pema malamu », repose-toi bien, se dit à quelqu'un qui est encore malade."),
      Q("Ta grand-mère rentre épuisée du marché. Tu lui conseilles de se reposer.",
        ['Pema malamu, koko.', 'Mela nkisi, koko.', 'Okobika noki, koko.'],
        "Kopema : se reposer. Elle n'est pas malade, juste fatiguée : pas besoin de médicament."),
      Q("Tu quittes ton camarade alité. Tu lui souhaites de guérir vite.",
        ['Okobika noki!', 'Ezali palu.', 'Ozali kokosola?'],
        "« Okobika noki » : tu vas vite guérir. C'est ce qu'on dit en quittant un malade."),
    ],
  },
};
