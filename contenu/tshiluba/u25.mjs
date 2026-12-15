// Unité 25 (niveau 3, programme national) : Routes, pistes et fleuve. Le
// feuilleton : Mutombo, quinze ans, accompagne son père, Tatu Lukusa,
// commerçant, de Kananga à Ilebo. La route de sable et les vélos chargés de
// manioc, la gare et le train, la comparaison des transports, puis le port
// d'Ilebo, au bord de la rivière Kasaï, où une commerçante part pour Kinshasa.
// Vocabulaire du programme (« Njila wa kuetu », « Njila ya kuendela »,
// « Luendu lua mu kawulu », « Dikalu didi diambuluisha ») : kabudimbu, tujila,
// bulaba, dikalu, njiwu, ntema, kunyanga, kawulu, njanja, cipalu, muendeshi,
// kuambula, biambula, mukanda wa luendu, kutamba, mushindu, kuendela.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { dikalu: 'velo', kabudimbu: 'route' };

export const fiches = [
  {
    id: 'g-comparer',
    titre: 'Plus grand que, plus vite que : kupita',
    resume: "Pour comparer, le ciluba emploie kupita, « dépasser » : masuwa udi munene kupita buatu, le bateau est plus grand que la pirogue. Kupita bonso : plus que tous.",
    blocs: [
      texte("Tu connais kupita, passer. Pour comparer deux choses, le ciluba dit qu'une chose « dépasse » l'autre. On commence par la phrase normale, masuwa udi munene, le bateau est grand, puis on ajoute kupita et ce qu'on dépasse : masuwa udi munene kupita buatu, le bateau est plus grand que la pirogue. Pas besoin de mot pour « plus » : kupita fait tout le travail."),
      tableau(['Français', 'Ciluba'], [
        ['Le bateau est plus grand que la pirogue.', 'Masuwa udi munene kupita buatu.'],
        ["L'avion va plus vite que le train.", 'Ndeke udi wenda lukasa kupita kawulu.'],
        ['La route goudronnée est meilleure que la piste.', 'Njila wa kabudimbu udi muimpe kupita kajila.'],
        ['Le Kasaï est plus grand que la Lulua.', 'Musulu Kasai udi munene kupita Lulua.'],
        ['Mutombo court plus vite que tous.', 'Mutombo udi unyema lukasa kupita bonso.']
      ]),
      texte("Dans le manuel de 3e année, tu liras aussi la forme accordée : kawulu katu kanyema lubilu lukole kapita mashinyi, le train court plus vite que les voitures. Kapita reprend la marque ka- de kawulu. Les deux se disent. Pour dire ce que tu préfères, emploie kutamba, « surpasser » : ndi musue kawulu kutamba, ce que j'aime le plus, c'est le train."),
      exemples(
        X('Masuwa udi munene kupita buatu.', 'Le bateau est plus grand que la pirogue.'),
        X('Ndeke udi wenda lukasa kupita kawulu.', "L'avion va plus vite que le train."),
        X('Njila wa kabudimbu udi muimpe kupita kajila.', 'La route goudronnée est meilleure que la piste.', true),
        X('Mutombo udi unyema lukasa kupita bonso.', 'Mutombo court plus vite que tout le monde.'),
        X('Ndi musue kawulu kutamba.', 'Ce que je préfère, c’est le train.', true),
        X('Kawulu katu kanyema lubilu lukole kapita mashinyi.', 'Le train court plus vite que les voitures.', true)
      ),
      astuce("Pense à une course : celui qui « passe » l'autre est devant. A udi munene kupita B : A est grand, il passe B. Et l'ordre ne bouge jamais : d'abord celui qui gagne, ensuite la qualité, enfin kupita et le perdant.")
    ]
  }
];

const mutombo = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Mutombo', 'ado', 'm', tenue, 'brun', 'courts', pose, regard, tient, bulle);
const lukusa = (pose, regard, bulle = null, tient = null) => Pe('Tatu Lukusa', 'adulte', 'm', 'chemise', 'ebene', 'casquette', pose, regard, tient, bulle);

