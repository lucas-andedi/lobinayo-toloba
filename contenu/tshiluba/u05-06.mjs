import { P, L, C, T, R } from './h.mjs';

export const u05 = {
  id: 'u05',
  titre: 'Manger et boire',
  objectif: "Nommer les plats de chez nous, dire que tu as faim ou soif et ce que tu veux manger.",
  grammaire: ['g-classes'],
  culture: {
    titre: 'Bidia, le plat qui donne son nom à la nourriture',
    texte:
      "Ce que Kinshasa appelle fufu et Lubumbashi nshima, le Kasaï l'appelle bidia : la pâte faite de farine de manioc, souvent mélangée à de la farine de maïs, qu'on tourne longuement dans la marmite avec une spatule de bois. Le mot vient du verbe kudia, manger, tout comme biakudia, la nourriture en général. Pour beaucoup de familles de Mbuji-Mayi et de Kananga, un repas sans bidia n'est pas vraiment un repas.\n\nÀ côté, on sert matamba, les jeunes feuilles de manioc pilées que Kinshasa appelle pondu, du poisson, des haricots, parfois de la viande ou du poulet quand c'est jour de fête. Les anciens ont un proverbe pour le moment où la marmite arrive enfin : « Nzala wa kavuambu, diukuta wa muyuki », la faim rend muet, le ventre plein rend bavard. Regarde une tablée avant et après le repas : tu verras qu'ils avaient raison."
  },
  lecons: [
    {
      id: 'u05-l1', titre: 'Bidia et compagnie', type: 'vocabulaire',
      lex: [
        L('kudia', 'kudia', 'manger', 'verbe', { ex: ['Ndi ndia bidia.', 'Je mange du bidia.'] }),
        L('kunua', 'kunua', 'boire', 'verbe', { ex: ['Ndi nnua mayi.', "Je bois de l'eau."] }),
        L('bidia', 'bidia', 'bidia (pâte de manioc)', 'nom', { af: ['fufu', 'boule de manioc'], cl: '8 (bi-)', note: "La pâte de farine de manioc, souvent mêlée de maïs : le fufu de Kinshasa." }),
        L('mayi', 'mayi', 'eau', 'nom', { cl: '6 (ma-)', note: "Toujours au pluriel en ciluba : mayi adi…, l'eau est… Certains livres écrivent mâyi." }),
        L('munyinyi', 'munyinyi', 'viande', 'nom', { pl: 'minyinyi', cl: '3/4 (mu-/mi-)' }),
        L('mushipa', 'mushipa', 'poisson', 'nom', { pl: 'mishipa', cl: '3/4 (mu-/mi-)' }),
        L('nzolo', 'nzolo', 'poulet', 'nom', { af: ['poule'], pl: 'nzolo', cl: '9/10 (n-/n-)' }),
        L('matamba', 'matamba', 'feuilles de manioc', 'nom', { af: ['pondu', 'sombe'], cl: '6 (ma-)', note: "Les jeunes feuilles de manioc qu'on pile et qu'on cuit : le pondu de Kinshasa." })
      ],
      phrases: [
        P('Ndi ndia bidia.', 'Je mange du bidia.', { vf: ['Je mange du fufu.'] }),
        P('Udi unua mayi anyi ?', "Tu bois de l'eau ?", { vf: ["Est-ce que tu bois de l'eau ?"] }),
        P('Tudi tudia bidia ne matamba.', 'Nous mangeons du bidia avec des feuilles de manioc.', { vf: ['Nous mangeons du fufu avec du pondu.'] }),
        P('Bana badi badia mushipa.', 'Les enfants mangent du poisson.'),
        P('Tatu udi udia munyinyi.', 'Papa mange de la viande.'),
        P('Nzolo ne munyinyi.', 'Du poulet et de la viande.')
      ]
    },
    {
      id: 'u05-l2', titre: 'Au menu', type: 'vocabulaire',
      lex: [
        L('ciomba', 'ciomba', 'manioc', 'nom', { pl: 'biomba', cl: '7/8 (ci-/bi-)' }),
        L('losa', 'losa', 'riz', 'nom', { note: 'Emprunté au portugais « arroz ».' }),
        L('cilunga', 'cilunga', 'patate douce', 'nom', { af: ['pomme de terre'], pl: 'bilunga', cl: '7/8 (ci-/bi-)' }),
        L('mukele', 'mukele', 'sel', 'nom', { cl: '3 (mu-)', note: 'On dit aussi luepu.' }),
        L('mafuta', 'mafuta', 'huile', 'nom', { af: ['graisse'], cl: '6 (ma-)' }),
        L('mabele', 'mabele', 'lait', 'nom', { cl: '6 (ma-)' }),
        L('diampa', 'diampa', 'pain', 'nom', { pl: 'mampa', cl: '5/6 (di-/ma-)', note: 'Emprunté au portugais « pão ». Se dit « dyampa ».' }),
        L('kafe', 'kafe', 'café', 'nom')
      ],
      phrases: [
        P('Ndi nnua kafe ne mabele.', 'Je bois du café au lait.', { vf: ['Je bois du café avec du lait.'] }),
        P('Mamu udi upana bilunga.', 'Maman vend des patates douces.'),
        P('Tudi tudia losa ne mushipa.', 'Nous mangeons du riz avec du poisson.'),
        P('Mukele ne mafuta.', "Du sel et de l'huile."),
        P('Ndi nsumba mampa abidi.', "J'achète deux pains."),
        P('Udi udia diampa anyi losa ?', 'Tu manges du pain ou du riz ?'),
        P('Bidia bia ciomba.', 'Le bidia de manioc.', { vf: ['Du bidia de manioc.'] })
      ]
    },
    {
      id: 'u05-l3', titre: 'Les familles de mots', type: 'grammaire', fiche: 'g-classes',
      lex: [
        L('nzala', 'nzala', 'faim', 'nom', { ex: ['Ndi ne nzala.', "J'ai faim."] }),
        L('nyota', 'nyota', 'soif', 'nom', { ex: ['Ndi ne nyota.', "J'ai soif."] }),
        L('kusua', 'kusua', 'vouloir', 'verbe', { af: ['aimer'], ex: ['Ndi musue kudia.', 'Je veux manger.'], note: "Au présent on dit ndi musue, je veux ; tudi basue, nous voulons." }),
        L('biakudia', 'biakudia', 'nourriture', 'nom', { af: ['à manger', 'repas'], cl: '8 (bi-)', note: 'Mot à mot « choses à manger », de kudia.' }),
        L('kulamba', 'kulamba', 'cuisiner', 'verbe', { af: ['préparer à manger'] }),
        L('tumbele', 'tumbele', 'arachides', 'nom', { af: ['cacahuètes'], cl: '13 (tu-)', note: 'Une seule arachide : kambele.' })
      ],
      phrases: [
        P('Ndi ne nzala.', "J'ai faim."),
        P('Udi ne nyota anyi ?', 'Tu as soif ?'),
        P('Ndi musue kudia bidia.', 'Je veux manger du bidia.'),
        P('Mamu udi ulamba biakudia.', 'Maman prépare à manger.', { vf: ['Maman fait la cuisine.'] }),
        P('Tudi basue tumbele.', 'Nous voulons des arachides.', { av: true })
      ],
      exercices: [
        C('Quel est le pluriel de cibote (banane) ?', ['bibote', 'mibote', 'babote'], 0, "Les noms en ci- font leur pluriel en bi- : cibote, bibote ; cisalu, bisalu."),
        C('Quel est le pluriel de dilonga (assiette) ?', ['malonga', 'bilonga', 'milonga'], 0, "Les noms en di- font leur pluriel en ma- : dilonga, malonga ; diampa, mampa."),
        C('Quel est le pluriel de mushipa (poisson) ?', ['mishipa', 'bashipa', 'bishipa'], 0, "Attention : il y a deux familles en mu-. Les personnes font ba- (muntu, bantu) ; les choses et les animaux comme le poisson font mi- (mushipa, mishipa)."),
        T('Cibote ___ ku cisalu.', 'La banane est au marché.', ['cidi', 'didi', 'udi'], 0, "cibote est un nom en ci- : le verbe être prend la même marque, ci-di."),
        T('Mampa ___ ku cisalu.', 'Les pains sont au marché.', ['adi', 'bidi', 'badi'], 0, "mampa est un nom en ma- : le verbe devient adi. Pareil pour mayi : mayi adi…"),
        T('Bana ___ ne nzala.', 'Les enfants ont faim.', ['badi', 'bidi', 'udi'], 0, "bana, en ba- : badi. Et « avoir faim » se dit « être avec la faim » : badi ne nzala."),
        T('Mushipa ___ ku cisalu.', 'Le poisson est au marché.', ['udi', 'cidi', 'adi'], 0, "mushipa est un nom en mu- (classe des choses) : au singulier, le verbe prend u-, udi. Au pluriel : mishipa idi."),
        C('Dans « Ndi musue kudia », que veut dire musue ?', ['(je) veux', '(je) mange', '(je) bois'], 0, "musue vient de kusua, vouloir, aimer. On le fait suivre de l'infinitif : ndi musue kudia, je veux manger.")
      ]
    },
    {
      id: 'u05-l4', titre: "J'ai faim, maman !", type: 'dialogue',
      lex: [
        L('nsukadi', 'nsukadi', 'sucre', 'nom', { cl: '9 (n-)' }),
        L('mbuji', 'mbuji', 'chèvre', 'nom', { pl: 'mbuji', cl: '9/10 (n-/n-)', note: "On le retrouve dans le nom de Mbuji-Mayi." }),
        L('kudi', 'kudi', 'il y a', 'expression', { note: "Pour dire qu'une chose existe quelque part : Kudi mushipa, il y a du poisson." }),
        L('kakuena', 'kakuena', "il n'y a pas", 'expression', { ex: ['Kakuena munyinyi to.', "Il n'y a pas de viande."], note: 'Le contraire de kudi. Se termine souvent par to.' })
      ],
      dialogue: {
        contexte: "À Kananga, Kalala rentre de l'école à midi. Sa mère, Mamu Ntumba, est dans la cuisine.",
        personnes: { A: 'Kalala', B: 'Mamu Ntumba' },
        repliques: [
          R('A', 'Mamu, ndi ne nzala be !', "Maman, j'ai très faim !"),
          R('B', 'Muananyi, ndi ndamba bidia ne matamba.', 'Mon enfant, je prépare du bidia et des feuilles de manioc.'),
          R('A', 'Kudi munyinyi anyi ?', 'Il y a de la viande ?', true),
          R('B', 'To, kakuena munyinyi to. Kudi mushipa.', "Non, il n'y a pas de viande. Il y a du poisson."),
          R('A', 'Bimpe ! Ndi musue kunua mayi.', "Bien ! Je veux boire de l'eau."),
          R('B', 'Angataku mayi. Udi musue kafe anyi ?', "Prends de l'eau. Tu veux du café ?"),
          R('A', 'Eyo, ne nsukadi kakese.', 'Oui, avec un peu de sucre.'),
          R('B', 'Kadi tatu webe udi penyi ?', 'Et ton papa, où est-il ?'),
          R('A', 'Udi ku cisalu, udi usumba mbuji.', 'Il est au marché, il achète une chèvre.'),
          R('B', 'Mbuji ! Bimpe be !', 'Une chèvre ! Très bien !')
        ]
      },
      exercices: [
        C('Que prépare la maman de Kalala ?', ['Du bidia et des feuilles de manioc', 'Du riz et du poulet', 'Du pain et du café'], 0, "« Ndi ndamba bidia ne matamba » : du bidia et des feuilles de manioc."),
        C('Y a-t-il de la viande à la maison ?', ['Non, mais il y a du poisson', 'Oui, du poulet', 'Oui, de la chèvre'], 0, "« Kakuena munyinyi to. Kudi mushipa » : pas de viande, mais du poisson."),
        C('Comment Kalala veut-il son café ?', ['Avec un peu de sucre', 'Avec du lait', 'Sans rien'], 0, "« ne nsukadi kakese » : avec un peu de sucre."),
        C('Où est le papa de Kalala ?', ['Au marché, il achète une chèvre', 'Au village', "À l'école"], 0, "« Udi ku cisalu, udi usumba mbuji » : au marché, il achète une chèvre.")
      ]
    }
  ]
};

