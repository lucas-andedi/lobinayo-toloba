// Version 2 du cours (contrat §7, SCENES.md) : unités 1 à 5.
// Pour chaque leçon : la scène (un feuilleton par unité), les situations
// « Que dis-tu ? », les phrases en plus (ajoutées après celles de unites1.mjs)
// et, pour les leçons de vocabulaire, les mots « pour aller plus loin ».
import { p, r, pe, sc, si, pl } from './aides.mjs';

// Un personnage garde la même allure d'une leçon à l'autre.
const P = (nom, age, genre, tenue, peau, coiffure) => (pose, regard, tient = null, bulle = null) =>
  pe(nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle);

// ── U01, Matadi : un matin de Nsimba, de la parcelle au marché ──
const NSIMBA = P('Nsimba', 'ado', 'm', 'tshirt', 'cacao', 'courts');
const VUVU = P('Vuvu', 'ado', 'f', 'robe', 'brun', 'tresses');
const NLANDU = P('Tata Nlandu', 'aine', 'm', 'chemise', 'ebene', 'gris');
const LUSAMBA = P('Mama Lusamba', 'adulte', 'f', 'pagne', 'cannelle', 'foulard');
const NDONA1 = P('Mama Ndona', 'adulte', 'f', 'pagne', 'miel', 'chignon');
const NZINGA1 = P('Mama Nzinga', 'aine', 'f', 'pagne', 'noisette', 'foulard');

// ── U02, Kikwit : Makiese arrive de Matadi ──
const MAKIESE = P('Makiese', 'ado', 'f', 'robe', 'brun', 'nattes');
const MAKIESE_ECOLE = P('Makiese', 'ado', 'f', 'uniforme', 'brun', 'nattes');
const MAMAN2 = P('Maman', 'adulte', 'f', 'pagne', 'brun', 'chignon');
const NZINGA2 = P('Mama Nzinga', 'adulte', 'f', 'pagne', 'ebene', 'foulard');
const KIALA2 = P('Tata Kiala', 'adulte', 'm', 'chemise', 'cacao', 'ras');
const MPIA = P('Mpia', 'ado', 'm', 'uniforme', 'cannelle', 'courts');

// ── U03, Boma : Diakiese chez la famille de Luzolo ──
const LUZOLO = P('Luzolo', 'ado', 'f', 'robe', 'noisette', 'tresses');
const DIAKIESE = P('Diakiese', 'ado', 'f', 'tshirt', 'cacao', 'afro');
const NKAKA3 = P('Nkaka', 'aine', 'f', 'pagne', 'brun', 'gris');
const MBUKU = P('Mama Mbuku', 'adulte', 'f', 'pagne', 'cannelle', 'foulard');
const LUKEBA = P('Lukeba', 'enfant', 'm', 'tshirt', 'noisette', 'ras');

// ── U04, Mbanza-Ngungu : Kiese fait les courses ──
const KIESE = P('Kiese', 'ado', 'f', 'robe', 'miel', 'nattes');
const MAMAN4 = P('Maman', 'adulte', 'f', 'pagne', 'cacao', 'foulard');
const LUTETE = P('Lutete', 'enfant', 'm', 'tshirt', 'cacao', 'ras');
const MPEMBA = P('Tata Mpemba', 'adulte', 'm', 'chemise', 'brun', 'casquette');
const MASAMBA = P('Mama Masamba', 'adulte', 'f', 'pagne', 'ebene', 'foulard');

// ── U05, Kikwit : la journée de Nzuzi, de midi au repas du soir ──
const NZUZI = P('Nzuzi', 'ado', 'f', 'uniforme', 'brun', 'tresses');
const KIALA5 = P('Kiala', 'ado', 'm', 'uniforme', 'ebene', 'courts');
const NDONA5 = P('Mama Ndona', 'adulte', 'f', 'pagne', 'cannelle', 'foulard');
const NKEMBO = P('Tata Nkembo', 'adulte', 'm', 'chemise', 'noisette', 'casquette');
const NZINGA5 = P('Mama Nzinga', 'aine', 'f', 'pagne', 'cacao', 'gris');
const MAMAN5 = P('Maman', 'adulte', 'f', 'pagne', 'cacao', 'chignon');

