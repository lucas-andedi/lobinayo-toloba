// Unité 2, version vivante : Grâce arrive de Mbandaka chez sa grand-mère, à Bandalungwa.
// La voisine, le kiosque de crédit, le portail du lycée, puis Dorcas en classe.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u02-l1': {
    scene: Sc('parcelle', 'soir', 'aucun', [
      Pe('Mama Pauline', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'parle', 'droite', null, 'Nkombo na yo nani?'),
      Pe('Grâce', 'ado', 'f', 'robe', 'cacao', 'nattes', 'debout', 'gauche', null, 'Nauti na Mbandaka.'),
      Pe('Koko Marthe', 'aine', 'f', 'pagne', 'ebene', 'gris', 'assis', 'gauche'),
    ], ['chaise', 'seau'],
    "Samedi, fin d'après-midi, à Bandal. Grâce vient d'arriver de Mbandaka après un long voyage. Dans la parcelle de sa grand-mère, Mama Pauline, la voisine, s'approche pour voir la nouvelle venue.",
    [
      R('Mama Pauline', 'Mbote! Nkombo na yo nani?', 'Bonjour ! Comment tu t’appelles ?'),
      R('Grâce', 'Nkombo na ngai Grâce.', 'Je m’appelle Grâce.'),
      R('Mama Pauline', 'Outi wapi?', 'Tu viens d’où ?'),
      R('Grâce', 'Nauti na Mbandaka.', 'Je viens de Mbandaka.'),
    ]),
    phrases: [
      P('Ofandi wapi?', 'Tu habites où ?', { v: ['Ovandi wapi?'], vfr: ['Où habites-tu ?'] }),
      P('Nafandi na Bandal.', "J'habite à Bandal.", { v: ['Navandi na Bandal.'] }),
      P('Tata na ngai auti na Kikwit.', 'Mon père est de Kikwit.', { vfr: ['Mon père vient de Kikwit.'] }),
    ],
    situations: [
      Q("Premier jour de classe : ta voisine de banc te sourit. Tu veux connaître son prénom.",
        ['Nkombo na yo nani?', 'Outi wapi?', 'Ofandi wapi?'],
        "« Nkombo na yo nani ? », mot à mot « ton nom, qui ? ». Les deux autres demandent d'où elle vient et où elle habite."),
      Q("Un monsieur te demande « Outi wapi ? ». Tu es né à Kikwit et tu viens d'arriver à Kinshasa.",
        ['Nauti na Kikwit.', 'Nafandi na Kikwit.', 'Nkombo na ngai Kikwit.'],
        "Il demande d'où tu viens : nauti na Kikwit. « Nafandi na Kikwit » dirait que tu y habites encore."),
      Q("Tu es né à Mbandaka, mais depuis trois ans tu vis à Matete. Ton cousin veut te rendre visite et demande où tu habites.",
        ['Nafandi na Matete.', 'Nauti na Mbandaka.', 'Nkombo na ngai Matete.'],
        "Pour l'adresse d'aujourd'hui, c'est kofanda : nafandi na Matete. « Nauti na Mbandaka » répondrait à « tu viens d'où ? »."),
    ],
    plusLoin: [
      M('engumba', 'ville, cité'),
      M('mokili', 'monde, terre'),
      M('ekolo', 'nation, peuple'),
      M('mopaya', 'étranger, invité'),
      M('ndoi', 'homonyme : celui qui porte le même nom que toi'),
    ],
  },

  'u02-l2': {
    scene: Sc('rue', 'matin', 'aucun', [
      Pe('Yaya Rachidi', 'adulte', 'm', 'tshirt', 'noisette', 'casquette', 'parle', 'droite', 'telephone', 'Olobaka lingala?'),
      Pe('Grâce', 'ado', 'f', 'robe', 'cacao', 'nattes', 'parle', 'gauche', null, 'Loba malembe, nabondeli yo.'),
    ], ['argent'],
    "Dimanche matin, Grâce va acheter du crédit au kiosque du coin. Yaya Rachidi, qui le tient, parle vite, très vite, et glisse du français dans chaque phrase.",
    [
      R('Yaya Rachidi', 'Mbote, leki! Sango nini?', 'Salut, petite sœur ! Quoi de neuf ?'),
      R('Grâce', 'Loba malembe, nabondeli yo.', "Parle lentement, s'il te plaît."),
      R('Yaya Rachidi', 'Olobaka lingala?', 'Tu parles lingala ?'),
      R('Grâce', 'Ee, nalobaka lingala ya Mbandaka!', 'Oui, je parle le lingala de Mbandaka !'),
    ]),
    phrases: [
      P('Olobaka lifalanse?', 'Tu parles français ?', { vfr: ['Est-ce que tu parles français ?'] }),
      P('Nayebi lingala malamu te.', 'Je ne connais pas bien le lingala.', { vfr: ['Je ne parle pas bien lingala.'] }),
      P('Koko alobaka lingala malamu.', 'Grand-mère parle bien lingala.', { vfr: ['Grand-père parle bien lingala.'] }),
    ],
    situations: [
      Q("Le chauffeur t'explique le chemin, mais il parle beaucoup trop vite pour toi.",
        ['Loba malembe, nabondeli yo.', 'Nayebi lingala malamu.', 'Nazali moyekoli.'],
        "« Loba malembe » : parle lentement. Le reste est juste, mais ne l'aide pas à ralentir."),
      Q("La fille qui vient de se présenter a parlé tout bas : tu n'as pas entendu son prénom.",
        ['Loba lisusu, nabondeli yo.', 'Nalobaka lingala moke.', 'Nayebi lifalanse malamu.'],
        "« Loba lisusu » : redis-le, répète. Avec nabondeli yo, c'est poli."),
      Q("Un visiteur te demande si tu parles lingala. Tu le parles, mais pas encore très bien.",
        ['Nalobaka lingala moke.', 'Nalobaka lingala malamu mingi.', 'Nayebi lifalanse malamu.'],
        "« Moke », un peu : nalobaka lingala moke. « Malamu mingi » serait trop dire."),
      Q("Le professeur te demande le nom d'une ville que tu n'as jamais entendu.",
        ['Nayebi te.', 'Nayebi malamu.', 'Nalobaka lingala.'],
        "« Nayebi te » : je ne sais pas. Dire « nayebi malamu », je sais bien, ce serait bluffer."),
    ],
    plusLoin: [
      M('lokota', 'langue, langage'),
      M('kiswahili', 'swahili (la langue)'),
      M('kikongo', 'kikongo (la langue)'),
      M('kolimbola', 'expliquer, traduire'),
      M('koyanola', 'répondre'),
    ],
  },

  'u02-l3': {
    scene: Sc('cour-ecole', 'matin', 'aucun', [
      Pe('Le surveillant', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'parle', 'droite', null, 'Mbote, mama. Oyo nani?'),
      Pe('Koko Marthe', 'aine', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'gauche', null, 'Biso tofandi awa, na Bandal.'),
      Pe('Grâce', 'ado', 'f', 'uniforme', 'cacao', 'nattes', 'debout', 'gauche', 'cartable'),
    ], ['ecole'],
    "Lundi, sept heures, devant le portail d'un lycée de Bandalungwa. Koko Marthe accompagne Grâce pour son premier jour, et le surveillant arrête tout le monde à l'entrée.",
    [
      R('Le surveillant', 'Mbote, mama. Oyo nani?', 'Bonjour, maman. Qui est-ce ?'),
      R('Koko Marthe', 'Ye azali moyekoli. Auti na Mbandaka.', 'C’est une élève. Elle vient de Mbandaka.'),
      R('Le surveillant', 'Bino bofandi wapi?', 'Vous habitez où ?'),
      R('Koko Marthe', 'Biso tofandi awa, na Bandal.', 'Nous habitons ici, à Bandal.'),
    ]),
    phrases: [
      P('Ye auti na Mbandaka.', 'Elle vient de Mbandaka.', { vfr: ['Il vient de Mbandaka.'] }),
      P('Bino bofandi wapi?', 'Vous habitez où ?', { vfr: ['Où habitez-vous ?'] }),
      P('Moninga na ngai afandi awa.', 'Mon ami habite ici.', { vfr: ['Mon amie habite ici.'] }),
    ],
    situations: [
      Q("Le surveillant demande à toi et à ta cousine où vous habitez. Tu réponds pour vous deux : à Bandal.",
        ['Biso tofandi na Bandal.', 'Bango bafandi na Bandal.', 'Ngai nafandi na Bandal.'],
        "Vous deux, c'est biso, avec le préfixe to- : tofandi. Bango parlerait d'autres gens, ngai de toi tout seul."),
      Q("Tu présentes à ton oncle deux camarades qui viennent de Kikwit.",
        ['Bango bauti na Kikwit.', 'Biso touti na Kikwit.', 'Ye auti na Kikwit.'],
        "Eux deux : bango, et le verbe prend ba- : bauti. Ye ne vaut que pour une seule personne."),
      Q("Ta grande sœur arrive avec une fille que tu n'as jamais vue. Tu lui demandes tout bas qui c'est.",
        ['Oyo nani?', 'Biso tozali awa.', 'Ye azali moninga na ngai.'],
        "« Oyo nani ? » : qui est-ce ? « Ye azali moninga na ngai », c'est ce que ta sœur pourra te répondre."),
    ],
  },

  'u02-l4': {
    scene: Sc('salle-de-classe', 'matin', 'aucun', [
      Pe('Dorcas', 'ado', 'f', 'uniforme', 'ebene', 'tresses', 'salue', 'droite', null, 'Ozali moyekoli ya sika?'),
      Pe('Grâce', 'ado', 'f', 'uniforme', 'cacao', 'nattes', 'assis', 'gauche', null, 'Nauti na Mbandaka.'),
    ], ['tableau-noir', 'cahier'],
    "Le même matin, dans une salle de classe de Bandalungwa. Grâce s'est assise seule au dernier banc ; avant l'arrivée du professeur, Dorcas traverse la salle et vient vers elle."),
    situations: [
      Q("Un camarade t'apprend qu'il habite dans ta rue. Tu es content.",
        ['Kitoko!', 'Ezali kaka bongo.', 'Nayebi te.'],
        "Tout seul, « Kitoko ! » veut dire : super ! « Ezali kaka bongo », c'est comme ça, sonnerait comme un haussement d'épaules."),
      Q("Ton camarade dit « Nafandi na Bandal ». Toi aussi, tu habites à Bandal.",
        ['Ngai mpe!', 'Ngai te.', 'Ezali kaka bongo.'],
        "« Ngai mpe » : moi aussi. « Ngai te » voudrait dire : pas moi."),
      Q("Ta tante veut savoir où tu loges pendant ton séjour à Kinshasa. Tu loges chez ta grand-mère.",
        ['Nafandi epai ya koko na ngai.', 'Nauti na Mbandaka.', 'Nazali moyekoli ya sika.'],
        "Chez une personne : epai ya. Les deux autres phrases sont justes, mais elles répondent à d'autres questions."),
      Q("Ta nouvelle amie s'étonne que les Kinois mélangent tout le temps lingala et français. Tu souris : c'est comme ça.",
        ['Ezali kaka bongo.', 'Kitoko!', 'Ngai mpe.'],
        "« Ezali kaka bongo » : c'est comme ça, c'est tout."),
    ],
  },
};
