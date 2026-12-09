// Unité 7, version 2. Le feuilleton : Mbuyi, 16 ans, à Mbuji-Mayi. Il fait
// réviser les parties du corps à sa petite sœur, se blesse au foot, se réveille
// fiévreux le lendemain, et finit au dispensaire du docteur Ilunga.
import { P, Pe, E, S, M } from './h.mjs';

export const images = {
  mutu: 'tete', disu: 'oeil', dici: 'oreille', diulu: 'nez', mukana: 'bouche', dinu: 'dent', cianza: 'main', diboko: 'bras',
  mukolo: 'jambe', dikasa: 'pied', difu: 'ventre', nyima: 'dos', munganga: 'medecin', lupitadi: 'hopital'
};

const mbuyi = (pose, regard, bulle = null, tenue = 'tshirt') => Pe('Mbuyi', 'ado', 'm', tenue, 'ebene', 'afro', pose, regard, null, bulle);

export default [
  // l1 : La tête et les mains
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        Pe('Mbelu', 'enfant', 'f', 'robe', 'ebene', 'nattes', 'montre', 'droite', 'livre', 'Ndi ne mesu abidi !'),
        mbuyi('assis', 'gauche', 'Bimpe ! Ne maci abidi.')
      ],
      objets: ['lampe', 'chaise'],
      recit: "Le soir, à Mbuji-Mayi, sous l'ampoule de la véranda. Mbuyi aide sa petite sœur Mbelu à réviser la leçon du jour, les parties du corps. Elle touche son visage en récitant.",
      echange: [
        E('Mbelu', 'Ndi ne mesu abidi !', "J'ai deux yeux !"),
        E('Mbuyi', 'Bimpe ! Ne maci abidi.', 'Bien ! Et deux oreilles.'),
        E('Mbelu', 'Diulu ne mukana !', 'Le nez et la bouche !')
      ]
    },
    situations: [
      S("Ta petite sœur lève ses mains et demande combien elle en a.", ['Udi ne bianza bibidi.', 'Udi ne mesu abidi.', 'Udi ne dinu dimue.'], 0, "bianza, les mains, et bibidi, deux, avec le bi- de bianza. Mesu, ce sont les yeux."),
      S("Ton petit cousin demande ce que tu montres du doigt sur ton visage : ton nez et ta bouche.", ['Diulu ne mukana.', 'Mutu ne maboko.', 'Disu ne dici.'], 0, "diulu, le nez ; mukana, la bouche. Disu et dici, ce sont l'œil et l'oreille."),
      S("La grand-mère s'émerveille : le bébé a percé sa première dent. Tu annonces la nouvelle à ton père.", ['Muana udi ne dinu dimue.', 'Ndi ne bianza bibidi.', 'Muana udi ne mesu abidi.'], 0, "dinu dimue, une dent : le nombre prend le di- de dinu. Les yeux, le bébé les a depuis sa naissance !"),
      S("Le maître demande combien d'oreilles a une personne.", ['Muntu udi ne maci abidi.', 'Muntu udi ne mesu abidi.', 'Muntu udi ne bianza bibidi.'], 0, "maci, les oreilles. Les deux autres phrases sont vraies, mais elles parlent des yeux et des mains.")
    ],
    phrases: [
      P('Muntu udi ne mutu umue.', 'Une personne a une tête.'),
      P('Disu ne dici.', "L'œil et l'oreille."),
      P('Udi ne maboko abidi.', 'Tu as deux bras.'),
      P('Cianza cimue.', 'Une main.')
    ],
    plusLoin: [
      M('mucima', 'le cœur'),
      M('ditama', 'la joue'),
      M('nsuki', 'les cheveux'),
      M('lulimi', "la langue (l'organe)"),
      M('nshingu', 'le cou', true),
      M('munu', 'doigt (pluriel : minu)', true)
    ]
  },
  // l2 : J'ai mal
  {
    scene: {
      decor: 'terrain-foot', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        Pe('Tshibangu', 'ado', 'm', 'sport', 'brun', 'ras', 'court', 'droite', null, 'Mbuyi, udi bimpe anyi ?'),
        mbuyi('assis', 'gauche', 'To ! Mukolo wanyi udi unsama.', 'sport')
      ],
      objets: ['ballon'],
      recit: "Fin d'après-midi, sur le terrain de terre rouge du quartier. Dans un tacle, Mbuyi tombe lourdement et ne se relève pas. Son ami Tshibangu accourt.",
      echange: [
        E('Tshibangu', 'Mbuyi, udi bimpe anyi ?', 'Mbuyi, ça va ?'),
        E('Mbuyi', 'To ! Mukolo wanyi udi unsama.', 'Non ! Ma jambe me fait mal.')
      ]
    },
    situations: [
      S("Depuis ce matin, ta tête te fait souffrir. Tu le dis à ta mère.", ['Mutu udi unsama.', 'Difu didi dinsama.', 'Muana udi usama.'], 0, "En ciluba, c'est la tête qui agit : mutu udi unsama, la tête me fait mal. Difu, c'est le ventre."),
      S("Ton camarade a l'air épuisé et transpire en classe. Tu lui demandes s'il est malade.", ['Udi ne disama anyi ?', 'Ndi nsama.', 'Munganga udi mu nzubu.'], 0, "udi ne disama anyi ?, tu as une maladie ? « Ndi nsama », c'est toi qui serais malade."),
      S("Ton petit frère a de la fièvre. La voisine demande des nouvelles de la maison.", ['Muana udi usama.', 'Ndi nsama.', 'Munganga udi mu nzubu.'], 0, "Tu parles de l'enfant : muana udi usama. « Ndi nsama » parlerait de toi."),
      S("Après une longue marche jusqu'au champ, tes pieds te font mal. Tu le dis à ton oncle.", ['Makasa anyi adi ansama.', 'Mukolo wanyi udi unsama.', 'Mutu udi unsama.'], 0, "makasa, les pieds, au pluriel en ma- : le verbe devient adi ansama. Mukolo, c'est la jambe.", true)
    ],
    phrases: [
      P('Nyima udi unsama.', "J'ai mal au dos.", { vf: ['Le dos me fait mal.'], av: true }),
      P('Udi usama anyi ?', 'Tu es malade ?', { vf: ['Est-ce que tu es malade ?'] })
    ],
    plusLoin: [
      M('mashi', 'le sang'),
      M('kubela', 'être malade (autre verbe ; de lui vient mubedi, le malade)'),
      M('kukumbula', 'rendre visite à un malade'),
      M('cifuba', 'la poitrine', true)
    ]
  },
  // l3 : Dire non : ciena… to
  {
    scene: {
      decor: 'chambre', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        Pe('Mamu Bitota', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'droite', null, 'Mbuyi, udi usama anyi ?'),
        mbuyi('allonge', 'gauche', 'Ciena mumanye to, mamu.')
      ],
      objets: ['lit', 'moustiquaire', 'verre'],
      recit: "Le lendemain matin, Mbuyi ne se lève pas pour l'école. Sa mère, Mamu Bitota, soulève la moustiquaire et pose la main sur son front brûlant.",
      echange: [
        E('Mamu Bitota', 'Mbuyi, udi usama anyi ?', 'Mbuyi, tu es malade ?'),
        E('Mbuyi', 'Ciena mumanye to, mamu.', 'Je ne sais pas, maman.'),
        E('Mamu Bitota', 'Katuena ne buanga to.', "Nous n'avons pas de médicament.")
      ]
    },
    situations: [
      S("Le professeur te pose une question dont tu ignores la réponse.", ['Ciena mumanye to.', 'Ndi mumanye.', 'Ciena nsama to.'], 0, "ciena… to, la négation de « je » : je ne sais pas. « Ndi mumanye », je sais, serait un mensonge."),
      S("Un voisin a entendu dire que ton père est hospitalisé. Ce n'est pas vrai.", ['Kena mu lupitadi to.', 'Udi mu lupitadi.', 'Ciena mu lupitadi to.'], 0, "Pour « il » au négatif : kena… to. Ciena, ce serait « je ne suis pas »."),
      S("La pharmacienne demande si vous avez déjà des médicaments à la maison. Vous n'en avez pas.", ['Katuena ne buanga to.', 'Tudi ne buanga.', 'Kakuena munganga to.'], 0, "katuena ne… to, nous n'avons pas : la négation de tudi ne. Munganga, c'est le médecin, pas le médicament."),
      S("Ton ami croit que tu es malade parce que tu as manqué l'école hier. Pourtant tu vas bien.", ['Ciena nsama to.', 'Ndi nsama.', 'Kena mubedi to.'], 0, "Tu parles de toi : ciena nsama to. « Kena mubedi to » dirait qu'un autre n'est pas malade.")
    ],
    phrases: [
      P('Kena mubedi to.', "Il n'est pas malade.", { vf: ["Elle n'est pas malade."] }),
      P('Kabena badia to.', 'Ils ne mangent pas.', { vf: ['Elles ne mangent pas.'] }),
      P('Kakuena munganga to.', "Il n'y a pas de médecin.")
    ]
  },
  // l4 : Chez le médecin
  {
    scene: {
      decor: 'centre-de-sante', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        Pe('Docteur Ilunga', 'adulte', 'm', 'blouse', 'brun', 'courts', 'parle', 'droite', null, 'Udi ne disama dia luya anyi ?'),
        mbuyi('assis', 'gauche', 'Eyo, tuasakidila be !')
      ],
      objets: ['chaise'],
      recit: "Au dispensaire du quartier, à Mbuji-Mayi. Mbuyi attend sur le banc depuis une heure, la tête lourde. Le docteur Ilunga, en blouse blanche, l'appelle enfin."
    },
    situations: [
      S("Le docteur te demande ce qui ne va pas. Tu as très mal à la tête.", ['Mutu udi unsama be.', 'Difu kadiena dinsama to.', 'Ciena mumanye to.'], 0, "mutu udi unsama be, la tête me fait très mal. La phrase sur le ventre dit seulement ce qui ne te fait pas mal."),
      S("Le docteur demande si tu as de la fièvre. Tu n'as pas pris ta température et tu n'en sais rien.", ['Ciena mumanye to.', 'Ndi ne luya.', 'Kakuena luya to.'], 0, "Tu ne sais pas : ciena mumanye to. C'est au docteur de vérifier."),
      S("L'infirmière te tend des comprimés. Tu veux savoir combien ils coûtent.", ['Bungi kayi ?', 'Angataku buanga.', 'Lala bimpe.'], 0, "« Bungi kayi ? », combien ? « Angataku buanga », c'est l'infirmière qui te le dit en te les donnant."),
      S("Ton ami a la fièvre. En le quittant, tu lui conseilles de bien se reposer.", ['Lala bimpe !', 'Mutu udi unsama.', 'Bungi kayi ?'], 0, "« Lala bimpe », dors bien, repose-toi : c'est le conseil du docteur Ilunga à Mbuyi.")
    ]
  }
];
