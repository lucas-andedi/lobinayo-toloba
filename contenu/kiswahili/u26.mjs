// Niveau 3, unité 26 : Jeux et sports (contrat §10).
// Vocabulaire du programme national (3e année, « Micezo za asili », « Kutayarisha
// mcezo », « Mcezo inaanza » ; CRS-N2, « Mcezo wa kabumbu », « Mcezo wa kisolo » ;
// 1re année, « Micezo zetu ») : mcezo, micezo ya asili, kuruka kamba, kuficama,
// kisolo, zamu, mbio, kabumbu, timu, goli, uwanja, mwamuzi, wacezaji, kushindwa,
// filimbi, kushindana, kupambana, kushangilia.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u26',
  titre: 'Jeux et sports',
  objectif: "Parler des jeux traditionnels et du football, dire qui gagne et qui perd, encourager son équipe, et dire « l'un l'autre » avec les verbes réciproques.",
  grammaire: ['g-kufanyana'],
  nomsPropres: 'vumilia mumbere kakule mbusa mwanga virunga mazembe',
  // Réciproques de verbes déjà vus (kupenda → kupendana), enseignés par la fiche.
  formes: { 'u26-l3': ['wanapendana', 'tunapendana', 'mupendane', 'tupendane', 'wanajuana', 'tunajuana'] },
  culture: {
    titre: 'Du kisolo au kabumbu',
    texte: "Dans les cours d'école de l'Est, les filles sautent à la corde (kuruka kamba) et jouent au kange, un jeu d'équipe où l'on saute, lance la jambe et frappe dans les mains, qui rappelle le nzango de Kinshasa. Les petits jouent à cache-cache, le mcezo wa kuficama : celui qui cherche ferme les yeux et compte jusqu'à dix. Les anciens, eux, s'installent à l'ombre pour le kisolo, une planche creusée de quatre rangées de trous où l'on fait tourner des graines : il faut prendre toutes les graines de l'adversaire. Les livres de lecture consacrent une semaine entière à ces micezo ya asili, les jeux de nos ancêtres.\n\nEt puis il y a le football, que le Katanga appelle kabumbu. À Lubumbashi, le TP Mazembe a gagné plusieurs fois la Ligue des champions d'Afrique, et ses matchs remplissent le stade. À Goma, les équipes de quartier jouent sur des terrains de cendre volcanique noire, avec des buts en bois, et tout le quartier vient shangilia, encourager les siens."
  },
  fiche: {
    id: 'g-kufanyana',
    titre: "L'un l'autre : les verbes réciproques en -ana",
    resume: "Pour dire que deux personnes ou deux équipes font l'action l'une à l'autre, on remplace le -a final par -ana : kupiga (frapper) → kupigana (se battre), kusaidia (aider) → kusaidiana (s'entraider).",
    blocs: [
      tx("Dans un match, deux équipes s'affrontent, les joueurs se passent le ballon, les supporters se retrouvent au stade. Le français dit « se » ou « l'un l'autre ». Le kiswahili change la fin du verbe : il remplace le -a final par -ana. Le sujet est toujours au pluriel, ou ce sont deux personnes reliées par na."),
      tab(['Verbe', 'Réciproque', 'Exemple'], [
        ['kupiga (frapper)', 'kupigana (se battre)', 'Musipigane! (Ne vous battez pas !)'],
        ['kusaidia (aider)', 'kusaidiana (s\'entraider)', 'Wacezaji wanasaidiana. (Les joueurs s\'entraident.)'],
        ['kukuta (trouver)', 'kukutana (se rencontrer)', 'Tutakutana uwanjani. (On se retrouve au stade.)'],
        ['kuona (voir)', 'kuonana (se voir)', 'Tutaonana kesho! (À demain !)'],
        ['kupenda (aimer)', 'kupendana (s\'aimer)', 'Marafiki wanapendana. (Les amis s\'aiment.)'],
        ['kushinda (gagner)', 'kushindana (rivaliser, s\'affronter)', 'Timu mbili zinashindana. (Deux équipes s\'affrontent.)'],
      ]),
      tx("Le réciproque se conjugue comme n'importe quel verbe : tunasaidiana (nous nous entraidons), walipigana (ils se sont battus), tutaonana (nous nous verrons). Pour préciser avec qui, on ajoute na : Mumbere alipigana na Kakule, Mumbere s'est battu avec Kakule. Et au subjonctif, il finit en -e comme les autres : tusaidiane, entraidons-nous."),
      ex(['Timu mbili zinashindana leo.', "Deux équipes s'affrontent aujourd'hui."], ['Wacezaji wanasaidiana.', "Les joueurs s'entraident."], ['Tutaonana kesho!', 'À demain !'], ['Musipigane uwanjani!', 'Ne vous battez pas sur le terrain !']),
      ast("« Tutaonana ! », mot à mot « nous nous verrons », est une façon très courante de dire au revoir : tutaonana kesho, à demain. Et les livres de l'école l'emploient pour les équipes : « Kupambana ni kukutana timu mbili », s'affronter, c'est la rencontre de deux équipes."),
    ],
  },
  lecons: [
    {
      titre: 'Les jeux de la cour',
      type: 'vocabulaire',
      mots: [
        nom('mcezo', 'jeu', 'micezo', '3/4 (m-/mi-)', { autres: ['match', 'sport'], note: "De kuceza, jouer. Micezo ya asili : les jeux traditionnels. En Tanzanie, on écrit mchezo." }),
        nom('asili', 'origine', null, '9/10 (n-)', { autres: ['tradition', 'nature'], note: "Micezo ya asili : les jeux de nos ancêtres, les jeux traditionnels." }),
        verbe('kuruka', 'sauter', { autres: ['voler (oiseau)'], note: "Kuruka kamba : sauter à la corde." }),
        nom('kamba', 'corde', 'kamba', '9/10 (n-)', { autres: ['ficelle'] }),
        verbe('kuficama', 'se cacher', { note: "Mcezo wa kuficama : cache-cache. C'est la forme des livres de l'école au Congo ; en Tanzanie, kujificha." }),
        nom('kisolo', 'jeu de semailles', null, '7 (ki-)', { autres: ['kisolo', 'jeu de graines'], note: "Le jeu sur une planche creusée de trous, où l'on fait tourner des graines. Les livres de l'école le décrivent en détail." }),
        nom('zamu', 'tour', 'zamu', '9/10 (n-)', { note: "Ni zamu yako : c'est ton tour." }),
        nom('mbio', 'course', null, '9/10 (n-)', { autres: ['vitesse', 'vite'], note: "Kukimbia mbio : courir vite. Ana mbio : il est rapide." }),
      ],
      phrases: [
        p('Watoto wanapenda micezo ya asili.', 'Les enfants aiment les jeux traditionnels.'),
        p('Vumilia anaruka kamba.', 'Vumilia saute à la corde.'),
        p('Tuceze mcezo wa kuficama!', 'Jouons à cache-cache !'),
        p('Mumbere anaficama nyuma ya mti.', "Mumbere se cache derrière l'arbre."),
        p('Babu anaceza kisolo na Kakule.', 'Grand-père joue au kisolo avec Kakule.'),
        p('Ni zamu yako sasa.', "C'est ton tour maintenant."),
        p('Wanakimbia mbio sana.', 'Ils courent très vite.'),
        p('Kakule anahesabu hadi kumi.', "Kakule compte jusqu'à dix."),
      ],
    },
    {
      titre: 'Le match de football',
      type: 'vocabulaire',
      mots: [
        nom('kabumbu', 'football', null, '9/10 (n-)', { autres: ['ballon de football'], note: "Le mot du Katanga et des livres de l'école. On dit aussi mpira : kuceza mpira, jouer au football." }),
        nom('timu', 'équipe', 'timu', '9/10 (n-)'),
        nom('goli', 'but', 'goli', '9/10 (n-)', { note: "Kufunga goli : marquer un but. En Tanzanie, on dit aussi bao, et le pluriel y est magoli.", v: true }),
        nom('uwanja', 'terrain', 'viwanja', '11/8 (u-/vi-)', { autres: ['stade', 'cour'], note: "Uwanjani : au stade, sur le terrain. Uwanja wa ndege : l'aéroport." }),
        nom('mwamuzi', 'arbitre', 'waamuzi', '1/2 (m-/wa-)', { note: "De kuamua, décider. Les livres de l'école écrivent aussi muwamuzi." }),
        nom('mcezaji', 'joueur', 'wacezaji', '1/2 (m-/wa-)', { autres: ['joueuse'], note: "De kuceza, jouer : m- … -aji, comme mshonaji (unité 24)." }),
        verbe('kushindwa', 'perdre', { autres: ['être battu', 'échouer'], note: "Le contraire de kushinda, gagner : c'est son passif, « être vaincu »." }),
        nom('filimbi', 'sifflet', 'filimbi', '9/10 (n-)', { autres: ['flûte'], note: "Kupiga filimbi : siffler." }),
      ],
      phrases: [
        p('Mumbere anaceza kabumbu.', 'Mumbere joue au football.'),
        p('Timu yetu ina wacezaji kumi na moja.', 'Notre équipe a onze joueurs.'),
        p('Tunaenda uwanjani.', 'Nous allons au stade.'),
        p('Mwamuzi anapiga filimbi.', "L'arbitre siffle."),
        p('Amefunga goli!', 'Il a marqué un but !'),
        p('Timu yao imeshindwa.', 'Leur équipe a perdu.'),
        p('Mcezaji huyu ana mbio sana.', 'Ce joueur est très rapide.'),
        p('Tumeshinda goli mbili kwa moja!', 'Nous avons gagné deux buts à un !', { v: true }),
      ],
    },
    {
      titre: "L'un contre l'autre",
      type: 'grammaire',
      fiche: 'g-kufanyana',
      mots: [
        verbe('kushindana', "s'affronter", { autres: ['rivaliser', 'concourir'], note: "Les livres de l'école : « timu mbili zitashindana », deux équipes vont s'affronter. Mashindano : la compétition." }),
        verbe('kupambana', "s'affronter", { autres: ['se rencontrer', 'lutter'] }),
        verbe('kukutana', 'se rencontrer', { autres: ['se retrouver'] }),
        verbe('kusaidiana', "s'entraider"),
        verbe('kupigana', 'se battre'),
        verbe('kuonana', 'se voir', { note: "Tutaonana ! : à bientôt, on se reverra !" }),
      ],
      phrases: [
        p('Timu mbili zinashindana leo.', "Deux équipes s'affrontent aujourd'hui."),
        p('Shule mbili zinapambana kesho.', "Deux écoles s'affrontent demain."),
        p('Tutakutana uwanjani kesho.', 'On se retrouve au stade demain.'),
        p('Wacezaji wanasaidiana.', "Les joueurs s'entraident."),
        p('Musipigane uwanjani!', 'Ne vous battez pas sur le terrain !'),
        p('Tutaonana kesho!', 'À demain !'),
        p('Marafiki wanapendana sana.', "Les amis s'aiment beaucoup."),
      ],
      exercices: [
        t('Wacezaji wanasaidi___.', "Les joueurs s'entraident.", ['ana', 'a', 'wa'], "Le -a final devient -ana : saidi-ana, s'aider l'un l'autre."),
        c('Comment dit-on « se battre » ?', ['kupigana', 'kupiga', 'kupigwa'], "Kupiga, c'est frapper ; kupigwa, être frappé ; kupigana, se frapper l'un l'autre, se battre."),
        t('Tuta___ kesho!', 'À demain !', ['onana', 'ona', 'onwa'], "Tutaonana : nous nous verrons. Tutaona voudrait dire « nous verrons »."),
        c('« Timu mbili zinashindana » veut dire :', ["Deux équipes s'affrontent.", 'Deux équipes ont gagné.', 'Deux équipes ont perdu.'], "Kushindana : rivaliser, s'affronter. Kushinda, c'est gagner ; kushindwa, perdre."),
        t('Mumbere alipigana ___ Kakule.', "Mumbere s'est battu avec Kakule.", ['na', 'ya', 'kwa'], "Pour dire avec qui, on ajoute na."),
        c('Le réciproque de kupenda (aimer) est :', ['kupendana', 'kupendwa', 'kupendea'], "Pend-ana : s'aimer. Kupendwa, c'est être aimé (le passif)."),
        c('Comment dit-on « Ne vous battez pas ! » ?', ['Musipigane!', 'Mupigane!', 'Usipige!'], "Mu- : vous ; -si- : la défense ; -e : le subjonctif. Usipige, c'est « ne frappe pas »."),
        t('Tuta___ uwanjani.', 'On se retrouve au stade.', ['kutana', 'kuta', 'kutwa'], "Kukutana : se rencontrer, se retrouver."),
      ],
    },
    {
      titre: 'Allez, Mwanga !',
      type: 'dialogue',
      mots: [
        verbe('kushangilia', 'encourager', { autres: ['acclamer', 'applaudir'], note: "Ce que font les supporters : crier, chanter, applaudir pour leur équipe." }),
        nom('kombe', 'coupe', 'makombe', '5/6 (ji-/ma-)', { autres: ['trophée'] }),
        m('sare', 'match nul', 'nom', { note: "Ni sare : c'est match nul. On dit aussi « égalité ».", v: true }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Samedi après-midi, au stade de Goma, sur la cendre noire du volcan. C'est la finale du tournoi des écoles : l'institut Mwanga, l'équipe de Mumbere, contre l'institut Virunga. Vumilia et Kakule sont dans la tribune.",
        personnes: { A: 'Vumilia', B: 'Kakule' },
        repliques: [
          r('A', 'Kakule, mcezo umeanza!', 'Kakule, le match a commencé !'),
          r('B', 'Ndiyo! Timu yetu inapambana na Virunga.', 'Oui ! Notre équipe affronte Virunga.'),
          r('A', 'Tazama! Mumbere ana mpira!', 'Regarde ! Mumbere a le ballon !'),
          r('B', 'Goli! Mumbere amefunga goli!', 'But ! Mumbere a marqué !'),
          r('A', 'Tushangilie! Mwanga, Mwanga!', 'Encourageons-les ! Mwanga, Mwanga !'),
          r('B', 'Aa, Virunga wamefunga pia.', 'Ah, Virunga a marqué aussi.'),
          r('A', 'Sasa ni sare, moja kwa moja.', "Maintenant, c'est match nul, un partout.", { v: true }),
          r('B', 'Dakika ya mwisho... Goli! Tumeshinda!', 'Dernière minute… But ! Nous avons gagné !'),
          r('A', 'Tumeshinda kombe! Hongera, Mumbere!', 'Nous avons gagné la coupe ! Bravo, Mumbere !'),
          r('B', 'Virunga, tutaonana mwaka ujao!', "Virunga, on se reverra l'an prochain !"),
        ],
      },
      exercices: [
        c('Contre qui joue l\'équipe de Mumbere ?', ["L'institut Virunga", 'Le TP Mazembe', "L'équipe de Bukavu"], "« Timu yetu inapambana na Virunga » : notre équipe affronte Virunga."),
        c('Qui marque le premier but ?', ['Mumbere', 'Kakule', "L'arbitre"], "« Mumbere amefunga goli ! » : Mumbere a marqué !"),
        c('Quel est le score après le but de Virunga ?', ['Un partout', 'Deux à zéro', 'Trois à un'], "« Ni sare, moja kwa moja » : match nul, un à un."),
        c('Comment finit le match ?', ["L'équipe de Mumbere gagne la coupe.", 'Virunga gagne la coupe.', 'Le match est arrêté.'], "« Tumeshinda kombe ! » : nous avons gagné la coupe !"),
      ],
    },
  ],
};