export const vivant1 = {
  // ═══════════════════════ U01 SALUER ═══════════════════════
  'u01-l1': {
    scene: sc('parcelle', 'matin', 'fleuve',
      [NSIMBA('salue', 'droite', null, 'Mbote, tata!'), NLANDU('assis', 'gauche', null, 'Nge kele mbote?')],
      ['chaise', 'seau'],
      "Sept heures du matin à Matadi, dans un quartier qui descend vers le fleuve. Nsimba sort de la maison pour aller puiser de l'eau. Tata Nlandu, le voisin, est déjà assis devant sa porte.",
      [
        r('Nsimba', 'Mbote, tata!', 'Bonjour, papa !'),
        r('Tata Nlandu', 'Mbote, Nsimba! Nge kele mbote?', 'Bonjour, Nsimba ! Tu vas bien ?'),
        r('Nsimba', 'Ee, mono kele mbote. Nge, tata?', 'Oui, je vais bien. Et toi, papa ?'),
        r('Tata Nlandu', 'Mono kele mbote.', 'Je vais bien.')
      ]),
    phrases: [
      p('Ve, mono kele mbote ve.', 'Non, je ne vais pas bien.', { vf: ['Non, ça ne va pas.'] }),
      p('Mama kele mbote.', 'Maman va bien.'),
      p('Mbote, tata! Mbote, mama!', 'Bonjour, papa ! Bonjour, maman !')
    ],
    situations: [
      si("Tu passes devant la maison de Tata Nlandu à midi. Tu le salues.", ['Mbote, tata!', 'Mbote, mama!', 'Mono kele mbote ve.'], 0, "Mbote salue à toute heure, même à midi. Tata Nlandu est un homme : on lui dit tata. Mama, c'est pour une femme."),
      si("La voisine te demande « Nge kele mbote ? ». Tu as de la fièvre depuis hier.", ['Ve, mono kele mbote ve.', 'Ee, mono kele mbote.', 'Mbote, mama!'], 0, "Tu es malade, alors tu ne vas pas bien. Ve au début répond « non », et ve à la fin rend la phrase négative."),
      si("Tu croises ta maîtresse dans la rue. Tu veux savoir si elle va bien.", ['Nge kele mbote, mama?', 'Mbote, tata!', 'Ee, mono kele mbote.'], 0, "Une femme adulte, même ta maîtresse, est mama. « Ee, mono kele mbote » est une réponse : ici, c'est toi qui poses la question.")
    ],
    plusLoin: [
      pl('nsangu', 'les nouvelles'),
      pl('kuyamba', 'accueillir, recevoir quelqu’un'),
      pl('kukuma', 'arriver'),
      pl('kuseka', 'rire')
    ]
  },
  'u01-l2': {
    scene: sc('rue', 'matin', 'fleuve',
      [VUVU('parle', 'droite', 'argent', 'Kwenda malembe!'), NSIMBA('ecoute', 'gauche', null, 'Matondo mingi, yaya!')],
      [],
      "Huit heures. Maman a laissé de l'argent pour le marché, et c'est Vuvu, la grande sœur, qui le donne à Nsimba devant le portail. La rue qui descend vers le fleuve est déjà pleine de monde.",
      [
        r('Nsimba', 'Matondo mingi, yaya!', 'Merci beaucoup, grande sœur !'),
        r('Vuvu', 'Kwenda mbote, mpangi. Kwenda malembe!', 'Bonne route, petit frère. Vas-y doucement !'),
        r('Nsimba', 'Ee. Bikala mbote, yaya!', 'Oui. Au revoir, grande sœur !')
      ]),
    phrases: [
      p('Bikala mbote, tata.', 'Au revoir, papa.', { vf: ['Reste bien, papa.'] }),
      p('Matondo, mpangi.', 'Merci, mon frère.', { vf: ['Merci, ma sœur.'] })
    ],
    situations: [
      si("La vendeuse te rend la monnaie et ajoute une mangue pour toi. Tu la remercies de bon cœur.", ['Matondo mingi, mama!', 'Bikala mbote, mama!', 'Kwenda malembe, mama!'], 0, "Pour remercier : matondo, et mingi pour dire « beaucoup ». Bikala mbote se dit en partant, kwenda malembe pour souhaiter de faire attention."),
      si("Ton grand frère monte sur sa moto pour aller à Boma. Toi, tu restes à la maison.", ['Kwenda malembe, yaya!', 'Bikala mbote, yaya!', 'Melesi, yaya!'], 0, "Il prend la route : tu lui souhaites d'aller doucement, kwenda malembe. Bikala mbote, c'est lui qui pourrait te le dire, puisque c'est toi qui restes."),
      si("Tu quittes la maison de ton ami après les devoirs. Tu lui dis au revoir.", ['Bikala mbote, mpangi!', 'Kwenda mbote, mpangi!', 'Matondo, mpangi!'], 0, "C'est toi qui t'en vas : tu souhaites à ton ami de bien rester, bikala mbote."),
      si("Ta cousine, un peu plus âgée que toi, t'a aidé à porter les seaux. Tu la remercies.", ['Melesi mingi, yaya!', 'Melesi mingi, tata!', 'Kwenda mbote, yaya!'], 0, "Une jeune femme un peu plus âgée que toi, c'est yaya. Tata, c'est pour un homme adulte.")
    ],
    plusLoin: [
      pl('kutonda', 'remercier'),
      pl('lukabu', 'un cadeau'),
      pl('kukeba', 'faire attention'),
      pl('kusakumuna', 'bénir (Nzambi kusakumuna nge : que Dieu te bénisse)', { av: true })
    ]
  },
  'u01-l3': {
    scene: sc('marche', 'matin', 'fleuve',
      [NSIMBA('salue', 'droite', null, 'Mbote na beno!'), NDONA1('parle', 'gauche', null, 'Mbote, Nsimba!'), NZINGA1('assis', 'gauche')],
      ['bassine', 'poisson', 'tomate'],
      "Au marché, près du fleuve, des mamans sont assises derrière leurs bassines de poisson et de tomates. Nsimba arrive et les salue toutes d'un coup, comme on salue un groupe.",
      [
        r('Nsimba', 'Mbote na beno!', 'Bonjour à vous !'),
        r('Mama Ndona', 'Mbote, Nsimba! Nge kele mbote?', 'Bonjour, Nsimba ! Tu vas bien ?'),
        r('Nsimba', 'Ee, mono kele mbote. Beno kele mbote?', 'Oui, je vais bien. Et vous, vous allez bien ?'),
        r('Mama Nzinga', 'Ee, mbote mingi. Matondo!', 'Oui, très bien. Merci !')
      ]),
    phrases: [
      p('Beno kwenda mbote!', 'Au revoir à vous !', { vf: ['Bonne route à vous !'] }),
      p('Pardo, yaya.', 'Excuse-moi, grand frère.', { vf: ["S'il te plaît, grande sœur.", 'Pardon, grand frère.'] })
    ],
    situations: [
      si("Tu entres dans la salle de classe : le maître et tous les élèves sont déjà là. Tu les salues.", ['Mbote na beno!', 'Mbote, mpangi!', 'Beno bikala mbote!'], 0, "Ils sont plusieurs : beno. Beno bikala mbote, c'est pour leur dire au revoir quand tu pars."),
      si("Dans le bus, tu dois passer devant un monsieur pour descendre. Tu lui demandes poliment.", ['Pardo, tata.', 'Matondo, tata.', 'Kwenda mbote, tata.'], 0, "Pardo sert à demander poliment ou à s'excuser. Matondo viendra après, pour remercier."),
      si("Tu quittes la fête de famille. Tes oncles et tes tantes restent assis. Tu leur dis au revoir à tous.", ['Beno bikala mbote!', 'Beno kwenda mbote!', 'Mbote na beno!'], 0, "Tu pars et eux restent : bikala mbote. Et beno, parce qu'ils sont plusieurs."),
      si("Au marché, tu as marché sur le pied d'une maman. Tu t'excuses.", ['Pardo, mama!', 'Mbote, mama!', 'Melesi, mama!'], 0, "Pardo, venu du français « pardon », sert aussi à s'excuser.")
    ]
  },
  'u01-l4': {
    scene: sc('marche', 'matin', 'fleuve',
      [NSIMBA('salue', 'droite', null, 'Mbote, mama Lusamba!'), LUSAMBA('parle', 'gauche', null, 'Nge kele mbote?')],
      ['tomate', 'oignon', 'bassine'],
      "Un peu plus loin dans le marché de Matadi, Nsimba passe devant l'étal de Mama Lusamba, une amie de sa mère. Impossible de passer sans s'arrêter pour prendre des nouvelles."),
    situations: [
      si("Mama Lusamba te dit « Mono kele mbote ». Tu veux dire que toi aussi, tu vas bien.", ['Mono mpi kele mbote.', 'Mono kele mbote ve.', 'Nge mpi kele mbote?'], 0, "Mpi après mono veut dire « moi aussi » : mono mpi kele mbote."),
      si("Une voisine te demande des nouvelles de ta mère. Ta mère va bien.", ['Mama kele mbote.', 'Mama kele mbote ve.', 'Mbote, mama!'], 0, "Tu reprends la question avec mama, et tu réponds mbote."),
      si("Tu as réussi ton examen et tu veux dire à ta grand-mère que tu es content.", ['Mono kele na kiese!', 'Mono kele mbote ve.', 'Kwenda malembe!'], 0, "Kele na kiese, « être avec la joie », c'est être content.")
    ]
  },

  // ═══════════════════════ U02 SE PRÉSENTER ═══════════════════════
  'u02-l1': {
    scene: sc('parcelle', 'soir', 'savane',
      [NZINGA2('parle', 'droite', null, 'Zina na nge kele nani?'), MAKIESE('parle', 'gauche', null, 'Mono me katuka na Matadi.')],
      ['chaise', 'bidon'],
      "Six heures du soir à Kikwit. Makiese est arrivée de Matadi le matin même avec sa mère, et les sacs ne sont pas encore défaits. Mama Nzinga, la voisine, passe la tête par le portail.",
      [
        r('Mama Nzinga', 'Mbote! Zina na nge kele nani?', "Bonsoir ! Comment tu t'appelles ?"),
        r('Makiese', 'Mbote, mama. Zina na mono kele Makiese.', "Bonsoir, maman. Je m'appelle Makiese."),
        r('Mama Nzinga', 'Nge me katuka wapi?', "Tu viens d'où ?"),
        r('Makiese', 'Mono me katuka na Matadi.', 'Je viens de Matadi.')
      ]),
    phrases: [
      p('Mono me katuka na bwala.', 'Je viens du village.'),
      p('Tata ke zinga na bwala.', 'Papa habite au village.')
    ],
    situations: [
      si("Quelqu'un te demande ton nom. Tu t'appelles Makiese.", ['Zina na mono kele Makiese.', 'Mono ke zinga na Matadi.', 'Zina na nge kele nani?'], 0, "Zina na mono kele… : mon nom est… La deuxième phrase dit où tu habites, la troisième renvoie la question."),
      si("Au marché, une dame te demande d'où tu viens. Tu es arrivé de Boma la semaine dernière.", ['Mono me katuka na Boma.', 'Mono ke zinga na Boma.', 'Nge me katuka wapi?'], 0, "Pour dire d'où tu viens : kukatuka, « quitter ». Ke zinga, c'est l'endroit où tu habites."),
      si("Tu veux savoir où habite ton nouveau camarade de classe.", ['Nge ke zinga wapi?', 'Nge me katuka wapi?', 'Zina na nge kele nani?'], 0, "Habiter, c'est kuzinga. « Nge me katuka wapi ? » demande d'où il vient.")
    ],
    plusLoin: [
      pl('nkumbu', 'le nom (comme zina)'),
      pl('Mputu', "l'Europe"),
      pl('mubu', "la mer, l'océan"),
      pl('kisanga', 'une île')
    ]
  },
  'u02-l2': {
    scene: sc('rue', 'matin', 'savane',
      [KIALA2('parle', 'droite', null, 'Nge ke tuba Kikongo?'), MAKIESE('parle', 'gauche', null, 'Ee, fioti.')],
      ['pain', 'sucre'],
      "Le lendemain matin, Maman envoie Makiese à la boutique du coin acheter du pain et du sucre. Tata Kiala, le boutiquier, voit bien qu'elle est nouvelle dans le quartier et lui pose mille questions.",
      [
        r('Tata Kiala', 'Nge ke tuba Kikongo?', 'Tu parles kikongo ?'),
        r('Makiese', 'Ee, tata. Mono ke tuba Kikongo mpi Lingala.', 'Oui, monsieur. Je parle kikongo et lingala.'),
        r('Tata Kiala', 'Nge ke zaba Kifalansa?', 'Tu connais le français ?'),
        r('Makiese', 'Ee, fioti.', 'Oui, un peu.')
      ]),
    phrases: [
      p('Mono ke zaba Lingala ve.', 'Je ne connais pas le lingala.', { vf: ['Je ne parle pas lingala.'] }),
      p('Mama ke tuba Kikongo mbote.', 'Maman parle bien le kikongo.')
    ],
    situations: [
      si("Un monsieur te parle en lingala, mais toi, tu ne connais pas cette langue.", ['Mono ke zaba Lingala ve.', 'Mono ke tuba Lingala.', 'Nge ke tuba Lingala?'], 0, "Ke zaba … ve : je ne connais pas. Ve à la fin rend la phrase négative."),
      si("On te demande si tu parles français. Tu le parles un peu.", ['Mono ke tuba Kifalansa fioti.', 'Mono ke tuba Kifalansa mingi.', 'Nge ke tuba Kifalansa?'], 0, "Fioti en fin de phrase : un peu. Mingi, ce serait beaucoup."),
      si("Ton cousin de Kinshasa demande quelle langue on entend surtout dans les rues de Kikwit.", ['Bantu mingi ke tuba Kikongo.', 'Mono ke zaba Kikongo ve.', 'Ndinga na mono kele Lingala.'], 0, "Bantu mingi : beaucoup de gens. Les deux autres phrases parlent de toi, pas de la ville.")
    ],
    plusLoin: [
      pl('kuzonza', 'parler, discuter', { av: true }),
      pl('ludimi', "la langue (l'organe, dans la bouche) ; la langue qu'on parle, c'est ndinga"),
      pl('kuyimba', 'chanter'),
      pl('miziki', 'la musique')
    ]
  },
  'u02-l3': {
    scene: sc('parcelle', 'soir', 'savane',
      [MAMAN2('assis', 'droite', null, 'Beto mpi ke tuba Kikongo.'), MAKIESE('assis', 'gauche', null, 'Yo kele mbote!')],
      ['chaise', 'lampe'],
      "Le soir, assises devant la maison, Makiese et sa mère regardent passer les voisins. Tout le monde salue en kikongo, et Makiese se sent déjà un peu chez elle.",
      [
        r('Makiese', 'Mama, bo ke tuba Kikongo na Kikwit?', 'Maman, à Kikwit, les gens parlent kikongo ?'),
        r('Maman', 'Ee, bo ke tuba Kikongo. Beto mpi ke tuba Kikongo.', 'Oui, ils parlent kikongo. Nous aussi, nous parlons kikongo.'),
        r('Makiese', 'Yo kele mbote!', "C'est bien !")
      ]),
    phrases: [
      p('Beto kele banduku.', 'Nous sommes amis.', { vf: ['Nous sommes amies.', 'On est amis.'] }),
      p('Yandi ke tuba bonso tata na yandi.', 'Il parle comme son père.', { vf: ['Elle parle comme son père.'] })
    ],
    situations: [
      si("Tu présentes Mpia à ta mère. C'est ton ami.", ['Yandi kele nduku na mono.', 'Bo kele banduku na mono.', 'Nge kele nduku na mono.'], 0, "Tu parles d'une seule personne : yandi. Bo serait pour plusieurs, nge pour la personne à qui tu parles."),
      si("À la maison, tout le monde t'appelle Kiese. Tu l'expliques à ta nouvelle voisine.", ['Bo ke binga mono Kiese.', 'Mono ke binga Kiese.', 'Kiese ke binga mono.'], 0, "Bo sert pour « on », et mono vient après le verbe : on m'appelle. « Mono ke binga Kiese », c'est toi qui appelles quelqu'un."),
      si("Ton petit frère te montre son nouveau ballon et attend ton avis. Tu le trouves bien.", ['Yo kele mbote.', 'Yandi kele mbote.', 'Beto kele mbote.'], 0, "Pour une chose, on dit yo. Yandi parle d'une personne."),
      si("Avec ta sœur, vous voulez dire à la voisine que vous parlez kikongo toutes les deux.", ['Beto ke tuba Kikongo.', 'Bo ke tuba Kikongo.', 'Beno ke tuba Kikongo.'], 0, "Toi et ta sœur, c'est « nous » : beto. Beno, c'est « vous » ; bo, « ils ».")
    ]
  },
  'u02-l4': {
    scene: sc('cour-ecole', 'matin', 'savane',
      [MAKIESE_ECOLE('salue', 'droite', null, 'Zina na mono kele Makiese.'), MPIA('parle', 'gauche', null, 'Nge me katuka wapi?')],
      ['cartable'],
      "Lundi, jour de la rentrée, dans la cour d'une école de Kikwit. Les élèves en uniforme attendent la cloche. Makiese ne connaît encore personne ; elle prend son courage et va vers un garçon seul près du mât du drapeau."),
    situations: [
      si("Tu habites à Kikwit, mais ta famille vient de Bulungu. Tu l'expliques.", ['Mono ke zinga na Kikwit, kansi mono me katuka na Bulungu.', 'Mono ke zinga na Bulungu.', 'Mono me katuka na Kikwit.'], 0, "Kansi relie les deux idées : mais. Ke zinga dit où tu vis, me katuka d'où tu viens."),
      si("Un camarade te fait un compliment : « Nge ke tuba Kikongo mbote ! » Tu le remercies.", ['Matondo!', 'Pardo!', 'Bikala mbote!'], 0, "On te fait un compliment, tu remercies. Pardo, c'est pour demander quelque chose ou t'excuser."),
      si("À la fin de la récréation, tu veux savoir si Mpia veut bien être ton ami.", ['Beto kele banduku?', 'Bo kele banduku?', 'Nge kele nani?'], 0, "« Beto kele banduku ? » : on est amis ? Bo parlerait d'autres personnes.")
    ]
  },

  // ═══════════════════════ U03 LA FAMILLE ═══════════════════════
  'u03-l1': {
    scene: sc('parcelle', 'midi', 'fleuve',
      [NKAKA3('assis', 'droite', null, 'Mbote, mwana na mono!'), LUZOLO('parle', 'droite'), DIAKIESE('salue', 'gauche', null, 'Mbote, nkaka!')],
      ['pondu', 'bassine'],
      "Samedi midi à Boma. Diakiese vient passer l'après-midi chez son amie Luzolo. Sous le manguier de la parcelle, la grand-mère de Luzolo trie des feuilles de manioc dans une bassine.",
      [
        r('Luzolo', 'Nkaka, yandi kele Diakiese, nduku na mono.', "Grand-mère, voici Diakiese, mon amie."),
        r('Nkaka', 'Mbote, mwana na mono!', 'Bonjour, mon enfant !'),
        r('Diakiese', 'Mbote, nkaka! Dibuta na nge kele mbote?', 'Bonjour, grand-mère ! Ta famille va bien ?'),
        r('Nkaka', 'Ee, dibuta kele mbote. Matondo.', 'Oui, la famille va bien. Merci.')
      ]),
    phrases: [
      p('Bana na mono kele mbote.', 'Mes enfants vont bien.'),
      p('Leke na nge kele wapi?', 'Où est ton petit frère ?', { vf: ['Où est ta petite sœur ?'] })
    ],
    situations: [
      si("Une dame te demande où habitent tes parents. Ils habitent à Boma.", ['Bibuti na mono ke zinga na Boma.', 'Nkaka na mono ke zinga na Boma.', 'Leke na mono ke zinga na Boma.'], 0, "Bibuti, ce sont les parents. Nkaka, c'est le grand-parent ; leke, le petit frère ou la petite sœur."),
      si("Tu montres le bébé de ta tante à ton amie : c'est une petite fille.", ['Yandi kele mwana ya nkento.', 'Yandi kele mwana ya bakala.', 'Yandi kele nkaka na mono.'], 0, "Mwana ya nkento : un enfant fille. Mwana ya bakala, ce serait un garçon."),
      si("Le vieux voisin te demande des nouvelles de ta famille. Tout le monde va bien.", ['Dibuta na mono kele mbote.', 'Dibuta na nge kele mbote?', 'Leke na mono kele mbote ve.'], 0, "On te pose la question, tu réponds avec na mono. « Dibuta na nge kele mbote ? », c'est la question elle-même.")
    ],
    plusLoin: [
      pl('dikanda', 'le clan, la grande famille'),
      pl('dipasa', 'un jumeau, une jumelle'),
      pl('kulutu', 'aîné, aînée', { av: true }),
      pl('kukola', 'grandir')
    ]
  },
  'u03-l2': {
    scene: sc('salon', 'midi', 'fleuve',
      [DIAKIESE('montre', 'droite', null, 'Yaya na nge kele wapi?'), LUZOLO('assis', 'gauche', null, 'Ee, kitoko mingi!')],
      ['television', 'chaise'],
      "Il fait trop chaud dehors : les deux amies se sont installées au salon. Au mur, il y a une grande photo du mariage de Mavungu, le grand frère de Luzolo.",
      [
        r('Diakiese', 'Yaya na nge kele wapi?', 'Où est ton grand frère ?'),
        r('Luzolo', 'Yaya Mavungu me kwela. Yandi ke zinga na Matadi.', 'Mon grand frère Mavungu est marié. Il habite à Matadi.'),
        r('Diakiese', 'Nkento na yandi kele kitoko?', 'Sa femme est belle ?'),
        r('Luzolo', 'Ee, kitoko mingi! Mono ke zola yandi mingi.', "Oui, très belle ! Je l'aime beaucoup.")
      ]),
    phrases: [
      p('Mono ke zola nge mingi.', "Je t'aime beaucoup."),
      p('Mama na mono kele kitoko.', 'Ma mère est belle.')
    ],
    situations: [
      si("Ta tante porte un pagne neuf pour la fête. Tu lui fais un compliment.", ['Mama, nge kele kitoko!', 'Mama, nge kele nene!', 'Mama, nge me kwela?'], 0, "Kitoko : beau, belle. Nene veut dire grand ou gros : dit à une dame, ça risque de mal tomber !"),
      si("Ta cousine demande si ta grande sœur Mbumba est mariée. Oui, elle l'est.", ['Ee, yandi me kwela.', 'Ee, yandi ke zola bana.', 'Ee, yandi kele kitoko.'], 0, "Me kwela : elle est mariée, c'est fait. Les deux autres phrases sont justes, mais elles ne répondent pas à la question."),
      si("Ton petit frère boude parce que tu n'as pas voulu jouer avec lui. Tu veux lui dire que tu l'aimes beaucoup.", ['Mono ke zola nge mingi.', 'Nge kele kitoko mingi.', 'Mono ke zola nge ve.'], 0, "Kuzola : aimer. Et mingi pour dire beaucoup.")
    ],
    plusLoin: [
      pl('mpeta', 'une bague, un anneau'),
      pl('kukina', 'danser'),
      pl('makinu', 'la danse'),
      pl('kitalatala', 'un miroir'),
      pl('bunene', 'la taille, la grandeur')
    ]
  },
  'u03-l3': {
    scene: sc('parcelle', 'soir', 'fleuve',
      [DIAKIESE('parle', 'droite', null, 'Mwana yai kele leke ya Luzolo?'), MBUKU('porte', 'gauche', 'bassine', 'Mama na nge kele mbote?'), LUKEBA('court', 'gauche')],
      ['seau'],
      "À la tombée du jour, Mama Mbuku, la mère de Luzolo, rentre du marché, sa bassine sur la tête. Le petit Lukeba court derrière elle.",
      [
        r('Mama Mbuku', 'Mbote, Diakiese! Mama na nge kele mbote?', 'Bonsoir, Diakiese ! Ta maman va bien ?'),
        r('Diakiese', 'Ee, mama. Tata na mono ti mama na mono kele mbote.', 'Oui, maman. Mon père et ma mère vont bien.'),
        r('Diakiese', 'Mwana yai kele leke ya Luzolo?', "Cet enfant, c'est le petit frère de Luzolo ?"),
        r('Mama Mbuku', 'Ee, yandi kele mwana na mono, Lukeba.', "Oui, c'est mon fils, Lukeba.")
      ]),
    phrases: [
      p('Dibuta ya mvimba kele mbote.', 'Toute la famille va bien.'),
      p('Yandi butukaka na Boma.', 'Il est né à Boma.', { vf: ['Elle est née à Boma.'] })
    ],
    situations: [
      si("Tes parents arrivent ensemble à la réunion de l'école. Tu les présentes à ton professeur.", ['Tata na mono ti mama na mono.', 'Tata na nge ti mama na nge.', 'Tata ya Luzolo ti mama ya Luzolo.'], 0, "Na mono : mon, ma. Na nge, ce seraient les parents de ton professeur."),
      si("Ton amie montre une femme de l'autre côté de la route et demande qui c'est. C'est la mère de Nsimba.", ['Nkento yina kele mama ya Nsimba.', 'Nkento yai kele mama ya Nsimba.', 'Nkento yina kele mama na mono.'], 0, "Elle est loin : yina. Yai, c'est pour ce qui est tout près de toi."),
      si("Ta grand-mère demande si toute la famille va bien. Oui, tout le monde va bien.", ['Dibuta ya mvimba kele mbote.', 'Dibuta na nge kele mbote.', 'Mwana yai kele mbote.'], 0, "Ya mvimba : tout entier. Dibuta ya mvimba, toute la famille."),
      si("On te demande où est né ton grand-père. Il est né à Boma.", ['Yandi butukaka na Boma.', 'Yandi ke zinga na Boma.', 'Yandi kele na Boma.'], 0, "Butukaka : il est né. Ke zinga dit où il habite aujourd'hui.")
    ]
  },
  'u03-l4': {
    scene: sc('salon', 'soir', 'fleuve',
      [DIAKIESE('assis', 'droite', null, 'Luzolo, bantu yai kele nani?'), LUZOLO('montre', 'gauche', null, 'Yai kele dibuta na mono.')],
      ['lampe', 'television'],
      "Le soir, Luzolo sort enfin l'album du mariage de Mavungu. Les deux amies sont assises côte à côte au salon, et Diakiese veut connaître tout le monde sur les photos."),
    situations: [
      si("Ta cousine raconte que dans sa famille on s'aime beaucoup. Tu veux dire que chez vous aussi.", ['Beto mpi ke zolana mingi.', 'Beto ke zolana ve.', 'Bo ke zolana mingi.'], 0, "Beto mpi : nous aussi. Kuzolana : s'aimer l'un l'autre."),
      si("Ton amie montre un jeune homme sur une photo et demande qui c'est. C'est ton grand frère.", ['Yandi kele yaya na mono.', 'Yandi kele leke na mono.', 'Yandi kele nkaka na mono.'], 0, "Le grand frère, c'est yaya. Leke, c'est le petit frère ; nkaka, le grand-parent."),
      si("On te demande où habitent ton frère et sa femme. Ils habitent à Matadi.", ['Bo ke zinga na Matadi.', 'Yandi ke zinga na Matadi.', 'Beto ke zinga na Matadi.'], 0, "Ils sont deux : bo.")
    ]
  },

  // ═══════════════════════ U04 COMPTER ET ACHETER ═══════════════════════
  'u04-l1': {
    scene: sc('cuisine-cour', 'matin', 'savane',
      [KIESE('ecoute', 'droite', null, 'Mama, beto kele bantu sambanu?'), MAMAN4('parle', 'gauche', null, 'Nkaka mpi!'), LUTETE('montre', 'gauche', null, 'Mosi, zole, tatu, iya…')],
      ['assiette', 'marmite', 'mbabula'],
      "Dimanche matin à Mbanza-Ngungu. La grand-mère vient déjeuner, et Maman veut savoir combien d'assiettes il faudra. Le petit Lutete compte sur ses doigts, très sérieux.",
      [
        r('Kiese', 'Mama, beto kele bantu sambanu?', 'Maman, on est six ?'),
        r('Maman', 'Ve, beto kele bantu nsambwadi. Nkaka mpi!', 'Non, on est sept. Grand-mère aussi !'),
        r('Lutete', 'Mosi, zole, tatu, iya…', 'Un, deux, trois, quatre…')
      ]),
    phrases: [
      p('Mono kele ti bampangi zole.', "J'ai deux frères et sœurs."),
      p('Yandi kele ti bana sambanu.', 'Elle a six enfants.', { vf: ['Il a six enfants.'] }),
      p('Bantu uvwa ke tuba Lingala.', 'Neuf personnes parlent lingala.')
    ],
    situations: [
      si("Le boulanger te demande combien de pains tu veux. Tu en veux trois.", ['Tatu, tata.', 'Tanu, tata.', 'Nana, tata.'], 0, "Tatu, c'est 3. Tanu, c'est 5, et nana, 8 : attention, tatu et tanu se ressemblent beaucoup."),
      si("On te demande combien vous êtes dans ta famille : papa, maman et trois enfants.", ['Beto kele bantu tanu.', 'Beto kele bantu tatu.', 'Beto kele bantu zole.'], 0, "Deux parents et trois enfants : cinq personnes, tanu."),
      si("Ta voisine a quatre enfants. Tu le dis à ton ami.", ['Yandi kele ti bana iya.', 'Yandi kele ti bana uvwa.', 'Yandi kele ti mwana mosi.'], 0, "Iya, c'est 4. Uvwa, c'est 9.")
    ],
    plusLoin: [
      pl('kutanga', 'compter (le même verbe veut dire « lire »)'),
      pl('ndambu', 'une partie, une part'),
      pl('kukabula', 'partager, diviser'),
      pl('kupima', 'mesurer', { av: true })
    ]
  },
  'u04-l2': {
    scene: sc('marche', 'matin', 'savane',
      [MPEMBA('parle', 'droite', 'seau', 'Nge ke sumba?'), KIESE('parle', 'gauche', null, 'Ntalu ikwa?')],
      ['seau', 'bassine', 'bidon'],
      "Au grand marché de Mbanza-Ngungu, Kiese doit acheter un seau neuf pour sa mère. Tata Mpemba en a toute une pile. Avant de sortir l'argent, Kiese demande le prix : au marché, on demande toujours.",
      [
        r('Kiese', 'Mbote, tata! Ntalu ikwa?', "Bonjour, monsieur ! C'est combien ?"),
        r('Tata Mpemba', 'Mbote, mwana. Nge ke sumba?', 'Bonjour, mon enfant. Tu achètes ?'),
        r('Kiese', "Ee, kansi mono kele ti mbongo fioti.", "Oui, mais j'ai peu d'argent."),
        r('Tata Mpemba', 'Ntalu kele mingi ve. Futa, mwana.', "Ce n'est pas cher. Paie, mon enfant.", { av: true })
      ]),
    phrases: [
      p('Mono kele ti mbongo ve.', "Je n'ai pas d'argent."),
      p('Yandi ke lomba mbongo.', "Il demande de l'argent.", { vf: ["Elle demande de l'argent."] }),
      p('Ntalu ikwa, mama?', 'Ça coûte combien, maman ?', { vf: ["C'est combien, madame ?"] })
    ],
    situations: [
      si("Tu vois de beaux seaux chez un vendeur. Tu veux connaître le prix.", ['Ntalu ikwa, tata?', 'Bana ikwa, tata?', 'Mono ke futa, tata.'], 0, "« Ntalu ikwa ? » : combien ça coûte ? « Bana ikwa ? » demanderait combien d'enfants."),
      si("Le vendeur annonce son prix, et tu n'as plus rien dans la poche.", ['Mono kele ti mbongo ve.', 'Mono kele ti mbongo mingi.', 'Ntalu ikwa?'], 0, "Kele ti mbongo ve : je n'ai pas d'argent."),
      si("Ton amie demande ce que fait ta mère. Elle vend au marché.", ['Mama ke teka na zandu.', 'Mama ke sumba na zandu.', 'Mama ke futa na zandu.'], 0, "Kuteka, c'est vendre ; kusumba, acheter. Ne les mélange pas !"),
      si("Tu as choisi ton seau. Tu dis au vendeur que tu vas payer.", ['Mono ke futa.', 'Mono ke teka.', 'Mono ke lomba.'], 0, "Kufuta : payer.")
    ],
    plusLoin: [
      pl('makuta', "l'argent, la monnaie"),
      pl('kitunga', 'un panier'),
      pl('kuteza', 'peser', { av: true }),
      pl('kudefa', 'emprunter'),
      pl('muyibi', 'un voleur')
    ]
  },
  'u04-l3': {
    scene: sc('marche', 'midi', 'savane',
      [LUTETE('assis', 'droite', null, 'Nge kele ti nkama iya?'), KIESE('assis', 'gauche', 'argent', 'Ee, nkama iya.')],
      ['seau'],
      "Il reste à acheter des oranges. À l'ombre d'un parasol, Kiese recompte les billets qui lui restent, sous les yeux de son petit frère Lutete, venu avec elle.",
      [
        r('Kiese', 'Nkama mosi, nkama zole, nkama tatu, nkama iya.', 'Cent, deux cents, trois cents, quatre cents.'),
        r('Lutete', 'Nge kele ti nkama iya?', 'Tu as quatre cents ?'),
        r('Kiese', 'Ee, nkama iya. Yo kele mingi ve.', "Oui, quatre cents. Ce n'est pas beaucoup.")
      ]),
    phrases: [
      p('Ntalu kele makumi tanu.', 'Ça coûte cinquante francs.'),
      p('Yo kele mpamba.', "C'est gratuit.", { vf: ['Ça ne coûte rien.'] })
    ],
    situations: [
      si("La vendeuse annonce « nkama tanu ». Tu trouves que c'est trop et tu veux qu'elle baisse.", ['Kulumusa ntalu, pardo!', 'Ntalu ikwa, mama?', 'Matondo mingi, mama!'], 0, "Kulumusa ntalu : baisser le prix. Le prix, tu le connais déjà !"),
      si("Un monsieur distribue des calendriers sans rien demander. Ton ami veut savoir combien ça coûte.", ['Yo kele mpamba.', 'Yo kele nkama mosi.', 'Ntalu kele mingi.'], 0, "Mpamba : pour rien, gratuit."),
      si("Tu dois payer cinquante francs. Tu l'annonces au vendeur.", ['Mono ke futa makumi tanu.', 'Mono ke futa kumi na tanu.', 'Mono ke futa nkama tanu.'], 0, "Makumi tanu : cinq dizaines, cinquante. Kumi na tanu fait 15, et nkama tanu, 500.")
    ]
  },
  'u04-l4': {
    scene: sc('marche', 'midi', 'savane',
      [KIESE('parle', 'droite', null, 'Ntalu ya malala ikwa?'), MASAMBA('assis', 'gauche', 'orange', 'Malala tanu, nkama tanu.')],
      ['orange', 'bassine', 'seau'],
      "Dernier arrêt : l'étal de Mama Masamba, qui range ses oranges en petits tas sur une planche. Kiese n'a plus que quatre cents francs, et elle compte bien les faire durer."),
    situations: [
      si("Il ne te reste que deux cents francs. Tu le dis à la vendeuse.", ['Mono kele ti nkama zole kaka.', 'Mono kele ti nkama zole mpi.', 'Ntalu kele nkama zole.'], 0, "Kaka, après le mot : seulement."),
      si("La vendeuse coupe une grosse papaye. Tu n'en veux qu'un morceau.", ['Kitini mosi kaka, mama.', 'Bitini kumi, mama.', 'Ntalu kele mingi, mama.'], 0, "Kitini mosi kaka : un seul morceau. Bitini kumi, ce serait dix morceaux !"),
      si("Tu veux connaître le prix des oranges.", ['Ntalu ya malala ikwa?', 'Malala yai kele mbote?', 'Mono ke teka malala.'], 0, "Ntalu ya malala : le prix des oranges, et ikwa à la fin pour demander combien. « Mono ke teka malala » voudrait dire que c'est toi qui vends.")
    ]
  },

  // ═══════════════════════ U05 MANGER ET BOIRE ═══════════════════════
  'u05-l1': {
    scene: sc('malewa', 'midi', 'savane',
      [NZUZI('assis', 'droite', null, 'Mono ke wa nzala mingi!'), KIALA5('assis', 'droite', null, 'Mono mpi!'), NDONA5('parle', 'gauche', 'assiette', 'Nge ke zola fufu?')],
      ['fufu', 'poisson', 'eau'],
      "Midi, la récréation. Nzuzi et son camarade Kiala courent jusqu'au petit restaurant de Mama Ndona, juste en face de l'école. Les assiettes de fufu fument déjà sur la table.",
      [
        r('Nzuzi', 'Mama Ndona, mono ke wa nzala mingi!', "Maman Ndona, j'ai très faim !"),
        r('Mama Ndona', 'Nge ke zola fufu ti mbisi ya masa?', 'Tu veux du fufu avec du poisson ?'),
        r('Nzuzi', "Ee, mama! Mpi masa, pardo.", "Oui, maman ! Et de l'eau, s'il te plaît."),
        r('Kiala', 'Mono mpi!', 'Moi aussi !')
      ]),
    phrases: [
      p('Nge ke wa nzala?', 'Tu as faim ?'),
      p('Mono ke dia kwanga ti mbisi ya masa.', 'Je mange de la chikwangue avec du poisson.')
    ],
    situations: [
      si("Tu rentres d'un match de foot, la gorge toute sèche.", ['Mono ke zola kunwa masa.', 'Mono ke zola kudia fufu.', 'Mono ke wa nzala ve.'], 0, "La gorge sèche, c'est la soif : kunwa masa, boire de l'eau."),
      si("Ta mère te propose à manger. Tu as très faim.", ['Ee, mama, mono ke wa nzala mingi.', 'Ve, mama, mono ke wa nzala ve.', 'Mono ke zola kunwa masa.'], 0, "Kuwa nzala, « sentir la faim » : avoir faim. Et mingi pour dire très."),
      si("Au restaurant, on te demande ce que tu veux. Tu veux de la chikwangue avec de la viande.", ['Kwanga ti mbisi, pardo.', 'Fufu ti mbisi ya masa, pardo.', 'Masa, pardo.'], 0, "Kwanga, c'est la chikwangue ; mbisi, la viande. Mbisi ya masa, c'est le poisson.")
    ],
    plusLoin: [
      pl('nguba', "l'arachide, la cacahuète"),
      pl('dikondo', 'la banane plantain', { av: true }),
      pl('dyaki', "l'œuf", { av: true }),
      pl('pilipili', 'le piment'),
      pl('nsatu', 'la faim, la famine', { av: true }),
      pl('kopo', 'un gobelet, une tasse')
    ]
  },
  'u05-l2': {
    scene: sc('marche', 'soir', 'savane',
      [NKEMBO('parle', 'droite', 'huile', 'Nge ke sumba makayabu mpi?'), NZUZI('parle', 'gauche', null, 'Ve, tata. Mbongo kele fioti.')],
      ['sel', 'poisson-sale', 'pondu'],
      "Après l'école, Nzuzi passe au marché : sa mère lui a confié de quoi acheter du sel et de l'huile pour le repas du soir. Sur l'étal de Tata Nkembo, il y a de tout, jusqu'au poisson salé.",
      [
        r('Nzuzi', 'Mbote, tata! Mama ke zola mungwa ti mafuta.', "Bonjour, monsieur ! Maman veut du sel et de l'huile."),
        r('Tata Nkembo', 'Mbote, mwana. Nge ke sumba makayabu mpi?', 'Bonjour, mon enfant. Tu prends aussi du poisson salé ?'),
        r('Nzuzi', 'Ve, tata. Mbongo kele fioti.', "Non, monsieur. Je n'ai pas assez d'argent.", { av: true })
      ]),
    phrases: [
      p('Nsusu kele mbote mingi.', 'Le poulet est très bon.'),
      p('Bana ke nwa malafu ve.', "Les enfants ne boivent pas d'alcool.")
    ],
    situations: [
      si("Au marché, on te demande ce que tu cherches. Il te faut de l'huile pour la cuisine.", ['Mono ke sumba mafuta.', 'Mono ke sumba malafu.', 'Mono ke sumba mungwa.'], 0, "Mafuta, c'est l'huile. Malafu, c'est l'alcool : ne te trompe pas devant la vendeuse !"),
      si("Ton petit cousin te demande si tu aimes les haricots. Tu ne les aimes pas.", ['Mono ke zola madesu ve.', 'Mono ke zola madesu mingi.', 'Nge ke zola madesu?'], 0, "Kuzola … ve : ne pas aimer. Le ve se met tout à la fin."),
      si("Un ami de ton père te propose un verre de vin de palme. Tu as quinze ans.", ['Ve, tata, mono ke nwa malafu ve.', 'Ee, tata, matondo mingi.', 'Mono ke zola malafu mingi.'], 0, "Ve au début, ve à la fin : tu refuses, et tata garde la politesse."),
      si("Au restaurant, tu veux du poulet.", ['Nsusu, pardo.', 'Saka-saka, pardo.', 'Madesu, pardo.'], 0, "Nsusu : la poule, le poulet.")
    ],
    plusLoin: [
      pl('ndunda', 'les légumes'),
      pl('nzungu', 'la marmite'),
      pl('lutu', 'la cuillère'),
      pl('kukalinga', 'frire, faire frire', { av: true }),
      pl('kuyoka', 'griller, brûler'),
      pl('kusangisa', 'mélanger', { av: true }),
      pl('manteka', 'le beurre', { av: true })
    ]
  },
  'u05-l3': {
    scene: sc('cuisine-cour', 'soir', 'savane',
      [NZINGA5('assis', 'droite', null, 'Ee, supu ya mbisi ya masa.'), NZUZI('parle', 'gauche', null, 'Nge ke lamba supu?')],
      ['mbabula', 'marmite', 'poisson'],
      "Sur le chemin de la maison, Nzuzi passe devant la parcelle de Mama Nzinga. La vieille voisine est assise devant son brasero, une grande marmite sur le feu, et l'odeur arrive jusqu'à la rue.",
      [
        r('Nzuzi', 'Mbote, mama Nzinga! Nge ke lamba supu?', 'Bonsoir, maman Nzinga ! Tu fais de la soupe ?'),
        r('Mama Nzinga', 'Ee, supu ya mbisi ya masa.', 'Oui, une soupe de poisson.'),
        r('Nzuzi', 'Bana na nge ke zola supu?', 'Tes enfants aiment la soupe ?'),
        r('Mama Nzinga', 'Ee, bo ke diaka supu mingi!', 'Oui, ils en mangent souvent !')
      ]),
    phrases: [
      p('Kana nge ke wa nzala, dia.', 'Si tu as faim, mange.'),
      p('Mama ke lamba supu ya madesu.', 'Maman prépare une soupe de haricots.')
    ],
    situations: [
      si("Ta mère demande si tu veux du fufu ou de la chikwangue. Tu veux de la chikwangue.", ['Mono ke zola kwanga.', 'Mono ke zola fufu.', 'Nge ke zola fufu to kwanga?'], 0, "Tu choisis, tu nommes ce que tu veux. La troisième phrase repose la question."),
      si("Ton ami entre dans la cour et demande ce que fait ta grand-mère près du feu. Elle cuisine.", ['Yandi ke lamba madia.', 'Yandi ke dia madia.', 'Yandi ke teka madia.'], 0, "Kulamba : cuisiner. Kudia, c'est manger ; kuteka, vendre."),
      si("Ton petit frère réclame en tournant autour de la table. Tu lui dis : « Si tu as faim, mange ! »", ['Kana nge ke wa nzala, dia.', 'Kana nge ke wa nzala, nwa masa.', 'Nge ke wa nzala?'], 0, "Kana : si. Puis le verbe tout seul pour l'inviter : dia, mange."),
      si("On te demande ce que vous mangez d'habitude chez toi : souvent du fufu.", ['Beto ke diaka fufu.', 'Beto ke zola fufu ve.', 'Bo ke dia fufu.'], 0, "Ke + verbe en -aka : ce qu'on fait d'habitude. Bo, ce serait « ils », pas « nous ».")
    ]
  },
  'u05-l4': {
    scene: sc('cuisine-cour', 'soir', 'savane',
      [NZUZI('salue', 'droite', null, 'Mono ke wa nzala mingi.'), MAMAN5('assis', 'gauche', null, 'Malembe, mono ke lamba.')],
      ['marmite', 'mbabula', 'pondu', 'fufu'],
      "Fin d'après-midi, enfin la maison. Maman est devant le feu dans la cuisine de la cour, et Nzuzi devine tout de suite ce qui cuit dans la marmite."),
    situations: [
      si("Ta tante est devant la marmite. Tu veux savoir ce qu'elle prépare.", ['Nge ke lamba inki?', 'Nge ke dia inki?', 'Nge ke teka inki?'], 0, "Kulamba : cuisiner. Inki à la fin pour demander « quoi »."),
      si("Ta mère te propose de l'eau. Tu as soif.", ['Ee, mama. Mono kele na nzala ya masa.', 'Ve, mama. Mono ke wa nzala ve.', 'Mono ke zola madesu ve.'], 0, "Nzala ya masa, « la faim d'eau » : la soif."),
      si("Le repas n'est pas prêt et ton petit frère s'impatiente. Tu lui dis d'attendre un peu.", ['Malembe, mpangi.', 'Dia, mpangi.', 'Kwenda mbote, mpangi.'], 0, "Malembe : doucement, patience.")
    ]
  }
};

// Le champ « image » des mots concrets qui ont leur dessin dans l'imagier (SCENES.md §6).
export const images1 = {
  tata: 'pere', mama: 'mere', mwana: 'enfant',
  zandu: 'marche', mbongo: 'argent', dilala: 'orange',
  masa: 'eau', kwanga: 'chikwangue', fufu: 'fufu', mbisi: 'viande', 'mbisi-ya-masa': 'poisson',
  'saka-saka': 'pondu', madesu: 'haricots', mungwa: 'sel', mafuta: 'huile', mampa: 'pain',
  makayabu: 'poisson-sale', nsusu: 'poule'
};
