// Unité 27 (niveau 3, programme national) : Au centre de santé. Le feuilleton :
// à Mbuji-Mayi, commune de Diulu, Bitota, quinze ans, sa mère, Mamu Mulanga, et
// son petit frère Tshimanga, qui a de la fièvre. La nuit de fièvre, la matinée
// au centre de santé de Munganga Kapinga, les conseils, puis la consultation de
// Bitota elle-même, une semaine plus tard.
// Vocabulaire du programme (« Munganga Kapinga », « Mankenda a mubidi »,
// « Masama, londopu ne biondopelu », « Kalala udi uya ku lupitadi », « Mulamba
// udi usama ») : maleyileyi, bukondo bua tumue, bukole bua mubidi, mubidi
// kapia, kusanguluka, ciondopelu, dokotolo, kuteta mashi, kuakidila, manga,
// kuepuka, kusukula, kudikuba.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { 'bukondo-bua-tumue': 'moustiquaire', ciondopelu: 'hopital', dokotolo: 'medecin' };

export const fiches = [
  {
    id: 'g-devoir',
    titre: 'Je dois… : ndi ne cia ku-',
    resume: "Pour dire « je dois », le ciluba dit « j'ai à » : ndi ne cia + infinitif. Udi ne cia kunua manga : tu dois prendre les médicaments. Au négatif : ciena ne cia… to.",
    blocs: [
      texte("Au centre de santé, on reçoit surtout des consignes : tu dois prendre ce médicament, vous devez dormir sous la moustiquaire. En ciluba, « devoir » se dit avec ce que tu connais déjà : kuikala ne, avoir. Ndi ne cia kunua manga, c'est mot à mot « j'ai la chose de boire les médicaments » : je dois prendre les médicaments. Seul le début change avec la personne ; ne cia ku- ne bouge pas. Le programme de l'école l'emploie lui-même : tudi ne cia kulala mu bukondo bua tumue, nous devons dormir sous la moustiquaire."),
      tableau(['Personne', 'Je dois…', 'Exemple'], [
        ['je', 'ndi ne cia…', 'Ndi ne cia kuya ku ciondopelu.'],
        ['tu', 'udi ne cia…', 'Udi ne cia kunua manga.'],
        ['il, elle', 'udi ne cia…', 'Udi ne cia kulala.'],
        ['nous', 'tudi ne cia…', 'Tudi ne cia kulala mu bukondo bua tumue.'],
        ['vous', 'nudi ne cia…', 'Nudi ne cia kunua mayi a bungi.'],
        ['ils, elles', 'badi ne cia…', 'Badi ne cia kuowa bianza.']
      ]),
      texte("Pour « je n'ai pas à », on fait la négation de ndi ne comme d'habitude : ciena ne cia… to, kuena ne cia… to. Kuena ne cia kucina to : tu n'as pas à avoir peur. Et pour dire dans quel but, ajoute bua, « pour », devant l'infinitif : bua kuepuka maleyileyi, pour éviter le paludisme."),
      exemples(
        X('Udi ne cia kunua manga.', 'Tu dois prendre les médicaments.'),
        X('Tudi ne cia kulala mu bukondo bua tumue.', 'Nous devons dormir sous la moustiquaire.'),
        X('Badi ne cia kuowa bianza.', 'Ils doivent se laver les mains.'),
        X('Nudi ne cia kunua mayi a bungi.', "Vous devez boire beaucoup d'eau."),
        X('Kuena ne cia kucina to.', "Tu n'as pas à avoir peur.", true),
        X('Sukula bianza bua kuepuka masama.', 'Lave-toi les mains pour éviter les maladies.')
      ),
      astuce("Ne confonds pas ndi ne cia kudia, je dois manger, avec ndi ne biakudia, j'ai de la nourriture. Le petit cia, toujours suivi d'un verbe en ku-, est le signal du devoir. Et mbimpe, que tu as vu pour la nature, est plus doux : mbimpe kunua mayi, c'est bien de boire de l'eau ; udi ne cia kunua mayi, tu dois boire de l'eau.")
    ]
  }
];

