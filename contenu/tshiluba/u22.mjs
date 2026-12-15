// Unité 22 (niveau 3, programme national) : Le village et le quartier. Le
// feuilleton : Ngoyi, quinze ans, de Kananga (commune de Katoka), passe les
// vacances à Mikalayi, le village de sa grand-mère, avec sa cousine Lusamba.
// Le tour du village, puis Lusamba en ville, les photos du village montrées au
// salon, et la discussion : la ville ou le village ?
// Vocabulaire du programme (« Musoko wetu », « Cimenga cietu », « Nkelekele »,
// « Dinanga dia musoko ») : mfumu, mukulumpe, lubanza, nsona, malata, muelelu,
// cikumbi, bena musoko, lupangu, musesu, mukaba, komine, nzembu, mayi a ku
// milonda, mutoyi, cimfuanyi, ditunga, kulongolola, bukole.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-demonstratifs',
    titre: 'Ce village-ci, cette ville-ci : ewu, eci, edi…',
    resume: "« Ce…-ci » se dit après le nom, avec un petit mot qui commence par e- et reprend la marque de la famille du nom : cimenga eci, cette ville ; bintu ebi, ces choses.",
    blocs: [
      texte("Pour montrer ce qui est près de toi, le ciluba place après le nom un petit mot, le démonstratif. Comme l'adjectif et le possessif, il s'accorde avec la famille du nom. Sa forme est facile à deviner : un e-, puis la marque de la famille. Ci- donne eci, bi- donne ebi, di- donne edi, lu- donne elu, bu- donne ebu. Le programme de l'école l'emploie à chaque page : muyuki ewu, ce texte ; dibala edi, cette lecture ; lumingu elu, cette semaine."),
      tableau(['Famille', 'Un seul', 'Plusieurs'], [
        ['mu-/ba- (les gens)', 'muntu ewu, cette personne', 'bantu aba, ces gens'],
        ['mu-/mi-', 'musoko ewu, ce village', 'misoko eyi, ces villages'],
        ['di-/ma-', 'dituku edi, ce jour', 'matuku aa, ces jours'],
        ['ci-/bi-', 'cimenga eci, cette ville', 'bimenga ebi, ces villes'],
        ['n- (nzubu, njila)', 'nzubu ewu, cette maison', 'nzubu eyi, ces maisons'],
        ['lu-', 'lupangu elu, cette parcelle', '–'],
        ['bu-', 'bualu ebu, cette affaire', '–']
      ]),
      texte("Trois formes ne suivent pas tout à fait la recette, et ce sont les plus fréquentes : ewu (on entend aussi eu, que tu connais) pour une personne, un village ou une maison ; aba pour des personnes ; aa pour les mots en ma-. Remarque aussi que nzubu et njila se comportent au singulier comme muntu : nzubu ewu, njila ewu."),
      exemples(
        X('Musoko ewu udi munene.', 'Ce village est grand.'),
        X('Cimenga eci cidi ne mutoyi.', 'Cette ville est bruyante.'),
        X('Bantu aba badi bena musoko.', 'Ces gens sont des villageois.'),
        X('Tangila cimfuanyi eci.', 'Regarde cette photo.'),
        X('Mici eyi idi mile.', 'Ces arbres sont hauts.'),
        X('Lupangu elu ludi lunene.', 'Cette parcelle est grande.'),
        X('Matuku aa, mvula udi uloka.', 'Ces jours-ci, il pleut.', true)
      ),
      astuce("Pour retrouver le démonstratif, écoute le verbe qui suit : cimenga eci CIdi, lupangu elu LUdi, bantu aba BAdi. La même marque revient trois fois, comme un écho. Si tu sais dire « la ville est », tu sais dire « cette ville ».")
    ]
  }
];

const ngoyi = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Ngoyi', 'ado', 'm', tenue, 'brun', 'courts', pose, regard, tient, bulle);
const lusamba = (pose, regard, bulle = null, tenue = 'pagne', tient = null) => Pe('Lusamba', 'ado', 'f', tenue, 'ebene', 'nattes', pose, regard, tient, bulle);

