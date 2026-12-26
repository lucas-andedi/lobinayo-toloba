// Unité 35 (niveau 4, la vie de tous les jours) : Bien vivre entre voisins.
// Le feuilleton : à Mbuji-Mayi, quartier Kanshi, Mamu Mbombo, son fils Ilunga,
// seize ans, et leur voisin, Tatu Kayembe. L'eau partagée pendant la coupure,
// les chaises prêtées pour une fête et la promesse oubliée, ce que chacun
// donne et fait pour l'autre, puis la nuit de musique et la paix retrouvée.
// Mots relevés dans le corpus de textes traduits (contrat §13) : muena
// mutumba, kuabanyangana, buimpe, kukumbula, kuvuluka, kulaya, dilaya, kukumbaja
// dilaya, kupua muoyo, bululame, cindi, ciudi, cidiye, citudi, cinudi, cidibu,
// kusomba mu ditalala.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-relatif',
    titre: 'Ce que tu peux, ce que nous avons : ciudi, citudi…',
    resume: "« Ce que je…, ce que tu… » se dit ci- collé au verbe être : cindi, ciudi, cidiye, citudi, cinudi, cidibu. Tudi tuabanyangana citudi naci : nous partageons ce que nous avons.",
    blocs: [
      texte("Pour dire « ce que tu peux faire » ou « ce que nous avons », le ciluba part du verbe être, ndi, udi, tudi…, et lui colle devant la marque ci- de cintu, la chose : ciudi mua kuenza, ce que tu peux faire. C'est le même geste que pour « quand » (pandi, paudi…), avec ci- à la place de pa-. Le verbe qui suit garde sa forme habituelle."),
      tableau(['Personne', 'Ce que…', 'Exemple'], [
        ['je', 'cindi', 'Ndi nkupesha cindi naci.'],
        ['tu', 'ciudi', 'Enza ciudi mua kuenza.'],
        ['il, elle', 'cidiye', 'Udi wenza cidiye mua kuenza.'],
        ['nous', 'citudi', 'Tudi tuabanyangana citudi naci.'],
        ['vous', 'cinudi', 'Cinudi nuenza cidi cimpe.'],
        ['ils, elles', 'cidibu', 'Ndi mumanye cidibu benza.']
      ]),
      texte("Naci veut dire « avec cela » : citudi naci, mot à mot « ce que nous sommes avec ». Et quand la chose a un nom, le début suit ce nom : mudimu utudi tuenza, le travail que nous faisons ; c'est la marque de mudimu, u-, qui remplace ci-."),
      exemples(
        X('Tudi tuabanyangana citudi naci.', 'Nous partageons ce que nous avons.'),
        X('Enza ciudi mua kuenza.', 'Fais ce que tu peux.'),
        X('Mamu Mbombo udi wenza cidiye mua kuenza.', "Maman Mbombo fait ce qu'elle peut."),
        X('Ndi nkupesha cindi naci.', "Je te donne ce que j'ai."),
        X('Mudimu utudi tuenza udi mukole.', 'Le travail que nous faisons est dur.'),
        X('Cinudi nuenza cidi cimpe.', 'Ce que vous faites est bien.', true),
        X('Ndi mumanye cidibu benza.', "Je sais ce qu'ils font.", true)
      ),
      astuce("Compare : tudi naci, nous l'avons ; citudi naci, ce que nous avons. Une syllabe devant, et la phrase entière devient un nom qu'on peut partager, donner, oublier.")
    ]
  }
];

