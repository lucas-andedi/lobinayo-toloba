// Fabrique src/lib/langues/kikongo/conversations.json
import { writeFileSync } from 'node:fs';

const P = (nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle) =>
  ({ nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle });
// une réponse juste
const J = (texte, fr, av) => ({ texte, fr, juste: true, ...(av ? { aVerifier: true } : {}) });
// une réponse déplacée
const F = (texte, fr, pourquoi, av) => ({ texte, fr, juste: false, pourquoi, ...(av ? { aVerifier: true } : {}) });
const T = (qui, texte, fr, reponses, av) => ({ qui, texte, fr, ...(av ? { aVerifier: true } : {}), reponses });

const conversations = [
  // ───────────────────────── c01 : Saluer
  {
    id: 'c01', titre: 'Bonjour, Tata Nlandu', unite: 'u01',
    objectif: 'Saluer un voisin âgé le matin, lui donner des nouvelles de la maison et prendre congé avec le bon au revoir.',
    toi: 'Nsimba',
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'fleuve',
      personnages: [
        P('Nsimba', 'ado', 'm', 'tshirt', 'cacao', 'courts', 'salue', 'droite', null, 'Mbote, tata Nlandu!'),
        P('Tata Nlandu', 'aine', 'm', 'chemise', 'ebene', 'gris', 'assis', 'gauche', null, 'Nge kele mbote?'),
      ],
      objets: ['chaise', 'seau'],
      recit: "Sept heures et demie à Matadi. Vuvu a donné l'argent du marché à Nsimba, et il passe le portail en courant. Tata Nlandu, le vieux voisin, est assis sur sa chaise devant sa porte, comme tous les matins.",
    },
    tours: [
      T('Tata Nlandu', 'Mbote, Nsimba!', 'Bonjour, Nsimba !', [
        J('Mbote, tata Nlandu!', 'Bonjour, Papa Nlandu !'),
        F('Bikala mbote, tata!', 'Au revoir, papa !', "Tu viens à peine de le croiser : « bikala mbote », c'est pour partir. D'abord, on salue."),
        F('Matondo mingi, tata!', 'Merci beaucoup, papa !', "Il ne t'a rien donné, il te dit bonjour. Réponds à son bonjour."),
      ]),
      T('Tata Nlandu', 'Nge kele mbote?', 'Tu vas bien ?', [
        J('Ee, tata, mono kele mbote. Nge?', 'Oui, papa, je vais bien. Et toi ?'),
        F('Nge kele nani?', 'Tu es qui, toi ?', "C'est ton voisin, il te connaît depuis que tu es tout petit ! Il te demande comment tu vas."),
        F('Mbote na beno!', 'Bonjour à vous !', "« Na beno », c'est pour saluer plusieurs personnes. Tata Nlandu est seul, et il attend ta réponse : tu vas bien ?"),
      ]),
      T('Tata Nlandu', 'Mono mpi kele mbote, matondo. Mama kele mbote?', 'Moi aussi, je vais bien, merci. Et ta maman, elle va bien ?', [
        J('Ee, tata, mama kele mbote.', 'Oui, papa, maman va bien.'),
        F('Ee, tata kele mbote.', 'Oui, papa va bien.', "Il t'a demandé des nouvelles de ta mère (mama), pas de ton père (tata)."),
        F('Mono mpi kele mbote.', 'Moi aussi, je vais bien.', "Tu lui as déjà dit que tu allais bien. Maintenant, c'est de ta mère qu'il veut des nouvelles."),
      ]),
      T('Tata Nlandu', 'Mpi yaya na nge, Vuvu?', 'Et ta grande sœur, Vuvu ?', [
        J('Vuvu mpi kele mbote, tata.', 'Vuvu aussi va bien, papa.'),
        F('Kwenda mbote, tata!', 'Au revoir, papa !', "Personne ne part encore, et ce n'est pas toi qui restes. Il te parle de Vuvu : donne de ses nouvelles."),
        F('Pardo, tata.', "Pardon, papa.", "Tu n'as rien fait de mal et tu ne demandes rien. Il veut savoir si Vuvu va bien."),
      ]),
      T('Tata Nlandu', 'Nge ke kwenda wapi na suka yai?', 'Où vas-tu de si bon matin ?', [
        J('Mono ke kwenda na zandu, tata.', 'Je vais au marché, papa.'),
        F('Mono kele na zandu, tata.', 'Je suis au marché, papa.', "Tu es encore devant la maison ! « Kele na », c'est « être à ». Pour dire où tu vas, c'est « ke kwenda na »."),
        F('Mono ke kwenda na lupitalu, tata.', "Je vais à l'hôpital, papa.", "Personne n'est malade chez vous, et Vuvu t'a donné l'argent du marché. Tata Nlandu va s'inquiéter pour rien !"),
      ], true),
      T('Tata Nlandu', 'Mbote. Pesa mama mbote na mono.', 'Bien. Salue ta maman de ma part.', [
        J('Ee, tata. Matondo!', 'Oui, papa. Merci !'),
        F('Ve, tata.', 'Non, papa.', "On ne refuse pas de porter les salutations d'un ancien : ce serait très impoli. Dis oui, et remercie."),
        F('Mbote, tata!', 'Bonjour, papa !', "Vous vous êtes déjà salués tout à l'heure. Il te confie un message pour ta mère : accepte-le."),
      ], true),
      T('Tata Nlandu', 'Kwenda mbote, mwana na mono. Kwenda malembe!', 'Au revoir, mon enfant. Va doucement !', [
        J('Bikala mbote, tata!', 'Au revoir, papa !'),
        F('Kwenda mbote, tata!', 'Au revoir, papa !', "C'est toi qui pars, lui reste assis devant sa porte. À celui qui reste, on dit « bikala mbote », reste bien."),
        F('Mbote na beno!', 'Bonjour à vous !', "C'est un bonjour, et pour plusieurs personnes. Vous vous quittez : souhaite-lui de bien rester."),
      ]),
    ],
    fin: { qui: 'Tata Nlandu', texte: 'Matondo, mwana na mono!', fr: 'Merci, mon enfant !' },
  },

  // ───────────────────────── c02 : Se présenter
  {
    id: 'c02', titre: 'Chez Tata Kiala, le boutiquier', unite: 'u02',
    objectif: "Dire ton nom, d'où tu viens, où tu habites et quelles langues tu parles à un adulte qui ne te connaît pas encore.",
    toi: 'Makiese',
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'savane',
      personnages: [
        P('Makiese', 'ado', 'f', 'robe', 'brun', 'nattes', 'parle', 'droite', null, 'Zina na mono kele Makiese.'),
        P('Tata Kiala', 'adulte', 'm', 'chemise', 'cacao', 'ras', 'ecoute', 'gauche', 'pain', 'Zina na nge kele nani?'),
      ],
      objets: ['boutique'],
      recit: "Huit heures à Kikwit. Makiese entre pour la première fois dans la boutique du coin, où Maman l'a envoyée chercher du pain. Tata Kiala, derrière son comptoir, ne l'a jamais vue dans le quartier.",
    },
    tours: [
      T('Tata Kiala', 'Mbote, mwana. Zina na nge kele nani?', "Bonjour, ma fille. Comment tu t'appelles ?", [
        J('Mbote, tata. Zina na mono kele Makiese.', "Bonjour, papa. Je m'appelle Makiese."),
        F('Mono ke zinga na Kikwit.', "J'habite à Kikwit.", "Il te demande ton nom (zina), pas où tu habites."),
        F('Zina na nge kele nani?', "Et toi, comment tu t'appelles ?", "Tu lui renvoies sa question sans répondre. Donne d'abord ton nom : c'est toi la nouvelle."),
      ]),
      T('Tata Kiala', 'Makiese! Nge me katuka wapi?', "Makiese ! Tu viens d'où ?", [
        J('Mono me katuka na Matadi.', 'Je viens de Matadi.'),
        F('Yandi me katuka na Matadi.', 'Elle vient de Matadi.', "« Yandi », c'est « il » ou « elle ». Tu parles de toi : mono."),
        F('Mono ke zinga na Matadi.', "J'habite à Matadi.", "Tu n'habites plus à Matadi, tu viens d'arriver à Kikwit. Pour dire d'où tu viens : « me katuka na »."),
      ]),
      T('Tata Kiala', 'Na Matadi! Mpi nge ke zinga wapi awa?', 'De Matadi ! Et tu habites où, ici ?', [
        J('Mono ke zinga ti mama na nzo yina.', "J'habite avec maman dans cette maison-là."),
        F('Mono me katuka na Matadi.', 'Je viens de Matadi.', "Tu le lui as déjà dit. Maintenant, il veut savoir où tu habites à Kikwit."),
        F('Nge ke zinga wapi?', 'Et toi, tu habites où ?', "Tata Kiala habite le quartier depuis toujours. C'est toi qu'il interroge : réponds."),
      ], true),
      T('Tata Kiala', 'Nge ke tuba Lingala?', 'Tu parles lingala ?', [
        J('Fioti kaka. Mono ke tuba Kikongo ti Kifalansa.', 'Seulement un peu. Je parle kikongo et français.'),
        F('Lingala kele ndinga.', 'Le lingala est une langue.', "C'est vrai, mais il ne te demande pas ce qu'est le lingala : il veut savoir si toi, tu le parles."),
        F('Ee, yandi ke tuba Lingala.', 'Oui, il parle lingala.', "« Yandi », c'est quelqu'un d'autre. On parle de toi : mono ke tuba…"),
      ]),
      T('Tata Kiala', 'Mbote. Bubu, nge ke zola kusumba inki?', "Bien. Qu'est-ce que tu veux acheter aujourd'hui ?", [
        J('Mono ke zola kusumba mampa, tata.', 'Je veux acheter du pain, papa.'),
        F('Mono ke zola kuteka mampa.', 'Je veux vendre du pain.', "Kuteka, c'est vendre. C'est lui le boutiquier : toi, tu achètes (kusumba)."),
        F('Mono kele ti mampa.', "J'ai du pain.", "Si tu avais déjà du pain, tu ne serais pas dans sa boutique ! Dis-lui ce que tu veux acheter."),
      ]),
      T('Tata Kiala', 'Mampa yai. Zina na mono kele Kiala. Bantu yonso ke binga mono Tata Kiala.', "Voilà le pain. Moi, je m'appelle Kiala. Tout le monde m'appelle Tata Kiala.", [
        J('Matondo, Tata Kiala!', 'Merci, Tata Kiala !'),
        F('Nge kele nani?', 'Tu es qui ?', "Il vient justement de te dire son nom ! Remercie-le pour le pain."),
        F('Zina na mono kele Kiala.', "Je m'appelle Kiala.", "Kiala, c'est son nom à lui. Toi, tu es Makiese."),
      ]),
      T('Tata Kiala', 'Kwenda mbote, Makiese! Pesa mama mbote.', 'Au revoir, Makiese ! Salue ta maman.', [
        J('Ee, tata. Bikala mbote!', 'Oui, papa. Au revoir !'),
        F('Kwenda mbote, tata!', 'Au revoir, papa !', "C'est toi qui t'en vas ; lui reste dans sa boutique. On lui dit « bikala mbote »."),
        F('Mono me katuka na Matadi.', 'Je viens de Matadi.', "Ça, c'était au début de la conversation. Maintenant, vous vous dites au revoir."),
      ], true),
    ],
    fin: { qui: 'Tata Kiala', texte: 'Kwisa diaka, mwana!', fr: 'Reviens quand tu veux, ma fille !' },
  },

  // ───────────────────────── c03 : La famille
  {
    id: 'c03', titre: 'Les questions de la grand-mère', unite: 'u03',
    objectif: 'Présenter ta famille à une grand-mère qui veut tout savoir : ton père, tes frères et sœurs, où vivent tes parents.',
    toi: 'Diakiese',
    scene: {
      decor: 'parcelle', moment: 'midi', paysage: 'fleuve',
      personnages: [
        P('Nkaka', 'aine', 'f', 'pagne', 'brun', 'gris', 'assis', 'droite', null, 'Nge kele nduku ya Luzolo?'),
        P('Diakiese', 'ado', 'f', 'tshirt', 'cacao', 'afro', 'parle', 'gauche', null, 'Ee, nkaka.'),
        P('Luzolo', 'ado', 'f', 'robe', 'noisette', 'tresses', 'rit', 'gauche', null, null),
      ],
      objets: ['bassine', 'pondu'],
      recit: "Samedi midi à Boma. Sous le manguier, la grand-mère de Luzolo trie ses feuilles de manioc et fait signe à Diakiese de s'asseoir près d'elle. Diakiese a un grand frère, Tsasa, qui vient de se marier, et une petite sœur.",
    },
    tours: [
      T('Nkaka', 'Mbote, mwana! Nge kele nduku ya Luzolo?', "Bonjour, mon enfant ! C'est toi, l'amie de Luzolo ?", [
        J('Ee, nkaka. Zina na mono kele Diakiese.', "Oui, grand-mère. Je m'appelle Diakiese."),
        F('Luzolo kele leke na mono.', 'Luzolo est ma petite sœur.', "Luzolo n'est pas ta petite sœur (leke), c'est ton amie (nduku)."),
        F('Kwenda mbote, nkaka!', 'Au revoir, grand-mère !', "Tu viens d'arriver, et en plus c'est un au revoir. Réponds à sa question."),
      ]),
      T('Nkaka', 'Diakiese! Zina ya tata na nge kele nani?', "Diakiese ! Et ton père, comment s'appelle-t-il ?", [
        J('Zina ya tata na mono kele Nzau.', "Mon père s'appelle Nzau."),
        F('Zina na mono kele Diakiese.', "Je m'appelle Diakiese.", "Ça, elle le sait déjà. Elle demande le nom de ton père : zina ya tata."),
        F('Tata na mono ke zinga na Boma.', 'Mon père habite à Boma.', "Elle veut son nom, pas l'endroit où il habite."),
      ]),
      T('Nkaka', 'Nge kele ti bampangi?', 'Tu as des frères et sœurs ?', [
        J('Ee, nkaka: yaya ya bakala mpi leke ya nkento.', 'Oui, grand-mère : un grand frère et une petite sœur.'),
        F('Ee, mono kele ti bana.', "Oui, j'ai des enfants.", "Des enfants, à ton âge ? Elle te demande tes frères et sœurs : bampangi."),
        F('Ee, mono kele ti nkaka.', "Oui, j'ai une grand-mère.", "Elle ne parle pas des grands-parents, mais des frères et sœurs (bampangi)."),
      ]),
      T('Nkaka', 'Yaya na nge kele toko. Yandi me kwela?', "Ton grand frère est un jeune homme. Il est marié ?", [
        J('Ee, yandi me kwela. Nkento na yandi kele Ndona.', "Oui, il est marié. Sa femme s'appelle Ndona."),
        F('Ee, mono me kwela.', 'Oui, je suis mariée.', "C'est de ton frère qu'elle parle (yandi), pas de toi ! Toi, tu vas encore à l'école."),
        F('Yandi kele leke na mono.', "C'est mon petit frère.", "Tsasa est ton aîné : c'est ton yaya. Leke, c'est le plus jeune."),
      ]),
      T('Nkaka', 'Bibuti na nge ke zinga wapi?', 'Tes parents habitent où ?', [
        J('Bo ke zinga na Boma, ti leke na mono.', 'Ils habitent à Boma, avec ma petite sœur.'),
        F('Yandi ke zinga na Boma.', 'Il habite à Boma.', "Bibuti, ce sont tes deux parents : ils sont plusieurs, donc bo, pas yandi."),
        F('Bo ke zola mono mingi.', "Ils m'aiment beaucoup.", "C'est beau, mais elle t'a demandé où ils habitent (wapi)."),
      ]),
      T('Nkaka', 'Luzolo ti nge, beno ke zolana?', 'Luzolo et toi, vous vous aimez bien ?', [
        J('Ee, nkaka! Beto ke zolana bonso bampangi.', 'Oui, grand-mère ! On s’aime comme des sœurs.'),
        F('Ee, bo ke zolana mingi.', "Oui, ils s'aiment beaucoup.", "Bo, c'est « eux ». Luzolo et toi, c'est « nous » : beto."),
        F('Ee, yandi me kwela.', 'Oui, il est marié.', "On ne parle plus de ton frère. Elle veut savoir si vous deux, vous êtes de vraies amies."),
      ]),
    ],
    fin: { qui: 'Nkaka', texte: 'Mbote mingi! Nge mpi, nge kele ntekolo na mono.', fr: 'Très bien ! Toi aussi, tu es ma petite-fille.', aVerifier: true },
  },

  // ───────────────────────── c04 : Compter et acheter
  {
    id: 'c04', titre: 'Deux gobelets d’arachides', unite: 'u04',
    objectif: 'Demander un prix, marchander poliment et faire le compte juste avant de payer.',
    toi: 'Kiese',
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'savane',
      personnages: [
        P('Kiese', 'ado', 'f', 'robe', 'miel', 'nattes', 'parle', 'droite', 'argent', 'Ntalu ikwa, mama?'),
        P('Mama Nkenge', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'montre', 'gauche', null, 'Kopo mosi, nkama tatu.'),
      ],
      objets: ['arachide', 'bassine', 'verre'],
      recit: "Samedi matin au grand marché de Mbanza-Ngungu. Kiese a cinq cents francs dans la main pour acheter des arachides. Mama Nkenge les vend au gobelet, dans une grande bassine.",
    },
    tours: [
      T('Mama Nkenge', 'Mbote, mwana na mono! Nge ke zola inki?', 'Bonjour, mon enfant ! Que veux-tu ?', [
        J('Mbote, mama. Mono ke zola kusumba nguba.', "Bonjour, maman. Je veux acheter des arachides."),
        F('Mono ke zola kuteka nguba.', 'Je veux vendre des arachides.', "Kuteka, c'est vendre : c'est son travail à elle. Toi, tu viens acheter (kusumba)."),
        F('Mbote, mama. Matondo mingi!', 'Bonjour, maman. Merci beaucoup !', "Elle ne t'a encore rien donné. Dis-lui ce que tu cherches."),
      ], true),
      T('Mama Nkenge', 'Nguba yai kele mbote mingi. Tala!', 'Ces arachides sont très bonnes. Regarde !', [
        J('Ntalu ikwa, mama?', "C'est combien, maman ?"),
        F('Mono ke futa, mama.', 'Je paie, maman.', "Tu paies sans connaître le prix ? Au marché, on demande toujours d'abord."),
        F('Ntalu kele mingi, mama!', "C'est cher, maman !", "Elle n'a pas encore dit son prix ! Demande-le avant de te plaindre."),
      ]),
      T('Mama Nkenge', 'Kopo mosi, nkama tatu.', 'Un gobelet, trois cents francs.', [
        J('Nkama tatu? Ntalu kele mingi, mama! Kulumusa, pardo.', "Trois cents ? C'est cher, maman ! Baisse un peu, s'il te plaît."),
        F('Bana tatu, mama?', 'Trois enfants, maman ?', "Bana, ce sont des enfants ! Elle parle de francs : nkama tatu, trois cents."),
        F('Mono ke teka nkama tatu.', 'Je vends à trois cents.', "Ce n'est pas toi qui vends. Si tu trouves que c'est cher, demande-lui de baisser (kulumusa)."),
      ], true),
      T('Mama Nkenge', 'Ve, mwana. Nge ke zola kufuta ikwa?', 'Non, mon enfant. Tu veux payer combien ?', [
        J('Nkama zole, mama.', 'Deux cents, maman.'),
        F('Makumi zole, mama.', 'Vingt francs, maman.', "Vingt francs pour un gobelet ? Elle va éclater de rire. Propose un prix moins bas, comme nkama zole."),
        F('Nkama iya, mama.', 'Quatre cents, maman.', "Quatre cents, c'est plus que son prix ! Quand on marchande, on propose moins, pas plus."),
      ]),
      T('Mama Nkenge', 'Nkama zole? Ve. Nkama zole na makumi tanu, ntalu ya nsuka.', 'Deux cents ? Non. Deux cent cinquante, dernier prix.', [
        J('Mbote, mama. Kopo zole, nkama tanu.', "D'accord, maman. Deux gobelets pour cinq cents."),
        F('Kopo zole, nkama iya.', 'Deux gobelets pour quatre cents.', "Compte bien : deux fois deux cent cinquante, ça fait cinq cents (nkama tanu), pas quatre cents."),
        F('Kopo mosi, nkama tanu.', 'Un gobelet pour cinq cents.', "Avec cinq cents francs, tu as droit à deux gobelets à deux cent cinquante. Ne lui fais pas de cadeau !"),
      ], true),
      T('Mama Nkenge', 'Ee, kopo zole. Pesa mbongo, mwana.', "Oui, deux gobelets. Donne l'argent, mon enfant.", [
        J('Nkama tanu yai, mama.', 'Voici cinq cents, maman.'),
        F('Pesa mono mbongo, mama.', "Donne-moi l'argent, maman.", "C'est le monde à l'envers : c'est toi qui paies, c'est elle qui te sert."),
        F('Mono kele ti mbongo ve.', "Je n'ai pas d'argent.", "Tu as tes cinq cents francs dans la main ! Donne-les."),
      ]),
    ],
    fin: { qui: 'Mama Nkenge', texte: 'Matondo, mwana na mono. Kwenda mbote!', fr: 'Merci, mon enfant. Au revoir !' },
  },

  // ───────────────────────── c05 : Manger et boire
  {
    id: 'c05', titre: 'À midi, chez Mama Ndona', unite: 'u05',
    objectif: "Commander ton repas dans un petit restaurant, dire ce que tu veux boire, payer et remercier.",
    toi: 'Nzuzi',
    scene: {
      decor: 'malewa', moment: 'midi', paysage: 'savane',
      personnages: [
        P('Nzuzi', 'ado', 'f', 'uniforme', 'brun', 'tresses', 'assis', 'droite', null, 'Fufu ti madesu, mama!'),
        P('Kiala', 'ado', 'm', 'uniforme', 'ebene', 'courts', 'assis', 'droite', null, null),
        P('Mama Ndona', 'adulte', 'f', 'pagne', 'cannelle', 'foulard', 'parle', 'gauche', 'assiette', 'Beno ke zola inki?'),
      ],
      objets: ['fufu', 'haricots', 'eau'],
      recit: "Midi, la récréation, à Kikwit. Nzuzi et Kiala s'assoient sur le banc du malewa de Mama Ndona, en face de l'école. Nzuzi a cinq cents francs et un ventre qui gargouille.",
    },
    tours: [
      T('Mama Ndona', 'Mbote, bana! Beno ke zola kudia inki?', 'Bonjour, les enfants ! Qu’est-ce que vous voulez manger ?', [
        J('Mbote, mama. Mono ke zola fufu ti madesu.', 'Bonjour, maman. Je voudrais du fufu avec des haricots.'),
        F('Mono ke zola kulamba fufu.', 'Je veux cuisiner du fufu.', "Kulamba, c'est cuisiner : c'est Mama Ndona qui cuisine. Toi, tu veux manger (kudia)."),
        F('Mono ke wa nzala ve.', "Je n'ai pas faim.", "Tu as couru jusqu'ici le ventre vide ! Dis-lui plutôt ce que tu veux manger."),
      ]),
      T('Mama Ndona', 'Fufu ti madesu. Nge ke zola makayabu mpi?', 'Fufu et haricots. Tu veux aussi du poisson salé ?', [
        J('Ve, mama, matondo. Madesu kaka.', 'Non merci, maman. Juste les haricots.'),
        F('Ee, mono ke zola malafu.', "Oui, je veux de l'alcool.", "Malafu, c'est une boisson alcoolisée : pas pour une élève, et encore moins à la récréation !"),
        F('Ve, mono ke zola madesu ve.', 'Non, je ne veux pas de haricots.', "Tu viens justement de commander des haricots ! Elle te demande seulement si tu veux du poisson salé en plus."),
      ]),
      T('Kiala', 'Nzuzi, nge ke zola kunwa inki?', 'Nzuzi, tu veux boire quoi ?', [
        J('Mono ke zola masa.', "Je veux de l'eau."),
        F('Mono ke zola kudia masa.', "Je veux manger de l'eau.", "L'eau, on la boit (kunwa), on ne la mange pas (kudia)."),
        F('Mono ke zola mampa.', 'Je veux du pain.', "Le pain, ça ne se boit pas ! Kiala te demande une boisson."),
      ]),
      T('Mama Ndona', 'Ntalu kele nkama tanu. Nge kele ti mbongo?', 'Ça fait cinq cents francs. Tu as l’argent ?', [
        J('Ee, mama. Nkama tanu yai.', 'Oui, maman. Voici cinq cents.'),
        F('Ntalu ikwa?', "C'est combien ?", "Elle vient de te le dire : nkama tanu, cinq cents francs."),
        F('Mono kele ti nzala.', "J'ai faim.", "Elle te demande si tu as l'argent, pas si tu as faim. Ça, elle l'a deviné !"),
      ], true),
      T('Mama Ndona', 'Madia na nge yai. Dia mbote!', 'Voici ton repas. Bon appétit !', [
        J('Matondo, mama!', 'Merci, maman !'),
        F('Kwenda mbote, mama!', 'Au revoir, maman !', "Personne ne part : tu restes manger, et elle reste à son malewa. Remercie-la pour l'assiette."),
        F('Mono me dia.', "J'ai mangé.", "Tu n'as pas encore touché à ton assiette ! « Me dia », c'est quand c'est fini."),
      ], true),
      T('Kiala', 'Madesu ya Mama Ndona kele mbote?', 'Ils sont bons, les haricots de Mama Ndona ?', [
        J('Ee, mbote mingi! Mono ke zola yo mingi.', "Oui, très bons ! J'adore ça."),
        F('Ve, mono ke zola fufu ve.', "Non, je n'aime pas le fufu.", "Tu dévores ton fufu, et en plus Kiala parle des haricots. Mama Ndona t'entend, fais attention !"),
        F('Ee, mono ke wa nzala ya masa.', "Oui, j'ai soif.", "Il te demande si les haricots sont bons, pas si tu as soif."),
      ]),
      T('Mama Ndona', 'Nge me dia mbote? Nge ke zola diaka?', 'Tu as bien mangé ? Tu en veux encore ?', [
        J('Ve, mama. Mono me dia mbote, matondo.', "Non, maman. J'ai bien mangé, merci."),
        F('Mono me dia ve.', "Je n'ai pas mangé.", "Ton assiette est vide ! « Me dia », c'est « j'ai mangé » : dis-le, et remercie."),
        F('Ee, mono ke zola kunwa malafu.', "Oui, je veux boire de l'alcool.", "Malafu, c'est de l'alcool. Ce n'est pas pour toi, surtout avant de retourner en classe."),
      ]),
    ],
    fin: { qui: 'Mama Ndona', texte: 'Mbote. Beno kwenda mbote na nzo-nkanda!', fr: "Bien. Retournez bien à l'école !" },
  },

  // ───────────────────────── c06 : La maison et la journée
  {
    id: 'c06', titre: 'Comment se passe une journée ici ?', unite: 'u06',
    objectif: "Expliquer à ton cousin comment se passe une journée à la maison, du lever au coucher, et qui fait quoi.",
    toi: 'Lukau',
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'savane',
      personnages: [
        P('Ntoni', 'ado', 'm', 'chemise', 'noisette', 'ras', 'parle', 'droite', null, 'Beno ke telama na ngunga ikwa?'),
        P('Lukau', 'ado', 'm', 'tshirt', 'cacao', 'courts', 'assis', 'gauche', null, 'Na ngunga ya sambanu.'),
      ],
      objets: ['lampe', 'chaise', 'balai'],
      recit: "Sept heures du soir à Bandundu-ville. Ntoni, arrivé du village ce matin, est assis dans la cour avec son cousin Lukau, la lampe posée par terre. Il veut tout savoir pour ne pas se tromper demain.",
    },
    tours: [
      T('Ntoni', 'Lukau, na suka beno ke telama na ngunga ikwa?', "Lukau, le matin, vous vous levez à quelle heure ?", [
        J('Beto ke telama na ngunga ya sambanu.', 'On se lève à six heures.'),
        F('Beto ke lala na ngunga ya sambanu.', 'On se couche à six heures.', "Il demande l'heure du lever (kutelama), pas du coucher (kulala)."),
        F('Na nkokila.', 'Le soir.', "Se lever le soir ? Il parle du matin (suka) : donne-lui l'heure."),
      ], true),
      T('Ntoni', 'Na nima, beto ke sala inki?', 'Et après, on fait quoi ?', [
        J('Beto ke yobila, mpi beto ke dia madia ya suka.', 'On se lave, et on prend le petit-déjeuner.'),
        F('Beto ke lala diaka.', 'On se rendort.', "Ce serait bien, mais non ! Après le lever, on se lave et on mange avant l'école."),
        F('Beto ke dia madia ya nkokila.', 'On prend le repas du soir.', "Le repas du soir, le matin ? C'est madia ya suka qu'on mange au réveil."),
      ]),
      T('Ntoni', 'Nani ke komba lupangu?', 'Qui balaie la parcelle ?', [
        J('Mayala ke komba lupangu konso suka.', 'Mayala balaie la parcelle tous les matins.'),
        F('Lupangu ke komba Mayala.', 'La parcelle balaie Mayala.', "L'ordre des mots compte : celui qui fait l'action vient d'abord. Mayala ke komba lupangu."),
        F('Mayala ke lala na lupangu.', 'Mayala dort dans la parcelle.', "Il te demande qui balaie (kukomba), pas qui dort dehors !"),
      ]),
      T('Ntoni', 'Mono lenda sadisa yandi?', "Je peux l'aider ?", [
        J('Ee, mbote mingi! Nge ta komba ti yandi.', 'Oui, très bien ! Tu balaieras avec elle.'),
        F('Komba ve!', 'Ne balaie pas !', "Refuser l'aide de ton cousin, c'est le vexer dès le premier jour. Et Mayala sera contente d'avoir de l'aide."),
        F('Ee, yandi ke sadisa nge.', "Oui, elle t'aide.", "Tu as inversé : c'est Ntoni qui propose d'aider Mayala, pas l'inverse."),
      ], true),
      T('Ntoni', 'Na nkokila, nani ke lamba madia?', 'Le soir, qui fait la cuisine ?', [
        J('Mama ke lamba na kikuku.', 'Maman cuisine dans la cuisine.'),
        F('Mama ke komba na kikuku.', 'Maman balaie dans la cuisine.', "Kukomba, c'est balayer. Pour cuisiner, c'est kulamba."),
        F('Mama ke lala na kikuku.', 'Maman dort dans la cuisine.', "Personne ne dort dans la cuisine ! Il te demande qui prépare le repas."),
      ]),
      T('Ntoni', 'Mpi beto ke lala na ngunga ikwa?', 'Et on se couche à quelle heure ?', [
        J('Beto ke lala na ngunga ya kumi.', 'On se couche à dix heures.'),
        F('Beto ke telama na ngunga ya kumi.', 'On se lève à dix heures.', "Se lever à dix heures un jour d'école ? Papa Ngoma ne laisserait jamais faire. Il demande l'heure du coucher."),
        F('Beto ke lala ve.', 'On ne dort pas.', "Bien sûr que vous dormez ! Donne-lui l'heure du coucher."),
      ], true),
      T('Ntoni', 'Mono me lemba mingi. Beto kwenda kulala!', 'Je suis très fatigué. Allons dormir !', [
        J('Ee, beto kwenda. Mono ta zima mwinda.', "Oui, allons-y. J'éteins la lampe."),
        F('Ee, beto kwenda kukomba.', 'Oui, allons balayer.', "Balayer en pleine nuit ? Ntoni veut dormir, pas faire le ménage."),
        F('Telama, Ntoni!', 'Lève-toi, Ntoni !', "C'est ce qu'on dit le matin pour réveiller quelqu'un. Là, il va se coucher."),
      ], true),
    ],
    fin: { qui: 'Ntoni', texte: 'Lala mbote, Lukau!', fr: 'Bonne nuit, Lukau !', aVerifier: true },
  },

  // ───────────────────────── c07 : Le corps et la santé
  {
    id: 'c07', titre: 'Ma petite sœur a de la fièvre', unite: 'u07',
    objectif: "Expliquer à l'infirmière et au médecin ce qu'a ta petite sœur, et bien retenir comment lui donner son médicament.",
    toi: 'Malanda',
    scene: {
      decor: 'centre-de-sante', moment: 'matin', paysage: 'savane',
      personnages: [
        P('Malanda', 'ado', 'm', 'tshirt', 'brun', 'ras', 'porte', 'droite', 'bebe', 'Leke na mono, Vuvu.'),
        P("L'infirmière", 'adulte', 'f', 'blouse', 'miel', 'chignon', 'ecoute', 'gauche', 'cahier', 'Yandi ke wa mpasi wapi?'),
        P('Le docteur', 'adulte', 'm', 'blouse', 'ebene', 'ras', 'debout', 'gauche', null, null),
      ],
      objets: ['chaise'],
      recit: "Sept heures du matin au centre de santé de Mbanza-Ngungu. Maman est restée au lit avec la fièvre, alors c'est Malanda qui amène la petite Vuvu, qui pleure depuis la nuit et a mal à la tête.",
    },
    tours: [
      T("L'infirmière", 'Mbote, mwana. Nani kele na maladi?', 'Bonjour, mon garçon. Qui est malade ?', [
        J('Mbote, mama. Leke na mono, Vuvu.', 'Bonjour, madame. Ma petite sœur, Vuvu.'),
        F('Mono kele na maladi.', 'Je suis malade.', "Ce n'est pas toi qui es malade, c'est Vuvu. Sinon, l'infirmière va t'examiner à sa place !"),
        F('Mono kele munganga.', 'Je suis médecin.', "Tu n'es pas médecin, tu es venu en voir un ! Dis qui est malade."),
      ]),
      T("L'infirmière", 'Yandi ke wa mpasi wapi?', 'Où a-t-elle mal ?', [
        J('Yandi ke wa mpasi na ntu.', 'Elle a mal à la tête.'),
        F('Mono ke wa mpasi na ntu.', "J'ai mal à la tête.", "C'est Vuvu qui a mal : yandi, pas mono."),
        F('Yandi ke wa nzala.', 'Elle a faim.', "La faim n'est pas une douleur. L'infirmière demande où elle a mal (mpasi)."),
      ]),
      T("L'infirmière", 'Yandi ke wa madidi?', 'Elle a froid, elle frissonne ?', [
        J('Ee, mama. Mpi yandi ke dila mingi.', 'Oui, madame. Et elle pleure beaucoup.'),
        F('Ee, yandi me beluka.', 'Oui, elle est guérie.', "Si elle était guérie, vous ne seriez pas là ! Et ça ne répond pas à la question du froid."),
        F('Ee, mono ke dila mingi.', 'Oui, je pleure beaucoup.', "C'est Vuvu qui pleure, pas toi. Parle d'elle : yandi."),
      ], true),
      T("L'infirmière", 'Yandi me dia bubu?', "Elle a mangé aujourd'hui ?", [
        J('Ve, mama. Yandi me dia ve.', "Non, madame. Elle n'a pas mangé."),
        F('Ee, mono me dia mbote.', "Oui, j'ai bien mangé.", "On parle de Vuvu, pas de toi. Et ton petit-déjeuner n'intéresse pas l'infirmière !"),
        F('Ve, yandi me nwa nkisi.', 'Non, elle a pris un médicament.', "Elle te demande si Vuvu a mangé, pas si elle a pris un médicament."),
      ]),
      T("L'infirmière", 'Munganga ta mona yandi. Vanda na kiti yina.', 'Le médecin va la voir. Assieds-toi sur cette chaise.', [
        J('Matondo, mama.', 'Merci, madame.'),
        F('Mono ta beluka?', 'Je vais guérir ?', "Toi, tu n'es pas malade. Remercie l'infirmière et va t'asseoir avec Vuvu."),
        F('Ve, mono ke kwenda na zandu.', 'Non, je vais au marché.', "Laisser ta petite sœur malade pour aller au marché ? Assieds-toi et attends le médecin."),
      ]),
      T('Le docteur', 'Nkisi yai. Pesa yandi mbala zole: na suka mpi na nkokila.', 'Voici le médicament. Donne-le-lui deux fois : le matin et le soir.', [
        J('Mbala zole: na suka mpi na nkokila. Matondo, munganga!', 'Deux fois : le matin et le soir. Merci, docteur !'),
        F('Mbala tatu na kilumbu?', 'Trois fois par jour ?', "Écoute bien : il a dit mbala zole, deux fois. Avec un médicament, on ne se trompe pas."),
        F('Mono ta nwa yo.', 'Je le prendrai.', "Le médicament est pour Vuvu, pas pour toi ! Répète bien comment le lui donner."),
      ]),
      T('Le docteur', 'Mpi pesa yandi masa mingi.', "Et donne-lui beaucoup d'eau.", [
        J('Ee, munganga. Yandi ta beluka?', 'Oui, docteur. Elle va guérir ?'),
        F('Ee, mono ta pesa yandi malafu.', "Oui, je lui donnerai de l'alcool.", "Malafu, c'est de l'alcool ! Il a dit masa, de l'eau. Jamais d'alcool pour un enfant."),
        F('Ee, mono ta nwa masa mingi.', "Oui, je boirai beaucoup d'eau.", "C'est à Vuvu qu'il faut donner de l'eau : pesa yandi masa."),
      ]),
    ],
    fin: { qui: 'Le docteur', texte: 'Ee, malembe-malembe. Kwenda mbote, mwana!', fr: 'Oui, petit à petit. Au revoir, mon garçon !' },
  },

  // ───────────────────────── c08 : En ville
  {
    id: 'c08', titre: 'À ton tour de montrer le chemin', unite: 'u08',
    objectif: "Indiquer le chemin de l'église à un monsieur perdu : tout droit, à droite, en haut, près de l'hôpital.",
    toi: 'Ndombasi',
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'fleuve',
      personnages: [
        P('Ndombasi', 'ado', 'm', 'chemise', 'noisette', 'courts', 'montre', 'droite', null, 'Kwenda na ntwala!'),
        P('Tata Makaya', 'adulte', 'm', 'costume', 'cannelle', 'ras', 'ecoute', 'gauche', null, 'Dibundu kele wapi?'),
      ],
      objets: ['taxi-bus', 'eglise'],
      recit: "Le lendemain, à midi, Ndombasi revient de l'hôpital où travaille sa tante, à Matadi. Un monsieur en costume, tout juste descendu d'un bus, tourne sur lui-même au coin de la rue. Ndombasi, qui connaît maintenant le chemin, s'approche.",
    },
    tours: [
      T('Tata Makaya', 'Mbote, mwana. Pardo, dibundu kele wapi?', "Bonjour, mon garçon. S'il te plaît, où est l'église ?", [
        J('Mbote, tata. Dibundu kele ntama ve.', "Bonjour, monsieur. L'église n'est pas loin."),
        F('Mono ke sosa dibundu.', "Je cherche l'église.", "C'est lui qui cherche, et toi, tu connais le chemin ! Rassure-le."),
        F('Lupitalu kele wapi?', "Où est l'hôpital ?", "Il t'a demandé l'église, et tu lui poses une autre question au lieu de répondre."),
      ]),
      T('Tata Makaya', 'Mono ke kwenda na makulu to na bisi?', 'J’y vais à pied ou en bus ?', [
        J('Na makulu, tata. Yo kele pene-pene.', "À pied, monsieur. C'est tout près."),
        F('Na bisi, yo kele ntama mingi.', "En bus, c'est très loin.", "Tu viens de dire que ce n'était pas loin ! Ne l'envoie pas reprendre un bus pour rien."),
        F('Mono ke kwenda na makulu.', "Moi, j'y vais à pied.", "Il ne demande pas comment toi tu y vas, mais comment lui doit y aller."),
      ], true),
      T('Tata Makaya', 'Mbote. Mono ke kwenda na ntwala?', "D'accord. Je vais tout droit ?", [
        J('Ee, kwenda na ntwala tii na zandu.', "Oui, allez tout droit jusqu'au marché."),
        F('Ee, kwenda na nima.', 'Oui, allez en arrière.', "Nima, c'est derrière : il partirait dans le mauvais sens. Le marché est devant (ntwala)."),
        F('Ee, mono ke kwenda na zandu.', 'Oui, je vais au marché.', "Ce n'est pas toi qui y vas. Explique-lui son chemin, à lui."),
      ]),
      T('Tata Makaya', 'Na zandu, mono ke kwenda na diboko ya kitata?', 'Au marché, je prends à droite ?', [
        J('Ee, kwenda na diboko ya kitata, mpi mata nzila.', 'Oui, prenez à droite, et montez la rue.'),
        F('Ve, kwenda na diboko ya kimama.', 'Non, prenez à gauche.', "Souviens-toi de Mama Bazola : après le marché, c'est à droite (diboko ya kitata). À gauche, il se perdrait."),
        F('Ee, mpi lumuka nzila.', 'Oui, et descendez la rue.', "L'église est en haut, près de l'hôpital : il faut monter (kumata), pas descendre."),
      ]),
      T('Tata Makaya', 'Dibundu kele na zulu?', "L'église est en haut ?", [
        J('Ee, na zulu, pene-pene ya lupitalu.', "Oui, en haut, près de l'hôpital."),
        F('Ve, yo kele na nsi, pene-pene ya nzadi.', 'Non, elle est en bas, près du fleuve.', "C'est faux : l'église est en haut (na zulu), à côté de l'hôpital."),
        F('Ee, kota na lupitalu.', "Oui, entrez à l'hôpital.", "Il n'est pas malade ! L'hôpital sert seulement de repère pour trouver l'église."),
      ]),
      T('Tata Makaya', 'Matondo mingi, mwana! Nge kele mwana ya Matadi?', 'Merci beaucoup, mon garçon ! Tu es d’ici, de Matadi ?', [
        J('Ve, tata. Mono me katuka na Boma.', 'Non, monsieur. Je viens de Boma.'),
        F('Ee, mono kele mwana ya Matadi.', 'Oui, je suis de Matadi.', "Tu es arrivé de Boma il y a deux jours ! Dis la vérité : tu viens de Boma."),
        F('Ve, mono ke zinga na lupitalu.', "Non, j'habite à l'hôpital.", "Tu vas voir ta tante à l'hôpital, tu n'y habites pas ! Dis plutôt d'où tu viens."),
      ]),
      T('Tata Makaya', 'Na Boma! Mbote. Bikala mbote, mwana!', 'De Boma ! Très bien. Au revoir, mon garçon !', [
        J('Kwenda mbote, tata!', 'Au revoir, monsieur !'),
        F('Bikala mbote, tata!', 'Au revoir, monsieur !', "C'est lui qui part vers l'église, toi tu restes. À celui qui part, on dit « kwenda mbote »."),
        F('Mbote, tata! Nge kele mbote?', 'Bonjour, monsieur ! Vous allez bien ?', "Vous vous quittez : ce n'est plus le moment de dire bonjour."),
      ]),
    ],
    fin: { qui: 'Tata Makaya', texte: 'Nzambi kusakumuna nge!', fr: 'Que Dieu te bénisse !', aVerifier: true },
  },

  // ───────────────────────── c09 : Hier et demain
  {
    id: 'c09', titre: 'Pourquoi tu n’étais pas au match ?', unite: 'u09',
    objectif: "Raconter à un ami ce que tu as fait hier, et promettre ce que tu feras demain, sans mélanger les temps.",
    toi: 'Mbemba',
    scene: {
      decor: 'terrain-foot', moment: 'soir', paysage: 'fleuve',
      personnages: [
        P('Mpemba', 'ado', 'm', 'sport', 'ebene', 'ras', 'parle', 'droite', 'ballon', 'Mazono nge vandaka wapi?'),
        P('Mbemba', 'ado', 'm', 'sport', 'cannelle', 'courts', 'ecoute', 'gauche', null, null),
      ],
      objets: ['ballon'],
      recit: "Dimanche, cinq heures du soir, sur le terrain de terre de Boma. Mpemba, le gardien, attend Mbemba les bras croisés : samedi, l'équipe a joué sans lui. Mbemba, lui, était à Matadi avec son grand frère, pour voir Mama Lusamba à l'hôpital.",
    },
    tours: [
      T('Mpemba', 'Mbemba! Mazono nge vandaka wapi?', 'Mbemba ! Tu étais où, hier ?', [
        J('Mazono mono kwendaka na Matadi ti yaya na mono.', 'Hier, je suis allé à Matadi avec mon grand frère.'),
        F('Mbasi mono ta kwenda na Matadi.', "Demain, j'irai à Matadi.", "Mbasi, c'est demain, et ta, le futur. Mpemba te parle d'hier (mazono) : raconte au passé, avec -aka."),
        F('Mono ke kwenda na Matadi.', 'Je vais à Matadi.', "Tu es là, sur le terrain ! C'est hier que tu y es allé : kwendaka."),
      ]),
      T('Mpemba', 'Beno salaka inki kuna?', 'Vous avez fait quoi, là-bas ?', [
        J('Beto kwendaka kutala Mama Lusamba na lupitalu.', "On est allés voir Mama Lusamba à l'hôpital."),
        F('Beto ta kwenda kutala Mama Lusamba.', 'Nous irons voir Mama Lusamba.', "C'est déjà fait, c'était hier ! Le futur (ta) ne va pas ici."),
        F('Mono ke tala Mama Lusamba.', 'Je regarde Mama Lusamba.', "Elle n'est pas sur le terrain ! Raconte ce que vous avez fait hier, au passé."),
      ]),
      T('Mpemba', 'Yandi kele mbote bubu?', "Elle va bien, aujourd'hui ?", [
        J('Ee, yandi me beluka fioti.', 'Oui, elle va un peu mieux.'),
        F('Ee, yandi ta beluka mazono.', 'Oui, elle guérira hier.', "Ta (le futur) et mazono (hier) ne vont pas ensemble : c'est impossible ! Dis qu'elle va un peu mieux : me beluka fioti."),
        F('Ve, yandi kele munganga.', 'Non, elle est médecin.', "Mama Lusamba est la malade, pas le médecin. Mpemba veut savoir comment elle va aujourd'hui."),
      ]),
      T('Mpemba', 'Mbote. Mazono beto nungaka!', 'Tant mieux. Hier, on a gagné !', [
        J('Kiese mingi! Mono ke sepela.', 'Quelle joie ! Je suis content.'),
        F('Ee, mono vandaka ti beno.', "Oui, j'étais avec vous.", "Non, tu étais à Matadi ! Tu ne peux pas dire que tu as joué. Réjouis-toi plutôt avec lui."),
        F('Beto ta nunga mazono.', 'Nous gagnerons hier.', "Encore le futur avec hier ! Le match est fini, et ils ont gagné : félicite-le."),
      ], true),
      T('Mpemba', 'Mbasi na nkokila beto ta sala diaka. Nge ta kwisa?', 'Demain soir, on s’entraîne encore. Tu viendras ?', [
        J('Ee, mbasi mono ta kwisa.', 'Oui, demain je viendrai.'),
        F('Ee, mazono mono kwisaka.', 'Oui, hier je suis venu.', "Il te parle de demain (mbasi), et tu réponds avec hier et le passé. Promets au futur : ta kwisa."),
        F('Ee, mono ta vila.', "Oui, j'oublierai.", "Promettre d'oublier ? Mpemba va se fâcher pour de bon ! Kuvila, c'est oublier."),
      ], true),
      T('Mpemba', 'Nge ta kwisa na ngunga ikwa?', 'Tu viendras à quelle heure ?', [
        J('Na ngunga ya iya, na nima ya nzo-nkanda.', "À quatre heures, après l'école."),
        F('Na mpimpa.', 'La nuit.', "On ne joue pas au ballon dans le noir ! Donne-lui une heure de l'après-midi."),
        F('Mazono na ngunga ya iya.', 'Hier, à quatre heures.', "Hier, c'est passé. Il demande à quelle heure tu viendras demain."),
      ], true),
    ],
    fin: { qui: 'Mpemba', texte: 'Mbote! Kuvila ve: mbasi, ngunga ya iya!', fr: "D'accord ! N'oublie pas : demain, quatre heures !" },
  },

  // ───────────────────────── c10 : L'école et le travail
  {
    id: 'c10', titre: 'Zola aide Kiala', unite: 'u10',
    objectif: "Aider un camarade à faire son devoir, parler du métier de chacun et expliquer pourquoi l'école compte.",
    toi: 'Zola',
    scene: {
      decor: 'salle-de-classe', moment: 'soir', paysage: 'savane',
      personnages: [
        P('Kiala', 'ado', 'm', 'uniforme', 'ebene', 'courts', 'assis', 'droite', 'cahier', 'Nge lenda sadisa mono?'),
        P('Zola', 'ado', 'f', 'uniforme', 'cacao', 'tresses', 'parle', 'gauche', 'livre', 'Ee, Kiala.'),
      ],
      objets: ['tableau-noir', 'cahier', 'stylo'],
      recit: "Cinq heures du soir, dans une classe vide de Kikwit. Zola a promis à Tata Mukoko d'aider les autres élèves le soir. Kiala est le premier : il tourne et retourne son cahier devant la question du devoir.",
    },
    tours: [
      T('Kiala', 'Zola, keti nge lenda sadisa mono?', "Zola, est-ce que tu peux m'aider ?", [
        J('Ee, Kiala. Nge ke zola inki?', "Oui, Kiala. Qu'est-ce qu'il te faut ?"),
        F('Ee, nge lenda sadisa mono.', "Oui, tu peux m'aider.", "Tu as tout inversé : c'est Kiala qui demande de l'aide, et c'est toi qui aides."),
        F('Keti nge lenda sadisa mono?', "Est-ce que tu peux m'aider ?", "Tu lui renvoies sa propre question. Réponds-lui : oui ou non ?"),
      ]),
      T('Kiala', 'Mono ke zaba ve mvutu ya ngiufula yai.', 'Je ne connais pas la réponse à cette question.', [
        J('Tanga ngiufula diaka, malembe.', 'Relis la question, doucement.'),
        F('Mono mpi ke zaba ve mvutu.', 'Moi non plus, je ne connais pas la réponse.', "Tu es là pour l'aider ! Commence par lui faire relire la question."),
        F('Lala, Kiala.', 'Dors, Kiala.', "Ce n'est pas l'heure de dormir, c'est l'heure du devoir."),
      ], true),
      T('Kiala', '« Sambu na inki bantu ke sala kisalu? »', '« Pourquoi les gens travaillent-ils ? »', [
        J('Sambu bo fwete dia, mpi bo fwete sadisa dibuta na bo.', 'Parce qu’ils doivent manger et aider leur famille.'),
        F('Bantu ke sala kisalu na kilanga.', 'Les gens travaillent au champ.', "Ça dit où ils travaillent, pas pourquoi. La question commence par « sambu na inki » : réponds avec « sambu »."),
        F('Inki mutindu bantu ke sala?', 'Comment les gens travaillent-ils ?', "Tu poses une autre question au lieu de répondre. Il faut une réponse qui commence par sambu, parce que."),
      ], true),
      T('Kiala', 'Mbote! Mono ke sonika yo. Mpi nge, na nima nge ta vanda inki?', 'Super ! Je l’écris. Et toi, plus tard, tu seras quoi ?', [
        J('Mono ta vanda munganga. Mpi nge?', 'Je serai médecin. Et toi ?'),
        F('Mono vandaka munganga.', "J'étais médecin.", "Vandaka, c'est le passé : tu n'as jamais été médecin ! Pour plus tard, c'est le futur : ta vanda."),
        F('Munganga ta vanda mono.', 'Le médecin sera moi.', "L'ordre des mots est à l'envers. Commence par toi : mono ta vanda munganga."),
      ]),
      T('Kiala', 'Mono ta sala na kilanga ti tata na mono.', 'Moi, je travaillerai au champ avec mon père.', [
        J('Kisalu yai kele mbote! Kansi nge fwete longuka mpi.', "C'est un bon travail ! Mais tu dois étudier aussi."),
        F('Ve, nge lenda sala ve.', 'Non, tu ne peux pas.', "Décourager un ami, ce n'est pas gentil, et c'est faux. Le travail du champ est un vrai métier."),
        F('Mono ke sala na kilanga.', 'Je travaille au champ.', "C'est de Kiala qu'on parle, pas de toi. Réponds à ce qu'il te dit."),
      ]),
      T('Kiala', 'Sambu na inki mono fwete longuka? Mono ta sala na kilanga!', 'Pourquoi je dois étudier ? Je vais travailler au champ !', [
        J('Sambu nge fwete tanga, sonika mpi tanga mbongo.', "Parce que tu dois lire, écrire et compter ton argent."),
        F('Sambu nge kele mwana ya nzo-nkanda ve.', "Parce que tu n'es pas élève.", "Il est assis à côté de toi en uniforme ! Donne-lui une vraie raison d'étudier."),
        F('Keti nge fwete longuka?', 'Est-ce que tu dois étudier ?', "Il vient de te poser la question, ne la lui renvoie pas. Réponds avec sambu."),
      ]),
      T('Kiala', 'Nge kele na mayele, Zola! Matondo mingi.', "Tu es intelligente, Zola ! Merci beaucoup.", [
        J('Mbote. Mbasi beto ta longuka diaka.', 'De rien. Demain, on travaillera encore.'),
        F('Ee, mono kele na mayele, nge ve.', "Oui, moi je suis intelligente, pas toi.", "Se vanter et rabaisser son ami, ça casse une amitié. Encourage-le plutôt."),
        F('Mono ta sadisa nge ve.', 'Je ne t’aiderai pas.', "Tu viens de l'aider, et tu as promis d'aider les autres le soir ! Propose-lui de revenir demain."),
      ]),
    ],
    fin: { qui: 'Kiala', texte: 'Ee, mbasi na nkokila. Bikala mbote, Zola!', fr: 'Oui, demain soir. Au revoir, Zola !' },
  },
];

writeFileSync(process.argv[2], JSON.stringify({ conversations }, null, 2) + '\n');
console.log('écrit', conversations.length, 'conversations');
