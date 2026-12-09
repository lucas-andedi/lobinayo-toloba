// Unité 2, version 2. Le feuilleton : Kanku, qui a grandi à Kinshasa, arrive
// chez sa tante à Mbuji-Mayi. Il fait la connaissance de la voisine Tshibola
// et de son petit frère, sa tante lui parle de l'école, puis c'est la rentrée.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { mulongeshi: 'enseignant' };

const kanku = (pose, regard, bulle = null, tenue = 'tshirt') => Pe('Kanku', 'ado', 'm', tenue, 'cannelle', 'afro', pose, regard, null, bulle);
const tshibola = (pose, regard, bulle = null) => Pe('Tshibola', 'ado', 'f', 'robe', 'brun', 'tresses', pose, regard, null, bulle);

export default [
  // l1 : Je m'appelle…
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        tshibola('salue', 'droite', 'Moyo ! Dina diebe nganyi ?'),
        kanku('parle', 'gauche', 'Dina dianyi ndi Kanku.')
      ],
      objets: ['bidon', 'chaise'],
      recit: "Kanku vient d'arriver de Kinshasa chez sa tante, à Mbuji-Mayi. Le soir, pendant qu'il décharge son sac, une fille du voisinage passe la tête par le portail.",
      echange: [
        E('Tshibola', 'Moyo ! Dina diebe nganyi ?', "Bonjour ! Comment tu t'appelles ?"),
        E('Kanku', 'Dina dianyi ndi Kanku.', "Je m'appelle Kanku."),
        E('Tshibola', 'Meme ndi Tshibola.', "Moi, c'est Tshibola.")
      ]
    },
    situations: [
      S("Un garçon que tu ne connais pas s'assoit à côté de toi au bord du terrain. Tu veux savoir son nom.", ['Dina diebe nganyi ?', 'Dina dianyi ndi Kanku.', 'Malu mimpe.'], 0, "diebe, c'est « ton » : Dina diebe nganyi ? Ton nom, c'est qui ? Avec dianyi, « mon », tu donnerais ton propre nom."),
      S("On frappe à la porte ; ta grande sœur demande « Nganyi ? » depuis la cuisine. C'est toi qui rentres.", ['Mmeme !', 'Nganyi ?', 'Wewe udi Kanku.'], 0, "« Mmeme », c'est moi. Avec le m long, tu dis « c'est », sans avoir besoin de ton nom : elle reconnaîtra ta voix."),
      S("Ta tante te demande qui est le garçon assis là-bas. C'est ton ami Kalala.", ['Yeye udi Kalala.', 'Meme ndi Kalala.', 'Wewe udi Kalala.'], 0, "Tu parles de quelqu'un d'autre : yeye, lui. Meme, c'est toi-même ; wewe, la personne à qui tu parles."),
      S("Une maman de l'église te demande ton nom. Tu t'appelles Ngalula.", ['Dina dianyi ndi Ngalula.', 'Dina diebe nganyi ?', 'Yeye udi Ngalula.'], 0, "dianyi, « mon » : Dina dianyi ndi Ngalula. « Yeye udi Ngalula » parlerait d'une autre personne.")
    ],
    phrases: [
      P('Dina dianyi ndi Tshibola.', "Je m'appelle Tshibola.", { vf: ['Mon nom est Tshibola.'] }),
      P('Meme ndi Kanku, kadi wewe ?', "Moi, c'est Kanku, et toi ?"),
      P('Yeye udi Mbuyi.', "Lui, c'est Mbuyi.", { vf: ["Elle, c'est Mbuyi."] })
    ],
    plusLoin: [
      M('dipasa', 'jumeau, jumelle (pluriel : mapasa)'),
      M('Shambuyi', 'le père des jumeaux (« père de Mbuyi »)'),
      M('Muambuyi', 'la mère des jumeaux (« mère de Mbuyi »)'),
      M('mena', 'les noms (pluriel de dina)'),
      M('dina diende', 'son nom (à lui ou à elle)')
    ]
  },
  // l2 : D'où viens-tu ?
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        tshibola('montre', 'droite'),
        kanku('parle', 'droite', 'Eyo, ndi mufume ku Kinshasa.'),
        Pe('Kalala', 'enfant', 'm', 'tshirt', 'ebene', 'ras', 'parle', 'gauche', null, 'Tuetu tudi bena Mbujimayi.')
      ],
      objets: ['velo'],
      recit: "Le lendemain matin, Tshibola emmène Kanku jusqu'au kiosque du coin. En route, ils croisent Kalala, son petit frère, qui pousse un vieux vélo.",
      echange: [
        E('Tshibola', 'Kalala, Kanku udi muena Kinshasa.', 'Kalala, Kanku est de Kinshasa.'),
        E('Kanku', 'Eyo, ndi mufume ku Kinshasa.', 'Oui, je viens de Kinshasa.'),
        E('Kalala', 'Tuetu tudi bena Mbujimayi.', 'Nous, nous sommes de Mbuji-Mayi.')
      ]
    },
    situations: [
      S("Dans le taxi-bus, ton voisin te demande d'où tu arrives. Tu viens de Kananga.", ['Ndi mufume ku Kananga.', 'Ndi musombele mu Kananga.', 'Badi bena Kananga.'], 0, "ndi mufume, je viens de : c'est la question posée. Ndi musombele dirait que tu y habites, et badi parle d'autres gens."),
      S("Tu présentes tes deux cousins, qui sont nés à Tshikapa.", ['Badi bena Tshikapa.', 'Tudi bena Tshikapa.', 'Nudi bena Tshikapa.'], 0, "Tu parles d'eux : badi, ils sont. Tudi, c'est « nous », et nudi, « vous »."),
      S("Le professeur demande d'où vient votre classe. Tu réponds pour tout le monde : vous êtes tous de Mwene-Ditu.", ['Tuetu tudi bena Mwene-Ditu.', 'Bobu badi bena Mwene-Ditu.', 'Nuenu nudi bena Mwene-Ditu.'], 0, "Tu parles au nom du groupe dont tu fais partie : tuetu tudi, nous sommes."),
      S("Ta tante veut savoir où vivent tes voisins de Kinshasa, qui ont déménagé. Ils habitent à Kananga maintenant.", ['Bobu badi basombele mu Kananga.', 'Ndi musombele mu Kananga.', 'Ndi mufume ku Kananga.'], 0, "Tu parles d'eux : bobu badi basombele, eux, ils habitent. Les deux autres phrases parlent de toi.")
    ],
    phrases: [
      P('Meme ndi muena Kinshasa.', 'Moi, je suis de Kinshasa.', { vf: ['Moi, je suis originaire de Kinshasa.'] }),
      P('Tuetu tudi bena Kasai.', 'Nous sommes du Kasaï.', { vf: ['Nous, nous sommes kasaïens.'] })
    ],
    plusLoin: [
      M('ditunga', 'pays, terre natale'),
      M('bena Kasai', 'les Kasaïens'),
      M('bena Lulua', 'les gens de la Lulua, la rivière de Kananga'),
      M('buloba', 'la terre, le monde')
    ]
  },
  // l3 : Je, tu, il : le verbe être
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        Pe('Mamu Ngoyi', 'adulte', 'f', 'robe', 'cacao', 'chignon', 'parle', 'droite', 'cahier', 'Udi wakula Ciluba anyi ?'),
        kanku('assis', 'gauche', 'Kakese, mamu.')
      ],
      objets: ['television', 'lampe'],
      recit: "C'est la veille de la rentrée. Au salon, Mamu Ngoyi, la tante de Kanku, corrige des cahiers. Elle lève les yeux vers son neveu.",
      echange: [
        E('Mamu Ngoyi', 'Udi wakula Ciluba anyi ?', 'Tu parles ciluba ?'),
        E('Kanku', 'Kakese, mamu.', 'Un peu, maman.'),
        E('Mamu Ngoyi', 'Bimpe. Meme ndi mulongeshi.', 'Bien. Moi, je suis enseignante.')
      ]
    },
    situations: [
      S("À la gare routière, tu veux savoir si le monsieur assis à côté de toi parle français.", ['Udi wakula Mfualanse anyi ?', 'Ndi ngakula Mfualanse.', 'Badi bakula Mfualanse.'], 0, "anyi à la fin fait la question. « Ndi ngakula » parle de toi, « badi bakula » d'autres gens."),
      S("Un visiteur vous demande, à ton ami et à toi, si vous êtes élèves. Vous l'êtes tous les deux.", ['Eyo, tudi balongi.', 'Eyo, badi balongi.', 'Eyo, nudi balongi.'], 0, "Tu réponds pour vous deux : tudi, nous sommes. Badi, ce serait « ils », et nudi, « vous »."),
      S("Tu montres à ta mère le professeur de français qui passe dans la rue.", ['Yeye udi mulongeshi.', 'Meme ndi mulongeshi.', 'Yeye udi mulongi.'], 0, "mulongeshi, celui qui fait apprendre, l'enseignant ; mulongi, celui qui apprend, l'élève. Et c'est de lui que tu parles : yeye."),
      S("Une maman te parle très vite en ciluba. Tu veux lui dire que tu ne le parles qu'un peu.", ['Ndi ngakula Ciluba kakese.', 'Udi wakula Ciluba anyi ?', 'Ndi ngakula Ciluba bimpe be.'], 0, "kakese, un peu. « Bimpe be », ce serait dire que tu le parles très bien : elle continuerait à toute vitesse !")
    ],
    phrases: [
      P('Ndi ngakula Ciluba ne Mfualanse.', 'Je parle ciluba et français.'),
      P('Meme ndi mulongi.', 'Moi, je suis élève.'),
      P('Udi mulongeshi anyi ?', 'Tu es enseignant ?', { vf: ['Est-ce que tu es enseignant ?', 'Tu es enseignante ?'] }),
      P('Tudi balongi.', 'Nous sommes élèves.')
    ]
  },
  // l4 : Le nouveau de la classe
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        kanku('salue', 'droite', 'Moyo ! Dina dianyi ndi Kanku.', 'uniforme'),
        Pe('Mbuyi', 'ado', 'm', 'uniforme', 'ebene', 'ras', 'parle', 'gauche', null, 'Udi wakula Ciluba anyi ?')
      ],
      objets: ['cartable'],
      recit: "Le jour de la rentrée, dans la cour d'une école de Mbuji-Mayi. Kanku, dans son uniforme tout neuf, ne connaît personne. Un garçon de sa classe, Mbuyi, vient vers lui."
    },
    situations: [
      S("Un élève vient d'arriver dans ton école. Tu veux savoir d'où il vient.", ['Udi mufume penyi ?', 'Udi musombele penyi ?', 'Dina diebe nganyi ?'], 0, "mufume, de kufuma, venir de. « Udi musombele penyi ? » demande où il habite maintenant, et « Dina diebe nganyi ? », son nom."),
      S("Ton nouvel ami te demande où tu habites. Tu habites en ville.", ['Ndi musombele mu cimenga.', 'Ndi musombele mu musoko.', 'Ndi mufume ku Kinshasa.'], 0, "cimenga, la ville ; musoko, le village. Et « ndi mufume » dit d'où tu viens, pas où tu vis."),
      S("Un monsieur s'étonne de t'entendre dire quelques mots de ciluba. Tu lui expliques que tu es en train de l'apprendre.", ['Ndi ndonga Ciluba.', 'Ndi ngakula Mfualanse.', 'Udi wakula Ciluba anyi ?'], 0, "ndi ndonga, j'apprends, de kulonga. C'est la réponse modeste et vraie."),
      S("Ton ami te demande où vit ta maman. Elle habite au village.", ['Mamu udi musombele mu musoko.', 'Mamu udi musombele mu cimenga.', 'Mamu udi mufume ku musoko.'], 0, "musoko, le village, et udi musombele, elle habite. « Mamu udi mufume ku musoko » dirait seulement qu'elle vient du village.")
    ]
  }
];
