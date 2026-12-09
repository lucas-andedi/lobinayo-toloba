import { m, p, ch, tr, r, lecon } from './aides.mjs';

// ───────────────────────── U01 SALUER ─────────────────────────
const u01 = {
  id: 'u01',
  titre: 'Saluer',
  objectif: "Saluer quelqu'un, prendre de ses nouvelles, remercier et dire au revoir comme on le fait à Matadi ou à Kikwit.",
  grammaire: ['g-salutations'],
  culture: {
    titre: 'Tata, mama : toute la ville devient ta famille',
    texte:
      "Au marché de Kikwit comme dans le bus pour Mbanza-Ngungu, on ne dit pas « madame » à la vendeuse : on lui dit mama. Le monsieur qui vend du pain au coin de la rue, tu l'appelles tata, même si tu le vois pour la première fois. Une jeune femme un peu plus âgée que toi devient yaya, et un garçon de ton âge, mpangi. Avec ces mots, tu places la personne dans une famille, et elle te répond sur le même ton.\n\n" +
      "Pour remercier, tu entendras deux mots. Matondo vient du vieux fonds kikongo : dans la Bible et à l'église, remercier se dit kupesa matondo, « donner des mercis ». Melesi vient du français « merci », entré dans la langue depuis longtemps ; le linguiste Salikoko Mufwene, qui a grandi avec le kikongo ya leta, l'emploie dans un conte que lui racontait sa mère. Les deux sont corrects. Prends celui que tu entends autour de toi."
  },
  lecons: [
    lecon('u01-l1', 'Mbote !', 'vocabulaire', [
      m('mbote', 'mbote', 'bonjour', 'interjection', { autres: ['salut', 'bonsoir', 'bien', 'bon'], ex: ['Mbote, tata!', 'Bonjour, papa !'], note: "Sert à saluer à toute heure, du matin au soir. C'est aussi le mot « bien, bon » : mono kele mbote, je vais bien." }),
      m('tata', 'tata', 'papa', 'nom', { autres: ['père', 'monsieur'], pl: 'batata', cl: '1a/2 (Ø/ba-)', note: "On dit tata à tout homme adulte qu'on respecte, pas seulement à son père." }),
      m('mama', 'mama', 'maman', 'nom', { autres: ['mère', 'madame'], pl: 'bamama', cl: '1a/2 (Ø/ba-)', note: "Toute femme adulte est mama : la vendeuse, la voisine, la maîtresse." }),
      m('ee', 'ee', 'oui', 'interjection'),
      m('ve', 've', 'non', 'mot-outil', { autres: ['ne… pas', 'pas'], note: "Seul, il répond « non ». Dans une phrase, il se place tout à la fin et veut dire « ne… pas » : mono kele mbote ve, je ne vais pas bien." }),
      m('nge', 'nge', 'toi', 'pronom', { autres: ['tu', 'te'] }),
      m('mono', 'mono', 'moi', 'pronom', { autres: ['je', 'me'], note: "Dans la conversation rapide, on entend souvent mu à sa place : mu ke wa, je sens.", f: ['mu'] }),
      m('kele', 'kele', 'être', 'verbe', { autres: ['est', 'suis', 'es', 'sont', 'sommes', 'êtes'], ex: ['Mono kele mbote.', 'Je vais bien.'], note: "Ne change jamais : mono kele, nge kele, bo kele. Souvent raccourci en ke dans la conversation. Son infinitif est kuvanda.", f: ['ke'] })
    ], {
      phrases: [
        p('Mbote, tata.', 'Bonjour, papa.', { vf: ['Bonjour, monsieur.'] }),
        p('Mbote, mama.', 'Bonjour, maman.', { vf: ['Bonjour, madame.'] }),
        p('Nge kele mbote?', 'Tu vas bien ?', { v: ['Nge ke mbote?'], vf: ['Ça va ?'] }),
        p('Ee, mono kele mbote.', 'Oui, je vais bien.', { v: ['Ee, mono ke mbote.'], vf: ['Oui, ça va.'] }),
        p('Mono kele mbote ve.', 'Je ne vais pas bien.', { vf: ['Ça ne va pas.'] }),
        p('Nge kele mbote, tata?', 'Tu vas bien, papa ?', { vf: ['Vous allez bien, monsieur ?'] })
      ],
      exercices: []
    }),
    lecon('u01-l2', 'Merci et au revoir', 'vocabulaire', [
      m('matondo', 'matondo', 'merci', 'interjection', { autres: ['remerciements'], ex: ['Matondo mingi!', 'Merci beaucoup !'], note: "Remercier se dit kupesa matondo, « donner des mercis »." }),
      m('melesi', 'melesi', 'merci', 'interjection', { note: "Vient du français « merci » ; on l'écrit aussi mersi. Très courant dans la conversation.", f: ['mersi'] }),
      m('mingi', 'mingi', 'beaucoup', 'adverbe', { autres: ['très', 'nombreux', 'trop'], note: "Se place après le mot qu'il renforce : matondo mingi, merci beaucoup ; bantu mingi, beaucoup de gens." }),
      m('kwenda-mbote', 'kwenda mbote', 'au revoir (à qui part)', 'expression', { autres: ['au revoir', 'bonne route'], note: "Mot à mot « va bien ». Tu le dis à celui qui s'en va ; lui te répond bikala mbote." }),
      m('bikala-mbote', 'bikala mbote', 'au revoir (à qui reste)', 'expression', { autres: ['au revoir', 'reste bien'], note: "Mot à mot « reste bien ». C'est celui qui s'en va qui le dit. À plusieurs : beno bikala mbote." }),
      m('malembe', 'malembe', 'doucement', 'adverbe', { autres: ['lentement'], note: "Malembe-malembe : tout doucement, petit à petit. Kwenda malembe ! : vas-y doucement, sois prudent.", f: ['malembe-malembe'] }),
      m('yaya', 'yaya', 'grand frère, grande sœur', 'nom', { autres: ['aîné', 'aînée', 'grand frère', 'grande sœur'], pl: 'bayaya', cl: '1a/2 (Ø/ba-)', note: "Pour un frère ou une sœur plus âgé, et par respect pour un jeune un peu plus âgé que toi. Pour préciser : yaya ya bakala (grand frère), yaya ya nkento (grande sœur)." }),
      m('mpangi', 'mpangi', 'frère, sœur', 'nom', { autres: ['frère', 'sœur', 'camarade'], pl: 'bampangi', cl: '1a/2 (Ø/ba-)', note: "Ne dit pas le sexe : mpangi ya bakala, un frère ; mpangi ya nkento, une sœur. Dans les églises, les fidèles s'appellent tous bampangi." })
    ], {
      phrases: [
        p('Matondo, mama.', 'Merci, maman.', { vf: ['Merci, madame.'] }),
        p('Matondo mingi, tata.', 'Merci beaucoup, papa.', { vf: ['Merci beaucoup, monsieur.'] }),
        p('Melesi mingi, yaya.', 'Merci beaucoup, grand frère.', { v: ['Mersi mingi, yaya.'], vf: ['Merci beaucoup, grande sœur.'] }),
        p('Kwenda mbote, mpangi.', 'Au revoir, mon frère.', { vf: ['Au revoir, ma sœur.', 'Bonne route, mon frère.'] }),
        p('Bikala mbote, mama.', 'Au revoir, maman.', { vf: ['Reste bien, maman.'] }),
        p('Kwenda malembe, yaya.', 'Vas-y doucement, grand frère.', { vf: ['Sois prudente, grande sœur.', 'Vas-y doucement, grande sœur.'] }),
        p('Mbote, mpangi! Nge kele mbote?', 'Salut, mon frère ! Ça va ?', { vf: ['Bonjour, ma sœur ! Tu vas bien ?'] })
      ],
      exercices: []
    }),
    lecon('u01-l3', 'Kwenda ou bikala ?', 'grammaire', [
      m('beno', 'beno', 'vous', 'pronom', { note: "Pour parler à plusieurs personnes : Mbote na beno ! Bonjour à vous !" }),
      m('pardo', 'pardo', "s'il te plaît", 'interjection', { autres: ['pardon', "s'il vous plaît", 'excuse-moi'], note: "Vient du français « pardon ». Il sert à demander poliment (« Pardo, tata… ») et à s'excuser : kulomba pardo, demander pardon.", f: ['pardon'] })
    ], {
      fiche: 'g-salutations',
      phrases: [
        p('Mbote na beno!', 'Bonjour à vous !', { vf: ['Bonjour à tous !'] }),
        p('Beno kele mbote?', 'Vous allez bien ?'),
        p('Beno bikala mbote!', 'Au revoir à vous !', { vf: ['Restez bien !'] }),
        p('Pardo, tata.', "S'il vous plaît, monsieur.", { vf: ['Pardon, papa.', 'Excusez-moi, monsieur.'] }),
        p('Mbote na nge, mama.', 'Bonjour à toi, maman.', { av: true })
      ],
      exercices: [
        ch('Ta voisine te demande « Nge kele mbote ? ». Tu vas bien. Que réponds-tu ?', ['Ee, mono kele mbote.', 'Kwenda mbote.', 'Matondo mingi.'], 0, "On reprend la question en remplaçant nge (toi) par mono (moi) : Ee, mono kele mbote, oui, je vais bien."),
        ch("Ton ami quitte ta maison pour rentrer chez lui. Toi, tu restes. Que lui dis-tu ?", ['Bikala mbote.', 'Kwenda mbote.', 'Mbote na beno.'], 1, "Celui qui reste souhaite à celui qui part de bien « aller » : kwenda mbote."),
        ch('Et lui, en partant, que te répond-il ?', ['Kwenda mbote.', 'Bikala mbote.', 'Pardo.'], 1, "Celui qui part souhaite à l'autre de bien « rester » : bikala mbote."),
        tr('Mbote, ___!', 'Bonjour, madame !', ['mama', 'tata', 'mpangi'], 0, "Pour une femme adulte, même inconnue, on dit mama."),
        tr('Matondo ___, tata.', 'Merci beaucoup, papa.', ['mingi', 'malembe', 'mbote'], 0, "Mingi se place après le mot qu'il renforce : matondo mingi."),
        ch('Tu entres dans une pièce où plusieurs adultes sont assis. Comment les salues-tu tous à la fois ?', ['Mbote na beno!', 'Mbote, mpangi!', 'Bikala mbote!'], 0, "Beno veut dire « vous » (plusieurs personnes) : Mbote na beno !"),
        tr('Mono kele mbote ___.', 'Je ne vais pas bien.', ['ve', 'mingi', 'ee'], 0, "Ve, placé à la fin de la phrase, la rend négative."),
        ch('Quel mot vient du français « merci » ?', ['matondo', 'melesi', 'mbote'], 1, "Melesi (ou mersi) vient du français. Matondo est le mot kikongo ; les deux se disent.")
      ]
    }),
    lecon('u01-l4', 'Au marché de Matadi', 'dialogue', [
      m('mpi', 'mpi', 'aussi', 'mot-outil', { autres: ['et'], note: "Après le mot, il veut dire « aussi » : mono mpi, moi aussi. Entre deux mots ou deux phrases, il veut dire « et » : tata mpi mama." }),
      m('kiese', 'kiese', 'joie', 'nom', { autres: ['bonheur'], note: "Mono kele na kiese : je suis content (« je suis avec la joie »)." }),
      m('nzambi', 'Nzambi', 'Dieu', 'nom', { note: "Nzambi kusakumuna nge : que Dieu te bénisse. On l'entend souvent en remerciement ou en se quittant." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "Le matin, au marché de Matadi. Nsimba passe devant l'étal de Mama Lusamba, une amie de sa mère.",
        personnes: { A: 'Nsimba', B: 'Mama Lusamba' },
        repliques: [
          r('A', 'Mbote, mama Lusamba!', 'Bonjour, maman Lusamba !'),
          r('B', 'Mbote, Nsimba! Nge kele mbote?', 'Bonjour, Nsimba ! Tu vas bien ?'),
          r('A', 'Ee, mama, mono kele mbote. Nge?', 'Oui, maman, je vais bien. Et toi ?'),
          r('B', 'Mono mpi kele mbote. Matondo.', 'Moi aussi, je vais bien. Merci.'),
          r('B', 'Tata kele mbote?', 'Et ton papa, il va bien ?'),
          r('A', 'Ee, tata kele mbote. Mama mpi.', 'Oui, papa va bien. Maman aussi.'),
          r('B', 'Mbote mingi! Kwenda mbote, Nsimba.', 'Très bien ! Au revoir, Nsimba.'),
          r('A', 'Matondo, mama. Bikala mbote!', 'Merci, maman. Au revoir !')
        ]
      },
      exercices: [
        ch('Comment va Nsimba ?', ['Il va bien.', 'Il est malade.', 'Il ne le dit pas.'], 0, "Il répond « Ee, mama, mono kele mbote » : oui, je vais bien."),
        ch('De qui Mama Lusamba demande-t-elle des nouvelles ?', ['Du papa de Nsimba', 'De son grand frère', 'De son maître'], 0, "« Tata kele mbote ? » : est-ce que ton papa va bien ?"),
        ch('Que dit Nsimba en partant ?', ['Bikala mbote', 'Kwenda mbote', 'Mbote na beno'], 0, "C'est lui qui s'en va : il souhaite à Mama Lusamba de bien rester, bikala mbote.")
      ]
    })
  ]
};

// ───────────────────────── U02 SE PRÉSENTER ─────────────────────────
const u02 = {
  id: 'u02',
  titre: 'Se présenter',
  objectif: "Dire comment tu t'appelles, d'où tu viens, où tu habites et quelles langues tu parles.",
  grammaire: ['g-pronoms'],
  culture: {
    titre: 'Kikongo ya leta, kileta, kituba : une langue, plusieurs noms',
    texte:
      "Demande à un habitant de Kikwit quelle langue il parle : il te répondra « kikongo », sans rien ajouter. À Matadi, on précisera peut-être kikongo ya leta, « le kikongo de l'État », ou kileta tout court. Les livres de linguistique disent kituba, et de l'autre côté du fleuve, à Brazzaville et à Pointe-Noire, on parle de munukutuba, « je dis », un surnom un peu moqueur qui imite la langue.\n\n" +
      "Le nom « de l'État » remonte à la colonie. L'administration belge s'en servait dans ses postes, ses missions et ses chantiers, et le plus célèbre de ces chantiers fut le chemin de fer Matadi–Léopoldville, construit dans les années 1890 par des ouvriers venus de loin, certains de l'est du pays, d'autres d'Afrique de l'Ouest. On disait aussi kikongo ya bula-matadi : Bula Matadi, « le casseur de pierres », était le surnom des agents de l'État colonial. Aujourd'hui, dans les villes du Kwilu et du Kongo-Central, beaucoup d'enfants l'apprennent à la maison comme première langue."
  },
  lecons: [
    lecon('u02-l1', "Je m'appelle…", 'vocabulaire', [
      m('zina', 'zina', 'nom', 'nom', { autres: ['prénom'], pl: 'bazina', cl: '1a/2 (Ø/ba-)', ex: ['Zina na mono kele Makiese.', 'Je m’appelle Makiese.'], note: "Zina na mono kele… : mon nom est… C'est la façon courante de se présenter. On entend aussi, sans kele : zina na mono Makiese." }),
      m('nani', 'nani', 'qui', 'mot-outil', { autres: ['qui ?'], note: "Reste à sa place dans la phrase, souvent à la fin : Nge kele nani ? Qui es-tu ? Pour un nom aussi : Zina na nge kele nani ?" }),
      m('kukatuka', 'kukatuka', 'venir de', 'verbe', { autres: ['partir', 'quitter', 'provenir'], note: "Pour dire d'où tu viens : mono me katuka na Boma, je viens de Boma (mot à mot « j'ai quitté Boma »)." }),
      m('wapi', 'wapi', 'où', 'mot-outil', { autres: ['où ?'], note: "Comme nani, il reste en fin de phrase : Nge ke zinga wapi ? Où habites-tu ?" }),
      m('kuzinga', 'kuzinga', 'habiter', 'verbe', { autres: ['vivre'], note: "Veut dire « vivre » au sens large ; luzingu, c'est la vie. Mono ke zinga na Bandundu : j'habite à Bandundu." }),
      m('mbanza', 'mbanza', 'ville', 'nom', { pl: 'bambanza', cl: '1a/2 (Ø/ba-)', note: "Tu le retrouves dans Mbanza-Ngungu : la ville de Ngungu." }),
      m('bwala', 'bwala', 'village', 'nom', { pl: 'babwala', cl: '1a/2 (Ø/ba-)', note: "Bwala na mono : mon village, celui d'où vient la famille." }),
      m('insi', 'insi', 'pays', 'nom', { autres: ['région'], note: "Insi ya Kongo : le pays du Congo. On dit aussi nsi, qui veut dire en même temps « le bas, la terre »." })
    ], {
      phrases: [
        p('Zina na mono kele Nsimba.', "Je m'appelle Nsimba.", { v: ['Zina na mono Nsimba.'], vf: ['Mon nom est Nsimba.'] }),
        p('Zina na nge kele nani?', "Comment tu t'appelles ?", { v: ['Zina na nge nani?'], vf: ['Quel est ton nom ?'] }),
        p('Mono me katuka na Kikwit.', 'Je viens de Kikwit.'),
        p('Nge me katuka wapi?', "D'où viens-tu ?", { v: ['Nge me katuka na wapi?'] }),
        p('Mono ke zinga na Matadi.', "J'habite à Matadi."),
        p('Nge ke zinga wapi?', 'Où habites-tu ?'),
        p('Mbanza na mono kele Kimpese.', 'Ma ville, c’est Kimpese.')
      ],
      exercices: []
    }),
    lecon('u02-l2', 'Les langues que je parle', 'vocabulaire', [
      m('kutuba', 'kutuba', 'parler', 'verbe', { autres: ['dire'], note: "Mono ke tuba Kikongo : je parle kikongo. De ce verbe vient le nom kituba, « la façon de parler »." }),
      m('ndinga', 'ndinga', 'langue', 'nom', { autres: ['parole', 'voix'], pl: 'bandinga', cl: '1a/2 (Ø/ba-)' }),
      m('kikongo', 'Kikongo', 'kikongo', 'nom', { note: "Dans le Kwilu et le Kwango, « Kikongo » tout court désigne le kikongo ya leta." }),
      m('lingala', 'Lingala', 'lingala', 'nom', { note: "La langue de Kinshasa et de la musique ; beaucoup de gens de Matadi ou de Kikwit parlent les deux." }),
      m('kifalansa', 'Kifalansa', 'français', 'nom', { autres: ['la langue française'], note: "Ki- devant un nom de peuple donne sa langue : Kifalansa, le français." }),
      m('kuzaba', 'kuzaba', 'savoir', 'verbe', { autres: ['connaître'], ex: ['Nge ke zaba Lingala?', 'Tu connais le lingala ?'] }),
      m('fioti', 'fioti', 'petit', 'adjectif', { autres: ['un peu', 'peu'], note: "Après le nom, avec ya : mwana ya fioti, un petit enfant. En fin de phrase, il veut dire « un peu » : mono ke tuba Kifalansa fioti." }),
      m('muntu', 'muntu', 'personne', 'nom', { autres: ['quelqu’un', 'être humain', 'homme'], pl: 'bantu', cl: '1/2 (mu-/ba-)', note: "Son pluriel, bantu, « les gens », a donné son nom à toute la famille des langues bantoues." })
    ], {
      phrases: [
        p('Mono ke tuba Kikongo.', 'Je parle kikongo.', { v: ['Mono ke tubaka Kikongo.'] }),
        p('Nge ke tuba Lingala?', 'Tu parles lingala ?'),
        p('Mono ke tuba Kifalansa fioti.', 'Je parle un peu français.'),
        p('Nge ke zaba Kikongo?', 'Tu connais le kikongo ?', { vf: ['Tu sais parler kikongo ?'] }),
        p('Ndinga na mono kele Kikongo.', "Ma langue, c'est le kikongo."),
        p('Nsimba kele muntu ya Boma.', 'Nsimba est de Boma.', { vf: ['Nsimba est originaire de Boma.'] }),
        p('Bantu mingi ke tuba Kikongo.', 'Beaucoup de gens parlent kikongo.')
      ],
      exercices: []
    }),
    lecon('u02-l3', 'Moi, toi, lui, nous…', 'grammaire', [
      m('yandi', 'yandi', 'lui, elle', 'pronom', { autres: ['il', 'elle', 'lui'], note: "Un seul mot pour « il » et « elle » : c'est la situation qui dit de qui on parle." }),
      m('beto', 'beto', 'nous', 'pronom', { note: "Beto zole : nous deux, nous ensemble." }),
      m('bo', 'bo', 'eux, elles', 'pronom', { autres: ['ils', 'elles', 'eux', 'on'], note: "Dans de vieux livres, tu liras bau ou bawu. Bo sert aussi pour « on » : bo ke tuba nde…, on dit que…" }),
      m('yo', 'yo', 'cela', 'pronom', { autres: ['ça', 'il (une chose)', 'le', 'la'], note: "Pour les choses et les animaux. Yo kele mbote : c'est bien. Ne le confonds pas avec le yo du lingala, qui veut dire « toi »." }),
      m('nduku', 'nduku', 'ami', 'nom', { autres: ['amie', 'camarade'], pl: 'banduku', cl: '1a/2 (Ø/ba-)', ex: ['Yandi kele nduku na mono.', 'C’est mon ami.'] }),
      m('kubinga', 'kubinga', 'appeler', 'verbe', { autres: ['nommer', 'inviter'], note: "Bo ke binga mono Mpia : on m'appelle Mpia." }),
      m('bonso', 'bonso', 'comme', 'mot-outil', { autres: ['tel que', 'de même que'], note: "Yandi ke tuba bonso tata na yandi : il parle comme son père." })
    ], {
      fiche: 'g-pronoms',
      phrases: [
        p('Yandi kele nduku na mono.', "C'est mon ami.", { vf: ["C'est mon amie.", 'Il est mon ami.'] }),
        p('Beto ke tuba Kikongo.', 'Nous parlons kikongo.'),
        p('Bo ke zinga na Boma.', 'Ils habitent à Boma.', { vf: ['Elles habitent à Boma.'] }),
        p('Beno me katuka wapi?', "D'où venez-vous ?"),
        p('Yo kele mbote.', "C'est bien.", { vf: ["C'est bon."] }),
        p('Bo ke binga yandi Mpia.', 'On l’appelle Mpia.', { vf: ['Ils l’appellent Mpia.'] })
      ],
      exercices: [
        ch('Comment dit-on « nous » ?', ['beto', 'beno', 'bo'], 0, "Beto = nous ; beno = vous ; bo = ils, elles."),
        tr('___ ke zinga na Kikwit.', 'Elle habite à Kikwit.', ['Yandi', 'Mono', 'Yo'], 0, "Yandi vaut pour « il » et pour « elle ». Yo, c'est pour une chose."),
        tr('Beno ___ mbote?', 'Vous allez bien ?', ['kele', 'lukele', 'bakele'], 0, "Le verbe ne change pas avec la personne : mono kele, beno kele, bo kele. Les formes à préfixe appartiennent au kikongo des villages."),
        ch('« Bo ke tuba Lingala. » Qui parle lingala ?', ['eux', 'nous', 'toi'], 0, "Bo = ils, elles, eux."),
        tr('Mono ke tuba Kikongo, ___ ke tuba Lingala.', 'Moi, je parle kikongo ; toi, tu parles lingala.', ['nge', 'beto', 'yo'], 0, "Nge = toi, tu."),
        ch("Pour parler d'un livre (une chose), quel pronom prends-tu ?", ['yo', 'yandi', 'nge'], 0, "Yandi désigne une personne ; yo une chose ou un animal."),
        ch('Dans quelle phrase le verbe est-il employé comme en kikongo ya leta ?', ['Beto kele banduku.', 'Beto tukele banduku.', 'Beto bakele banduku.'], 0, "En kikongo ya leta, pas de préfixe sur le verbe : beto kele. Tukele, c'est le kikongo des villages."),
        ch('Que veut dire « Bo ke binga mono Nsimba » ?', ["On m'appelle Nsimba.", "J'appelle Nsimba.", 'Nsimba les appelle.'], 0, "Bo sert souvent pour « on » ; mono, après le verbe, est le complément : on m'appelle.")
      ]
    }),
    lecon('u02-l4', 'Premier jour à Kikwit', 'dialogue', [
      m('kansi', 'kansi', 'mais', 'mot-outil', { note: "On entend aussi kasi, surtout dans le Kwilu.", f: ['kasi'] }),
      m('ntoto', 'ntoto', 'terre', 'nom', { autres: ['sol', 'monde'], note: "Ntoto ya mvimba : le monde entier." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "Dans la cour d'une école de Kikwit, le jour de la rentrée. Makiese, qui arrive de Matadi, aborde un garçon qu'elle ne connaît pas.",
        personnes: { A: 'Makiese', B: 'Mpia' },
        repliques: [
          r('A', 'Mbote! Zina na mono kele Makiese. Zina na nge kele nani?', 'Salut ! Je m’appelle Makiese. Et toi, comment tu t’appelles ?'),
          r('B', 'Mbote, Makiese. Zina na mono kele Mpia. Nge me katuka wapi?', 'Salut, Makiese. Moi, c’est Mpia. Tu viens d’où ?'),
          r('A', 'Mono me katuka na Matadi. Nge ke zinga na Kikwit?', 'Je viens de Matadi. Et toi, tu habites à Kikwit ?'),
          r('B', 'Ee, mono ke zinga na Kikwit. Kansi mono me katuka na Bulungu.', 'Oui, j’habite à Kikwit. Mais je viens de Bulungu.'),
          r('A', 'Nge ke tuba Kifalansa?', 'Tu parles français ?'),
          r('B', 'Ee, fioti. Nge ke tuba Kikongo mbote!', 'Oui, un peu. Toi, tu parles bien le kikongo !'),
          r('A', 'Matondo! Na Matadi, bantu mingi ke tuba Kikongo.', 'Merci ! À Matadi, beaucoup de gens parlent kikongo.'),
          r('B', 'Beto kele banduku, Makiese?', 'On est amis, Makiese ?'),
          r('A', 'Ee! Beto kele banduku.', 'Oui ! On est amis.')
        ]
      },
      exercices: [
        ch("D'où vient Makiese ?", ['De Matadi', 'De Bulungu', 'De Boma'], 0, "« Mono me katuka na Matadi » : je viens de Matadi."),
        ch('Où habite Mpia ?', ['À Kikwit', 'À Matadi', 'À Bulungu'], 0, "Il habite à Kikwit (mono ke zinga na Kikwit), mais il est originaire de Bulungu (mono me katuka na Bulungu)."),
        ch('Que dit Mpia de son français ?', ['Il le parle un peu.', 'Il ne le parle pas du tout.', 'Il le parle très bien.'], 0, "« Ee, fioti » : oui, un peu."),
        ch('Comment finit la conversation ?', ['Ils deviennent amis.', 'Ils se disent au revoir.', 'Ils partent au marché.'], 0, "« Beto kele banduku » : nous sommes amis.")
      ]
    })
  ]
};

// ───────────────────────── U03 LA FAMILLE ─────────────────────────
const u03 = {
  id: 'u03',
  titre: 'La famille',
  objectif: "Présenter ta famille, dire qui est ton père, ta mère, tes frères et sœurs, et parler de ce qui t'appartient.",
  grammaire: ['g-possessifs', 'g-pluriel'],
  culture: {
    titre: 'Le clan de la mère',
    texte:
      "Chez les Bakongo du Kongo-Central, la famille ne s'arrête pas à papa, maman et les enfants. Traditionnellement, on appartient au clan de sa mère, le kanda : l'appartenance passe par les femmes, et l'oncle maternel a longtemps eu son mot à dire sur l'éducation, le mariage et l'héritage de ses neveux. En ville, à Matadi ou à Boma, la vie a changé et le père pèse plus lourd qu'autrefois, mais beaucoup de familles consultent encore les oncles avant un mariage.\n\n" +
      "Les mots de la famille débordent aussi la famille. Un adulte dira mwana na mono, « mon enfant », à la fille de la voisine ou à l'élève du quartier, et dibuta, la famille, couvre souvent toute la maisonnée : les grands-parents, le cousin venu du village pour ses études, la tante qui vit avec vous. Quand on te demande « dibuta na nge kele mbote ? », c'est de tout ce monde-là qu'on prend des nouvelles."
  },
  lecons: [
    lecon('u03-l1', 'Papa, maman et les enfants', 'vocabulaire', [
      m('dibuta', 'dibuta', 'famille', 'nom', { pl: 'mabuta', cl: '5/6 (di-/ma-)' }),
      m('mwana', 'mwana', 'enfant', 'nom', { autres: ['fils', 'fille'], pl: 'bana', cl: '1/2 (mw-/b-)', note: "Mwana ya bakala : un garçon ; mwana ya nkento : une fille. Mwana na mono : mon enfant, qu'un adulte dit aussi par affection à un enfant du quartier." }),
      m('bakala', 'bakala', 'homme', 'nom', { autres: ['mari', 'garçon', 'mâle'], pl: 'babakala', cl: '1a/2 (Ø/ba-)', note: "Veut dire aussi « mari » : bakala na yandi, son mari." }),
      m('nkento', 'nkento', 'femme', 'nom', { autres: ['épouse', 'femelle'], pl: 'bankento', cl: '1a/2 (Ø/ba-)', note: "Veut dire aussi « épouse » : nkento na mono, ma femme." }),
      m('kibuti', 'kibuti', 'parent', 'nom', { autres: ['père ou mère'], pl: 'bibuti', cl: '7/8 (ki-/bi-)', note: "Surtout au pluriel : bibuti na mono, mes parents. De kubuta, mettre au monde." }),
      m('nkaka', 'nkaka', 'grand-parent', 'nom', { autres: ['grand-père', 'grand-mère'], pl: 'bankaka', cl: '1a/2 (Ø/ba-)', note: "Nkaka ya bakala : grand-père ; nkaka ya nkento : grand-mère. Attention : ya nkaka, avec ya, veut dire « autre » : muntu ya nkaka, une autre personne." }),
      m('ntekolo', 'ntekolo', 'petit-enfant', 'nom', { autres: ['petit-fils', 'petite-fille'], pl: 'bantekolo', cl: '1a/2 (Ø/ba-)' }),
      m('leke', 'leke', 'cadet, cadette', 'nom', { autres: ['petit frère', 'petite sœur', 'jeune'], pl: 'baleke', cl: '1a/2 (Ø/ba-)', note: "Leke na mono ya bakala : mon petit frère. Baleke, tout court, veut dire « les jeunes »." })
    ], {
      phrases: [
        p('Dibuta na mono kele mbote.', 'Ma famille va bien.'),
        p('Yandi kele mwana ya bakala.', "C'est un garçon."),
        p('Mono kele mwana ya nkento.', 'Je suis une fille.'),
        p('Bibuti na mono ke zinga na Boma.', 'Mes parents habitent à Boma.'),
        p('Nkaka na mono ke tuba Kikongo.', 'Mon grand-père parle kikongo.', { vf: ['Ma grand-mère parle kikongo.'] }),
        p('Ntekolo na yandi kele Nsimba.', "Son petit-fils, c'est Nsimba.", { vf: ["Sa petite-fille, c'est Nsimba."] }),
        p('Leke na mono ke tuba Lingala.', 'Mon petit frère parle lingala.', { vf: ['Ma petite sœur parle lingala.'] })
      ],
      exercices: []
    }),
    lecon('u03-l2', 'Frères et sœurs', 'vocabulaire', [
      m('kuzola', 'kuzola', 'aimer', 'verbe', { autres: ['vouloir', 'désirer'], note: "Le même verbe dit « aimer » et « vouloir » : mono ke zola nge, je t'aime ; mono ke zola kudia, je veux manger." }),
      m('kukwela', 'kukwela', 'épouser', 'verbe', { autres: ['se marier'], note: "Yaya na mono me kwela : mon grand frère est marié. On dit aussi kubala." }),
      m('nene', 'nene', 'grand', 'adjectif', { autres: ['gros', 'important'], note: "Avec kele : yandi kele nene, il est grand. Devant un nom, avec ya : nzo ya nene, une grande maison." }),
      m('kitoko', 'kitoko', 'beau', 'adjectif', { autres: ['belle', 'joli', 'beauté'], note: "Nkento ya kitoko : une belle femme. Yo kele kitoko : c'est beau." }),
      m('toko', 'toko', 'jeune homme', 'nom', { pl: 'batoko', cl: '1a/2 (Ø/ba-)', note: "Pour une jeune fille, dis leke ya nkento ou mwana ya nkento. Évite ndumba : dans beaucoup de bouches, ce mot ne désigne pas une jeune fille mais une femme de mauvaise vie." }),
      m('mbuta', 'mbuta', 'aîné', 'nom', { autres: ['adulte', 'ancien', 'personne âgée'], pl: 'bambuta', cl: '1a/2 (Ø/ba-)', note: "Mbuta muntu : une grande personne, un ancien. On doit le respect aux bambuta." }),
      m('kubuta', 'kubuta', 'mettre au monde', 'verbe', { autres: ['enfanter', 'donner naissance', 'accoucher'], note: "Kubutuka, c'est naître : yandi butukaka na Boma, il est né à Boma." })
    ], {
      phrases: [
        p('Mono ke zola dibuta na mono.', "J'aime ma famille."),
        p('Yaya na mono me kwela.', 'Mon grand frère est marié.', { vf: ['Ma grande sœur est mariée.'] }),
        p('Mpangi na mono kele nene.', 'Mon frère est grand.', { vf: ['Ma sœur est grande.'] }),
        p('Bana na nge kele kitoko.', 'Tes enfants sont beaux.'),
        p('Nkento na mono ke zola bana.', 'Ma femme aime les enfants.'),
        p('Nkaka kele mbuta ya dibuta.', "Le grand-père est l'aîné de la famille.", { vf: ["La grand-mère est l'aînée de la famille."] }),
        p('Leke na mono kele toko.', 'Mon petit frère est un jeune homme.')
      ],
      exercices: []
    }),
    lecon('u03-l3', 'Mon, ton, son', 'grammaire', [
      m('ti', 'ti', 'avec', 'mot-outil', { autres: ['et'], note: "Tata ti mama : papa et maman. Mono ke zinga ti bibuti na mono : je vis avec mes parents." }),
      m('yai', 'yai', 'ce, cette', 'mot-outil', { autres: ['ceci', 'celui-ci', 'ces'], note: "Après le nom : mwana yai, cet enfant-ci. On dit aussi yayi.", f: ['yayi'] }),
      m('yina', 'yina', 'ce … là', 'mot-outil', { autres: ['celui-là', 'cela', 'qui', 'que'], note: "Après le nom : muntu yina, cette personne-là. Yina relie aussi deux phrases : muntu yina ke tuba, la personne qui parle." }),
      m('kubutuka', 'kubutuka', 'naître', 'verbe', { note: "Yandi butukaka na Boma : il est né à Boma." }),
      m('mvimba', 'mvimba', 'entier', 'adjectif', { autres: ['tout entier', 'complet'], note: "Avec ya, après le nom : dibuta ya mvimba, toute la famille." })
    ], {
      fiche: 'g-possessifs',
      phrases: [
        p('Tata na mono ti mama na mono.', 'Mon père et ma mère.'),
        p('Mwana yai kele ntekolo na mono.', 'Cet enfant est mon petit-enfant.'),
        p('Nkento yina kele mama ya Nsimba.', 'Cette femme-là est la mère de Nsimba.'),
        p('Bana na beto ke zinga ti nkaka.', 'Nos enfants vivent avec leur grand-mère.', { vf: ['Nos enfants vivent avec leur grand-père.'] }),
        p('Zina ya bakala na yandi kele nani?', "Comment s'appelle son mari ?")
      ],
      exercices: [
        ch('Comment dit-on « mon enfant » ?', ['mwana na mono', 'mono na mwana', 'mwana na nge'], 0, "Le possesseur vient après : mwana na mono, « enfant de moi ». Mwana na nge, c'est « ton enfant »."),
        tr('Tata ___ nge kele wapi?', 'Où est ton père ?', ['na', 'ti', 'mpi'], 0, "Devant un pronom (nge), la liaison est na : tata na nge."),
        tr('Zina ___ mama na mono kele Lusamba.', 'Le nom de ma mère est Lusamba.', ['ya', 'ti', 'mpi'], 0, "Entre deux noms (zina, mama), la liaison est ya : zina ya mama."),
        ch('« Bana na bo » veut dire :', ['leurs enfants', 'nos enfants', 'vos enfants'], 0, "Bo = eux : bana na bo, leurs enfants."),
        ch('Comment dit-on « notre famille » ?', ['dibuta na beto', 'dibuta na beno', 'dibuta na bo'], 0, "Beto = nous : dibuta na beto."),
        tr('Mwana ___ kele leke na mono.', 'Cet enfant-ci est mon petit frère.', ['yai', 'yina', 'mpi'], 0, "Yai désigne ce qui est près de toi ; yina, ce qui est plus loin."),
        ch('« Mpangi na mono ya nkento » veut dire :', ['ma sœur', 'mon frère', 'ma femme'], 0, "Mpangi = frère ou sœur ; ya nkento précise : de sexe féminin."),
        tr('Tata ___ mama ke zinga na Boma.', 'Papa et maman habitent à Boma.', ['ti', 'ya', 'yina'], 0, "Ti relie deux personnes : et, avec."),
        ch('Quel est le pluriel de mwana ?', ['bana', 'bamwana', 'mimwana'], 0, "Mwana fait bana : le mw- du début devient b-."),
        ch('Quel est le pluriel de nkento ?', ['bankento', 'minkento', 'makento'], 0, "Beaucoup de noms prennent simplement ba- devant : bankento, bampangi, bamama.")
      ]
    }),
    lecon('u03-l4', 'La photo de famille', 'dialogue', [
      m('kuzolana', 'kuzolana', "s'aimer", 'verbe', { autres: ["s'aimer les uns les autres"], note: "De kuzola, aimer : la fin -ana dit qu'on le fait l'un à l'autre." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "À Boma, Luzolo montre à son amie Diakiese une photo prise au mariage de son grand frère.",
        personnes: { A: 'Diakiese', B: 'Luzolo' },
        repliques: [
          r('A', 'Luzolo, bantu yai kele nani?', 'Luzolo, qui sont ces gens ?'),
          r('B', 'Yai kele dibuta na mono. Bakala yai kele tata na mono.', 'C’est ma famille. Cet homme-ci, c’est mon père.'),
          r('A', 'Nkento yina kele mama na nge?', 'Et cette femme-là, c’est ta mère ?'),
          r('B', 'Ve, yandi kele nkaka na mono, mama ya tata.', 'Non, c’est ma grand-mère, la mère de mon père.'),
          r('A', 'Toko yai kele nani?', 'Et ce jeune homme ?'),
          r('B', 'Yandi kele yaya na mono, Mavungu. Yandi me kwela Mbumba.', 'C’est mon grand frère, Mavungu. Il a épousé Mbumba.'),
          r('A', 'Bo ke zinga wapi?', 'Où habitent-ils ?'),
          r('B', 'Bo ke zinga na Matadi ti mwana na bo.', 'Ils habitent à Matadi avec leur enfant.'),
          r('A', 'Dibuta na nge kele nene!', 'Ta famille est grande !'),
          r('B', 'Ee, mpi beto ke zolana mingi.', 'Oui, et on s’aime beaucoup.')
        ]
      },
      exercices: [
        ch('Qui est la femme sur la photo ?', ['La grand-mère de Luzolo', 'La mère de Luzolo', 'La femme de Mavungu'], 0, "« Yandi kele nkaka na mono, mama ya tata » : c'est sa grand-mère paternelle."),
        ch('Qui a épousé Mbumba ?', ['Mavungu, le grand frère de Luzolo', 'Le père de Luzolo', 'Un ami de Diakiese'], 0, "« Yandi kele yaya na mono, Mavungu. Yandi me kwela Mbumba. »"),
        ch('Où habitent Mavungu et Mbumba ?', ['À Matadi', 'À Boma', 'À Kikwit'], 0, "« Bo ke zinga na Matadi ti mwana na bo. »")
      ]
    })
  ]
};

// ───────────────────────── U04 COMPTER ET ACHETER ─────────────────────────
const u04 = {
  id: 'u04',
  titre: 'Compter et acheter',
  objectif: 'Compter jusqu’à cent et au-delà, demander un prix et marchander au marché.',
  grammaire: ['g-nombres'],
  culture: {
    titre: '« Kulumusa ntalu ! » : marchander',
    texte:
      "Au grand marché de Matadi comme sur les étals de Kikwit, le prix annoncé est rarement le dernier mot. On commence par saluer, puis on demande ntalu ikwa ?, combien ?, et on propose moins. La formule pour faire baisser le prix, c'est kulumusa ntalu, « faire descendre le prix ». La vendeuse proteste, explique que ses tomates viennent de loin, puis lâche souvent un peu : elle s'y attendait. Marchander avec le sourire fait partie des bonnes manières du marché.\n\n" +
      "Pour les grosses sommes, ne sois pas surpris d'entendre du français : beaucoup de gens disent « deux mille cinq cents » plutôt que la forme kikongo. Les petits nombres, eux, restent bien kikongo, et tu les entendras partout : malala tanu, cinq oranges ; mbala zole, deux fois ; bana tatu, trois enfants."
  },
  lecons: [
    lecon('u04-l1', 'De un à dix', 'vocabulaire', [
      m('mosi', 'mosi', 'un', 'nombre', { autres: ['une', 'seul', 'même'], note: "Après le nom : muntu mosi, une personne. Il veut aussi dire « seul » : yandi mosi, lui seul." }),
      m('zole', 'zole', 'deux', 'nombre', { note: "Beto zole : nous deux, ensemble." }),
      m('tatu', 'tatu', 'trois', 'nombre'),
      m('iya', 'iya', 'quatre', 'nombre'),
      m('tanu', 'tanu', 'cinq', 'nombre'),
      m('sambanu', 'sambanu', 'six', 'nombre'),
      m('nsambwadi', 'nsambwadi', 'sept', 'nombre'),
      m('nana', 'nana', 'huit', 'nombre'),
      m('uvwa', 'uvwa', 'neuf', 'nombre', { note: 'On l’écrit aussi ivwa.', f: ['ivwa'] }),
      m('kumi', 'kumi', 'dix', 'nombre', { note: "Kumi na mosi : onze (dix et un)." })
    ], {
      phrases: [
        p('Mono kele ti bana tatu.', "J'ai trois enfants."),
        p('Beto kele bantu tanu.', 'Nous sommes cinq.'),
        p('Yandi kele ti bampangi iya.', 'Il a quatre frères et sœurs.', { vf: ['Elle a quatre frères et sœurs.'] }),
        p('Mwana mosi, bana zole.', 'Un enfant, deux enfants.'),
        p('Dibuta na mono kele bantu nana.', 'Dans ma famille, nous sommes huit.', { av: true }),
        p('Bana kumi ke tuba Kifalansa.', 'Dix enfants parlent français.')
      ],
      exercices: []
    }),
    lecon('u04-l2', 'Au marché', 'vocabulaire', [
      m('zandu', 'zandu', 'marché', 'nom', { pl: 'bazandu', cl: '1a/2 (Ø/ba-)' }),
      m('kusumba', 'kusumba', 'acheter', 'verbe'),
      m('kuteka', 'kuteka', 'vendre', 'verbe'),
      m('mbongo', 'mbongo', 'argent', 'nom', { autres: ['monnaie', 'sous'], note: "Mbongo mingi : beaucoup d'argent ; mbongo fioti : un peu d'argent." }),
      m('ntalu', 'ntalu', 'prix', 'nom', { autres: ['nombre', 'valeur'], note: "Ntalu ikwa ? : combien ça coûte ? Ntalu veut aussi dire « nombre » : ntalu ya bantu, le nombre de gens." }),
      m('ikwa', 'ikwa', 'combien', 'mot-outil', { autres: ['combien ?'], note: "Se place après le nom : bana ikwa ? combien d'enfants ?" }),
      m('kufuta', 'kufuta', 'payer', 'verbe'),
      m('kulomba', 'kulomba', 'demander', 'verbe', { autres: ['réclamer', 'prier'], note: "Kulomba pardo : demander pardon." }),
      m('falanga', 'falanga', 'franc', 'nom', { autres: ['francs', 'argent'], note: "Le franc congolais, dans la conversation. Dans les textes, on lit plutôt mbongo.", av: true })
    ], {
      phrases: [
        p('Ntalu ikwa?', "C'est combien ?", { vf: ['Combien ça coûte ?'] }),
        p('Mama ke teka na zandu.', 'Maman vend au marché.'),
        p('Mono kele ti mbongo fioti.', "J'ai un peu d'argent."),
        p('Ntalu kele mingi, mama!', "C'est cher, maman !", { vf: ['Le prix est trop élevé, madame !'], av: true }),
        p('Tata ke futa mbongo.', 'Papa paie.', { vf: ["C'est papa qui paie."] }),
        p('Bantu mingi ke sumba na zandu.', 'Beaucoup de gens achètent au marché.')
      ],
      exercices: []
    }),
    lecon('u04-l3', 'Compter jusqu’à mille', 'grammaire', [
      m('makumi', 'makumi', 'dizaines', 'nombre', { autres: ['dix (pluriel)'], note: "Makumi zole : deux dizaines, vingt ; makumi tatu : trente." }),
      m('nkama', 'nkama', 'cent', 'nombre', { autres: ['centaine'], note: "Nkama mosi : cent ; nkama zole : deux cents. Mvu-nkama : un siècle." }),
      m('funda', 'funda', 'mille', 'nombre', { autres: ['millier'], pl: 'mafunda', note: "Mafunda ya bantu : des milliers de gens.", av: true }),
      m('kulumusa', 'kulumusa', 'faire baisser', 'verbe', { autres: ['baisser', 'diminuer', 'abaisser'], note: "Kulumusa ntalu : baisser le prix. Vient de kulumuka, descendre." }),
      m('mpamba', 'mpamba', 'pour rien', 'adverbe', { autres: ['gratuitement', 'en vain', 'seulement'], note: "Yo kele mpamba : c'est gratuit, ou ça ne vaut rien, selon la phrase." })
    ], {
      fiche: 'g-nombres',
      phrases: [
        p('Makumi zole na tanu.', 'Vingt-cinq.', { av: true }),
        p('Ntalu kele nkama tanu.', 'Ça coûte cinq cents francs.', { vf: ['Le prix est de cinq cents francs.'] }),
        p('Kulumusa ntalu, pardo!', "Baisse le prix, s'il te plaît !", { vf: ["Baissez le prix, s'il vous plaît !"] }),
        p('Kumi na zole.', 'Douze.'),
        p('Mono kele ti mbongo nkama zole.', "J'ai deux cents francs.")
      ],
      exercices: [
        ch('Comment dit-on 7 ?', ['nsambwadi', 'sambanu', 'nana'], 0, "Sambanu = 6, nsambwadi = 7, nana = 8."),
        ch('Combien font « kumi na tatu » ?', ['13', '30', '103'], 0, "Kumi (10) na tatu (3) : dix et trois, treize."),
        ch('« Makumi iya », c’est :', ['40', '14', '4'], 0, "Makumi iya : quatre dizaines, quarante."),
        tr('Ntalu ___?', "C'est combien ?", ['ikwa', 'nani', 'wapi'], 0, "Ikwa = combien. Nani = qui, wapi = où."),
        ch('Comment dit-on 20 ?', ['makumi zole', 'zole na kumi', 'nkama zole'], 0, "Les dizaines : makumi + le chiffre. Nkama zole, c'est 200."),
        ch('« Nkama mosi », c’est :', ['100', '1000', '10'], 0, "Nkama = cent."),
        tr('Bana ___ ke tuba Kifalansa.', 'Deux enfants parlent français.', ['zole', 'mosi', 'kumi'], 0, "Le nombre se place après le nom : bana zole."),
        ch('Où se place le nombre ?', ['Après le nom : bana tatu', 'Avant le nom : tatu bana', 'Ça dépend du nombre'], 0, "Comme tout ce qui qualifie un nom, le nombre vient après lui."),
        ch('Que veut dire « kulumusa ntalu » ?', ['baisser le prix', 'payer le prix', 'demander le prix'], 0, "Kulumusa : faire descendre ; ntalu : le prix.")
      ]
    }),
    lecon('u04-l4', 'Les oranges de Mama Masamba', 'dialogue', [
      m('dilala', 'dilala', 'orange', 'nom', { autres: ['agrume'], pl: 'malala', cl: '5/6 (di-/ma-)', note: "Masa ya dilala : du jus d'orange.", av: true }),
      m('kaka', 'kaka', 'seulement', 'adverbe', { autres: ['juste', 'toujours', 'sans arrêt'], note: "Après le mot : mono kaka, moi seulement. Il peut aussi dire « toujours, sans arrêt » : yandi ke tuba kaka, il parle sans arrêt." }),
      m('kitini', 'kitini', 'morceau', 'nom', { autres: ['part', 'partie'], pl: 'bitini', cl: '7/8 (ki-/bi-)', note: "Kitini ya kwanga : un morceau de chikwangue." })
    ], {
      phrases: [],
      dialogue: {
        contexte: "Au marché de Mbanza-Ngungu, Kiese veut acheter des oranges. La vendeuse, Mama Masamba, les a rangées en petits tas.",
        personnes: { A: 'Kiese', B: 'Mama Masamba' },
        repliques: [
          r('A', 'Mbote, mama! Ntalu ya malala ikwa?', 'Bonjour, maman ! Combien coûtent les oranges ?'),
          r('B', 'Mbote, mwana na mono. Malala tanu, nkama tanu.', 'Bonjour, mon enfant. Cinq oranges, cinq cents francs.'),
          r('A', 'Nkama tanu? Ntalu kele mingi, mama! Kulumusa ntalu, pardo.', 'Cinq cents ? C’est cher, maman ! Baisse le prix, s’il te plaît.', { av: true }),
          r('B', 'Ve, mwana na mono. Malala yai kele mbote mingi.', 'Non, mon enfant. Ces oranges sont très bonnes.'),
          r('A', 'Mono kele ti nkama iya kaka.', 'Je n’ai que quatre cents francs.'),
          r('B', 'Mbote. Nkama iya, malala iya.', 'Bon. Quatre cents, quatre oranges.'),
          r('A', 'Matondo, mama! Mono ke futa nkama iya.', 'Merci, maman ! Je paie quatre cents.'),
          r('B', 'Matondo. Kwenda mbote, mwana na mono!', 'Merci. Au revoir, mon enfant !')
        ]
      },
      exercices: [
        ch("Quel prix la vendeuse annonce-t-elle d'abord pour cinq oranges ?", ['500 francs', '400 francs', '100 francs'], 0, "« Malala tanu, nkama tanu » : cinq oranges, cinq cents."),
        ch("Combien d'argent Kiese a-t-elle ?", ['400 francs', '500 francs', '900 francs'], 0, "« Mono kele ti nkama iya kaka » : je n'ai que quatre cents."),
        ch("Avec combien d'oranges Kiese repart-elle ?", ['Quatre', 'Cinq', 'Neuf'], 0, "« Nkama iya, malala iya » : quatre cents, quatre oranges.")
      ]
    })
  ]
};

// ───────────────────────── U05 MANGER ET BOIRE ─────────────────────────
const u05 = {
  id: 'u05',
  titre: 'Manger et boire',
  objectif: "Parler de ce qu'on mange chez nous, dire que tu as faim ou soif, ce que tu veux et ce que tu n'aimes pas.",
  grammaire: ['g-present'],
  culture: {
    titre: 'La chikwangue, pain du voyageur',
    texte:
      "Sur la route de Matadi, quand le bus ralentit à Kisantu ou à Mbanza-Ngungu, des vendeuses tendent par la fenêtre des kwanga enveloppées dans leurs feuilles. La chikwangue, kwanga en kikongo, est faite de manioc qu'on laisse tremper plusieurs jours dans l'eau pour qu'il fermente, puis qu'on pile, qu'on façonne, qu'on emballe dans des feuilles et qu'on cuit longuement. Elle se garde plusieurs jours : c'est le pain de ceux qui voyagent.\n\n" +
      "À table, elle accompagne le saka-saka, les feuilles de manioc pilées que Kinshasa appelle pondu, souvent cuites avec du poisson salé et de l'huile de palme. Dans le Kwilu, l'huile de palme a même fait l'histoire de la région : au début du XXe siècle, la société Lever y a installé de grandes huileries, à Leverville, l'actuelle Lusanga. Des travailleurs de peuples différents y vivaient côte à côte et se comprenaient en kikongo ya leta : ces cités de compagnie ont compté parmi les lieux où la langue est devenue celle de tous les jours."
  },
  lecons: [
    lecon('u05-l1', "J'ai faim", 'vocabulaire', [
      m('madia', 'madia', 'nourriture', 'nom', { autres: ['repas', 'à manger'], note: "Madia ya nkokila : le repas du soir." }),
      m('kudia', 'kudia', 'manger', 'verbe', { note: "Dia ! : mange !" }),
      m('kunwa', 'kunwa', 'boire', 'verbe', { note: "Kunwa masa : boire de l'eau. Kunwa nkisi : prendre un médicament." }),
      m('masa', 'masa', 'eau', 'nom', { note: "Selon les régions, on dit aussi maza." }),
      m('kuwa', 'kuwa', 'sentir', 'verbe', { autres: ['entendre', 'ressentir', 'percevoir'], note: "Très utile : kuwa nzala, avoir faim ; kuwa madidi, avoir froid ; kuwa mpasi, avoir mal." }),
      m('nzala', 'nzala', 'faim', 'nom', { note: "Mono ke wa nzala : j'ai faim (« je sens la faim »). On dit aussi mono kele na nzala. La soif, c'est nzala ya masa, « la faim d'eau »." }),
      m('kwanga', 'kwanga', 'chikwangue', 'nom', { pl: 'bakwanga', cl: '1a/2 (Ø/ba-)' }),
      m('fufu', 'fufu', 'fufu', 'nom', { autres: ['boule de manioc'], note: "La pâte de farine de manioc (ou de maïs) qu'on mange avec la main." }),
      m('mbisi', 'mbisi', 'viande', 'nom', { autres: ['animal', 'bête'], pl: 'bambisi', cl: '1a/2 (Ø/ba-)', note: "Désigne l'animal et sa viande. Mbisi ya mfinda : une bête de la forêt.", av: true }),
      m('mbisi-ya-masa', 'mbisi ya masa', 'poisson', 'expression', { note: "Mot à mot « la bête de l'eau »." })
    ], {
      phrases: [
        p('Mono ke wa nzala.', "J'ai faim.", { v: ['Mono kele na nzala.'] }),
        p('Nge ke zola kudia?', 'Tu veux manger ?'),
        p('Mono ke zola kunwa masa.', "Je veux boire de l'eau."),
        p('Beto ke dia fufu ti mbisi.', 'Nous mangeons du fufu avec de la viande.'),
        p('Mama ke teka kwanga na zandu.', 'Maman vend de la chikwangue au marché.'),
        p('Mono kele na nzala ya masa.', "J'ai soif."),
        p('Tata ke sumba mbisi ya masa.', 'Papa achète du poisson.')
      ],
      exercices: []
    }),
    lecon('u05-l2', 'Ce soir au menu', 'vocabulaire', [
      m('saka-saka', 'saka-saka', 'feuilles de manioc', 'nom', { autres: ['pondu'], note: "Ce que Kinshasa appelle pondu." }),
      m('madesu', 'madesu', 'haricots', 'nom'),
      m('mungwa', 'mungwa', 'sel', 'nom'),
      m('mafuta', 'mafuta', 'huile', 'nom', { autres: ['graisse'] }),
      m('mampa', 'mampa', 'pain', 'nom', { autres: ['pains'], note: "Un pain : dimpa ; des pains : mampa. Dans la conversation, mampa sert pour le pain en général.", f: ['dimpa'] }),
      m('malafu', 'malafu', 'boisson alcoolisée', 'nom', { autres: ['vin de palme', 'bière', 'alcool'], note: "Malafu ya ngolo : alcool fort." }),
      m('makayabu', 'makayabu', 'poisson salé', 'nom', { note: "Mot compris dans tout le pays, venu par le lingala.", av: true }),
      m('nsusu', 'nsusu', 'poule', 'nom', { autres: ['poulet'], pl: 'bansusu', cl: '1a/2 (Ø/ba-)' })
    ], {
      phrases: [
        p('Saka-saka ti makayabu kele mbote.', 'Le saka-saka au poisson salé, c’est bon.'),
        p('Mono ke zola madesu ve.', "Je n'aime pas les haricots."),
        p('Tata ke nwa malafu fioti.', 'Papa boit un peu de vin de palme.', { vf: ["Papa boit un peu d'alcool."] }),
        p('Nge ke zola nsusu?', 'Tu aimes le poulet ?', { vf: ['Tu veux du poulet ?'] }),
        p('Madesu yai kele ti mungwa mingi.', 'Ces haricots sont trop salés.', { av: true }),
        p('Bana ke dia mampa ti madesu.', 'Les enfants mangent du pain et des haricots.'),
        p('Mama ke sumba mafuta na zandu.', "Maman achète de l'huile au marché.")
      ],
      exercices: []
    }),
    lecon('u05-l3', 'Je mange, tu manges', 'grammaire', [
      m('kana', 'kana', 'si', 'mot-outil', { autres: ['quand', 'lorsque'], note: "Kana nge ke wa nzala, dia : si tu as faim, mange." }),
      m('kulamba', 'kulamba', 'cuisiner', 'verbe', { autres: ['préparer à manger', 'faire la cuisine'] }),
      m('to', 'to', 'ou', 'mot-outil', { note: "Fufu to kwanga ? Du fufu ou de la chikwangue ?" }),
      m('supu', 'supu', 'soupe', 'nom', { autres: ['bouillon'], note: "Supu ya madesu : une soupe de haricots." }),
      m('mbuma', 'mbuma', 'fruit', 'nom', { autres: ['graine', 'récolte'], pl: 'bambuma', cl: '1a/2 (Ø/ba-)' })
    ], {
      fiche: 'g-present',
      phrases: [
        p('Mama ke lamba madia.', 'Maman prépare à manger.', { vf: ['Maman fait la cuisine.'] }),
        p('Mono ke dia fufu.', 'Je mange du fufu.', { vf: ['Je suis en train de manger du fufu.'] }),
        p('Bo ke diaka kwanga mingi.', 'Ils mangent beaucoup de chikwangue.', { vf: ['Ils mangent souvent de la chikwangue.'] }),
        p('Nge ke zola fufu to kwanga?', 'Tu veux du fufu ou de la chikwangue ?'),
        p('Beto ke wa nzala mingi.', 'Nous avons très faim.'),
        p('Bana ke zola mbuma mingi.', 'Les enfants aiment beaucoup les fruits.')
      ],
      exercices: [
        tr('Mono ___ dia madesu.', 'Je mange des haricots.', ['ke', 'me', 've'], 0, "Ke devant le verbe dit ce qui se passe maintenant, ou d'habitude."),
        ch('« Yandi ke nwa masa » veut dire :', ["Il boit de l'eau.", "Il a bu de l'eau.", "Il ne boit pas d'eau."], 0, "Ke + verbe : il boit, il est en train de boire."),
        ch('Comment dit-on « j’ai faim » ?', ['Mono ke wa nzala.', 'Mono ke dia nzala.', 'Mono kele nzala ve.'], 0, "Kuwa = sentir : on « sent la faim »."),
        tr('Beto ke ___ kwanga.', 'Nous mangeons de la chikwangue.', ['dia', 'kudia', 'diaka ve'], 0, "Après ke, le verbe perd son ku- : ke dia."),
        ch('Quelle forme dit une habitude (« ils mangent souvent ») ?', ['Bo ke diaka', 'Bo ke dia', 'Bo me dia'], 0, "Ke + verbe terminé par -aka : c'est ce qu'on fait d'habitude."),
        tr('Mono ke zola ___ masa.', "Je veux boire de l'eau.", ['kunwa', 'nwa', 'ke nwa'], 0, "Après kuzola, le second verbe garde son ku- : zola kunwa, vouloir boire."),
        ch('« Mama ke lamba » : que fait maman ?', ['Elle cuisine.', 'Elle vend.', 'Elle mange.'], 0, "Kulamba = cuisiner."),
        ch('Le verbe change-t-il avec la personne ?', ['Non : mono ke dia, bo ke dia', 'Oui : mono ke dia, bo ba dia', 'Seulement au pluriel'], 0, "Jamais : c'est le pronom qui dit qui fait l'action.")
      ]
    }),
    lecon('u05-l4', "Qu'est-ce qu'on mange ?", 'dialogue', [
      m('inki', 'inki', 'quoi', 'mot-outil', { autres: ['que', "qu'est-ce que", 'quel'], note: "On dit aussi nki. Sambu na inki ? : pourquoi ? Inki mutindu ? : comment ?", f: ['nki'] })
    ], {
      phrases: [],
      dialogue: {
        contexte: "À Kikwit, en fin d'après-midi. Nzuzi rentre de l'école et trouve sa mère devant le feu, dans la cuisine.",
        personnes: { A: 'Nzuzi', B: 'Maman' },
        repliques: [
          r('A', 'Mbote, mama! Mono ke wa nzala mingi.', 'Bonjour, maman ! J’ai très faim.'),
          r('B', 'Mbote, mwana na mono. Malembe, mono ke lamba.', 'Bonjour, mon enfant. Patience, je suis en train de cuisiner.'),
          r('A', 'Nge ke lamba inki?', 'Qu’est-ce que tu prépares ?'),
          r('B', 'Saka-saka ti makayabu, mpi fufu.', 'Du saka-saka au poisson salé, et du fufu.'),
          r('A', 'Mbote mingi! Mono ke zola saka-saka mingi.', 'Super ! J’adore le saka-saka.'),
          r('B', 'Nge ke zola kunwa masa?', 'Tu veux boire de l’eau ?'),
          r('A', 'Ee, mama. Mono kele na nzala ya masa mpi.', 'Oui, maman. J’ai soif aussi.'),
          r('B', 'Nwa masa. Beto ke dia ti tata.', 'Bois de l’eau. On mangera avec papa.'),
          r('A', 'Matondo, mama!', 'Merci, maman !')
        ]
      },
      exercices: [
        ch('Que fait la mère quand Nzuzi arrive ?', ['Elle cuisine.', 'Elle est au marché.', 'Elle dort.'], 0, "« Mono ke lamba » : je suis en train de cuisiner."),
        ch("Qu'y a-t-il au menu ?", ['Saka-saka, poisson salé et fufu', 'Haricots et pain', 'Poulet et chikwangue'], 0, "« Saka-saka ti makayabu, mpi fufu. »"),
        ch('Avec qui vont-ils manger ?', ['Avec papa', 'Avec la grand-mère', 'Avec les voisins'], 0, "« Beto ke dia ti tata » : on mange avec papa.")
      ]
    })
  ]
};

export const unites1 = [u01, u02, u03, u04, u05];