export const u06 = {
  id: 'u06',
  titre: 'La maison et la journée',
  objectif: 'Décrire ta maison et raconter ta journée au présent, du réveil au coucher.',
  grammaire: ['g-present'],
  culture: {
    titre: 'Le soleil, la montre et le coq',
    texte:
      "En ciluba, un seul mot, diba, désigne le soleil, l'heure et la montre. Pour demander l'heure, on dit « Diba kayi ? », quel soleil ? La journée se découpe en grands moments : dinda, le matin ; midi, que tout le monde comprend ; dilolo, le soir ; butuku, la nuit.\n\nAvant les montres et les téléphones, au village, c'est le coq qui sonnait le réveil. Un manuel de ciluba de 1986 donne encore ces repères : bitala bia kumpala, le premier chant du coq, vers trois heures du matin ; bitala bibidi, le deuxième, vers quatre heures ; bitala bisatu, vers cinq heures, quand les cultivateurs se lèvent pour partir au champ. Les mamans, elles, mettaient l'eau sur le feu pour laver les enfants avant l'école, puis partaient chercher le bois et l'eau. Si ta grand-mère te dit qu'elle s'est levée « pa bitala », comprends qu'elle était debout avant le jour."
  },
  lecons: [
    {
      id: 'u06-l1', titre: 'Chez nous', type: 'vocabulaire',
      lex: [
        L('nzubu', 'nzubu', 'maison', 'nom', { af: ['case'], pl: 'nzubu', cl: '9/10 (n-/n-)' }),
        L('cibambalu', 'cibambalu', 'chambre', 'nom', { pl: 'bibambalu', cl: '7/8 (ci-/bi-)' }),
        L('cikuku', 'cikuku', 'cuisine', 'nom', { pl: 'bikuku', cl: '7/8 (ci-/bi-)' }),
        L('bulalu', 'bulalu', 'lit', 'nom', { pl: 'malalu', cl: '14/6 (bu-/ma-)', note: 'Vient de kulala, dormir.' }),
        L('nkuasa', 'nkuasa', 'chaise', 'nom', { af: ['siège'], pl: 'nkuasa', cl: '9/10 (n-/n-)' }),
        L('mesa', 'mesa', 'table', 'nom', { pl: 'mesa', cl: '6 (ma-)', note: "Emprunté au portugais « mesa ». S'accorde comme un pluriel en ma- : mesa adi…" }),
        L('ciibi', 'ciibi', 'porte', 'nom', { pl: 'biibi', cl: '7/8 (ci-/bi-)' }),
        L('muendu', 'muendu', 'lampe', 'nom', { pl: 'miendu', cl: '3/4 (mu-/mi-)' }),
        L('kanti', 'kanti', 'seau', 'nom', { cl: '12 (ka-)' })
      ],
      phrases: [
        P('Nzubu wetu udi mu Kananga.', 'Notre maison est à Kananga.'),
        P('Mamu udi mu cikuku.', 'Maman est dans la cuisine.', { vf: ['Maman est à la cuisine.'] }),
        P('Bulalu budi mu cibambalu.', 'Le lit est dans la chambre.'),
        P('Nkuasa ibidi ne mesa.', 'Deux chaises et une table.'),
        P('Muendu udi pa mesa.', 'La lampe est sur la table.'),
        P('Kanti kadi mu cikuku.', 'Le seau est dans la cuisine.'),
        P('Ciibi cia nzubu.', 'La porte de la maison.')
      ]
    },
    {
      id: 'u06-l2', titre: 'Du matin au soir', type: 'vocabulaire',
      lex: [
        L('kubika', 'kubika', 'se réveiller', 'verbe', { af: ["s'éveiller"] }),
        L('kujuka', 'kujuka', 'se lever', 'verbe', { af: ['se mettre debout'] }),
        L('kuowa', 'kuowa', 'se laver', 'verbe', { af: ['prendre un bain'], ex: ['Ndi ngowa mayi.', 'Je me lave.'], note: "On dit kuowa mayi, mot à mot « se laver d'eau »." }),
        L('kulala', 'kulala', 'dormir', 'verbe', { af: ['se coucher'] }),
        L('kuenza', 'kuenza', 'faire', 'verbe', { ex: ['Udi wenza cinyi ?', 'Que fais-tu ?'] }),
        L('kukomba', 'kukomba', 'balayer', 'verbe'),
        L('dinda', 'dinda', 'matin', 'nom', { cl: '5 (di-)', note: 'mu dinda : le matin.' }),
        L('dilolo', 'dilolo', 'soir', 'nom', { af: ['après-midi'], cl: '5 (di-)' }),
        L('midi', 'midi', 'midi', 'nom', { note: 'Emprunté au français : mu midi, à midi.' })
      ],
      phrases: [
        P('Ndi mbika mu dinda.', 'Je me réveille le matin.'),
        P('Ndi ngowa mayi.', 'Je me lave.', { vf: ['Je prends mon bain.'] }),
        P('Mamu udi ukomba nzubu.', 'Maman balaie la maison.'),
        P('Bana badi balala dilolo.', 'Les enfants se couchent le soir.', { vf: ['Les enfants dorment le soir.'] }),
        P('Tudi tujuka mu dinda.', 'Nous nous levons le matin.'),
        P('Ndi ndala mu cibambalu.', 'Je dors dans la chambre.'),
        P('Tudi tudia mu midi.', 'Nous mangeons à midi.')
      ]
    },
    {
      id: 'u06-l3', titre: 'Le présent : ndi ndia', type: 'grammaire', fiche: 'g-present',
      lex: [
        L('butuku', 'butuku', 'nuit', 'nom', { cl: '14 (bu-)', note: 'On entend aussi bufuku.' }),
        L('lelu', 'lelu', "aujourd'hui", 'adverbe'),
        L('mpindieu', 'mpindieu', 'maintenant', 'adverbe', { af: ['en ce moment'] }),
        L('cinyi', 'cinyi ?', 'quoi ?', 'mot-outil', { af: ["qu'est-ce que ?"], note: "Udi wenza cinyi ? Que fais-tu ? On l'entend aussi en tête de phrase : Ncinyi ? C'est quoi ?" }),
        L('kuvuala', 'kuvuala', "s'habiller", 'verbe', { af: ['mettre (un vêtement)', 'porter'] }),
        L('bilamba', 'bilamba', 'vêtements', 'nom', { af: ['habits'], pl: 'bilamba', cl: '7/8 (ci-/bi-)', note: 'Un seul vêtement, un pagne : cilamba.' })
      ],
      phrases: [
        P('Udi wenza cinyi mpindieu ?', "Qu'est-ce que tu fais maintenant ?", { vf: ['Que fais-tu en ce moment ?'] }),
        P('Ndi mvuala bilamba.', "Je m'habille.", { vf: ['Je mets mes vêtements.'] }),
        P('Lelu tudi tukomba nzubu.', "Aujourd'hui, nous balayons la maison."),
        P('Butuku badi balala.', 'La nuit, ils dorment.')
      ],
      exercices: [
        T('Ndi ___ bidia.', 'Je mange du bidia.', ['ndia', 'udia', 'badia'], 0, "Le présent, c'est ndi + le verbe qui reprend la marque de la personne : ndi n-dia, je mange."),
        T('Tudi ___ mayi.', "Nous buvons de l'eau.", ['tunua', 'nunua', 'nnua'], 0, "tudi tu-nua : la marque tu- revient devant le verbe."),
        C('Avec « je », kulala devient…', ['ndi ndala', 'ndi nlala', 'ndi ulala'], 0, "Devant l, le n- de « je » transforme le l en d : n + lala = ndala. Pareil pour kulonga : ndi ndonga."),
        C('Avec « je », kubika devient…', ['ndi mbika', 'ndi nbika', 'ndi ubika'], 0, "Devant b, p, f, v ou m, le n- devient m- : mbika, mfuta, mvuala."),
        T('Badi ___ nzubu.', 'Ils balaient la maison.', ['bakomba', 'tukomba', 'nkomba'], 0, "badi ba-komba : ba- pour « ils, elles »."),
        C('Avec « je », kuenza devient…', ['ndi ngenza', 'ndi nenza', 'ndi wenza'], 0, "Devant une voyelle, le n- devient ng- : ngenza, ngakula, ngowa."),
        T('Udi ___ cinyi ?', 'Que fais-tu ?', ['wenza', 'ngenza', 'benza'], 0, "u- + enza : devant une voyelle, u- se change en w-, wenza. Avec « ils » : ba + enza = benza."),
        C('« Ndi nnua mayi » veut dire…', ["Je bois de l'eau", "Tu bois de l'eau", "Je veux de l'eau"], 0, "ndi + nnua (n + nua) : je bois. Le double n s'entend un peu plus long.")
      ]
    },
    {
      id: 'u06-l4', titre: 'Les corvées du matin', type: 'dialogue',
      lex: [
        L('pashishe', 'pashishe', 'ensuite', 'adverbe', { af: ['après', 'puis'] }),
        L('musulu', 'musulu', 'rivière', 'nom', { af: ['ruisseau'], pl: 'misulu', cl: '3/4 (mu-/mi-)' }),
        L('nkunyi', 'nkunyi', 'bois de chauffe', 'nom', { af: ['bois', 'fagot'], cl: '10 (n-)' }),
        L('kusuna', 'kusuna', 'puiser', 'verbe', { af: ["aller chercher (de l'eau)"], note: "kusuna mayi : puiser de l'eau.", av: true })
      ],
      dialogue: {
        contexte: "Dans une parcelle de Mwene-Ditu, très tôt le matin. Ngalula, l'aînée, organise les corvées avec son petit frère Kanku.",
        personnes: { A: 'Ngalula', B: 'Kanku' },
        repliques: [
          R('A', 'Kanku, mulala bishi ?', 'Kanku, bien dormi ?'),
          R('B', 'Bimpe, kadi wewe ?', 'Bien, et toi ?'),
          R('A', 'Bimpe. Udi wenza cinyi mpindieu ?', "Bien. Qu'est-ce que tu fais maintenant ?"),
          R('B', 'Ndi ngowa mayi.', 'Je me lave.'),
          R('A', 'Pashishe, sunaku mayi ku musulu.', "Ensuite, va puiser de l'eau à la rivière.", true),
          R('B', 'Eyo. Kadi wewe, udi wenza cinyi ?', "D'accord. Et toi, que fais-tu ?"),
          R('A', 'Ndi nkomba nzubu ne ndi ndamba biakudia.', 'Je balaie la maison et je prépare à manger.'),
          R('B', 'Kudi nkunyi anyi ?', 'Il y a du bois ?'),
          R('A', 'Kakuena nkunyi to. Angataku nkunyi kudi kaku.', "Il n'y a pas de bois. Va en prendre chez grand-mère.", true),
          R('B', 'Bimpe, mukulu wanyi !', "D'accord, grande sœur !")
        ]
      },
      exercices: [
        C('Que fait Kanku quand Ngalula lui parle ?', ['Il se lave', 'Il dort', 'Il balaie'], 0, "« Ndi ngowa mayi » : je me lave."),
        C("Où Kanku doit-il chercher de l'eau ?", ['À la rivière', 'Au marché', 'Chez grand-mère'], 0, "« sunaku mayi ku musulu » : puise de l'eau à la rivière."),
        C('Que fait Ngalula ?', ['Elle balaie et prépare à manger', 'Elle se lave', "Elle part à l'école"], 0, "« Ndi nkomba nzubu ne ndi ndamba biakudia »."),
        C('Où Kanku trouvera-t-il du bois ?', ['Chez grand-mère', 'À la rivière', 'Au marché'], 0, "« Angataku nkunyi kudi kaku » : prends du bois chez grand-mère. kudi + une personne veut dire « chez ».")
      ]
    }
  ]
};
