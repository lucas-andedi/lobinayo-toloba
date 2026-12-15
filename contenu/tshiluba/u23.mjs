// Unité 23 (niveau 3, programme national) : Protéger la nature. Le feuilleton :
// Mukendi et Ntumba, à Kananga, au club « Nyunguluilu » de leur école, avec leur
// professeur, Tatu Kalonji. La sortie en forêt, le ramassage des ordures dans la
// rue, les slogans du club, puis les arbres plantés au bord du ravin, avec un
// voisin qui jette ses ordures au mauvais endroit.
// Vocabulaire du programme (« Mici ya mu lupangu », « Tulekelayi dikosa dia
// mici », « Tuangulayi meshi bimpe », « Tushintululayi bibidilu », « Mankenda ») :
// nyunguluilu, kukuba, cisonsa, bowa, kutula, muitu, mankenda, bukoya,
// kuimansha, bikopokopo, dikosa, kukandika, mbuwa, kushintulula, cibidilu,
// lusenga, pamue.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-exhorter',
    titre: 'Plantons ! Ne jetons pas ! : il faut, il ne faut pas',
    resume: "Pour entraîner un groupe dont tu fais partie : tu-…-ayi (tukunayi mici, plantons des arbres). Pour l'en empêcher : katu-…-i to (katukoshi mici to, ne coupons pas les arbres). Pour « il faut » : mbimpe + infinitif.",
    blocs: [
      texte("Tu sais déjà donner un ordre à une personne (kuna !, plante !) ou à plusieurs (kunayi !, plantez !). Mais quand le club de l'école veut changer le quartier, on ne commande pas : on s'entraîne ensemble. On met alors tu-, « nous », devant le verbe, et on garde le -yi du pluriel : tukunayi mici !, plantons des arbres ! C'est la forme des affiches et des slogans. Le programme de l'école en est plein : tulamayi mankenda, gardons la propreté ; tushintululayi bibidilu, changeons nos habitudes."),
      tableau(['Verbe', 'Faisons !', 'Ne faisons pas !'], [
        ['kukuna (planter)', 'Tukunayi !', 'Katukuni… to !'],
        ['kukosa (couper)', 'Tukosayi !', 'Katukoshi… to !'],
        ['kuimansha (jeter)', 'Tuimanshayi !', 'Katuimanshi… to !'],
        ['kushipa (tuer)', 'Tushipayi !', 'Katushipi… to !'],
        ['kuangula (ramasser)', 'Tuangulayi !', 'Katuangudi… to !']
      ]),
      texte("Pour « ne faisons pas », on met katu- devant, le a de la fin devient i, et l'on ferme la phrase par to, comme toutes les négations : katuimanshi bukoya mu njila to, ne jetons pas d'ordures dans la rue. Et pour dire simplement « il faut », le ciluba dit « c'est bien de » : mbimpe kukuba nyunguluilu, il faut protéger l'environnement."),
      exemples(
        X('Tukunayi mici !', 'Plantons des arbres !'),
        X('Tulamayi mankenda !', 'Gardons la propreté !'),
        X('Katuimanshi bukoya mu njila to !', 'Ne jetons pas les ordures dans la rue !'),
        X('Katukoshi mici to !', 'Ne coupons pas les arbres !'),
        X('Katushipi nyama ya muitu to !', 'Ne tuons pas les animaux de la forêt !'),
        X('Tushintululayi bibidilu bibi !', 'Changeons nos mauvaises habitudes !'),
        X('Mbimpe kukuba nyunguluilu.', "Il faut protéger l'environnement.")
      ),
      astuce("Devant ce i final, deux consonnes changent, comme le programme l'écrit : s devient sh (kukosa → katukoshi, ne coupons pas) et l devient d (kuangula → katuangudi, ne ramassons pas). C'est la même règle qui fait mulombodi, le directeur, à partir de kulombola, diriger.")
    ]
  }
];

const mukendi = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Mukendi', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, tient, bulle);
const ntumba = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Ntumba', 'ado', 'f', tenue, 'cannelle', 'tresses', pose, regard, tient, bulle);

