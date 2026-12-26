// Niveau 4, unité 35 : Bien vivre entre voisins (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// kugawana, kushiriki, wema, huruma, kutembelea, kukaribisha, kubishana,
// mabishano, kusumbua, kunyamaza, mwenye (-enye), uaminifu, kutimiza (ahadi),
// neno. Sans exemple sûr (aVerifier) : kuazima, kulalamika, takataka.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u35',
  titre: 'Bien vivre entre voisins',
  objectif: "Accueillir et aider un voisin, partager et emprunter, se plaindre du bruit sans se fâcher, s'excuser, tenir sa parole, et décrire quelqu'un par ce qu'il a (mtu mwenye huruma).",
  grammaire: ['g-mwenye'],
  nomsPropres: 'kindu mauwa fatuma omari kasongo lualaba maniema',
  culture: {
    titre: 'Jirani ni ndugu',
    texte: "À Kindu, au bord du Lualaba, comme dans toutes les villes du Congo, les parcelles se touchent et les voisins vivent presque ensemble. On s'envoie un plat de poisson quand on a trop cuisiné, on emprunte une marmite, un seau, du charbon ; on garde les enfants de la voisine quand elle va au marché. Le dicton le dit : « Jirani ni ndugu », le voisin est un frère. Quand quelqu'un arrive dans le quartier, on va le saluer et lui souhaiter la bienvenue, kumkaribisha.\n\nEt quand il y a un problème, la musique trop forte, les ordures devant le portail, l'eau qui coule chez l'autre, on ne va pas d'abord à la police. On parle, puis, si ça ne suffit pas, on va voir le chef d'avenue ou un ancien respecté du quartier, qui écoute les deux familles et aide à trouver un accord. Celui qu'on respecte, c'est mtu mwenye neno moja, « l'homme d'une seule parole » : il fait ce qu'il a promis.",
  },
  fiche: {
    id: 'g-mwenye',
    titre: 'Celui qui a : mwenye, wenye, yenye…',
    resume: "Pour décrire quelqu'un ou quelque chose par ce qu'il a, mets -enye devant le nom : mtu mwenye huruma (une personne qui a de la compassion), nyumba yenye mlango mwekundu (la maison à la porte rouge). -enye s'accorde avec le premier nom.",
    blocs: [
      tx("Comment dire « une voisine généreuse », « un garçon bruyant » ou « la maison au portail bleu » ? Le kiswahili dit : « une personne qui a de la bonté », « un garçon qui a du bruit ». C'est -enye, « qui a, qui possède ». Mwenye nyumba, c'est « celui qui a la maison », le propriétaire ; mwenye duka, le patron de la boutique. Comme un adjectif, -enye prend le début qui va avec le premier nom."),
      tab(['Famille du nom', '-enye', 'Exemple'], [
        ['une personne (m-)', 'mwenye', 'mtu mwenye huruma (une personne compatissante)'],
        ['des personnes (wa-)', 'wenye', 'majirani wenye kelele (des voisins bruyants)'],
        ['n- (nyumba, sauti…)', 'yenye', 'nyumba yenye mlango mwekundu (la maison à la porte rouge)'],
        ['ki- (kitu, kiti…)', 'cenye', 'kiti cenye miguu mitatu (une chaise à trois pieds)'],
        ['ma- (maji, maneno…)', 'yenye', 'maneno yenye heshima (des paroles respectueuses)'],
      ]),
      tx("Au Congo, -enye sert aussi à dire « qui » ou « que » devant un verbe. Les textes traduits au Congo en sont remplis : « mutu huyo mwenye alipokea », cet homme qui a reçu ; « mambo yenye tunaweza kufanya », les choses que nous pouvons faire. Jirani mwenye alikuja jana : le voisin qui est venu hier. En Tanzanie, on dirait autrement (jirani aliyekuja jana), mais à Kindu, à Bukavu ou à Lubumbashi, c'est -enye que tu entendras."),
      ex(['Mama Mauwa ni mtu mwenye huruma.', 'Mama Mauwa est une personne compatissante.'], ['Bwana Omari ni jirani mwenye kelele.', 'Monsieur Omari est un voisin bruyant.'], ['Nyumba yetu ni ile yenye mlango mwekundu.', "Notre maison, c'est celle qui a la porte rouge."], ['Mwenye nyumba amefika.', 'Le propriétaire est arrivé.']),
      ast("Retiens surtout mwenye et wenye, pour les personnes : ce sont eux qui servent le plus. Et un compliment que tout le monde aime entendre, à Kindu comme ailleurs : « Wewe ni mtu mwenye neno moja », tu es quelqu'un de parole."),
    ],
  },
  lecons: [
    {
      titre: 'Les nouveaux voisins',
      type: 'vocabulaire',
      mots: [
        verbe('kukaribisha', 'accueillir', { autres: ['souhaiter la bienvenue', 'inviter'], note: "De karibu, bienvenue. Tunawakaribisha : nous vous souhaitons la bienvenue." }),
        verbe('kutembelea', 'rendre visite', { autres: ['visiter'], note: "Nitakutembelea kesho : je passerai te voir demain." }),
        verbe('kugawana', 'partager', { autres: ['se partager'], note: "Partager entre plusieurs : tugawane, partageons." }),
        verbe('kushiriki', 'partager', { autres: ['participer'], note: "Kushiriki na wengine : partager avec les autres." }),
        nom('wema', 'bonté', null, '11 (u-)', { autres: ['gentillesse', 'bienfait'], note: "De -ema, bon. Asante kwa wema wako : merci pour ta gentillesse." }),
        nom('huruma', 'compassion', null, '9/10 (n-)', { autres: ['pitié', 'bonté'] }),
        verbe('kuazima', 'emprunter', { autres: ['prêter un objet'], v: true, note: "Emprunter un objet qu'on rendra : une marmite, un seau. Pour l'argent, on dit plutôt kukopa (unité 30)." }),
      ],
      phrases: [
        p('Tunawakaribisha katika mtaa wetu.', 'Nous vous souhaitons la bienvenue dans notre quartier.'),
        p('Mama Mauwa anatembelea majirani.', 'Maman Mauwa rend visite aux voisins.'),
        p('Tugawane samaki hawa.', 'Partageons ces poissons.'),
        p('Mama anashiriki cakula na majirani.', 'Maman partage la nourriture avec les voisins.'),
        p('Asante kwa wema wako.', 'Merci pour ta gentillesse.'),
        p('Jirani huyu ana huruma.', 'Ce voisin a bon cœur.'),
        p('Ninaomba kuazima sufuria yako.', 'Je voudrais emprunter ta marmite.'),
        p('Nitairudisha kesho.', 'Je la rendrai demain.'),
      ],
    },
    {
      titre: 'Le bruit',
      type: 'vocabulaire',
      mots: [
        verbe('kusumbua', 'déranger', { autres: ['ennuyer', 'tracasser'], note: "Unanisumbua ! : tu me déranges ! Samahani kwa kukusumbua : pardon de te déranger." }),
        verbe('kulalamika', 'se plaindre', { v: true, note: "Majirani wanalalamika : les voisins se plaignent." }),
        verbe('kubishana', 'se disputer', { autres: ['discuter', 'se chamailler'], note: "Se disputer en parlant, chacun voulant avoir raison. Kugombana (unité 29) est plus fort." }),
        nom('mabishano', 'dispute', null, '6 (ma-)', { autres: ['conflit', 'querelle'], note: "Toujours au pluriel." }),
        verbe('kunyamaza', 'se taire', { autres: ['faire silence'], note: "Nyamaza ! : tais-toi !" }),
        nom('takataka', 'ordures', 'takataka', '9/10 (n-)', { autres: ['déchets'], v: true, note: "Tu connais aussi ucafu, la saleté (unité 23)." }),
      ],
      phrases: [
        p('Kelele yako inatusumbua usiku.', 'Ton bruit nous dérange la nuit.'),
        p('Majirani wanalalamika juu ya kelele.', 'Les voisins se plaignent du bruit.'),
        p('Usibishane na mzee!', 'Ne te dispute pas avec un ancien !'),
        p('Mabishano hayasaidii kitu.', 'Les disputes ne servent à rien.'),
        p('Nyamaza kidogo, mtoto analala.', "Tais-toi un peu, l'enfant dort."),
        p('Usitupe takataka hapa!', 'Ne jette pas les ordures ici !'),
        p('Samahani kwa kukusumbua.', 'Pardon de te déranger.'),
        p('Punguza sauti, tafazali.', "Baisse le son, s'il te plaît."),
      ],
    },
    {
      titre: 'Une personne qui a bon cœur',
      type: 'grammaire',
      fiche: 'g-mwenye',
      mots: [
        m('-enye', 'qui a', 'mot-outil', { autres: ['qui possède', 'qui', 'que'], f: ['mwenye', 'wenye', 'yenye', 'cenye', 'lenye', 'vyenye', 'zenye'], note: "S'accorde avec le premier nom : mtu mwenye…, watu wenye…, nyumba yenye… Mwenye nyumba : le propriétaire." }),
        nom('uaminifu', 'honnêteté', null, '11 (u-)', { autres: ['intégrité', 'fidélité'], note: "De -aminifu, digne de confiance (unité 29)." }),
      ],
      phrases: [
        p('Mama Mauwa ni mtu mwenye huruma.', 'Mama Mauwa est une personne compatissante.'),
        p('Bwana Omari ni jirani mwenye kelele.', 'Monsieur Omari est un voisin bruyant.'),
        p('Mwenye nyumba amefika.', 'Le propriétaire est arrivé.'),
        p('Babu Kasongo ni mzee mwenye heshima.', 'Babu Kasongo est un ancien respecté.'),
        p('Tunapenda majirani wenye wema.', 'Nous aimons les voisins gentils.'),
        p('Uaminifu ni muhimu kati ya majirani.', "L'honnêteté compte entre voisins."),
        p('Ni nyumba yenye mlango mwekundu.', "C'est la maison à la porte rouge."),
      ],
      exercices: [
        t('Mama Mauwa ni mtu ___ huruma.', 'Mama Mauwa est une personne compatissante.', ['mwenye', 'wenye', 'yenye'], "Mtu est une personne au singulier : mwenye."),
        c('Comment dit-on « des voisins bruyants » ?', ['majirani wenye kelele', 'majirani mwenye kelele', 'majirani yenye kelele'], "Plusieurs personnes : wenye."),
        t('Nyumba ___ mlango mwekundu ni yetu.', 'La maison à la porte rouge est la nôtre.', ['yenye', 'mwenye', 'wenye'], "Nyumba est de la famille n- : yenye."),
        c('Que veut dire « mwenye nyumba » ?', ['le propriétaire', 'le voisin', "l'invité"], "Celui qui a la maison : le propriétaire."),
        t('Ni kiti ___ miguu mitatu.', "C'est une chaise à trois pieds.", ['cenye', 'yenye', 'mwenye'], "Kiti est de la famille ki- : cenye (kyenye en Tanzanie, écrit c au Congo)."),
        c('« Jirani mwenye alikuja jana » veut dire :', ['le voisin qui est venu hier', 'le voisin viendra demain', 'le voisin a une maison'], "Au Congo, -enye devant un verbe veut dire « qui »."),
        c('Tu veux dire que ton ami tient toujours ses promesses. Que dis-tu ?', ['Wewe ni mtu mwenye neno moja.', 'Wewe ni mtu mwenye kelele.', 'Wewe ni mtu mwenye nyumba.'], "Mwenye neno moja : quelqu'un d'une seule parole."),
        t('Tunapenda watu ___ uaminifu.', 'Nous aimons les gens honnêtes.', ['wenye', 'mwenye', 'yenye'], "Watu, des personnes au pluriel : wenye."),
      ],
    },
    {
      titre: 'Tenir sa parole',
      type: 'dialogue',
      mots: [
        verbe('kutimiza', 'accomplir', { autres: ['tenir (une promesse)', 'réaliser'], note: "Kutimiza ahadi : tenir sa promesse." }),
        nom('neno', 'mot', 'maneno', '5/6 (ji-/ma-)', { autres: ['parole'], note: "Mtu mwenye neno moja : un homme de parole. Maneno mazuri : de belles paroles." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Samedi matin, à Kindu. La semaine dernière, chez Babu Kasongo, Bwana Omari a promis de baisser sa musique après dix heures du soir et de nettoyer le caniveau entre les deux parcelles. Mama Mauwa le trouve, une pelle à la main.",
        personnes: { A: 'Mama Mauwa', B: 'Bwana Omari' },
        repliques: [
          r('A', 'Habari za asubuhi, jirani. Unafanya nini?', 'Bonjour, voisin. Que fais-tu ?'),
          r('B', 'Ninasafisha mfereji, kama niliahidi.', "Je nettoie le caniveau, comme je l'ai promis.", { v: true }),
          r('A', 'Asante sana. Na muziki pia umepungua.', 'Merci beaucoup. Et la musique aussi a baissé.'),
          r('B', 'Ndiyo. Samahani kwa kelele ya zamani.', "Oui. Pardon pour le bruit d'avant."),
          r('A', 'Tumesahau. Umetimiza ahadi yako.', "C'est oublié. Tu as tenu ta promesse."),
          r('B', 'Mimi ni mtu mwenye neno moja, mama.', "Je suis un homme de parole, madame."),
          r('A', 'Kweli. Na hii ni sufuria yako, nilikuazima juzi.', "C'est vrai. Et voici ta marmite, je te l'avais empruntée avant-hier."),
          r('B', 'Ah, asante. Ndani kuna kitu?', "Ah, merci. Il y a quelque chose dedans ?"),
          r('A', 'Ndiyo, samaki kidogo. Tugawane kama majirani.', 'Oui, un peu de poisson. Partageons, entre voisins.'),
          r('B', 'Jirani ni ndugu! Asante kwa wema wako.', 'Le voisin est un frère ! Merci pour ta gentillesse.'),
        ],
      },
      exercices: [
        c('Que fait Bwana Omari samedi matin ?', ['Il nettoie le caniveau', 'Il écoute de la musique', 'Il va au marché'], "« Ninasafisha mfereji, kama niliahidi »."),
        c('Pourquoi Mama Mauwa le remercie-t-elle ?', ['Il a tenu sa promesse', 'Il lui a prêté de l\'argent', "Il lui a apporté du poisson"], "« Umetimiza ahadi yako » : tu as tenu ta promesse."),
        c('Que rend Mama Mauwa à son voisin ?', ['Sa marmite', 'Son seau', 'Sa pelle'], "« Hii ni sufuria yako, nilikuazima juzi »."),
        c('Que trouve Bwana Omari dans la marmite ?', ['Un peu de poisson', 'Du charbon', 'Rien du tout'], "« Ndiyo, samaki kidogo. Tugawane kama majirani »."),
      ],
    },
  ],
};