export const unite = {
  id: 'u25',
  titre: 'Routes, pistes et fleuve',
  objectif: "Parler des routes et des pistes, de leur état, du train, du fleuve et du port, comparer les transports et préparer un voyage.",
  grammaire: ['g-comparer'],
  culture: {
    titre: 'Njanja et musulu : le rail et la rivière',
    texte:
      "Le programme de l'école range les transports en quatre chemins : par la route (mashinyi, dikalu, ntukutuku), par le rail (kawulu), par l'eau (buatu) et par les airs (ndeka). Au Kasaï, le rail compte beaucoup : la ligne de chemin de fer qui vient de Lubumbashi passe par Mwene-Ditu et Kananga, puis descend jusqu'à Ilebo, au bord de la rivière Kasaï. Là, les marchandises montent sur des barges et des baleinières qui descendent vers le fleuve Congo et Kinshasa. Le voyage par l'eau dure des jours, parfois des semaines, mais il coûte moins cher que l'avion.\n\nLes routes goudronnées sont rares. La plupart des routes du Kasaï sont en terre ou en sable, et la saison des pluies les coupe de ravins. C'est pourquoi tu verras partout des hommes pousser des vélos chargés de sacs de manioc ou de maïs, sur des dizaines de kilomètres, du village jusqu'au marché de la ville. Le manuel de 3e année le dit simplement : « Dikalu didi diambuluisha bantu bikole ku misoko », le vélo aide beaucoup les gens des villages."
  },
  lecons: [
    {
      id: 'u25-l1', titre: 'La route et la piste', type: 'vocabulaire',
      lex: [
        L('kabudimbu', 'kabudimbu', 'goudron', 'nom', { af: ['asphalte', 'route goudronnée'], cl: '12 (ka-)', ex: ['Njila wa kabudimbu udi muimpe.', 'La route goudronnée est bonne.'] }),
        L('kajila', 'kajila', 'sentier', 'nom', { af: ['piste', 'petit chemin'], pl: 'tujila', cl: '12/13 (ka-/tu-)', ex: ['Kajila kadi mu cisuku.', 'Le sentier traverse la brousse.'], note: 'Le diminutif de njila. Le programme dit tujila tua cikosu : les pistes de brousse.', av: true }),
        L('bulaba', 'bulaba', 'sable', 'nom', { af: ['terre', 'terrain'], cl: '14 (bu-)', ex: ['Njila eu udi wa bulaba.', 'Cette route est en sable.'], av: true }),
        L('dikalu', 'dikalu', 'vélo', 'nom', { af: ['véhicule'], pl: 'makalu', cl: '5/6 (di-/ma-)', ex: ['Tatu udi uya ku cisalu ne dikalu.', 'Papa va au marché à vélo.'], note: 'Dans le programme, dikalu désigne surtout le vélo ; makalu peut aussi dire « les véhicules ».', av: true }),
        L('njiwu', 'njiwu', 'danger', 'nom', { cl: '9 (n-)', ex: ['Mu njila mudi njiwu.', 'Sur la route, il y a du danger.'] }),
        L('ntema', 'ntema', 'attention', 'nom', { cl: '9 (n-)', ex: ['Enda ne ntema !', 'Fais attention en marchant !'], note: 'Ne ntema : avec attention, prudemment.' }),
        L('kunyanga', 'kunyanga', 'abîmer', 'verbe', { af: ['gâcher', 'détruire'], ex: ['Mvula udi unyanga njila.', 'La pluie abîme la route.'] })
      ],
      phrases: [
        P('Njila wa kabudimbu udi muimpe.', 'La route goudronnée est bonne.'),
        P('Kajila kadi mu cisuku.', 'Le sentier traverse la brousse.', { av: true }),
        P('Njila eu udi wa bulaba.', 'Cette route est en sable.', { av: true }),
        P('Tatu udi uya ku cisalu ne dikalu.', 'Papa va au marché à vélo.', { av: true }),
        P('Mu njila mudi njiwu.', 'Sur la route, il y a du danger.'),
        P('Enda ne ntema !', 'Fais attention en marchant !'),
        P('Mvula udi unyanga njila.', 'La pluie abîme la route.'),
        P('Mu mushipu, njila udi muimpe.', 'À la saison sèche, la route est bonne.'),
        P('Dikalu didi ne ciomba cia bungi.', 'Le vélo est chargé de beaucoup de manioc.', { av: true })
      ],
      scene: {
        decor: 'arret-bus', moment: 'matin', paysage: 'savane',
        personnages: [
          lukusa('montre', 'droite', 'Njila eu udi wa bulaba.'),
          mutombo('ecoute', 'gauche', 'Mvula udi unyanga njila !'),
          Pe('Tatu Kalombo', 'adulte', 'm', 'tshirt', 'cacao', 'ras', 'porte', 'gauche', 'manioc')
        ],
        objets: ['velo', 'route'],
        recit: "Six heures du matin, à la sortie de Kananga. La route vers l'ouest n'est qu'un ruban de sable creusé par les pluies. Tatu Lukusa et son fils Mutombo regardent passer Tatu Kalombo, qui pousse son vélo chargé de sacs de manioc.",
        echange: [
          E('Tatu Lukusa', 'Njila eu udi wa bulaba.', 'Cette route est en sable.', true),
          E('Mutombo', 'Mvula udi unyanga njila !', 'La pluie abîme la route !'),
          E('Tatu Lukusa', 'Eyo. Mu njila mudi njiwu. Enda ne ntema !', 'Oui. Sur la route, il y a du danger. Fais attention !')
        ]
      },
      situations: [
        S("Le chauffeur hésite entre la grande route goudronnée et un raccourci dans le sable. Tu donnes ton avis.", ['Njila wa kabudimbu udi muimpe.', 'Kajila kadi mu cisuku.', 'Dikalu didi ne ciomba.'], 0, 'kabudimbu : le goudron. La route goudronnée est la plus sûre.'),
        S("Ton petit frère court au milieu de la route entre les motos.", ['Enda ne ntema !', 'Enda lukasa !', 'Shala bimpe !'], 0, 'ne ntema : avec attention.'),
        S("Un ami demande comment ton oncle apporte le manioc du village au marché.", ['Udi ulua ne dikalu.', 'Udi ulua ne ndeke.', 'Udi ulua ne masuwa.'], 0, 'Au Kasaï, le manioc arrive souvent à vélo : dikalu.', true),
        S("Le bus arrive avec trois heures de retard après l'orage. Le chauffeur s'explique.", ['Mvula udi unyanga njila.', 'Njila wa kabudimbu udi muimpe.', 'Mu mushipu, njila udi muimpe.'], 0, 'kunyanga : abîmer.')
      ],
      plusLoin: [
        M('tujila', 'les sentiers, les pistes'),
        M('tujila tua cikosu', 'les pistes de brousse', true),
        M('ntukutuku', 'la moto'),
        M('makalu', 'les vélos, les véhicules', true),
        M('budimu', 'la prudence'),
        M('njiwu ya lufu', 'un danger mortel')
      ]
    },
    {
      id: 'u25-l2', titre: 'La gare et le train', type: 'vocabulaire',
      lex: [
        L('kawulu', 'kawulu', 'train', 'nom', { cl: '12 (ka-)', ex: ['Kawulu kadi kafika.', 'Le train arrive.'] }),
        L('njanja', 'njanja', 'rails', 'nom', { af: ['voie ferrée', 'chemin de fer'], cl: '9/10 (n-)', ex: ['Kawulu kadi pa njanja.', 'Le train est sur les rails.'], note: 'Le programme : njanja, « le chemin de fer sur lequel roule le train ».' }),
        L('cipalu', 'cipalu', 'gare', 'nom', { af: ['station', 'terrain', 'port'], pl: 'bipalu', cl: '7/8 (ci-/bi-)', ex: ['Tudi ku cipalu cia kawulu.', 'Nous sommes à la gare.'], note: 'Cipalu cia ndeka : l’aéroport. Cipalu cia ndundu : le terrain de football.' }),
        L('muendeshi', 'muendeshi', 'conducteur', 'nom', { af: ['chauffeur', 'pilote'], cl: '1 (mu-)', ex: ['Muendeshi wa kawulu udi tatu wanyi.', 'Le conducteur du train, c’est mon père.'], note: 'De kuendesha, faire marcher, conduire.' }),
        L('kuambula', 'kuambula', 'transporter', 'verbe', { af: ['porter', 'emporter'], ex: ['Kawulu kadi kambula bantu ba bungi.', 'Le train transporte beaucoup de gens.'] }),
        L('musulu-munene', 'musulu munene', 'fleuve', 'expression', { af: ['grande rivière'], ex: ['Kasai udi musulu munene.', 'Le Kasaï est une grande rivière.'] }),
        L('mukanda-wa-luendu', 'mukanda wa luendu', 'billet', 'expression', { af: ['ticket', 'titre de voyage'], ex: ['Ndi ne mukanda wa luendu.', "J'ai mon billet."] }),
        L('biambula', 'biambula', 'moyens de transport', 'nom', { cl: '8 (bi-)', ex: ['Kawulu ne buatu bidi biambula.', 'Le train et la pirogue sont des moyens de transport.'], note: 'De kuambula : « ce qui transporte ».' })
      ],
      phrases: [
        P('Kawulu kadi kafika.', 'Le train arrive.'),
        P('Kawulu kadi pa njanja.', 'Le train est sur les rails.'),
        P('Tudi ku cipalu cia kawulu.', 'Nous sommes à la gare.'),
        P('Muendeshi wa kawulu udi tatu wanyi.', 'Le conducteur du train, c’est mon père.'),
        P('Kawulu kadi kambula bantu ba bungi.', 'Le train transporte beaucoup de gens.'),
        P('Kasai udi musulu munene.', 'Le Kasaï est une grande rivière.'),
        P('Ndi ne mukanda wa luendu.', "J'ai mon billet."),
        P('Kawulu ne buatu bidi biambula.', 'Le train et la pirogue sont des moyens de transport.'),
        P('Kawulu kadi kafika ku Kananga.', 'Le train arrive à Kananga.')
      ],
      scene: {
        decor: 'arret-bus', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          mutombo('montre', 'droite', 'Kawulu kadi kafika !'),
          lukusa('porte', 'gauche', 'Ndi ne mukanda wa luendu.', 'cartable'),
          Pe('Mamu Biaya', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'porte', 'gauche', 'bassine')
        ],
        objets: ['horloge'],
        recit: "Midi, à la gare de Kananga. Le train venu de Mwene-Ditu a des heures de retard ; sur le quai, on attend avec des sacs, des bassines et des chèvres. Soudain, un long sifflement : Mutombo le voit arriver le premier.",
        echange: [
          E('Mutombo', 'Tatu, kawulu kadi kafika !', 'Papa, le train arrive !'),
          E('Tatu Lukusa', 'Bimpe. Ndi ne mukanda wa luendu.', "Bien. J'ai le billet."),
          E('Mamu Biaya', 'Kawulu kadi kambula bantu ba bungi !', 'Le train transporte beaucoup de monde !')
        ]
      },
      situations: [
        S("Sur le quai, tu entends le sifflement et tu vois la locomotive au loin. Tu préviens ton père.", ['Kawulu kadi kafika.', 'Kawulu kadi kambula bantu.', 'Tudi ku cipalu.'], 0, 'kafika : il arrive.'),
        S("Le contrôleur te demande si tu as payé ton voyage.", ['Ndi ne mukanda wa luendu.', 'Ndi ne dikalu.', 'Ndi ne nzala.'], 0, 'mukanda wa luendu : le billet.'),
        S("Ton cousin de Goma demande quelle est la grande rivière de Kananga à Ilebo.", ['Kasai udi musulu munene.', 'Kasai udi cimenga.', 'Kasai udi ditunga.'], 0, 'musulu munene : grande rivière, fleuve.'),
        S("Ta mère demande où vous êtes, au téléphone. Vous attendez le train.", ['Tudi ku cipalu cia kawulu.', 'Tudi mu kawulu.', 'Tudi ku musulu.'], 0, 'cipalu cia kawulu : la gare.')
      ],
      plusLoin: [
        M('kuendesha', 'conduire'),
        M('diambula dia mayi', 'le transport par l’eau'),
        M('diambula dia mulu', 'le transport par les airs'),
        M('bena luendu', 'les voyageurs'),
        M('cipalu cia ndeka', "l'aéroport"),
        M('masuwa', 'le bateau')
      ]
    },
    {
      id: 'u25-l3', titre: 'Plus vite, plus grand', type: 'grammaire', fiche: 'g-comparer',
      lex: [
        L('kutamba', 'kutamba', 'surpasser', 'verbe', { af: ['dépasser tout', 'être le plus'], ex: ['Ndi musue kawulu kutamba.', 'Ce que je préfère, c’est le train.'], note: 'Nkuimpe kutamba : c’est vraiment beau.', av: true }),
        L('mushindu', 'mushindu', 'manière', 'nom', { af: ['façon', 'sorte'], pl: 'mishindu', cl: '3/4 (mu-/mi-)', note: 'Mushindu kayi ? : de quelle manière ? Mishindu ya biambula : les sortes de transport.' })
      ],
      phrases: [
        P('Masuwa udi munene kupita buatu.', 'Le bateau est plus grand que la pirogue.'),
        P('Ndeke udi wenda lukasa kupita kawulu.', "L'avion va plus vite que le train."),
        P('Njila wa kabudimbu udi muimpe kupita kajila.', 'La route goudronnée est meilleure que la piste.', { av: true }),
        P('Mutombo udi unyema lukasa kupita bonso.', 'Mutombo court plus vite que tout le monde.'),
        P('Ndi musue kawulu kutamba.', 'Ce que je préfère, c’est le train.', { av: true, vf: ['Je préfère le train.'] }),
        P('Musulu Kasai udi munene kupita Lulua.', 'Le Kasaï est plus grand que la Lulua.'),
        P('Kawulu kadi kambula bantu kupita bisi.', 'Le train transporte plus de gens que le bus.', { av: true }),
        P('Tudi tuya ku Ilebo mushindu kayi ?', 'Comment allons-nous à Ilebo ?')
      ],
      exercices: [
        T('Masuwa udi munene ___ buatu.', 'Le bateau est plus grand que la pirogue.', ['kupita', 'kutamba', 'ne'], 0, 'kupita : dépasser. A est grand, il « dépasse » B.'),
        C('Comment dit-on « L’avion va plus vite que le train » ?', ['Ndeke udi wenda lukasa kupita kawulu.', 'Kawulu udi wenda lukasa kupita ndeke.', 'Ndeke ne kawulu bidi biambula.'], 0, 'Celui qui gagne vient d’abord : ndeke… kupita kawulu.'),
        T('Mutombo udi unyema lukasa kupita ___.', 'Mutombo court plus vite que tout le monde.', ['bonso', 'umue', 'kawulu'], 0, 'kupita bonso : plus que tous.'),
        C("Dans « kawulu katu kanyema lubilu lukole kapita mashinyi », pourquoi « kapita » ?", ['Le verbe s’accorde avec kawulu (ka-)', 'C’est une faute', 'C’est un passé'], 0, 'Le manuel accorde kupita avec le sujet : ka- comme kawulu.', true),
        T('Ndi musue kawulu ___.', 'Ce que je préfère, c’est le train.', ['kutamba', 'kupita', 'kuambula'], 0, 'kutamba : surpasser tout ; ici, « avant tout ».', true),
        C('Que veut dire « Njila wa kabudimbu udi muimpe kupita kajila » ?', ['La route goudronnée est meilleure que la piste', 'La piste est meilleure que la route', 'La route et la piste sont bonnes'], 0, 'muimpe kupita : meilleur que.', true),
        C('Où se place le mot qui suit kupita ?', ['Après kupita : c’est ce qu’on dépasse', 'Au début de la phrase', 'Avant le verbe'], 0, 'L’ordre : le gagnant, la qualité, kupita, le perdant.'),
        T('Kawulu kadi kambula bantu kupita ___.', 'Le train transporte plus de gens que le bus.', ['bisi', 'bantu', 'kawulu'], 0, 'On compare le train au bus : kupita bisi.', true)
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          mutombo('parle', 'droite', 'Ndi musue kawulu kutamba !'),
          lukusa('assis', 'gauche', 'Ndeke udi wenda lukasa.')
        ],
        objets: ['radio', 'lampe'],
        recit: "La veille du départ, au salon. Tatu Lukusa fait ses comptes : le train jusqu'à Ilebo, puis le bateau pour la marchandise. Mutombo, lui, rêve de l'avion qu'il voit passer au-dessus de Kananga.",
        echange: [
          E('Mutombo', 'Ndeke udi wenda lukasa kupita kawulu !', "L'avion va plus vite que le train !"),
          E('Tatu Lukusa', 'Eyo, kadi mushinga udi mukole.', "Oui, mais c'est cher."),
          E('Mutombo', 'Bimpe. Ndi musue kawulu kutamba !', "D'accord. Le train, c'est ce que je préfère !", true)
        ]
      },
      situations: [
        S("Ta petite sœur demande lequel est le plus gros, le bateau ou la pirogue.", ['Masuwa udi munene kupita buatu.', 'Buatu udi munene kupita masuwa.', 'Buatu budi bukese.'], 0, 'Le bateau est plus grand : masuwa… kupita buatu.'),
        S("Ton ami veut savoir quel moyen de transport tu préfères. C'est le train.", ['Ndi musue kawulu kutamba.', 'Kawulu kadi kafika.', 'Ndi ne mukanda wa luendu.'], 0, 'kutamba : plus que tout.', true),
        S("À la course de l'école, ton cousin a battu tout le monde. Tu le racontes à ta mère.", ['Udi unyema lukasa kupita bonso.', 'Udi unyema bitekete.', 'Udi wenda ne ntema.'], 0, 'kupita bonso : plus que tous.'),
        S("Un voyageur hésite entre la piste et la route goudronnée. Tu le conseilles.", ['Njila wa kabudimbu udi muimpe kupita kajila.', 'Kajila kadi muimpe kupita njila wa kabudimbu.', 'Mu njila mudi njiwu.'], 0, 'La route goudronnée est meilleure : muimpe kupita.', true)
      ]
    },
    {
      id: 'u25-l4', titre: 'Au port d’Ilebo', type: 'dialogue',
      lex: [
        L('buatu-bua-mashinyi', 'buatu bua mashinyi', 'baleinière', 'expression', { af: ['bateau à moteur'], note: 'Mot à mot « la pirogue à moteur » : la grande barque en bois qui descend la rivière Kasaï.', av: true }),
        L('kuendela', 'kuendela', 'voyager par', 'verbe', { af: ['emprunter (une route)', 'passer par'], note: 'Kuendela pa mayi : voyager sur l’eau. Kawulu katu kendela pa njanja : le train roule sur les rails.' })
      ],
      dialogue: {
        contexte: "Trois jours plus tard, au port d'Ilebo, au bord de la rivière Kasaï. Pendant que son père fait charger ses sacs de maïs, Mutombo parle avec Mamu Kanyinda, une commerçante qui attend son bateau.",
        personnes: { A: 'Mutombo', B: 'Mamu Kanyinda' },
        repliques: [
          R('A', 'Mamu, udi uya kuepi ?', 'Madame, où vas-tu ?'),
          R('B', 'Ndi nya ku Kinshasa ne buatu bua mashinyi.', 'Je vais à Kinshasa en baleinière.', true),
          R('A', 'Ku Kinshasa ! Kinshasa udi kule be.', 'À Kinshasa ! Kinshasa, c’est très loin.'),
          R('B', 'Eyo. Netuendele pa musulu matuku a bungi.', "Oui. Nous voyagerons sur la rivière pendant beaucoup de jours.", true),
          R('A', 'Bua cinyi kuena wendela mu ndeke to ?', "Pourquoi ne prends-tu pas l'avion ?", true),
          R('B', 'Ndeke udi wenda lukasa kupita buatu, kadi mushinga udi mukole.', "L'avion va plus vite que le bateau, mais c'est cher."),
          R('A', 'Ne njila wa mashinyi ?', 'Et la route ?'),
          R('B', 'Njila udi mubi, udi wa bulaba. Mvula udi umunyanga.', 'La route est mauvaise, elle est en sable. La pluie l’abîme.', true),
          R('A', 'Tuetu tuakalua ne kawulu kufuma ku Kananga.', 'Nous, nous sommes venus de Kananga en train.'),
          R('B', 'Bimpe. Luendu luimpe, muananyi !', 'Bien. Bon voyage, mon enfant !')
        ]
      },
      exercices: [
        C('Où va Mamu Kanyinda ?', ['À Kinshasa', 'À Kananga', 'À Mwene-Ditu'], 0, '« Ndi nya ku Kinshasa. »'),
        C('Comment voyage-t-elle ?', ['En baleinière, sur la rivière', 'En avion', 'En train'], 0, '« Ne buatu bua mashinyi. »'),
        C("Pourquoi ne prend-elle pas l'avion ?", ["C'est trop cher", "L'avion est lent", 'Elle a peur'], 0, '« Kadi mushinga udi mukole. »'),
        C('Comment Mutombo est-il venu à Ilebo ?', ['En train, depuis Kananga', 'À vélo', 'À pied'], 0, '« Tuakalua ne kawulu kufuma ku Kananga. »')
      ],
      scene: {
        decor: 'fleuve', moment: 'matin', paysage: 'fleuve',
        personnages: [
          mutombo('parle', 'droite', 'Mamu, udi uya kuepi ?'),
          Pe('Mamu Kanyinda', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'assis', 'gauche', null, 'Ndi nya ku Kinshasa.')
        ],
        objets: ['bateau', 'pirogue', 'bassine'],
        recit: "Huit heures, sur la rive d'Ilebo. Une longue baleinière en bois est amarrée, déjà couverte de sacs, de régimes de bananes et de passagers sous des bâches. Les pirogues des pêcheurs glissent autour. Mamu Kanyinda attend assise sur sa malle."
      },
      situations: [
        S("Au port, une dame te demande où part la grande barque à moteur. Elle descend vers Kinshasa.", ['Buatu bua mashinyi budi buya ku Kinshasa.', 'Kawulu kadi kafika.', 'Ndeke udi mulu.'], 0, 'buatu bua mashinyi : la baleinière.', true),
        S("Une voyageuse te dit au revoir avant de monter dans le bateau.", ['Luendu luimpe, mamu !', 'Moyo, mamu !', 'Buelaku, mamu !'], 0, 'luendu luimpe : bon voyage.'),
        S("On te demande pourquoi la commerçante ne prend pas l'avion.", ['Mushinga udi mukole.', 'Ndeke udi mukese.', 'Njila udi muimpe.'], 0, 'mushinga mukole : c’est cher.')
      ]
    }
  ]
};