export const unite = {
  id: 'u23',
  titre: 'Protéger la nature',
  objectif: "Parler de la végétation et de la cueillette, de l'eau propre et des ordures, et dire ce qu'il faut faire ou ne pas faire pour protéger l'environnement.",
  grammaire: ['g-exhorter'],
  culture: {
    titre: 'Mbuwa : les ravins qui mangent les villes',
    texte:
      "À Kananga comme à Mbuji-Mayi, quand on parle d'environnement, on pense d'abord aux érosions. La terre du Kasaï est sableuse : quand les arbres et les herbes disparaissent, chaque grosse pluie creuse un peu plus le sol. Certains ravins, larges comme des terrains de football, ont avalé des rues entières, des maisons et des écoles. Les habitants ont appris à se défendre : ils plantent des arbres et des herbes au bord des pentes, ils remplissent des sacs de sable, ils ne jettent plus leurs ordures dans les trous, qui bouchent l'eau et aggravent tout.\n\nAutour des villes, la brousse recule aussi, à cause du bois et du charbon. Le manuel de 3e année raconte un chef de village, Mfumu Kabeya, qui interdit la coupe des arbres et exige que celui qui en coupe un en plante deux. Et la saison des pluies reste celle de la cueillette : les champignons, bowa, et les chenilles, meshi, qu'on va chercher en forêt, et que le programme apprend à ramasser sans abattre l'arbre."
  },
  lecons: [
    {
      id: 'u23-l1', titre: 'La forêt et la cueillette', type: 'vocabulaire',
      lex: [
        L('nyunguluilu', 'nyunguluilu', 'environnement', 'nom', { af: ['nature autour de nous'], cl: '9 (n-)', ex: ['Nyunguluilu wetu udi mulengele.', 'Notre environnement est beau.'], note: 'Le mot du programme : kukuba nyunguluilu, protéger l’environnement.' }),
        L('kukuba', 'kukuba', 'protéger', 'verbe', { af: ['défendre'], ex: ['Mfumu udi ukuba ditu.', 'Le chef protège la forêt.'] }),
        L('cisonsa', 'cisonsa', 'herbe', 'nom', { af: ['mauvaise herbe'], pl: 'bisonsa', cl: '7/8 (ci-/bi-)', ex: ['Bisonsa bidi bile.', 'Les herbes sont hautes.'] }),
        L('bowa', 'bowa', 'champignons', 'nom', { cl: '14 (bu-)', ex: ['Mamu udi utula bowa muitu.', 'Maman cueille des champignons dans la forêt.'] }),
        L('kutula', 'kutula', 'cueillir', 'verbe', { af: ['récolter (des champignons)'], note: 'Kutula bowa : cueillir des champignons.', av: true }),
        L('dileji', 'dileji', 'ombre', 'nom', { cl: '5 (di-)', ex: ['Muci udi ne dileji.', "L'arbre fait de l'ombre."], av: true }),
        L('muitu', 'muitu', 'en forêt', 'adverbe', { af: ['dans la forêt', 'dans la brousse'], ex: ['Bana badi baya muitu.', 'Les enfants vont en forêt.'], note: 'Nyama ya muitu : les animaux sauvages.' })
      ],
      phrases: [
        P('Nyunguluilu wetu udi mulengele.', 'Notre environnement est beau.'),
        P('Mfumu udi ukuba ditu.', 'Le chef protège la forêt.'),
        P('Bisonsa bidi bile.', 'Les herbes sont hautes.'),
        P('Mamu udi utula bowa muitu.', 'Maman cueille des champignons dans la forêt.', { av: true }),
        P('Muci udi ne dileji.', "L'arbre fait de l'ombre.", { av: true }),
        P('Bana badi baya muitu.', 'Les enfants vont en forêt.'),
        P('Ditu didi ne mici ya bungi.', "La forêt a beaucoup d'arbres."),
        P('Mu mpata mudi bisonsa bia bungi.', "Dans la savane, il y a beaucoup d'herbes."),
        P('Nyoka udi mu bisonsa.', 'Le serpent est dans les herbes.')
      ],
      scene: {
        decor: 'champ', moment: 'matin', paysage: 'savane',
        personnages: [
          Pe('Tatu Kalonji', 'adulte', 'm', 'chemise', 'brun', 'casquette', 'montre', 'droite', null, 'Mici idi ikuba nyunguluilu.'),
          ntumba('ecoute', 'gauche'),
          mukendi('parle', 'gauche', 'Mamu udi utula bowa !')
        ],
        objets: ['arbre', 'palmier'],
        recit: "Samedi matin, à la sortie de Kananga. Le club « Nyunguluilu » de l'école de Mukendi et Ntumba marche avec Tatu Kalonji, leur professeur, jusqu'au bord de la forêt. Des femmes y cueillent des champignons ; un peu plus loin, des arbres ont été abattus.",
        echange: [
          E('Tatu Kalonji', 'Tangilayi ditu edi.', 'Regardez cette forêt.'),
          E('Mukendi', 'Mamu udi utula bowa muitu !', 'Une maman cueille des champignons dans la forêt !', true),
          E('Tatu Kalonji', 'Mici idi ikuba nyunguluilu wetu.', 'Les arbres protègent notre environnement.')
        ]
      },
      situations: [
        S("Ta mère rentre de la forêt avec une bassine pleine de champignons. La voisine demande ce qu'elle a fait.", ['Udi utula bowa muitu.', 'Udi ulamba bidia.', 'Udi ukomba lupangu.'], 0, 'kutula bowa : cueillir des champignons.', true),
        S("Il est midi et il fait très chaud. Tu proposes à tes amis de s'asseoir sous le manguier.", ['Muci udi ne dileji.', 'Bisonsa bidi bile.', 'Ditu didi kule.'], 0, 'dileji : l’ombre.', true),
        S("Ton petit frère veut traverser à pieds nus un terrain plein de hautes herbes. Tu l'avertis.", ['Nyoka udi mu bisonsa.', 'Bana badi baya muitu.', 'Nyunguluilu wetu udi mulengele.'], 0, 'Les serpents se cachent dans les herbes : nyoka udi mu bisonsa.'),
        S("Le professeur demande ce que fait le chef du village contre ceux qui abattent les arbres.", ['Mfumu udi ukuba ditu.', 'Mfumu udi ukosa mici.', 'Mfumu udi udia bowa.'], 0, 'kukuba : protéger.')
      ],
      plusLoin: [
        M('metu', 'les forêts'),
        M('nyama ya muitu', 'les animaux sauvages'),
        M('kuangula meshi', 'ramasser des chenilles'),
        M('bimuma bia muitu', 'les fruits sauvages', true),
        M('mabeji', 'les feuilles'),
        M('bilongo', 'les plantes qui soignent', true)
      ]
    },
    {
      id: 'u23-l2', titre: 'Eau propre et ordures', type: 'vocabulaire',
      lex: [
        L('mankenda', 'mankenda', 'propreté', 'nom', { af: ['hygiène'], cl: '6 (ma-)', ex: ['Lupangu luetu ludi ne mankenda.', 'Notre parcelle est propre.'], note: 'Avoir de la propreté : être propre. Mankenda a mubidi : l’hygiène du corps.' }),
        L('bukoya', 'bukoya', 'saleté', 'nom', { af: ['ordures', 'déchets'], cl: '14 (bu-)', ex: ['Bukoya budi mu njila.', 'Il y a des ordures dans la rue.'] }),
        L('kuimansha', 'kuimansha', 'jeter', 'verbe', { af: ['abandonner (des ordures)'], ex: ['Bantu badi bimansha bukoya mu musulu.', 'Les gens jettent les ordures dans la rivière.'], av: true }),
        L('bikopokopo', 'bikopokopo', 'emballages', 'nom', { af: ['bouteilles et sachets en plastique'], cl: '8 (bi-)', ex: ['Bikopokopo bidi mu musulu.', 'Il y a des emballages en plastique dans la rivière.'], av: true }),
        L('dikosa', 'dikosa', 'coupe', 'nom', { af: ['abattage'], cl: '5 (di-)', ex: ['Dikosa dia mici didi dibi.', 'Couper les arbres, c’est mal.'], note: 'De kukosa, couper : dikosa dia mici, la coupe des arbres.' }),
        L('kukandika', 'kukandika', 'interdire', 'verbe', { af: ['défendre'], ex: ['Mfumu udi ukandika dikosa dia mici.', 'Le chef interdit la coupe des arbres.'] }),
        L('mbuwa', 'mbuwa', 'ravin', 'nom', { af: ['érosion'], cl: '9 (n-)', ex: ['Mvula udi wenza mbuwa.', 'La pluie creuse des ravins.'], av: true })
      ],
      phrases: [
        P('Lupangu luetu ludi ne mankenda.', 'Notre parcelle est propre.'),
        P('Bukoya budi mu njila.', 'Il y a des ordures dans la rue.'),
        P('Bantu badi bimansha bukoya mu musulu.', 'Les gens jettent les ordures dans la rivière.', { av: true }),
        P('Bikopokopo bidi mu musulu.', 'Il y a des emballages en plastique dans la rivière.', { av: true }),
        P('Mayi a musulu adi ne bukoya.', "L'eau de la rivière est sale."),
        P('Dikosa dia mici didi dibi.', "Couper les arbres, c'est mal."),
        P('Mfumu udi ukandika dikosa dia mici.', 'Le chef interdit la coupe des arbres.'),
        P('Mvula udi wenza mbuwa.', 'La pluie creuse des ravins.', { av: true }),
        P('Mbuwa udi pabuipi ne nzubu.', 'Le ravin est près de la maison.', { av: true })
      ],
      scene: {
        decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          ntumba('montre', 'droite', 'Bukoya budi mu njila !'),
          mukendi('porte', 'gauche', null, 'tshirt', 'seau')
        ],
        objets: ['balai', 'bidon'],
        recit: "Samedi suivant, sept heures, dans une rue de Ndesha. Les membres du club ramassent les ordures avec des seaux et des balais. Au bout de la rue, l'eau de pluie a creusé un trou où les gens jettent tout.",
        echange: [
          E('Ntumba', 'Bukoya budi mu njila !', 'Il y a des ordures dans la rue !'),
          E('Mukendi', 'Bantu badi bimansha bikopokopo.', 'Les gens jettent les emballages en plastique.', true),
          E('Ntumba', 'Lupangu luetu ludi ne mankenda.', 'Notre parcelle à nous est propre.')
        ]
      },
      situations: [
        S("Ton petit frère veut boire l'eau du ruisseau où flottent des sachets.", ['Mayi a musulu adi ne bukoya.', 'Kudi mayi a ku milonda.', 'Mayi adi mimpe.'], 0, 'bukoya : la saleté. Cette eau-là ne se boit pas.'),
        S("Ton camarade ne comprend pas pourquoi le chef a puni le bûcheron.", ['Mfumu udi ukandika dikosa dia mici.', 'Mfumu udi ukuba bukoya.', 'Dikosa dia mici didi dimpe.'], 0, 'kukandika : interdire ; dikosa dia mici : la coupe des arbres.'),
        S("Ta mère demande si tu as fini de balayer la cour. Tout est propre.", ['Lupangu ludi ne mankenda.', 'Bukoya budi mu njila.', 'Mbuwa udi pabuipi ne nzubu.'], 0, 'mankenda : la propreté.'),
        S("Après l'orage, la route devant chez toi s'est creusée. Tu préviens ton père.", ['Mvula udi wenza mbuwa.', 'Mvula udi uloka.', 'Bisonsa bidi bile.'], 0, 'mbuwa : le ravin que creuse la pluie.', true)
      ],
      plusLoin: [
        M('mayi a mankenda', 'l’eau propre', true),
        M('kusabisha mayi', "faire bouillir l'eau", true),
        M('kuosha bisonsa', 'brûler les herbes'),
        M('mankenda a mubidi', "l'hygiène du corps"),
        M('kukuna muci', 'planter un arbre')
      ]
    },
    {
      id: 'u23-l3', titre: 'Plantons ! Ne jetons pas !', type: 'grammaire', fiche: 'g-exhorter',
      lex: [
        L('kushintulula', 'kushintulula', 'changer', 'verbe', { af: ['transformer'], ex: ['Tushintululayi bibidilu bibi !', 'Changeons nos mauvaises habitudes !'] }),
        L('cibidilu', 'cibidilu', 'habitude', 'nom', { af: ['coutume'], pl: 'bibidilu', cl: '7/8 (ci-/bi-)' })
      ],
      phrases: [
        P('Tukunayi mici !', 'Plantons des arbres !'),
        P('Tulamayi mankenda !', 'Gardons la propreté !'),
        P('Katuimanshi bukoya mu njila to !', 'Ne jetons pas les ordures dans la rue !'),
        P('Katukoshi mici to !', 'Ne coupons pas les arbres !'),
        P('Tushintululayi bibidilu bibi !', 'Changeons nos mauvaises habitudes !'),
        P('Mbimpe kukuba nyunguluilu.', "Il faut protéger l'environnement."),
        P('Tuangulayi bikopokopo !', 'Ramassons les emballages en plastique !', { av: true })
      ],
      exercices: [
        T('___ mici !', 'Plantons des arbres !', ['Tukunayi', 'Kunayi', 'Katukuni'], 0, 'tu- : nous. Kunayi serait « plantez ! », sans toi.'),
        T('Katukoshi mici ___ !', 'Ne coupons pas les arbres !', ['to', 'be', 'ne'], 0, 'Comme toute négation, la phrase se ferme par to.'),
        C('Comment dit-on « Ne jetons pas les ordures » ?', ['Katuimanshi bukoya to !', 'Tuimanshayi bukoya !', 'Kuimanshi bukoya !'], 0, 'katu-…-i … to : ne faisons pas.'),
        C('Pourquoi écrit-on « katukoshi » et non « katukosi » ?', ['Devant i, s devient sh', 'C’est une faute de frappe', 'Parce que c’est au pluriel'], 0, 'kukosa → katukoshi : devant le i final, s devient sh.'),
        T('___ mankenda !', 'Gardons la propreté !', ['Tulamayi', 'Tulama', 'Katulami'], 0, 'tu- + lama + -yi : tulamayi.'),
        T('Mbimpe ___ nyunguluilu.', "Il faut protéger l'environnement.", ['kukuba', 'tukubayi', 'kukubi'], 0, 'Après mbimpe, « c’est bien de », on met l’infinitif.'),
        C('Que veut dire « Tushintululayi bibidilu bibi » ?', ['Changeons nos mauvaises habitudes', 'Coupons les mauvaises herbes', 'Nous avons de mauvaises habitudes'], 0, 'kushintulula, changer ; bibidilu, les habitudes.'),
        C('Comment dit-on « Ne ramassons pas » ?', ['Katuangudi to !', 'Katuangula to !', 'Tuangulayi !'], 0, 'kuangula : le a final devient i, et l devient d devant i.', true)
      ],
      scene: {
        decor: 'cour-ecole', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ntumba('ecrit', 'droite', 'Tukunayi mici !'),
          mukendi('parle', 'gauche', 'Katukoshi mici to !'),
          Pe('Tatu Kalonji', 'adulte', 'm', 'chemise', 'brun', 'casquette', 'ecoute', 'gauche')
        ],
        objets: ['tableau-noir', 'craie'],
        recit: "Mardi, à la récréation. Le club prépare des affiches pour toute l'école. Ntumba écrit les slogans à la craie, Mukendi les crie pour les essayer, et Tatu Kalonji corrige l'orthographe.",
        echange: [
          E('Ntumba', 'Tukunayi mici !', 'Plantons des arbres !'),
          E('Mukendi', 'Katukoshi mici to !', 'Ne coupons pas les arbres !'),
          E('Tatu Kalonji', 'Bimpe be ! Tulamayi mankenda kabidi.', 'Très bien ! Et gardons la propreté aussi.')
        ]
      },
      situations: [
        S("Avec ta classe, vous avez reçu des jeunes plants. Tu entraînes tout le monde.", ['Tukunayi mici !', 'Katukoshi mici to !', 'Kunayi mici !'], 0, 'tukunayi : plantons, toi compris.'),
        S("Tes amis s'apprêtent à jeter leurs sachets de biscuits dans le caniveau.", ['Katuimanshi bukoya mu njila to !', 'Tuimanshayi bukoya !', 'Tulamayi bukoya !'], 0, 'katu-…-i to : ne faisons pas.'),
        S("Ton groupe doit écrire un slogan sur les habitudes du quartier.", ['Tushintululayi bibidilu bibi !', 'Bibidilu bidi bimpe.', 'Tukosayi mici !'], 0, 'kushintulula : changer.'),
        S("Le professeur demande ce qu'il faut faire pour la nature, en une phrase.", ['Mbimpe kukuba nyunguluilu.', 'Mbimpe kukosa mici.', 'Mbimpe kuimansha bukoya.'], 0, 'mbimpe + infinitif : il faut.')
      ]
    },
    {
      id: 'u23-l4', titre: 'Des arbres au bord du ravin', type: 'dialogue',
      lex: [
        L('lusenga', 'lusenga', 'sable', 'nom', { cl: '11 (lu-)', note: 'La terre du Kasaï est pleine de sable : la pluie l’emporte facilement.' }),
        L('pamue', 'pamue', 'ensemble', 'adverbe', { af: ['à la fois'], note: 'Tukunayi pamue : plantons ensemble.' })
      ],
      dialogue: {
        contexte: "Dimanche après-midi, à Ndesha, au bord d'un ravin qui grandit à chaque pluie. Mukendi et le club plantent des arbres. Tatu Kabongo, un voisin, arrive avec un seau d'ordures.",
        personnes: { A: 'Mukendi', B: 'Tatu Kabongo' },
        repliques: [
          R('A', 'Moyo, tatu ! Tudi tukuna mici kuno.', 'Bonjour, papa ! Nous plantons des arbres ici.'),
          R('B', 'Moyo, bana. Bua cinyi kuno ?', 'Bonjour, les enfants. Pourquoi ici ?'),
          R('A', 'Mvula udi wenza mbuwa. Mici idi ikuba buloba.', 'La pluie creuse un ravin. Les arbres protègent la terre.'),
          R('B', 'Bulelela. Mbuwa udi pabuipi ne nzubu wanyi.', "C'est vrai. Le ravin est près de ma maison."),
          R('A', 'Tatu, kuimanshi bukoya mu mbuwa to, ndi nkulomba.', "Papa, ne jette pas les ordures dans le ravin, s'il te plaît."),
          R('B', 'Ah ! Kadi kakuena muaba mukuabu to.', "Ah ! Mais il n'y a pas d'autre endroit."),
          R('A', 'Mvula udi wambula bukoya ne lusenga mu musulu.', 'La pluie emporte les ordures et le sable dans la rivière.', true),
          R('B', 'Bimpe. Ndi musue kukuna muci kabidi.', 'Bon. Moi aussi, je veux planter un arbre.'),
          R('A', 'Angata muci eu, tatu.', 'Prends cet arbre, papa.'),
          R('B', 'Tuasakidila, muananyi. Tukunayi pamue !', 'Merci, mon enfant. Plantons ensemble !')
        ]
      },
      exercices: [
        C('Pourquoi le club plante-t-il des arbres à cet endroit ?', ['À cause du ravin creusé par la pluie', 'Pour avoir des mangues', 'Pour faire de l’ombre au marché'], 0, '« Mvula udi wenza mbuwa. Mici idi ikuba buloba. »'),
        C('Où Tatu Kabongo voulait-il jeter ses ordures ?', ['Dans le ravin', 'Dans la rivière', 'Dans la cour de l’école'], 0, '« Kuimanshi bukoya mu mbuwa to. »'),
        C("D'après Mukendi, qu'emporte la pluie ?", ['Les ordures et le sable', 'Les arbres', 'Les maisons'], 0, '« Mvula udi wambula bukoya ne lusenga mu musulu. »'),
        C('Que fait Tatu Kabongo à la fin ?', ['Il plante un arbre avec eux', 'Il se fâche', 'Il rentre chez lui'], 0, '« Tukunayi pamue ! »')
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          mukendi('parle', 'droite', 'Tudi tukuna mici kuno.', 'tshirt', 'arbre'),
          Pe('Tatu Kabongo', 'adulte', 'm', 'chemise', 'cacao', 'casquette', 'porte', 'gauche', 'seau', 'Bua cinyi kuno ?')
        ],
        objets: ['arbre', 'seau'],
        recit: "Dimanche, quatre heures. Derrière la dernière maison de la rue, la terre rouge s'effondre en pente raide. Les jeunes plants attendent dans des sachets. Tatu Kabongo arrive, son seau d'ordures à la main."
      },
      situations: [
        S("Un voisin s'apprête à vider sa poubelle dans le ravin. Tu l'en empêches poliment.", ['Tatu, kuimanshi bukoya mu mbuwa to, ndi nkulomba.', 'Tatu, angata muci eu.', 'Tatu, moyo !'], 0, 'kuimanshi… to : ne jette pas. Ndi nkulomba adoucit la demande.'),
        S("Le voisin a compris et veut aider. Tu l'invites à planter avec vous.", ['Tukunayi pamue !', 'Katukuni to !', 'Bua cinyi kuno ?'], 0, 'tukunayi pamue : plantons ensemble.'),
        S("Un passant demande à quoi servent ces arbres au bord du trou.", ['Mici idi ikuba buloba.', 'Mici idi ne bimuma.', 'Mbuwa udi munene.'], 0, 'kukuba : protéger ; buloba : la terre.')
      ]
    }
  ]
};
