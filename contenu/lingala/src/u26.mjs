// Niveau 3, unité 26 : Jeux et sports (contrat §10).
// Feuilleton : à Bandal (Kinshasa), Mireille, championne de nzango de son école, et son frère Ezéchiel, qui joue au football
// dans l'équipe du quartier entraînée par Tata Bamba : la récréation, l'entraînement, une bagarre évitée, puis la finale du quartier.
// Vocabulaire du programme national (livre de 3e année, « Masano ma momesano », « Lisano lya nzango », « Lisano lya bopoti mbangu ») :
// lisano, kosana, nzango, kopumbwa, kobeta maboko, silikoti, ndembo, kopota mbangu, molongi, kolonga, momekano.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-reciproque',
    titre: "L'un l'autre : les verbes en -ana",
    resume: "En changeant le -a final en -ana, l'action se fait l'un à l'autre, ou ensemble : kosalisa, aider → kosalisana, s'entraider. Tu en connais déjà un : tokomonana, à plus tard (« nous nous verrons »).",
    blocs: [
      tx("Dans un jeu ou dans une équipe, les choses se font à plusieurs : on s'entraide, on se met d'accord, on se rencontre, et parfois on se bat. Le lingala dit tout cela avec une seule petite fin de verbe : -ana. Elle veut dire « l'un l'autre », « mutuellement »."),
      tab(['Verbe', 'Avec -ana', 'Exemple'], [
        ['kosalisa, aider', "kosalisana, s'entraider", 'basakani basalisanaka'],
        ['koyoka, entendre', "koyokana, s'entendre, être d'accord", 'toyokani'],
        ['kobeta, frapper', 'kobetana, se battre', 'babetani na nzela'],
        ['kokuta, trouver', 'kokutana, se rencontrer', 'nakutani na ye'],
        ['kolinga, aimer', "kolingana, s'aimer", 'balingani mingi'],
        ['komona, voir', 'komonana, se voir', 'tokomonana lobi'],
      ]),
      tx("Puisqu'il faut être au moins deux, le sujet est le plus souvent au pluriel : to-, bo-, ba-. Si tu veux parler de toi seul, la deuxième personne vient après na : « nakutani na Mireille », j'ai rencontré Mireille, mot à mot « je me suis rencontrée avec Mireille »."),
      tx("Ces verbes se conjuguent comme les autres : toyokani (nous sommes d'accord), babetanaki (ils se sont battus), tokomonana (nous nous verrons). Et pour séparer deux bagarreurs, l'interdiction habituelle : kobetana te !"),
      exs(
        ['Basakani basalisanaka na lisano.', "Les joueurs s'entraident pendant le match."],
        ['Toyokani: tokosana na mpokwa.', "C'est entendu : on joue ce soir."],
        ['Kobetana te, bosalisana!', 'Ne vous battez pas, entraidez-vous !'],
        ['Nakutani na Mireille na zando.', "J'ai rencontré Mireille au marché."],
      ),
      ast("Quand un verbe finit en -ana, cherche « l'un l'autre » : babetani, ils se sont frappés l'un l'autre ; tolingani, nous nous aimons. Kosakana, jouer, a gardé cette fin : jouer, c'est toujours à plusieurs."),
    ],
  },
];

export const images = {
  ndembo: 'ballon',
};

export const propres = ['Mireille', 'Ezéchiel', 'Bamba'];