export const unite = {
  id: 'u22',
  titre: 'Le village et le quartier',
  objectif: 'Décrire son village ou son quartier, parler du chef, de la parcelle, de la rue et de la ville, et dire où l’on vit.',
  grammaire: ['g-demonstratifs'],
  culture: {
    titre: 'Musoko et mukaba : du village au quartier',
    texte:
      "Pour le guide de l'enseignant, un musoko, c'est « le rassemblement de gens qui ont un même ancêtre ». Au Kasaï, le village porte souvent le nom de cet ancêtre ou d'un chef, et l'on y trouve encore des maisons au toit de paille, nsona, à côté de celles au toit de tôles, malata. Le chef, mfumu, règle les palabres avec les anciens, bakulumpe, assis dans la cour, lubanza. Beaucoup de familles de Kananga et de Mbuji-Mayi gardent un pied au village : on y envoie les enfants pendant les vacances, on y rentre pour un deuil ou un mariage.\n\nEn ville, on habite une parcelle, lupangu, dans une rue, musesu, d'un quartier, mukaba, qui appartient à une commune, komine. Kananga en compte cinq : Kananga, Katoka, Lukonga, Ndesha et Nganza. À Mbuji-Mayi, on dit qu'on est de Bipemba, de Dibindi, de Diulu, de Kanshi ou de Muya. Et quand quelqu'un te demande où tu habites, il veut souvent le quartier, pas l'adresse."
  },
  lecons: [
    {
      id: 'u22-l1', titre: 'Le tour du village', type: 'vocabulaire',
      lex: [
        L('mfumu', 'mfumu', 'chef', 'nom', { af: ['chef de village'], pl: 'bamfumu', cl: '1a/2 (ba-)', ex: ['Mfumu wa musoko udi muimpe.', 'Le chef du village est gentil.'] }),
        L('mukulumpe', 'mukulumpe', 'ancien', 'nom', { af: ['notable', 'aîné'], pl: 'bakulumpe', cl: '1/2 (mu-/ba-)', ex: ['Bakulumpe badi basomba mu nkuasa.', 'Les anciens sont assis sur des chaises.'] }),
        L('lubanza', 'lubanza', 'cour', 'nom', { af: ['place du village'], cl: '11 (lu-)', ex: ['Lubanza ludi lunene.', 'La cour est grande.'] }),
        L('nsona', 'nsona', 'paille', 'nom', { af: ['chaume'], cl: '9/10 (n-)', ex: ['Nzubu wa kaku udi wa nsona.', 'La maison de grand-mère a un toit de paille.'] }),
        L('malata', 'malata', 'tôles', 'nom', { af: ['toit de tôles'], cl: '6 (ma-)', ex: ['Nzubu wetu udi wa malata.', 'Notre maison a un toit de tôles.'] }),
        L('muelelu', 'muelelu', 'bord', 'nom', { af: ['rive'], cl: '3 (mu-)', ex: ['Musoko udi ku muelelu kua musulu.', 'Le village est au bord de la rivière.'] }),
        L('cikumbi', 'cikumbi', 'poulailler', 'nom', { af: ['enclos'], pl: 'bikumbi', cl: '7/8 (ci-/bi-)', ex: ['Nzolo idi mu cikumbi.', 'Les poules sont dans le poulailler.'] }),
        L('bena-musoko', 'bena musoko', 'villageois', 'expression', { af: ['gens du village'], ex: ['Bena musoko badi baya ku madimi.', 'Les villageois vont aux champs.'], note: 'Bena : « ceux de ». Madimi est le pluriel de budimi, le champ.' })
      ],
      phrases: [
        P('Mfumu wa musoko udi muimpe.', 'Le chef du village est gentil.'),
        P('Bakulumpe badi basomba mu nkuasa.', 'Les anciens sont assis sur des chaises.'),
        P('Lubanza ludi lunene.', 'La cour est grande.'),
        P('Nzubu wa kaku udi wa nsona.', 'La maison de grand-mère a un toit de paille.', { vf: ['La maison de grand-père a un toit de paille.'] }),
        P('Nzubu wetu udi wa malata.', 'Notre maison a un toit de tôles.'),
        P('Musoko udi ku muelelu kua musulu.', 'Le village est au bord de la rivière.'),
        P('Nzolo idi mu cikumbi.', 'Les poules sont dans le poulailler.'),
        P('Bena musoko badi baya ku madimi.', 'Les villageois vont aux champs.'),
        P('Musoko wetu udi pa mukuna.', 'Notre village est sur une colline.')
      ],
      scene: {
        decor: 'parcelle', moment: 'matin', paysage: 'savane',
        personnages: [
          lusamba('montre', 'droite', 'Nzubu wa mfumu udi kuno.'),
          ngoyi('ecoute', 'gauche', 'Udi wa nsona !'),
          Pe('Kaku Mbombo', 'aine', 'f', 'pagne', 'cacao', 'gris', 'assis', 'gauche')
        ],
        objets: ['poule', 'arbre', 'mortier'],
        recit: "Premier matin des vacances à Mikalayi, le village de la grand-mère de Ngoyi, à une heure de Kananga. Sa cousine Lusamba lui fait faire le tour : la cour du chef, les maisons au toit de paille, le poulailler. Kaku Mbombo les regarde passer, assise devant sa porte.",
        echange: [
          E('Lusamba', 'Nzubu wa mfumu udi kuno.', 'La maison du chef est ici.'),
          E('Ngoyi', 'Udi wa nsona !', 'Elle a un toit de paille !'),
          E('Lusamba', 'Eyo. Musoko wetu udi ku muelelu kua musulu.', 'Oui. Notre village est au bord de la rivière.')
        ]
      },
      situations: [
        S("Ton ami de la ville demande qui est l'homme que tout le monde salue en s'inclinant au village.", ['Udi mfumu wa musoko.', 'Udi mulongeshi.', 'Udi muivi.'], 0, 'mfumu wa musoko, le chef du village.'),
        S("Le soir, ta grand-mère demande si les poules sont bien rentrées.", ['Nzolo idi mu cikumbi.', 'Nzolo idi mu cikuku.', 'Nzolo idi pa mesa.'], 0, 'cikumbi, le poulailler. Cikuku, c’est la cuisine : pas la place des poules !'),
        S("Un camarade demande où se trouve ton village. Il est tout près de la rivière.", ['Udi ku muelelu kua musulu.', 'Udi pa mukuna.', 'Udi munkaci mua cimenga.'], 0, 'ku muelelu kua musulu : au bord de la rivière.'),
        S("Tu décris la maison de ta grand-mère : le toit est en paille.", ['Nzubu wa kaku udi wa nsona.', 'Nzubu wa kaku udi wa malata.', 'Lubanza ludi lunene.'], 0, 'nsona, la paille ; malata, ce sont les tôles.')
      ],
      plusLoin: [
        M('bankambua', 'les ancêtres'),
        M('madimi', 'les champs'),
        M('nzubu wa buloba', 'une maison en terre'),
        M('madiotu', 'les briques', true),
        M('mfumu wa cimenga', 'le maire, le chef de la ville', true),
        M('mukalenge', 'le chef coutumier, le seigneur', true)
      ]
    },
    {
      id: 'u22-l2', titre: 'Ma rue, mon quartier', type: 'vocabulaire',
      lex: [
        L('lupangu', 'lupangu', 'parcelle', 'nom', { af: ['concession', 'cour de la maison'], pl: 'mpangu', cl: '11/10 (lu-/n-)', ex: ['Lupangu luetu ludi ne muci wa mangu.', 'Notre parcelle a un manguier.'] }),
        L('musesu', 'musesu', 'rue', 'nom', { af: ['avenue'], pl: 'misesu', cl: '3/4 (mu-/mi-)', ex: ['Musesu wetu udi mule.', 'Notre rue est longue.'] }),
        L('mukaba', 'mukaba', 'quartier', 'nom', { pl: 'mikaba', cl: '3/4 (mu-/mi-)', ex: ['Ndi nsomba mu mukaba wa Katoka.', "J'habite le quartier Katoka."], note: 'Le programme dit mukaba wa bulaba : « un morceau de terre », le quartier.', av: true }),
        L('komine', 'komine', 'commune', 'nom', { cl: '9/10 (n-)', ex: ['Cimenga cia Kananga cidi ne komine itanu.', 'La ville de Kananga a cinq communes.'] }),
        L('nzembu', 'nzembu', 'électricité', 'nom', { af: ['courant'], cl: '9 (n-)', ex: ['Kudi nzembu mu nzubu.', "Il y a l'électricité dans la maison."] }),
        L('mayi-a-ku-milonda', 'mayi a ku milonda', 'eau du robinet', 'expression', { ex: ['Kudi mayi a ku milonda.', "Il y a l'eau du robinet."], note: "Mot à mot « l'eau des tuyaux »." }),
        L('mutoyi', 'mutoyi', 'bruit', 'nom', { af: ['vacarme'], cl: '3 (mu-)', ex: ['Mu cimenga mudi mutoyi wa bungi.', 'En ville, il y a beaucoup de bruit.'] }),
        L('bena-cimenga', 'bena cimenga', 'citadins', 'expression', { af: ['gens de la ville'], ex: ['Bena cimenga kabena badima to.', 'Les gens de la ville ne cultivent pas.'] })
      ],
      phrases: [
        P('Ndi nsomba mu mukaba wa Katoka.', "J'habite le quartier Katoka.", { av: true }),
        P('Musesu wetu udi mule.', 'Notre rue est longue.'),
        P('Cimenga cia Kananga cidi ne komine itanu.', 'La ville de Kananga a cinq communes.'),
        P('Kudi nzembu mu nzubu.', "Il y a l'électricité dans la maison."),
        P('Kudi mayi a ku milonda.', "Il y a l'eau du robinet."),
        P('Mu cimenga mudi mutoyi wa bungi.', 'En ville, il y a beaucoup de bruit.'),
        P('Lupangu luetu ludi ne muci wa mangu.', 'Notre parcelle a un manguier.'),
        P('Bena cimenga kabena badima to.', 'Les gens de la ville ne cultivent pas.'),
        P('Mu musoko kakuena nzembu to.', "Au village, il n'y a pas l'électricité.")
      ],
      scene: {
        decor: 'rue', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          lusamba('montre', 'droite', 'Mudi mutoyi wa bungi !', 'robe'),
          ngoyi('parle', 'gauche', 'Kudi nzembu ne mayi.')
        ],
        objets: ['moto', 'lampe', 'boutique'],
        recit: "Fin des vacances. Lusamba accompagne Ngoyi à Kananga pour la première fois. Le soir, ils descendent la rue de Ngoyi, à Katoka : les ampoules s'allument, les motos klaxonnent, la musique sort des boutiques.",
        echange: [
          E('Lusamba', 'Mu cimenga mudi mutoyi wa bungi !', 'En ville, il y a beaucoup de bruit !'),
          E('Ngoyi', 'Eyo. Kudi nzembu ne mayi a ku milonda.', "Oui. Il y a l'électricité et l'eau du robinet."),
          E('Lusamba', 'Mu musoko kakuena nzembu to.', "Au village, il n'y a pas l'électricité.")
        ]
      },
      situations: [
        S("Un taximan te demande dans quel quartier tu vas. Tu habites à Katoka.", ['Ndi nsomba mu mukaba wa Katoka.', 'Ndi nsomba mu musoko.', 'Musesu wetu udi mule.'], 0, 'mukaba, le quartier.', true),
        S("Ta cousine du village demande pourquoi la lampe s'allume sans pétrole chez toi.", ['Kudi nzembu mu nzubu.', 'Kudi mayi a ku milonda.', 'Kudi mutoyi wa bungi.'], 0, 'nzembu, l’électricité.'),
        S("Ta grand-mère, en visite, se bouche les oreilles au marché central.", ['Mu cimenga mudi mutoyi wa bungi.', 'Mu musoko kakuena nzembu to.', 'Lubanza ludi lunene.'], 0, 'mutoyi, le bruit.'),
        S("Ton correspondant de Lubumbashi demande ce qu'il y a dans votre parcelle.", ['Lupangu luetu ludi ne muci wa mangu.', 'Musesu wetu udi mule.', 'Nzolo idi mu cikumbi.'], 0, 'lupangu, la parcelle ; muci wa mangu, un manguier.')
      ],
      plusLoin: [
        M('mpangu', 'les parcelles'),
        M('misesu', 'les rues'),
        M('mukaba wa bulaba', 'le quartier (mot du programme)'),
        M('nzubu ya Nzambi', 'les églises (maisons de Dieu)'),
        M('bena mutumba', 'les voisins', true),
        M('cipalu cia ndeka', "l'aéroport")
      ]
    },
    {
      id: 'u22-l3', titre: 'Ce village-ci, cette ville-ci', type: 'grammaire', fiche: 'g-demonstratifs',
      lex: [
        L('cimfuanyi', 'cimfuanyi', 'image', 'nom', { af: ['photo', 'dessin'], pl: 'bimfuanyi', cl: '7/8 (ci-/bi-)', ex: ['Tangila cimfuanyi eci.', 'Regarde cette photo.'] }),
        L('ditunga', 'ditunga', 'pays', 'nom', { af: ['province'], pl: 'matunga', cl: '5/6 (di-/ma-)', ex: ['Ditunga edi didi dinene.', 'Ce pays est grand.'], note: 'Ditunga dietu dia Kongo : notre pays, le Congo.' })
      ],
      phrases: [
        P('Musoko ewu udi munene.', 'Ce village est grand.'),
        P('Cimenga eci cidi ne mutoyi.', 'Cette ville est bruyante.'),
        P('Tangila cimfuanyi eci.', 'Regarde cette photo.'),
        P('Bantu aba badi bena musoko.', 'Ces gens sont des villageois.'),
        P('Mici eyi idi mile.', 'Ces arbres sont hauts.'),
        P('Lupangu elu ludi lunene.', 'Cette parcelle est grande.'),
        P('Ditunga edi didi dinene.', 'Ce pays est grand.')
      ],
      exercices: [
        T('Cimenga ___ cidi ne mutoyi.', 'Cette ville est bruyante.', ['eci', 'edi', 'ewu'], 0, 'ci-menga → eci. Le verbe le confirme : cidi.'),
        T('Lupangu ___ ludi lunene.', 'Cette parcelle est grande.', ['elu', 'eci', 'aba'], 0, 'lu-pangu → elu, comme dans lumingu elu, cette semaine.'),
        T('Bantu ___ badi bena musoko.', 'Ces gens sont des villageois.', ['aba', 'ebi', 'edi'], 0, 'Pour les personnes au pluriel : aba.'),
        T('Musoko ___ udi munene.', 'Ce village est grand.', ['ewu', 'eci', 'aa'], 0, 'mu-soko → ewu.'),
        C('Comment dit-on « ces arbres » ?', ['mici eyi', 'mici eci', 'muci ewu'], 0, 'mi-ci → eyi. Muci ewu, c’est « cet arbre ».'),
        C('Comment dit-on « ce jour » ?', ['dituku edi', 'dituku eci', 'dituku elu'], 0, 'di-tuku → edi, comme dans dibala edi, cette lecture.'),
        T('Tangila cimfuanyi ___.', 'Regarde cette photo.', ['eci', 'ebi', 'edi'], 0, 'ci-mfuanyi → eci ; ebi serait pour bimfuanyi, ces photos.'),
        C('Comment dit-on « ces jours-ci » ?', ['matuku aa', 'matuku eyi', 'matuku ebi'], 0, 'Pour les mots en ma-, le démonstratif est aa.', true)
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          ngoyi('montre', 'droite', 'Tangila cimfuanyi eci.', 'tshirt', 'telephone'),
          Pe('Mamu Kapuku', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'assis', 'gauche', null, 'Musoko ewu udi munene !')
        ],
        objets: ['chaise', 'television'],
        recit: "De retour à Katoka. Au salon, Ngoyi montre à sa mère, Mamu Kapuku, les photos prises au village avec son téléphone : la grand-mère, la cour du chef, les grands arbres au bord de la rivière.",
        echange: [
          E('Ngoyi', 'Mamu, tangila cimfuanyi eci.', 'Maman, regarde cette photo.'),
          E('Mamu Kapuku', 'Musoko ewu udi munene !', 'Ce village est grand !'),
          E('Ngoyi', 'Eyo. Mici eyi idi mile.', 'Oui. Ces arbres sont hauts.')
        ]
      },
      situations: [
        S("Tu montres une photo à ton ami sur ton téléphone.", ['Tangila cimfuanyi eci.', 'Tangila bimfuanyi ebi.', 'Tangila lupangu elu.'], 0, 'Une seule photo : cimfuanyi eci.'),
        S("Tu présentes les anciens assis sous l'arbre à ton cousin de Kinshasa.", ['Bantu aba badi bakulumpe.', 'Muntu ewu udi mfumu.', 'Bana aba badi balongi.'], 0, 'Plusieurs personnes : bantu aba.'),
        S("Ton petit frère se plaint du bruit de la grande avenue de Kananga.", ['Cimenga eci cidi ne mutoyi.', 'Musoko ewu udi munene.', 'Ditunga edi didi dinene.'], 0, 'cimenga eci : cette ville.'),
        S("Ta grand-mère montre fièrement le terrain qu'elle vient d'acheter.", ['Lupangu elu ludi lunene.', 'Lubanza ludi lunene.', 'Mici eyi idi mile.'], 0, 'lupangu elu : cette parcelle.')
      ]
    },
    {
      id: 'u22-l4', titre: 'La ville ou le village ?', type: 'dialogue',
      lex: [
        L('kulongolola', 'kulongolola', 'arranger', 'verbe', { af: ['aménager', 'améliorer', 'préparer'], note: 'Kulongolola musoko : aménager le village. Le programme l’emploie aussi pour « préparer ».' }),
        L('bukole', 'bukole', 'force', 'nom', { af: ['effort', 'santé'], cl: '14 (bu-)', note: 'Kuenza bukole : faire un effort. Bukole bua mubidi : la santé.' })
      ],
      dialogue: {
        contexte: "Dernier soir de Lusamba à Kananga, sur la véranda de la maison de Ngoyi. Demain, elle rentre à Mikalayi. Les deux cousins se demandent où il fait le mieux vivre.",
        personnes: { A: 'Lusamba', B: 'Ngoyi' },
        repliques: [
          R('A', 'Ngoyi, udi musue cimenga anyi musoko ?', 'Ngoyi, tu préfères la ville ou le village ?'),
          R('B', 'Ndi musue cimenga. Kudi nzembu ne mayi a ku milonda.', "Je préfère la ville. Il y a l'électricité et l'eau du robinet."),
          R('A', 'Kadi mu cimenga eci mudi mutoyi wa bungi !', 'Mais dans cette ville, il y a beaucoup de bruit !'),
          R('B', 'Bulelela. Mu musoko mudi ditalala.', "C'est vrai. Au village, c'est calme."),
          R('A', 'Musoko wetu udi muimpe, kadi kakuena nzembu to.', "Notre village est beau, mais il n'y a pas l'électricité."),
          R('B', 'Bena musoko badi mua kulongolola musoko.', 'Les villageois peuvent aménager le village.'),
          R('A', 'Eyo ! Mfumu udi wamba ne tuenze bukole.', 'Oui ! Le chef dit que nous devons faire un effort.', true),
          R('B', 'Ndi musue kuambuluisha kabidi.', 'Moi aussi, je veux aider.'),
          R('A', 'Tuasakidila ! Lua kabidi mu mushipu.', 'Merci ! Reviens à la saison sèche.'),
          R('B', 'Eyo, nendue !', 'Oui, je viendrai !', true)
        ]
      },
      exercices: [
        C('Que préfère Ngoyi ?', ['La ville', 'Le village', 'La forêt'], 0, '« Ndi musue cimenga. »'),
        C('Que reproche Lusamba à la ville ?', ['Le bruit', 'La pluie', 'Le chef'], 0, '« Mudi mutoyi wa bungi ! »'),
        C('Que manque-t-il au village de Lusamba ?', ["L'électricité", 'Les arbres', 'Les anciens'], 0, '« Kakuena nzembu to. »'),
        C('Que promet Ngoyi à la fin ?', ['De revenir à la saison sèche pour aider', 'De rester en ville', "D'acheter une moto"], 0, '« Ndi musue kuambuluisha… Eyo, nendue ! »')
      ],
      scene: {
        decor: 'parcelle', moment: 'nuit', paysage: 'terre-rouge',
        personnages: [
          lusamba('assis', 'droite', 'Udi musue cimenga ?', 'robe'),
          ngoyi('parle', 'gauche', 'Ndi musue cimenga.')
        ],
        objets: ['lampe', 'chaise'],
        recit: "Neuf heures du soir, sous l'ampoule de la véranda. Les bagages de Lusamba sont prêts près de la porte. Au loin, la musique d'un bar de Katoka."
      },
      situations: [
        S("Ton ami te demande où tu préfères vivre. Tu aimes la ville.", ['Ndi musue cimenga.', 'Ndi musue musoko.', 'Ndi nsomba mu musoko.'], 0, 'ndi musue : je veux, j’aime.'),
        S("Ton cousin dit que le village n'a pas d'électricité. Tu proposes que les villageois l'aménagent.", ['Bena musoko badi mua kulongolola musoko.', 'Mu cimenga mudi mutoyi.', 'Kakuena mayi a ku milonda to.'], 0, 'kulongolola : arranger, aménager.'),
        S("Ta cousine t'invite à revenir au village. Tu acceptes.", ['Eyo, nendue !', 'To, ciena musue to.', 'Shala bimpe.'], 0, 'nendue : je viendrai, le futur de kulua.', true)
      ]
    }
  ]
};
