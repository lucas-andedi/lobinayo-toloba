// Unité 24, version vivante : Elikya et son oncle, Noko Bofeko, menuisier à Mbandaka.
// L'atelier et la forge, les paniers de Koko Mpia, le marché des artisans, puis la chaise cassée.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u24-l1': {
    scene: Sc('parcelle', 'matin', 'fleuve', [
      Pe('Noko Bofeko', 'adulte', 'm', 'tshirt', 'ebene', 'courts', 'parle', 'droite', null, 'Elikya, pesa ngai malato.'),
      Pe('Elikya', 'ado', 'f', 'robe', 'cannelle', 'nattes', 'parle', 'gauche', null, 'Ozali kosala nini?'),
    ], ['chaise', 'table', 'arbre'],
    "Neuf heures du matin, à Mbandaka. Sous l'auvent de son atelier, au bord de l'avenue, Noko Bofeko assemble une chaise. Elikya, sa nièce, passe ses vacances chez lui et lui sert d'apprentie.",
    [
      R('Noko Bofeko', 'Elikya, pesa ngai malato.', 'Elikya, passe-moi le marteau.'),
      R('Elikya', 'Malato oyo, noko. Ozali kosala nini?', 'Voilà le marteau, tonton. Tu fabriques quoi ?'),
      R('Noko Bofeko', 'Nazali kosala kiti na mabaya.', 'Je fais une chaise en bois.'),
    ]),
    situations: [
      Q("Ton oncle tient la planche d'une main et tend l'autre vers toi : il lui manque les clous. Tu les lui donnes.",
        ['Minsete oyo, noko.', 'Malato oyo, noko.', 'Mopanga oyo, noko.'],
        "Minsete : les clous. Le marteau, il l'a déjà ; la machette ne lui servirait à rien."),
      Q("Un client demande à ton oncle quel est son métier. Il fabrique des chaises et des tables.",
        ['Nazali mokabinda.', 'Nazali motuli.', 'Nazali mosoni.'],
        "Mokabinda : le menuisier. Motuli forge le fer, mosoni coud les habits."),
      Q("Au marché, tu vois un homme taper sur un fer rouge pour en faire une houe. Ton petit frère demande qui c'est.",
        ['Ye azali motuli.', 'Ye azali mokabinda.', 'Ye azali moloni.'],
        "Motuli : le forgeron. Le cultivateur se servira de la houe, mais ce n'est pas lui qui la forge."),
    ],
    plusLoin: [
      M('mosumane', 'la scie'),
      M('etuleli', "l'enclume, la forge"),
      M('ebetele', 'le marteau (autre mot)'),
      M('mopendi', "le manche d'un outil"),
    ],
  },

  'u24-l2': {
    scene: Sc('parcelle', 'midi', 'fleuve', [
      Pe('Elikya', 'ado', 'f', 'robe', 'cannelle', 'nattes', 'parle', 'droite', null, 'Koko, ozali kotonga nini?'),
      Pe('Koko Mpia', 'aine', 'f', 'pagne', 'ebene', 'foulard', 'assis', 'gauche', null, 'Nazali kotonga kitunga.'),
    ], ['bassine', 'mortier', 'palmier'],
    "Midi, dans la cour de la grand-mère, Koko Mpia. Assise sur une natte à l'ombre, elle tresse un panier avec de longues lianes qu'elle a fait tremper dans une bassine d'eau.",
    [
      R('Elikya', 'Koko, ozali kotonga nini?', "Grand-mère, qu'est-ce que tu tresses ?"),
      R('Koko Mpia', 'Nazali kotonga kitunga na kekele.', 'Je tresse un panier en liane.'),
      R('Elikya', 'Kitunga yango ezali kitoko mpenza!', 'Ce panier est vraiment beau !'),
    ]),
    situations: [
      Q("Ta grand-mère cherche de quoi porter le manioc au champ. Tu lui proposes le tien.",
        ['Kamata kitunga na ngai.', 'Kamata mbeki na ngai.', 'Kamata litoko na ngai.'],
        "Kitunga : le panier. On ne transporte pas le manioc dans un pot ni dans une natte."),
      Q("Le bouton de ta chemise est tombé. Tu demandes à ta mère de quoi le recoudre.",
        ['Pesa ngai ntonga na nsinga.', 'Pesa ngai malato na minsete.', 'Pesa ngai mbeki na mai.'],
        "Ntonga et nsinga : l'aiguille et le fil. Avec un marteau et des clous, adieu la chemise !"),
      Q("Une visiteuse va s'asseoir par terre dans la cour. Tu lui apportes une natte.",
        ['Fanda na litoko.', 'Fanda na mbeki.', 'Fanda na kitunga.'],
        "Litoko : la natte. On ne s'assoit ni sur un pot ni dans un panier."),
    ],
    plusLoin: [
      M('busi', 'le fil à coudre'),
      M('sizo', 'les ciseaux'),
      M('nzungu ya mabele', 'la marmite en terre'),
      M('mosali mbeki', 'le potier, la potière'),
    ],
  },

  'u24-l3': {
    scene: Sc('marche', 'matin', 'fleuve', [
      Pe('La cliente', 'adulte', 'f', 'pagne', 'brun', 'chignon', 'montre', 'droite', null, 'Nani atongaki kitunga oyo?'),
      Pe('Koko Mpia', 'aine', 'f', 'pagne', 'ebene', 'foulard', 'rit', 'gauche', null, 'Ngai! Nazali motongi bitunga.'),
      Pe('Elikya', 'ado', 'f', 'robe', 'cannelle', 'nattes', 'debout', 'gauche', null, null),
    ], ['marche', 'argent'],
    "Samedi matin, au grand marché de Mbandaka. Koko Mpia a étalé ses paniers à côté de la vendeuse de pots et du forgeron. Une cliente soulève le plus grand des paniers et le retourne pour regarder le tressage.",
    [
      R('La cliente', 'Nani atongaki kitunga oyo?', 'Qui a tressé ce panier ?'),
      R('Koko Mpia', 'Ngai! Nazali motongi bitunga.', "Moi ! C'est moi qui tresse les paniers."),
      R('Elikya', 'Koko asalaka mosala ya maboko.', 'Grand-mère est artisane.'),
    ]),
    situations: [
      Q("On te demande le métier de ta tante, qui vend du poisson au marché.",
        ['Azali moteki ya mbisi.', 'Azali mobomi mbisi.', 'Azali mosombi ya mbisi.'],
        "Moteki : celle qui vend. Le mobomi mbisi pêche le poisson, le mosombi l'achète."),
      Q("Ton camarade explique que son père construit des maisons.",
        ['Tata na ye azali motongi.', 'Tata na ye azali moyibi.', 'Tata na ye azali mosoni.'],
        "Motongi : celui qui bâtit. Moyibi, c'est un voleur : attention à ce que tu dis !"),
      Q("Le maître demande ce que tu aimes faire. Tu aimes fabriquer des choses de tes mains.",
        ['Nalingi mosala ya maboko.', 'Nalingi mosala ya biro.', 'Nalingi kolala.'],
        "Mosala ya maboko : le travail des mains, l'artisanat."),
    ],
  },

  'u24-l4': {
    scene: Sc('parcelle', 'soir', 'fleuve', [
      Pe('Elikya', 'ado', 'f', 'robe', 'cannelle', 'nattes', 'porte', 'droite', 'chaise', 'Noko, kiti ya mama ebukani!'),
      Pe('Noko Bofeko', 'adulte', 'm', 'tshirt', 'ebene', 'courts', 'rit', 'gauche', null, 'Ekobukana lisusu te.'),
    ], ['table', 'lampe'],
    "Cinq heures du soir, devant l'atelier. Le soleil descend sur le fleuve ; Noko Bofeko range ses outils quand Elikya arrive, une chaise cassée dans les bras."),
    situations: [
      Q("Ta chaise en plastique vient de craquer sous toi. Tu préviens ta mère.",
        ['Kiti ebukani!', 'Kiti ezali sika!', 'Kiti ebungi!'],
        "Kobukana : se casser. Ebungi voudrait dire qu'elle a disparu."),
      Q("Tu demandes au menuisier s'il pourra réparer ta table.",
        ['Okokoka kobongisa mesa na ngai?', 'Okokoka kosomba mesa na ngai?', 'Okokoka koteka mesa na ngai?'],
        "Kobongisa : arranger, réparer. Tu ne veux ni qu'il l'achète ni qu'il la vende."),
      Q("Le menuisier a fini la réparation. Tu demandes combien tu lui dois.",
        ['Nafuta boni?', 'Nasomba boni?', 'Ozali boni?'],
        "Kofuta : payer. « Ozali boni ? » demande comment il va."),
    ],
  },
};