export default {
  id: 'u26',
  titre: 'Jeux et sports',
  objectif: "Parler des jeux de la cour (nzango, corde à sauter, course) et du football : jouer, gagner, perdre, encourager son équipe.",
  grammaire: ['g-reciproque'],
  culture: {
    titre: 'Nzango dans la cour, ballon dans la rue',
    texte: "À la récréation, dans presque toutes les écoles du pays, les filles jouent au nzango : deux camps face à face, on chante, on frappe dans les mains, on saute en lançant une jambe en avant, et tout se joue sur la jambe que l'adversaire avance au même moment. Le jeu est si aimé qu'on en fait aujourd'hui des tournois entre écoles et entre quartiers. Autour, d'autres sautent à la corde, font la course ou jouent aux devinettes.\n\nLes garçons, eux, courent derrière un ballon partout où il y a un peu de place : sur un terrain de terre aux buts en bois, dans une rue fermée le dimanche, ou dans une parcelle, avec un ballon fait de sachets plastiques serrés par une ficelle quand il n'y en a pas d'autre. Le football est la passion du pays : à Kinshasa on supporte V.Club ou DCMP, à Lubumbashi le TP Mazembe, et les soirs de match des Léopards, l'équipe nationale, toute la ville s'arrête devant les télévisions.",
  },
  lecons: [
    {
      id: 'u26-l1', titre: 'Les jeux de la cour', type: 'vocabulaire',
      nouveaux: [
        L('nzango', 'nzango', 'nzango', 'nom', { autresFr: ['jeu de nzango'], note: "Le jeu des filles dans les cours d'école : on chante, on frappe dans les mains et on saute en lançant une jambe. « Kobeta nzango » : jouer au nzango." }),
        L('silikoti', 'silikoti', 'corde à sauter', 'nom', { note: "Le livre de 3e année parle de « nsinga ya silikoti », la corde à sauter, et du « lisano ya silikoti ».", aVerifier: true }),
        L('lisano', 'lisano', 'jeu', 'nom', { autresFr: ['partie', 'match'], pluriel: 'masano', classe: '5/6 (li-/ma-)' }),
        L('kosana', 'kosana', 'jouer', 'verbe', { note: "Le mot des livres d'école, d'où vient lisano. À Kinshasa, on dit plus souvent kosakana.", ex: ['Tosana nzango!', 'Jouons au nzango !'] }),
        L('kopota', 'kopota', 'courir', 'verbe', { note: "« Kopota mbangu » : faire la course.", ex: ['Topota mbangu!', 'Faisons la course !'] }),
        L('molongi', 'molongi', 'gagnant', 'nom', { autresFr: ['vainqueur', 'champion'], pluriel: 'balongi', classe: '1/2 (mo-/ba-)', note: "De kolonga, gagner : la règle des noms de métier (unité 24)." }),
      ],
      phrases: [
        P('Na ngonga ya kopema, tosanaka nzango.', 'À la récréation, nous jouons au nzango.'),
        P('Bana basi bazali kobeta nzango.', 'Les filles jouent au nzango.'),
        P('Mireille apumbwi mpe abeti maboko.', 'Mireille saute et frappe dans ses mains.'),
        P('Lisano ya nzango ezali elengi mingi.', 'Le nzango, c’est vraiment amusant.'),
        P('Nani azali molongi?', 'Qui est le gagnant ?'),
        P('Mireille alongi baninga nyonso.', 'Mireille a battu toutes ses camarades.'),
        P('Topota mbangu tii na nzete wana!', "Faisons la course jusqu'à cet arbre là-bas !"),
        P('Leki na ngai apumbwaka silikoti.', 'Ma petite sœur saute à la corde.'),
        P('Tosana elongo!', 'Jouons ensemble !'),
        P('Molongi azwi likabo.', 'Le gagnant a reçu un cadeau.'),
      ],
      exercices: [],
    },
    {
      id: 'u26-l2', titre: 'Le match de football', type: 'vocabulaire',
      nouveaux: [
        L('ndembo', 'ndembo', 'ballon', 'nom', { autresFr: ['balle', 'caoutchouc'], pluriel: 'bandembo', classe: '9/10 (pluriel en ba-)', note: "« Kobeta ndembo » : jouer au football. Le mot veut d'abord dire le caoutchouc, dont on faisait les balles." }),
        L('ekipi', 'ekipi', 'équipe', 'nom', { pluriel: 'bikipi', classe: '7/8 (e-/bi-)', note: 'Du français.' }),
        L('mobeti-ndembo', 'mobeti ndembo', 'footballeur', 'nom', { autresFr: ['joueur de football'], pluriel: 'babeti ndembo', formes: ['mobeti', 'babeti'], note: "Mot à mot « celui qui frappe le ballon »." }),
        L('kolendisa', 'kolendisa', 'encourager', 'verbe', { autresFr: ['soutenir', 'fortifier'], ex: ['Tolendisa ekipi na biso!', 'Encourageons notre équipe !'] }),
        L('mosakani', 'mosakani', 'joueur', 'nom', { pluriel: 'basakani', classe: '1/2 (mo-/ba-)', note: "De kosakana, jouer.", aVerifier: true }),
        L('kobunda', 'kobunda', 'lutter', 'verbe', { autresFr: ['se battre', 'combattre'], ex: ['Tobunda tii na nsuka!', "Battons-nous jusqu'au bout !"] }),
      ],
      phrases: [
        P('Ezéchiel abetaka ndembo mokolo nyonso.', 'Ezéchiel joue au football tous les jours.'),
        P('Ekipi na biso ezali makasi.', 'Notre équipe est forte.'),
        P('Babeti ndembo bazali kozela lisano.', 'Les footballeurs attendent le match.'),
        P('Pesa ngai ndembo!', 'Passe-moi le ballon !'),
        P('Tolendisa ekipi na biso!', 'Encourageons notre équipe !'),
        P('Basakani nyonso babundi makasi.', 'Tous les joueurs se sont battus avec courage.'),
        P('Ekipi ya Bandal elongi.', "L'équipe de Bandal a gagné."),
        P('Lelo babeti biso.', "Aujourd'hui, ils nous ont battus."),
        P('Mosakani moko akweyi na mabele.', 'Un joueur est tombé par terre.'),
        P('Kapiteni ya ekipi alendisi basakani.', "Le capitaine de l'équipe encourage les joueurs."),
      ],
      exercices: [],
    },
    {
      id: 'u26-l3', titre: 'Ensemble !', type: 'grammaire', fiche: 'g-reciproque',
      nouveaux: [
        L('kosalisana', 'kosalisana', "s'entraider", 'verbe', { autresFr: ['coopérer'], ex: ['Basakani basalisanaka.', "Les joueurs s'entraident."] }),
        L('koyokana', 'koyokana', "s'entendre", 'verbe', { autresFr: ["être d'accord", 'se mettre d’accord'], ex: ['Toyokani.', "C'est entendu."] }),
        L('kobetana', 'kobetana', 'se battre', 'verbe', { autresFr: ['se frapper'], ex: ['Kobetana te!', 'Ne vous battez pas !'] }),
        L('kokutana', 'kokutana', 'se rencontrer', 'verbe', { autresFr: ['se croiser'], ex: ['Nakutani na ye na zando.', "Je l'ai rencontré au marché."] }),
        L('kolingana', 'kolingana', "s'aimer", 'verbe', { autresFr: ["s'aimer l'un l'autre"], ex: ['Balingani mingi.', "Ils s'aiment beaucoup."] }),
      ],
      phrases: [
        P('Basakani basalisanaka na lisano.', "Les joueurs s'entraident pendant le match."),
        P('Toyokani: tokosana na mpokwa.', "C'est entendu : on joue ce soir."),
        P('Bana mibale babetani na nzela.', 'Deux enfants se sont battus dans la rue.'),
        P('Nakutani na Mireille na zando.', "J'ai rencontré Mireille au marché."),
        P('Bato ya ekipi na biso balingani mingi.', "Les joueurs de notre équipe s'aiment beaucoup."),
        P('Tokomonana lobi na lisano.', 'On se voit demain au match.'),
        P('Kobetana te, bosalisana!', 'Ne vous battez pas, entraidez-vous !'),
        P('Bikipi mibale ekokutana lobi.', 'Les deux équipes se rencontreront demain.'),
      ],
      exercices: [
        C("Comment dit-on « s'entraider » ?", ['kosalisana', 'kosalisa', 'kosala'], 0, "-ana : l'un l'autre. Kosalisa, c'est aider quelqu'un ; kosala, faire."),
        T('Bana mibale ___ na nzela.', 'Deux enfants se sont battus dans la rue.', ['babetani', 'babeti', 'abeti'], 0, "Ils se sont frappés l'un l'autre : kobetana, babetani."),
        C('« Tokomonana » veut dire :', ['Nous nous verrons', 'Nous verrons', 'Je te vois'], 0, "Komona, voir ; komonana, se voir l'un l'autre ; to-ko- : nous, au futur."),
        T('___ na Mireille na zando.', "J'ai rencontré Mireille au marché.", ['Nakutani', 'Nakokutana', 'Nakutanaka'], 0, "C'est fait : -i. Nakokutana serait un futur, nakutanaka une habitude."),
        C('« Toyokani » veut dire :', ["Nous sommes d'accord", 'Nous avons entendu', 'Nous avons mangé'], 0, "Koyoka : entendre ; koyokana : s'entendre, se mettre d'accord."),
        T('Bato ya ekipi na biso ___ mingi.', "Les joueurs de notre équipe s'aiment beaucoup.", ['balingani', 'balingi', 'bakolinga'], 0, "S'aimer l'un l'autre : kolingana, balingani."),
        C('Pour dire « ne vous battez pas ! » :', ['Kobetana te!', 'Kobeta te!', 'Bobetana!'], 0, "L'infinitif suivi de te interdit. Bobetana ! dirait au contraire « battez-vous ! »."),
        T('Basakani ___ na lisano.', "Les joueurs s'entraident pendant le match.", ['basalisanaka', 'basalisaka', 'basalaka'], 0, "S'entraider : kosalisana ; -aka : d'habitude."),
      ],
    },
    {
      id: 'u26-l4', titre: 'La finale du quartier', type: 'dialogue',
      nouveaux: [
        L('mobulu', 'mobulu', 'désordre', 'nom', { autresFr: ['bagarre', 'trouble'], classe: '3 (mo-)', note: "« Kosala mobulu » : semer le désordre, faire du grabuge." }),
        L('elonga', 'elonga', 'victoire', 'nom', { autresFr: ['réussite', 'triomphe'], pluriel: 'bilonga', classe: '7/8 (e-/bi-)', note: "De kolonga, gagner." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Dimanche soir, à Bandal. Mireille n'a pas pu aller au terrain : elle attend son frère Ezéchiel devant la parcelle. Il revient en sueur de la finale du tournoi du quartier contre l'équipe de Matete.",
        personnes: { A: 'Mireille', B: 'Ezéchiel' },
        repliques: [
          R('A', 'Ezéchiel! Bolongi lisano?', 'Ezéchiel ! Vous avez gagné le match ?'),
          R('B', 'Ee! Tolongi! Elonga ezali ya biso!', 'Oui ! On a gagné ! La victoire est à nous !'),
          R('A', 'Nkembo! Ekipi ya Matete ezalaki makasi?', "Gloire à Dieu ! L'équipe de Matete était forte ?"),
          R('B', 'Makasi mingi. Kasi tobundaki tii na nsuka.', "Très forte. Mais on s'est battus jusqu'au bout."),
          R('A', 'Mpe mobulu ezalaki?', 'Et il y a eu de la bagarre ?'),
          R('B', 'Moke. Basakani mibale babetanaki.', 'Un peu. Deux joueurs se sont battus.'),
          R('A', 'Mpe nsima?', 'Et ensuite ?'),
          R('B', 'Kapiteni alobi: kobetana te, toyokana!', 'Le capitaine a dit : pas de bagarre, entendons-nous !'),
          R('A', 'Bongo bolongaki mpo boyokanaki.', 'Alors vous avez gagné parce que vous vous êtes entendus.'),
          R('B', 'Solo. Ekipi elongaka soki bato bayokani.', "C'est vrai. Une équipe gagne quand ses joueurs s'entendent."),
        ],
      },
      exercices: [
        C('Qui a gagné le match ?', ["L'équipe d'Ezéchiel", "L'équipe de Matete", 'Personne'], 0, "« Tolongi ! Elonga ezali ya biso ! »"),
        C("Comment était l'équipe de Matete ?", ['Très forte', 'Très faible', 'Absente'], 0, "« Makasi mingi » : très forte."),
        C("Que s'est-il passé pendant le match ?", ['Deux joueurs se sont battus', 'Il a plu', 'Le ballon a crevé'], 0, "« Basakani mibale babetanaki »."),
        C('Pourquoi ont-ils gagné, selon Mireille ?', ["Parce qu'ils se sont entendus", "Parce que l'arbitre les a aidés", "Parce qu'ils étaient plus nombreux"], 0, "« Bolongaki mpo boyokanaki »."),
      ],
    },
  ],
};