const bitota = (pose, regard, bulle = null, tenue = 'robe', tient = null) => Pe('Bitota', 'ado', 'f', tenue, 'cannelle', 'nattes', pose, regard, tient, bulle);
const mulanga = (pose, regard, bulle = null, tient = null) => Pe('Mamu Mulanga', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const kapinga = (pose, regard, bulle = null, tient = null) => Pe('Munganga Kapinga', 'adulte', 'f', 'blouse', 'cacao', 'chignon', pose, regard, tient, bulle);

export const unite = {
  id: 'u27',
  titre: 'Au centre de santé',
  objectif: 'Parler des maladies fréquentes (paludisme, toux, fièvre), se faire soigner au centre de santé, comprendre les conseils et dire ce que l’on doit faire.',
  grammaire: ['g-devoir'],
  culture: {
    titre: 'Ciondopelu : là où l’on soigne',
    texte:
      "Ciondopelu vient de kuondopa, soigner : c'est « l'endroit où l'on soigne ». Dans chaque quartier de Mbuji-Mayi ou de Kananga, et dans beaucoup de villages, un centre de santé reçoit les malades avant l'hôpital : un infirmier ou une infirmière, un banc d'attente, une salle de consultation, parfois un petit laboratoire pour l'analyse de sang. Le médecin, dokotolo, ne passe souvent qu'une ou deux fois par semaine. Pour la plupart des familles, l'infirmier, c'est munganga.\n\nLe paludisme, maleyileyi, est de loin la première raison d'y aller, surtout pour les enfants. Un texte du programme raconte l'histoire d'un notable de village qui dit aux gens de ne pas aller au centre de santé, où l'on distribue des moustiquaires, et de venir plutôt chez lui : les gens l'écoutent, et ils restent malades. La leçon est claire : dors sous la moustiquaire, lave-toi les mains avant de manger, bois de l'eau propre ou bouillie contre la diarrhée, et va au centre de santé dès que la fièvre monte. Les campagnes de vaccination, elles, viennent souvent jusqu'à la parcelle."
  },
  lecons: [
    {
      id: 'u27-l1', titre: 'Une nuit de fièvre', type: 'vocabulaire',
      lex: [
        L('maleyileyi', 'maleyileyi', 'paludisme', 'nom', { af: ['malaria', 'palu'], cl: '6 (ma-)', ex: ['Tumue tudi tufila maleyileyi.', 'Les moustiques donnent le paludisme.'], note: 'Le mot du programme scolaire. En ville, on entend aussi « malaria ».' }),
        L('kukosola', 'kukosola', 'tousser', 'verbe', { ex: ['Muana udi ukosola.', "L'enfant tousse."], av: true }),
        L('bukondo-bua-tumue', 'bukondo bua tumue', 'moustiquaire', 'expression', { ex: ['Tudi tulala mu bukondo bua tumue.', 'Nous dormons sous la moustiquaire.'], note: 'Mot à mot « le filet des moustiques ». Le programme écrit aussi makondo a tumua.' }),
        L('bukole-bua-mubidi', 'bukole bua mubidi', 'santé', 'expression', { af: ['bonne santé'], ex: ['Mankenda adi afila bukole bua mubidi.', 'La propreté donne la santé.'], note: 'Mot à mot « la force du corps ».' }),
        L('mubidi-kapia', 'mubidi kapia', 'fièvre', 'expression', { af: ['corps chaud'], ex: ['Tshimanga udi ne mubidi kapia.', 'Tshimanga a de la fièvre.'], note: 'Mot à mot « le corps en feu ». Tu connais aussi disama dia luya.', av: true }),
        L('kusanguluka', 'kusanguluka', 'guérir', 'verbe', { af: ['se rétablir'], ex: ['Kalala wakasanguluka.', 'Kalala est guéri.'], note: 'Kuondopa, c’est soigner quelqu’un ; kusanguluka, c’est guérir soi-même.', av: true })
      ],
      phrases: [
        P('Mamu udi usama maleyileyi.', 'Maman a le paludisme.'),
        P('Muana udi ukosola.', "L'enfant tousse.", { av: true }),
        P('Tudi tulala mu bukondo bua tumue.', 'Nous dormons sous la moustiquaire.'),
        P('Mankenda adi afila bukole bua mubidi.', 'La propreté donne la santé.'),
        P('Tshimanga udi ne mubidi kapia.', 'Tshimanga a de la fièvre.', { av: true }),
        P('Kalala wakasanguluka.', 'Kalala est guéri.', { av: true }),
        P('Tumue tudi tufila maleyileyi.', 'Les moustiques donnent le paludisme.'),
        P('Difu didi dinsama.', "J'ai mal au ventre."),
        P('Muana udi ukosola butuku.', "L'enfant tousse la nuit.", { av: true })
      ],
      scene: {
        decor: 'chambre', moment: 'nuit', paysage: 'aucun',
        personnages: [
          bitota('parle', 'droite', 'Tshimanga udi ukosola.', 'robe'),
          mulanga('ecoute', 'gauche', 'Udi ne mubidi kapia !'),
          Pe('Tshimanga', 'enfant', 'm', 'tshirt', 'brun', 'ras', 'allonge', 'gauche')
        ],
        objets: ['moustiquaire', 'lampe', 'verre'],
        recit: "Deux heures du matin, à Diulu. Le petit Tshimanga, cinq ans, tousse et gémit dans son lit. Bitota réveille sa mère. Mamu Mulanga pose la main sur le front de l'enfant : il est brûlant.",
        echange: [
          E('Bitota', 'Mamu, Tshimanga udi ukosola.', 'Maman, Tshimanga tousse.', true),
          E('Mamu Mulanga', 'Udi ne mubidi kapia ! Udi ne maleyileyi anyi ?', 'Il a de la fièvre ! Il a le paludisme ?', true),
          E('Bitota', 'Malaba tuye ku lupitadi, mamu.', "Demain, allons à l'hôpital, maman.")
        ]
      },
      situations: [
        S("Ton petit frère est brûlant et grelotte. Tu préviens ta mère.", ['Udi ne mubidi kapia.', 'Udi ne nzala.', 'Udi ne disanka.'], 0, 'mubidi kapia : la fièvre, le corps chaud.', true),
        S("Le soir, ta cousine de Kinshasa veut dormir sans moustiquaire parce qu'il fait chaud.", ['Tumue tudi tufila maleyileyi.', 'Mankenda adi afila bukole bua mubidi.', 'Kalala wakasanguluka.'], 0, 'Les moustiques donnent le paludisme : on dort sous la moustiquaire.'),
        S("Ton ami revient en classe après une semaine de maladie. Tu l'annonces au maître.", ['Kalala wakasanguluka.', 'Kalala udi usama.', 'Kalala udi ukosola.'], 0, 'wakasanguluka : il est guéri.', true),
        S("La maîtresse demande ce qu'a ta mère, absente au marché depuis trois jours.", ['Mamu udi usama maleyileyi.', 'Mamu udi ulala mu bukondo bua tumue.', 'Mamu udi ne bukole bua mubidi.'], 0, 'maleyileyi : le paludisme.')
      ],
      plusLoin: [
        M('masama', 'les maladies'),
        M('makondo a tumua', 'les moustiquaires', true),
        M('misanda', 'les vers intestinaux', true),
        M('disama dia luya', 'la fièvre'),
        M('kuowa bianza', 'se laver les mains'),
        M('mayi a kusaba', "l'eau bouillie", true)
      ]
    },
    {
      id: 'u27-l2', titre: 'Au centre de santé', type: 'vocabulaire',
      lex: [
        L('ciondopelu', 'ciondopelu', 'centre de santé', 'nom', { af: ['dispensaire'], pl: 'biondopelu', cl: '7/8 (ci-/bi-)', ex: ['Tudi tuya ku ciondopelu.', 'Nous allons au centre de santé.'], note: 'De kuondopa, soigner : « l’endroit où l’on soigne ». On écrit aussi ciondapelu.' }),
        L('dokotolo', 'dokotolo', 'docteur', 'nom', { af: ['médecin'], cl: '1a', ex: ['Dokotolo udi ulua misangu ibidi ku lumingu.', 'Le docteur vient deux fois par semaine.'], note: 'Emprunté au français. Munganga se dit pour tous les soignants.' }),
        L('kuteta-mashi', 'kuteta mashi', 'analyser le sang', 'expression', { af: ['faire une prise de sang'], ex: ['Munganga udi uteta mashi a Tshimanga.', "L'infirmière analyse le sang de Tshimanga."] }),
        L('vaksen', 'vaksen', 'vaccin', 'nom', { cl: '9 (n-)', ex: ['Bana badi bapeta vaksen.', 'Les enfants reçoivent le vaccin.'], note: 'Emprunté au français ; on dit aussi le vaccin en français dans la phrase.', av: true }),
        L('kuakidila', 'kuakidila', 'accueillir', 'verbe', { af: ['recevoir'], ex: ['Munganga udi utuakidila bimpe.', "L'infirmière nous accueille bien."] }),
        L('mukanda-wa-manga', 'mukanda wa manga', 'ordonnance', 'expression', { ex: ['Dokotolo udi ufunda mukanda wa manga.', "Le docteur écrit l'ordonnance."], note: 'Mot à mot « la lettre des médicaments ».', av: true })
      ],
      phrases: [
        P('Tudi tuya ku ciondopelu.', 'Nous allons au centre de santé.'),
        P('Dokotolo udi ulua misangu ibidi ku lumingu.', 'Le docteur vient deux fois par semaine.'),
        P('Munganga udi uteta mashi a Tshimanga.', "L'infirmière analyse le sang de Tshimanga.", { vf: ["L'infirmier analyse le sang de Tshimanga."] }),
        P('Bana badi bapeta vaksen.', 'Les enfants reçoivent le vaccin.', { av: true }),
        P('Munganga udi utuakidila bimpe.', "L'infirmière nous accueille bien."),
        P('Dokotolo udi ufunda mukanda wa manga.', "Le docteur écrit l'ordonnance.", { av: true }),
        P('Ciondopelu cidi ne mankenda.', 'Le centre de santé est propre.'),
        P('Tshimanga udi unua manga.', 'Tshimanga prend ses médicaments.'),
        P('Babedi badi mu mulongo.', 'Les malades font la queue.')
      ],
      scene: {
        decor: 'centre-de-sante', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          kapinga('parle', 'droite', 'Tudi tuteta mashi.'),
          mulanga('porte', 'gauche', 'Udi ne mubidi kapia.', 'bebe'),
          bitota('ecoute', 'gauche', null, 'robe')
        ],
        objets: ['moustiquaire'],
        recit: "Sept heures, au centre de santé de Diulu. Le banc est déjà plein de mamans et d'enfants. Munganga Kapinga, l'infirmière en blouse blanche, fait entrer Mamu Mulanga, qui porte Tshimanga dans ses bras, et Bitota.",
        echange: [
          E('Munganga Kapinga', 'Moyo wenu ! Buelayi.', 'Bonjour ! Entrez.', true),
          E('Mamu Mulanga', 'Muana wanyi udi ne mubidi kapia.', 'Mon enfant a de la fièvre.', true),
          E('Munganga Kapinga', 'Bimpe. Tudi tuteta mashi ende.', 'Bien. Nous allons analyser son sang.', true)
        ]
      },
      situations: [
        S("Ta voisine demande où vous partez si tôt avec le petit malade.", ['Tudi tuya ku ciondopelu.', 'Tudi tuya ku cisalu.', 'Tudi tuya ku cibilu.'], 0, 'ciondopelu : le centre de santé.'),
        S("Ton père demande pourquoi l'infirmière a piqué le doigt de ton frère.", ['Munganga udi uteta mashi.', 'Munganga udi upesha vaksen.', 'Munganga udi ufunda mukanda.'], 0, 'kuteta mashi : analyser le sang.'),
        S("Une campagne passe dans le quartier : ta tante demande ce que font les agents avec les petits.", ['Bana badi bapeta vaksen.', 'Bana badi banaya ndundu.', 'Bana badi bimba misambu.'], 0, 'vaksen : le vaccin.', true),
        S("À la pharmacie, le vendeur te demande le papier du docteur.", ['Ndi ne mukanda wa manga.', 'Ndi ne mukanda wa luendu.', 'Ndi ne dipoloma.'], 0, 'mukanda wa manga : l’ordonnance. Mukanda wa luendu, c’est un billet de voyage !', true)
      ],
      plusLoin: [
        M('biondopelu', 'les centres de santé'),
        M('banganga', 'les soignants'),
        M('bangangabuka', 'les savants, les médecins', true),
        M('mulongo wa babedi', "la file d'attente des malades"),
        M('kunua manga', 'prendre ses médicaments'),
        M('lupitadi', "l'hôpital")
      ]
    },
    {
      id: 'u27-l3', titre: 'Je dois…', type: 'grammaire', fiche: 'g-devoir',
      lex: [
        L('kuepuka', 'kuepuka', 'éviter', 'verbe', { af: ['échapper à'], ex: ['Sukula bianza bua kuepuka masama.', 'Lave-toi les mains pour éviter les maladies.'] }),
        L('kusukula', 'kusukula', 'laver', 'verbe', { af: ['rincer', 'nettoyer'], note: 'Kusukula mukana : se rincer la bouche, se brosser les dents.' })
      ],
      phrases: [
        P('Udi ne cia kunua manga.', 'Tu dois prendre les médicaments.'),
        P('Tudi ne cia kulala mu bukondo bua tumue.', 'Nous devons dormir sous la moustiquaire.'),
        P('Badi ne cia kuowa bianza.', 'Ils doivent se laver les mains.'),
        P('Nudi ne cia kunua mayi a bungi.', "Vous devez boire beaucoup d'eau."),
        P('Kuena ne cia kucina to.', "Tu n'as pas à avoir peur.", { av: true }),
        P('Ndi ne cia kuya ku ciondopelu.', 'Je dois aller au centre de santé.'),
        P('Sukula bianza bua kuepuka masama.', 'Lave-toi les mains pour éviter les maladies.')
      ],
      exercices: [
        T('Udi ne ___ kunua manga.', 'Tu dois prendre les médicaments.', ['cia', 'bia', 'dia'], 0, 'Le devoir : ne cia + infinitif, toujours cia.'),
        T('Tudi ne cia ___ mu bukondo bua tumue.', 'Nous devons dormir sous la moustiquaire.', ['kulala', 'tulala', 'lala'], 0, 'Après ne cia, le verbe reste à l’infinitif : kulala.'),
        C('Comment dit-on « Ils doivent se laver les mains » ?', ['Badi ne cia kuowa bianza.', 'Badi bowa bianza.', 'Owayi bianza.'], 0, 'badi ne cia… : ils doivent.'),
        C("Comment dit-on « Tu n'as pas à avoir peur » ?", ['Kuena ne cia kucina to.', 'Udi ne cia kucina.', 'Kucinyi !'], 0, 'La négation de udi ne : kuena ne… to.', true),
        T('Sukula bianza ___ kuepuka masama.', 'Lave-toi les mains pour éviter les maladies.', ['bua', 'ne', 'ku'], 0, 'bua + infinitif : pour.'),
        C('Quelle phrase est un conseil plutôt qu’une obligation ?', ['Mbimpe kunua mayi.', 'Udi ne cia kunua mayi.', 'Nudi ne cia kunua mayi.'], 0, 'mbimpe : c’est bien de… ; ne cia : on doit.'),
        T('Ndi ne cia kuya ku ___.', 'Je dois aller au centre de santé.', ['ciondopelu', 'cibilu', 'cisalu'], 0, 'ciondopelu : le centre de santé.'),
        C('Que veut dire « ndi ne biakudia » ?', ["J'ai de la nourriture", 'Je dois manger', "J'ai faim"], 0, 'Sans cia ni verbe en ku-, ce n’est pas un devoir : j’ai de la nourriture.')
      ],
      scene: {
        decor: 'centre-de-sante', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kapinga('parle', 'droite', 'Udi ne cia kunua manga.'),
          mulanga('ecoute', 'gauche', null, null),
          bitota('ecoute', 'gauche', null, 'robe')
        ],
        objets: ['eau', 'savon'],
        recit: "Midi. Les résultats sont là : Tshimanga a le paludisme. Avant de les laisser partir, Munganga Kapinga explique à Mamu Mulanga et à Bitota tout ce qu'il faudra faire à la maison.",
        echange: [
          E('Munganga Kapinga', 'Udi ne cia kunua manga aa.', 'Il doit prendre ces médicaments.'),
          E('Munganga Kapinga', 'Nudi ne cia kulala mu bukondo bua tumue.', 'Vous devez dormir sous la moustiquaire.'),
          E('Mamu Mulanga', 'Tuasakidila, munganga.', "Merci, l'infirmière.")
        ]
      },
      situations: [
        S("L'infirmière t'a donné des comprimés. Ta grand-mère demande ce qu'elle a dit.", ['Ndi ne cia kunua manga.', 'Ndi ne biakudia.', 'Ndi ne cia kuya ku cibilu.'], 0, 'ndi ne cia kunua manga : je dois prendre les médicaments.'),
        S("Ton petit frère tremble devant la seringue du vaccin. Tu le rassures.", ['Kuena ne cia kucina to.', 'Udi ne cia kucina.', 'Kucinyi to !'], 0, 'kuena ne cia… to : tu n’as pas à…', true),
        S("Avant le repas, tes cousins se mettent à table les mains sales.", ['Nudi ne cia kuowa bianza.', 'Nudi ne cia kulala.', 'Nudi ne biakudia.'], 0, 'nudi ne cia kuowa bianza : vous devez vous laver les mains.'),
        S("Ton ami demande pourquoi tu te laves les mains si souvent.", ['Bua kuepuka masama.', 'Bua kuepuka mankenda.', 'Bua kunua manga.'], 0, 'kuepuka : éviter. On évite les maladies, pas la propreté !')
      ]
    },
    {
      id: 'u27-l4', titre: 'La consultation', type: 'dialogue',
      lex: [
        L('kudikuba', 'kudikuba', 'se protéger', 'verbe', { af: ['se défendre'], note: 'di- avant le verbe veut dire « soi-même » : kukuba, protéger ; kudikuba, se protéger.', av: true })
      ],
      dialogue: {
        contexte: "Une semaine plus tard, Tshimanga est guéri, mais c'est Bitota qui a de la fièvre. Elle va seule au centre de santé de Diulu, où Munganga Kapinga la reconnaît.",
        personnes: { A: 'Munganga Kapinga', B: 'Bitota' },
        repliques: [
          R('A', 'Moyo, Bitota. Udi usama cinyi ?', "Bonjour, Bitota. Qu'est-ce qui ne va pas ?"),
          R('B', 'Ndi ne mubidi kapia ne ndi nkosola.', "J'ai de la fièvre et je tousse.", true),
          R('A', 'Matuku bungi kayi ?', 'Depuis combien de jours ?', true),
          R('B', 'Matuku abidi.', 'Deux jours.'),
          R('A', 'Bimpe. Tudi tuteta mashi ebe.', 'Bien. Nous allons analyser ton sang.', true),
          R('B', 'Ndi ne maleyileyi anyi ?', "J'ai le paludisme ?"),
          R('A', 'Eyo. Udi ne cia kunua manga aa.', 'Oui. Tu dois prendre ces médicaments.'),
          R('B', 'Ndi ne cia kuenza cinyi kabidi ?', 'Que dois-je faire d’autre ?'),
          R('A', 'Nua mayi a bungi, ne dikuba : lala mu bukondo bua tumue.', "Bois beaucoup d'eau et protège-toi : dors sous la moustiquaire.", true),
          R('B', 'Tuasakidila, mamu. Nzambi akubeneshe !', 'Merci, madame. Que Dieu te bénisse !')
        ]
      },
      exercices: [
        C("De quoi se plaint Bitota ?", ['De fièvre et de toux', 'De mal au pied', 'De mal aux dents'], 0, '« Ndi ne mubidi kapia ne ndi nkosola. »'),
        C('Depuis combien de temps est-elle malade ?', ['Deux jours', 'Une semaine', 'Un mois'], 0, '« Matuku abidi. »'),
        C("Qu'a-t-elle ?", ['Le paludisme', 'Une blessure', 'Rien du tout'], 0, '« Ndi ne maleyileyi anyi ? — Eyo. »'),
        C("Que doit-elle faire en plus des médicaments ?", ["Boire beaucoup d'eau et dormir sous la moustiquaire", 'Aller au marché', 'Rester sans boire'], 0, '« Nua mayi a bungi… lala mu bukondo bua tumue. »')
      ],
      scene: {
        decor: 'centre-de-sante', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          kapinga('parle', 'droite', 'Udi usama cinyi ?'),
          bitota('assis', 'gauche', 'Ndi nkosola.', 'robe')
        ],
        objets: ['moustiquaire', 'eau'],
        recit: "Lundi, huit heures. Bitota, un foulard sur les épaules malgré la chaleur, s'assoit en face de Munganga Kapinga. Dans la cour, une équipe de vaccination prépare ses glacières pour la tournée du quartier."
      },
      situations: [
        S("L'infirmière te demande ce qui ne va pas. Tu as de la fièvre.", ['Ndi ne mubidi kapia.', 'Ndi ne bukole bua mubidi.', 'Ndi ne disanka.'], 0, 'mubidi kapia : la fièvre.', true),
        S("Ta mère demande pourquoi tu installes la moustiquaire avant de dormir.", ['Ndi ndikuba bua kuepuka maleyileyi.', 'Ndi nkosola.', 'Ndi nnua manga.'], 0, 'kudikuba : se protéger.', true),
        S("Tu quittes l'infirmière qui t'a bien soignée. Tu la remercies avec une bénédiction.", ['Tuasakidila. Nzambi akubeneshe !', 'Udi usama cinyi ?', 'Matuku abidi.'], 0, 'Nzambi akubeneshe : que Dieu te bénisse, la formule des fêtes sert aussi ici.')
      ]
    }
  ]
};