const mbombo = (pose, regard, bulle = null, tient = null) => Pe('Mamu Mbombo', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const ilunga = (pose, regard, bulle = null, tient = null) => Pe('Ilunga', 'ado', 'm', 'tshirt', 'ebene', 'afro', pose, regard, tient, bulle);
const kayembe = (pose, regard, bulle = null, tient = null) => Pe('Tatu Kayembe', 'aine', 'm', 'chemise', 'cacao', 'gris', pose, regard, tient, bulle);

export const unite = {
  id: 'u35',
  titre: 'Bien vivre entre voisins',
  objectif: 'Parler de ses voisins, partager et accueillir, promettre et tenir parole, dire qu’on a oublié, s’excuser pour le bruit et vivre en paix, et dire « ce que » l’on a ou l’on fait.',
  grammaire: ['g-relatif'],
  culture: {
    titre: 'Bena mutumba : la famille d’à côté',
    texte:
      "À Mbuji-Mayi, les voisins, bena mutumba, sont presque une seconde famille. Quand l'eau manque, et elle manque souvent à Kanshi, celui qui a encore des bidons pleins en donne à la maison d'à côté. Pour un mariage ou un deuil, on prête ses chaises, ses marmites, sa cour entière ; les enfants passent d'une parcelle à l'autre comme chez eux. Partager se dit kuabanya ; kuabanyangana, c'est partager entre soi, chacun avec l'autre.\n\nCette vie si proche demande des égards : rendre ce qu'on a emprunté, tenir sa promesse, dilaya, baisser la musique quand la nuit tombe. Une personne droite, sur qui l'on peut compter, est muena bululame. Et quand un voisin se fâche, on ne laisse pas la dispute durer : on va le voir, on demande pardon, et l'on retrouve ditalala, la paix."
  },
  lecons: [
    {
      id: 'u35-l1', titre: "L'eau de la voisine", type: 'vocabulaire',
      lex: [
        L('muena-mutumba', 'muena mutumba', 'voisin', 'expression', { af: ['voisine'], pl: 'bena mutumba', ex: ['Tatu Kayembe udi muena mutumba wetu.', 'Papa Kayembe est notre voisin.'] }),
        L('kuabanyangana', 'kuabanyangana', 'partager entre soi', 'verbe', { af: ['se partager'], ex: ['Tudi tuabanyangana bidia ne bena mutumba.', 'Nous partageons la nourriture avec les voisins.'], note: 'Tu connais kuabanya, partager ; -angan- ajoute « les uns avec les autres ».' }),
        L('buimpe', 'buimpe', 'bonté', 'nom', { af: ['gentillesse'], cl: '14 (bu-)', ex: ['Buimpe budi ne mushinga.', 'La bonté est précieuse.'], note: 'De -impe, bon : muimpe, bimpe.' }),
        L('kukumbula', 'kukumbula', 'rendre visite', 'verbe', { af: ['visiter'], ex: ['Mamu Mbombo udi ukumbula Tatu Kayembe.', 'Maman Mbombo rend visite à Papa Kayembe.'] }),
        L('kuvuluka', 'kuvuluka', 'se souvenir de', 'verbe', { af: ['penser à'], ex: ['Tatu Kayembe udi uvuluka bana bende.', 'Papa Kayembe pense à ses enfants.'] })
      ],
      phrases: [
        P('Tatu Kayembe udi muena mutumba wetu.', 'Papa Kayembe est notre voisin.'),
        P('Tudi tuabanyangana bidia ne bena mutumba.', 'Nous partageons la nourriture avec les voisins.'),
        P('Buimpe budi ne mushinga.', 'La bonté est précieuse.'),
        P('Tatu Kayembe udi utuakidila bimpe.', 'Papa Kayembe nous accueille bien.'),
        P('Tatu Kayembe udi muena mutumba muimpe.', 'Papa Kayembe est un bon voisin.'),
        P('Tudi tuabanyangana mayi.', "Nous partageons l'eau."),
        P('Mamu Mbombo udi ne bena mutumba ba bungi.', 'Maman Mbombo a beaucoup de voisins.'),
        P('Mamu Mbombo udi ukumbula Tatu Kayembe.', 'Maman Mbombo rend visite à Papa Kayembe.'),
        P('Tatu Kayembe udi uvuluka bana bende.', 'Papa Kayembe pense à ses enfants.'),
        P('Tatu Kayembe udi ne buimpe.', 'Papa Kayembe est bon.', { vf: ['Papa Kayembe est gentil.'] })
      ],
      scene: {
        decor: 'parcelle', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mbombo('porte', 'droite', 'Tudi tuabanyangana mayi.', 'bidon'),
          kayembe('salue', 'gauche', null),
          ilunga('debout', 'gauche', null, 'seau')
        ],
        objets: ['bidon', 'seau'],
        recit: "Sept heures, à Kanshi. Le robinet est sec depuis trois jours. Mamu Mbombo porte un bidon jaune jusqu'au portail de Tatu Kayembe, qui vit seul depuis que ses enfants sont partis à Kinshasa ; Ilunga suit avec un seau.",
        echange: [
          E('Tatu Kayembe', 'Mamu Mbombo, udi ne buimpe !', 'Maman Mbombo, tu es bonne !', true),
          E('Mamu Mbombo', 'Tudi tuabanyangana mayi, tatu.', "Nous partageons l'eau, papa."),
          E('Mamu Mbombo', 'Udi muena mutumba wetu.', 'Tu es notre voisin.', true)
        ]
      },
      situations: [
        S("Une nouvelle famille s'installe dans la parcelle d'à côté. Ta sœur demande qui sont ces gens.", ['Badi bena mutumba betu.', 'Buimpe budi ne mushinga.', 'Tudi tuabanyangana mayi.'], 0, 'bena mutumba : les voisins.', true),
        S("Ta mère a cuisiné trop de bidia. Elle en met dans une assiette pour la maison voisine. Tu l'expliques à ton cousin.", ['Tudi tuabanyangana bidia ne bena mutumba.', 'Bena mutumba badi batuakidila bimpe.', 'Tatu Kayembe udi muena mutumba wetu.'], 0, 'kuabanyangana : partager entre soi.'),
        S("Vous venez d'arriver dans le quartier, et les voisins vous ont apporté des chaises et du thé. Tu le racontes à ta tante.", ['Bena mutumba badi batuakidila bimpe.', 'Tudi tuabanyangana mayi.', 'Buimpe budi ne mushinga.'], 0, 'kuakidila : accueillir.'),
        S("Un garçon du quartier aide toujours la vieille dame à porter ses bassines. Ton père le félicite.", ['Udi ne buimpe.', 'Udi muena mutumba wetu.', 'Tudi tuabanyangana bidia.'], 0, 'buimpe : la bonté.', true)
      ],
      plusLoin: [
        M('bena mutumba', 'les voisins'),
        M('kuambuluishangana', "s'entraider"),
        M('ditalala', 'la paix'),
        M('muoyo mulenga', 'la bienveillance'),
        M('kanemu', 'le respect')
      ]
    },
    {
      id: 'u35-l2', titre: 'La promesse oubliée', type: 'vocabulaire',
      lex: [
        L('kulaya', 'kulaya', 'promettre', 'verbe', { ex: ['Ilunga wakalaya kupingaja nkuasa.', 'Ilunga a promis de rendre les chaises.'] }),
        L('dilaya', 'dilaya', 'promesse', 'nom', { pl: 'malaya', cl: '5/6 (di-/ma-)', ex: ['Dilaya didi ne mushinga.', 'Une promesse est importante.'] }),
        L('kukumbaja-dilaya', 'kukumbaja dilaya', 'tenir sa promesse', 'expression', { ex: ['Kumbaja dilaya diebe.', 'Tiens ta promesse.'], note: 'Mot à mot « accomplir la promesse ».' }),
        L('kupua-muoyo', 'kupua muoyo', 'oublier', 'expression', { ex: ['Ilunga wakapua muoyo.', 'Ilunga a oublié.'], note: 'Le contraire, se souvenir, c’est kuvuluka.' }),
        L('bululame', 'bululame', 'honnêteté', 'nom', { af: ['droiture', 'loyauté'], cl: '14 (bu-)', ex: ['Bululame budi ne mushinga.', "L'honnêteté compte."], note: 'Muena bululame : une personne honnête, sur qui l’on peut compter.' })
      ],
      phrases: [
        P('Ilunga wakalaya kupingaja nkuasa.', 'Ilunga a promis de rendre les chaises.'),
        P('Dilaya didi ne mushinga.', 'Une promesse est importante.'),
        P('Kumbaja dilaya diebe.', 'Tiens ta promesse.'),
        P('Ilunga wakapua muoyo.', 'Ilunga a oublié.'),
        P('Bululame budi ne mushinga.', "L'honnêteté compte."),
        P('Tatu Kayembe udi muena bululame.', 'Papa Kayembe est quelqu’un d’honnête.'),
        P('Ilunga wakapua muoyo dilaya diende.', 'Ilunga a oublié sa promesse.'),
        P('Ndi nkulomba luse, tatu.', 'Je te demande pardon, papa.', { vf: ['Je vous demande pardon, monsieur.'] }),
        P('Ilunga udi muena bululame.', 'Ilunga est honnête.')
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          ilunga('porte', 'droite', 'Ndi nkulomba luse, tatu.', 'chaise'),
          kayembe('ecoute', 'gauche', null)
        ],
        objets: ['chaise', 'lampe'],
        recit: "Une semaine après la fête des fiançailles de sa cousine, Ilunga traverse enfin la ruelle avec les six chaises de Tatu Kayembe, empilées deux par deux. Il avait promis de les rendre le lendemain. Le vieil homme l'attend sur le pas de sa porte.",
        echange: [
          E('Tatu Kayembe', 'Wakalaya kupingaja nkuasa.', 'Tu avais promis de rendre les chaises.', true),
          E('Ilunga', 'Ngakapua muoyo. Ndi nkulomba luse, tatu.', "J'ai oublié. Je te demande pardon, papa.", true),
          E('Tatu Kayembe', 'Dilaya didi ne mushinga.', 'Une promesse est importante.')
        ]
      },
      situations: [
        S("Ton ami t'a promis de venir t'aider à réparer le toit. Il n'est pas venu. Tu le lui rappelles.", ['Wakalaya !', 'Bululame budi ne mushinga.', 'Ilunga wakapua muoyo.'], 0, 'kulaya : promettre.', true),
        S("Ta mère demande pourquoi le pain n'est pas acheté. Tu l'avais complètement oublié.", ['Ngakapua muoyo.', 'Kumbaja dilaya diebe.', 'Dilaya didi ne mushinga.'], 0, 'kupua muoyo : oublier.', true),
        S("Le boutiquier t'a rendu trop de monnaie, et ta sœur est allée lui rendre la différence. Tu dis ce que tu penses d'elle.", ['Udi muena bululame.', 'Wakapua muoyo.', 'Kumbaja dilaya diebe.'], 0, 'muena bululame : une personne honnête.', true),
        S("Ton petit frère a promis d'aider ta grand-mère samedi, mais il veut aller jouer au football.", ['Kumbaja dilaya diebe.', 'Ndi nkulomba luse, tatu.', 'Bululame budi ne mushinga.'], 0, 'kukumbaja dilaya : tenir sa promesse.')
      ],
      plusLoin: [
        M('malaya', 'les promesses'),
        M('muena bululame', 'une personne honnête'),
        M('kupingaja', 'rendre, rapporter'),
        M('bena bululame', 'les personnes honnêtes')
      ]
    },
    {
      id: 'u35-l3', titre: 'Ce que nous avons', type: 'grammaire', fiche: 'g-relatif',
      lex: [
        L('citudi-naci', 'citudi naci', 'ce que nous avons', 'expression', { ex: ['Tudi tuabanyangana citudi naci.', 'Nous partageons ce que nous avons.'], note: 'Cindi naci : ce que j’ai ; ciudi naci : ce que tu as.' })
      ],
      phrases: [
        P('Tudi tuabanyangana citudi naci.', 'Nous partageons ce que nous avons.'),
        P('Enza ciudi mua kuenza.', 'Fais ce que tu peux.'),
        P('Mamu Mbombo udi wenza cidiye mua kuenza.', "Maman Mbombo fait ce qu'elle peut."),
        P('Ndi nkupesha cindi naci.', "Je te donne ce que j'ai."),
        P('Mudimu utudi tuenza udi mukole.', 'Le travail que nous faisons est dur.'),
        P('Cinudi nuenza cidi cimpe.', 'Ce que vous faites est bien.', { av: true }),
        P('Ndi mumanye cidibu benza.', "Je sais ce qu'ils font.", { av: true })
      ],
      exercices: [
        T('Tudi tuabanyangana ___ naci.', 'Nous partageons ce que nous avons.', ['citudi', 'tudi', 'patudi'], 0, 'ce que nous : citudi. Patudi, c’est « quand nous ».'),
        T('Enza ___ mua kuenza.', 'Fais ce que tu peux.', ['ciudi', 'paudi', 'cindi'], 0, 'ce que tu : ciudi.'),
        C("Comment dit-on « ce qu'elle peut » ?", ['cidiye mua kuenza', 'padiye mua kuenza', 'cidibu mua kuenza'], 0, 'il, elle : cidiye ; ils : cidibu.'),
        T('Ndi nkupesha ___ naci.', "Je te donne ce que j'ai.", ['cindi', 'citudi', 'ciudi'], 0, 'ce que je : cindi.'),
        C('Que veut dire « citudi naci » ?', ['Ce que nous avons', 'Quand nous avons', 'Nous avons'], 0, 'ci- : ce que ; pa- : quand ; sans rien : nous avons.'),
        T('Mudimu ___ tuenza udi mukole.', 'Le travail que nous faisons est dur.', ['utudi', 'citudi', 'tudi'], 0, 'mudimu est de la famille mu- : utudi.'),
        C('Quelle phrase veut dire « je sais ce qu’ils font » ?', ['Ndi mumanye cidibu benza.', 'Badi benza.', 'Ndi mumanye cindi naci.'], 0, 'cidibu : ce qu’ils.', true),
        C('Quel petit mot veut dire « avec cela » ?', ['naci', 'nebe', 'nanyi'], 0, 'naci : avec cela ; nebe : avec toi ; nanyi : avec moi.')
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          mbombo('parle', 'droite', 'Ndi nkupesha cindi naci.', 'assiette'),
          kayembe('assis', 'gauche', null),
          ilunga('mange', 'gauche', null)
        ],
        objets: ['marmite', 'mbabula', 'assiette'],
        recit: "Dimanche midi, dans la cuisine de la cour de Mamu Mbombo. Il n'y a qu'un poulet pour toute la maison, mais elle a fait asseoir Tatu Kayembe et lui sert le premier, avec du bidia et des feuilles de manioc.",
        echange: [
          E('Tatu Kayembe', 'Mamu, udi wenza cidiye mua kuenza ?', 'Maman, tu fais tout ce que tu peux ?', true),
          E('Mamu Mbombo', 'Ndi nkupesha cindi naci, tatu.', "Je te donne ce que j'ai, papa."),
          E('Ilunga', 'Tudi tuabanyangana citudi naci.', 'Nous partageons ce que nous avons.')
        ]
      },
      situations: [
        S("Ton ami s'excuse de n'avoir apporté que deux mangues à la fête. Tu le rassures.", ['Enza ciudi mua kuenza.', 'Cinudi nuenza cidi cimpe.', 'Ndi mumanye cidibu benza.'], 0, 'ciudi mua kuenza : ce que tu peux faire.', true),
        S("Ta tante te remercie d'avoir partagé ton repas avec ta cousine. Tu expliques que, chez vous, c'est la règle.", ['Tudi tuabanyangana citudi naci.', 'Mudimu utudi tuenza udi mukole.', 'Ndi nkupesha cindi naci.'], 0, 'citudi naci : ce que nous avons.'),
        S("Tes parents rentrent du champ épuisés. Tu dis à ton frère pourquoi il faut les aider.", ['Mudimu udibu benza udi mukole.', 'Enza ciudi mua kuenza.', 'Tudi tuabanyangana citudi naci.'], 0, 'mudimu udibu benza : le travail qu’ils font.', true),
        S("Un enfant du quartier n'a pas de cahier pour l'école. Tu lui donnes le tien.", ['Ndi nkupesha cindi naci.', 'Ndi mumanye cidibu benza.', 'Cinudi nuenza cidi cimpe.'], 0, 'cindi naci : ce que j’ai.')
      ]
    },
    {
      id: 'u35-l4', titre: 'La nuit de musique', type: 'dialogue',
      lex: [
        L('kusomba-mu-ditalala', 'kusomba mu ditalala', 'vivre en paix', 'expression', { ex: ['Tudi tusomba mu ditalala.', 'Nous vivons en paix.'], note: 'Ditalala, la paix, vient de talala, calme : tu connais shala talala, reste calme.' })
      ],
      dialogue: {
        contexte: "Samedi, toute la nuit, la musique a tonné chez Tatu Kayembe : ses petits-enfants de Kinshasa sont venus le voir. Le dimanche matin, Mamu Mbombo traverse la ruelle, les yeux rouges.",
        personnes: { A: 'Mamu Mbombo', B: 'Tatu Kayembe' },
        repliques: [
          R('A', 'Moyo, tatu Kayembe.', 'Bonjour, papa Kayembe.'),
          R('B', 'Moyo, mamu Mbombo. Udi bimpe anyi ?', 'Bonjour, maman Mbombo. Tu vas bien ?'),
          R('A', 'Ciena bimpe to. Mutoyi butuku buonso !', 'Je ne vais pas bien. Du bruit toute la nuit !', true),
          R('B', 'Ndi nkulomba luse. Bana banyi bakenza cibilu.', 'Je te demande pardon. Mes enfants ont fait une fête.', true),
          R('A', 'Bimpe. Kadi bana banyi badi ne cia kulala.', 'Bien. Mais mes enfants doivent dormir.'),
          R('B', 'Katuakuenza mutoyi kabidi to.', 'Nous ne ferons plus de bruit.', true),
          R('A', 'Tuasakidila, tatu. Tusombayi bimpe mu ditalala.', 'Merci, papa. Vivons bien, en paix.', true),
          R('B', 'Eyo. Udi muena mutumba muimpe.', 'Oui. Tu es une bonne voisine.')
        ]
      },
      exercices: [
        C('Pourquoi Mamu Mbombo va-t-elle voir son voisin ?', ['Il y a eu du bruit toute la nuit', "Elle n'a plus d'eau", 'Elle veut des chaises'], 0, '« Mutoyi butuku buonso ! »'),
        C('Que fait Tatu Kayembe ?', ['Il demande pardon', 'Il se fâche', 'Il ferme sa porte'], 0, '« Ndi nkulomba luse. »'),
        C("Qu'est-ce qui s'est passé chez lui ?", ['Ses enfants ont fait une fête', 'Il était malade', 'Il a déménagé'], 0, '« Bana banyi bakenza cibilu. »'),
        C('Que promet-il ?', ['De ne plus faire de bruit', 'De partir en voyage', "D'acheter une radio"], 0, '« Katuakuenza mutoyi kabidi to. »')
      ],
      scene: {
        decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mbombo('parle', 'droite', 'Mutoyi butuku buonso !'),
          kayembe('ecoute', 'gauche', 'Ndi nkulomba luse.')
        ],
        objets: ['radio'],
        recit: "Huit heures, dans la ruelle de terre rouge entre les deux parcelles. Le gros poste de radio est encore posé sur le muret, éteint. Tatu Kayembe a l'air plus fatigué que sa voisine."
      },
      situations: [
        S("Ton voisin a laissé brûler ses déchets toute la soirée sous ta fenêtre. Il vient s'excuser. Tu acceptes et proposes de repartir sur de bonnes bases.", ['Tusombayi bimpe mu ditalala.', 'Mutoyi butuku buonso !', 'Katuakuenza mutoyi kabidi to.'], 0, 'kusomba mu ditalala : vivre en paix.', true),
        S("Ta mère se plaint de la musique d'hier soir chez vous. Tu promets au nom de toute la famille.", ['Katuakuenza mutoyi kabidi to.', 'Ndi nkulomba luse.', 'Udi muena mutumba muimpe.'], 0, 'katua-…-ku- : nous ne… pas (futur).', true),
        S("La voisine t'a prêté son seau toute la semaine sans rien demander. Tu le lui rends en la remerciant.", ['Udi muena mutumba muimpe.', 'Ciena bimpe to.', 'Bana banyi bakenza cibilu.'], 0, 'muena mutumba muimpe : un bon voisin.')
      ]
    }
  ]
};
