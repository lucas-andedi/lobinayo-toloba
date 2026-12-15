import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U21, Matadi : la dot et le mariage de Yaya Nzolani, puis le diplôme de Disasi ──
const NSINGI = P('Nsingi', 'ado', 'f', 'pagne', 'brun', 'tresses');
const NSINGI_ECOLE = P('Nsingi', 'ado', 'f', 'uniforme', 'brun', 'tresses');
const DISASI = P('Disasi', 'ado', 'm', 'chemise', 'cacao', 'courts');
const NZOLANI = P('Yaya Nzolani', 'adulte', 'f', 'robe', 'cannelle', 'chignon');
const MFUTILA = P('Tata Mfutila', 'adulte', 'm', 'costume', 'ebene', 'ras');
const BATANTU = P('Tata Batantu', 'adulte', 'm', 'costume', 'noisette', 'gris');
const MBUKU = P('Mbuku', 'ado', 'f', 'uniforme', 'miel', 'nattes');

export const u21 = unite({
  id: 'u21',
  titre: 'Les fêtes',
  objectif: "Parler du mariage et de la dot, de l'anniversaire et de la remise des diplômes ; inviter, remercier, féliciter et souhaiter.",
  grammaire: ['g-complements'],
  culture: {
    titre: 'À Matadi, la dot est une affaire de familles',
    texte:
      "Chez les Kongo, un mariage n'unit pas seulement deux personnes : il lie deux familles, parfois deux clans. Avant la noce, la famille du fiancé reçoit de la famille de la jeune femme une liste : des pagnes, des boissons, une somme d'argent, parfois un costume pour le père. Le jour de la dot, on s'assoit face à face dans le salon, chaque famille avec ses porte-parole, et l'on discute longtemps, avec des proverbes et des plaisanteries, avant que le père dise oui. Comme la famille kongo se compte par les mères, l'oncle maternel de la fiancée y a une parole très écoutée.\n\n" +
      "Viennent ensuite le mariage à la commune et, pour beaucoup, la bénédiction à l'église, puis la fête dans la parcelle, avec la musique jusque tard dans la nuit. Les autres fêtes ont aussi leur rythme : le 1er janvier, les enfants passent de maison en maison en criant « Bonane ! » pour recevoir un bonbon ou une petite pièce ; et en été, toute la ville guette les résultats de l'examen d'État à la radio."
  }
}, [
  // ═══════════ L1 : la dot ═══════════
  lv('u21-l1', 'La dot', 'vocabulaire', [
    m('makwela', 'makwela', 'mariage', 'nom', { autres: ['noces', 'noce'], note: "Vient de kukwela, épouser. Feti ya makwela : la fête du mariage.", av: true }),
    m('dote', 'dote', 'dot', 'nom', { note: "Mot venu du français. La famille du fiancé la remet à celle de la fiancée.", av: true }),
    m('dikanda', 'dikanda', 'clan', 'nom', { autres: ['grande famille', 'lignée'], pl: 'makanda', cl: '5/6 (di-/ma-)', note: "Plus large que dibuta : tous ceux qui descendent d'une même aïeule." }),
    m('nzitu', 'nzitu', 'beau-parent', 'nom', { autres: ['belle-famille', 'beau-père', 'belle-mère'], pl: 'banzitu', cl: '1a/2 (Ø/ba-)', note: "Les parents de ton mari ou de ta femme. On leur doit un grand respect.", av: true }),
    m('kuyamba', 'kuyamba', 'accueillir', 'verbe', { autres: ['recevoir'], note: "Beto ke yamba beno : nous vous accueillons.", av: true }),
    m('mpeta', 'mpeta', 'bague', 'nom', { autres: ['anneau', 'alliance'], pl: 'bampeta', cl: '1a/2 (Ø/ba-)', av: true }),
    m('kusambila', 'kusambila', 'prier', 'verbe', { note: "Kusambila Nzambi : prier Dieu." }),
    m('kukutana', 'kukutana', 'se rencontrer', 'verbe', { autres: ['se réunir', 'se retrouver'], note: "Beto ta kutana na zandu : on se retrouvera au marché.", av: true })
  ], {
    phrases: [
      p('Yaya Nzolani ta kwela na mposo yai.', 'Ma grande sœur Nzolani se marie cette semaine.'),
      p('Dikanda ya bakala me kuma.', 'La famille du fiancé est arrivée.'),
      p('Beto ke yamba banzitu na beto.', 'Nous accueillons notre belle-famille.', { av: true }),
      p('Bo me nata dote.', 'Ils ont apporté la dot.'),
      p('Makwela ta vanda na lumingu.', 'Le mariage aura lieu dimanche.'),
      p('Bakala me pesa yandi mpeta.', 'Le fiancé lui a donné une bague.', { av: true }),
      p('Makanda zole ke kutana bubu.', "Les deux familles se rencontrent aujourd'hui.", { av: true }),
      p('Beto ke sambila Nzambi ntete.', "D'abord, nous prions Dieu."),
      p('Nzitu na mono kele muntu ya mbote.', 'Mon beau-père est quelqu’un de bien.', { av: true }),
      p('Makwela kele kiese ya dibuta mvimba.', 'Un mariage, c’est la joie de toute la famille.')
    ],
    scene: sc('salon', 'midi', 'fleuve',
      [MFUTILA('serre-main', 'droite', null, 'Beto ke yamba beno!'), BATANTU('serre-main', 'gauche', null, 'Beto me nata dote.'), NSINGI('ecoute', 'gauche')],
      ['chaise', 'pagne'],
      "Samedi, une heure de l'après-midi, à Matadi. Dans le salon de Tata Mfutila, on a poussé les fauteuils contre le mur : la famille du fiancé de Yaya Nzolani arrive avec la dot. Nsingi, quinze ans, apporte l'eau fraîche.",
      [
        r('Tata Mfutila', 'Mbote na beno! Beto ke yamba beno na kiese.', 'Bonjour à vous ! Nous vous accueillons avec joie.', { av: true }),
        r('Tata Batantu', 'Matondo, tata. Beto me nata dote.', 'Merci, papa. Nous avons apporté la dot.'),
        r('Tata Mfutila', 'Mbote. Ntete, beto sambila Nzambi.', "Bien. D'abord, prions Dieu.")
      ]),
    situations: [
      si("La famille du fiancé de ta sœur entre dans la parcelle. Ton père te demande de les accueillir.", ['Mbote na beno! Beto ke yamba beno.', 'Beno bikala mbote!', 'Beno kwenda mbote!'], 0, "Kuyamba : accueillir. Les deux autres phrases servent à dire au revoir.", { av: true }),
      si("Ta copine demande quand aura lieu le mariage de ta sœur. C'est dimanche prochain.", ['Makwela ta vanda na lumingu.', 'Makwela vandaka na lumingu.', 'Dote ta vanda na lumingu.'], 0, "Ta vanda : aura lieu, c'est le futur. Vandaka parlerait d'un mariage déjà passé, et la dot n'est pas la noce."),
      si("Avant de commencer la discussion, le grand-père propose que tout le monde prie.", ['Beto sambila Nzambi ntete.', 'Beto dia ntete.', 'Beto lala ntete.'], 0, "Kusambila : prier. Beto + verbe propose de faire ensemble."),
      si("Ton amie admire la main de ta sœur. Tu expliques que le fiancé lui a offert une bague.", ['Bakala me pesa yandi mpeta.', 'Bakala me pesa yandi dote.', 'Yandi me pesa bakala mpeta.'], 0, "Mpeta : la bague. Dans la troisième phrase, c'est ta sœur qui la donnerait.", { av: true })
    ],
    plusLoin: [
      pl('bakala ya makwela', 'le marié', { av: true }),
      pl('nkento ya makwela', 'la mariée', { av: true }),
      pl('mpumpa', 'célibataire', { av: true }),
      pl('matanga', 'le deuil, la veillée de deuil', { av: true }),
      pl('dikanda', 'aussi : la race, la lignée')
    ]
  }),

  // ═══════════ L2 : la fête ═══════════
  lv('u21-l2', 'On danse !', 'vocabulaire', [
    m('feti', 'feti', 'fête', 'nom', { pl: 'bafeti', cl: '1a/2 (Ø/ba-)', note: "Du français. Feti ya makwela : la fête de mariage." }),
    m('kukina', 'kukina', 'danser', 'verbe', { note: "Kwisa kukina ! : viens danser !" }),
    m('miziki', 'miziki', 'musique', 'nom', { note: "Du français, comme en lingala. Tula miziki ! : mets la musique !" }),
    m('ngoma', 'ngoma', 'tambour', 'nom', { autres: ['tam-tam'], pl: 'bangoma', cl: '1a/2 (Ø/ba-)', note: "Kubula ngoma : jouer du tambour (mot à mot « frapper le tambour »). C'est aussi un prénom." }),
    m('nkunga', 'nkunga', 'chanson', 'nom', { autres: ['chant', 'cantique'], pl: 'bankunga', cl: '1a/2 (Ø/ba-)', note: "Kuyimba nkunga : chanter une chanson.", av: true }),
    m('kubula-maboko', 'kubula maboko', 'applaudir', 'expression', { autres: ['taper des mains'], note: "Mot à mot « frapper les mains ».", av: true })
  ], {
    phrases: [
      p('Feti ya makwela kele kitoko mingi.', 'La fête du mariage est très belle.'),
      p('Bantu yonso ke kina.', 'Tout le monde danse.'),
      p('Tula miziki!', 'Mets la musique !'),
      p('Nkaka ke bula ngoma.', 'Grand-père joue du tambour.'),
      p('Bana ke yimba nkunga ya makwela.', 'Les enfants chantent une chanson de mariage.'),
      p('Beno bula maboko!', 'Applaudissez !', { av: true }),
      p('Nge ke zaba kukina?', 'Tu sais danser ?', { av: true }),
      p('Yaya Nzolani ke kina ti bakala na yandi.', 'Yaya Nzolani danse avec son mari.'),
      p('Feti ta mana na mpimpa.', 'La fête finira dans la nuit.'),
      p('Mono me lemba, kansi mono ke kina diaka!', 'Je suis fatigué, mais je danse encore !')
    ],
    scene: sc('parcelle', 'soir', 'fleuve',
      [DISASI('parle', 'droite', null, 'Nsingi, kwisa kukina!'), NSINGI('rit', 'gauche', null, 'Mono ke kwisa!'), NZOLANI('salue', 'gauche', null, 'Beno bula maboko!')],
      ['radio', 'lampe'],
      "Le soir du mariage, la parcelle est éclairée par des ampoules accrochées au manguier. Tous les voisins du quartier sont venus. Nkaka, le grand-père, a sorti son vieux tambour.",
      [
        r('Disasi', 'Nsingi, kwisa kukina! Miziki kele kitoko.', 'Nsingi, viens danser ! La musique est belle.'),
        r('Nsingi', 'Mono ke kwisa! Tala, nkaka ke bula ngoma.', "J'arrive ! Regarde, grand-père joue du tambour."),
        r('Yaya Nzolani', 'Beno bula maboko!', 'Applaudissez !', { av: true })
      ]),
    situations: [
      si("Ton cousin timide reste assis pendant que tout le monde danse. Tu l'invites.", ['Kwisa kukina ti beto!', 'Kwisa kudia ti beto!', 'Vanda malembe!'], 0, "Kukina : danser. Kwisa kudia l'inviterait à manger, et vanda malembe lui dirait de rester tranquille."),
      si("Le chanteur demande à tout le monde d'applaudir les mariés.", ['Beno bula maboko!', 'Beno kina malembe!', 'Beno yimba ve!'], 0, "Kubula maboko : applaudir. Avec beno, l'ordre s'adresse à tout le monde.", { av: true }),
      si("Ta tante te demande si la musique te plaît. Tu l'adores.", ['Ee, miziki kele kitoko mingi!', 'Ve, mono me lemba.', 'Ee, mono me dia.'], 0, "Miziki : la musique. Les deux autres réponses parlent de fatigue et de repas."),
      si("Il est minuit. Ta mère demande quand la fête finira : demain matin.", ['Feti ta mana mbasi na suka.', 'Feti manaka na suka.', 'Feti ta yantika mbasi na suka.'], 0, "Ta mana : finira. Manaka est au passé, et yantika veut dire commencer.")
    ],
    plusLoin: [
      pl('makinu', 'la danse', { av: true }),
      pl('nkunga ya Nzambi', 'un cantique', { av: true }),
      pl('Bonane!', 'Bonne année ! (le 1er janvier)'),
      pl('Noele', 'Noël', { av: true }),
      pl('feti ya kimpwanza', "la fête de l'indépendance, le 30 juin")
    ]
  }),

  // ═══════════ L3 : grammaire, je t'invite ═══════════
  lv('u21-l3', "Je t'invite", 'grammaire', [
    m('kilumbu-ya-kubutuka', 'kilumbu ya kubutuka', 'anniversaire', 'expression', { autres: ['jour de naissance'], note: "Mot à mot « le jour de naître ». Beaucoup disent aussi « anniversaire » en français.", av: true }),
    m('gato', 'gato', 'gâteau', 'nom', { pl: 'bagato', cl: '1a/2 (Ø/ba-)', note: 'Du français.', av: true }),
    m('kutonda', 'kutonda', 'remercier', 'verbe', { note: "Le verbe d'où vient matondo, merci. Mono ke tonda nge : je te remercie.", av: true }),
    m('kuzolela', 'kuzolela', 'souhaiter', 'verbe', { autres: ['vouloir pour quelqu’un'], note: "Kuzola avec -ila : vouloir pour quelqu'un. Mono ke zolela nge kiese : je te souhaite du bonheur.", av: true })
  ], {
    fiche: 'g-complements',
    phrases: [
      p('Mono ke binga nge na feti na mono.', "Je t'invite à ma fête."),
      p('Bo ta pesa yandi lukabu.', 'Ils vont lui offrir un cadeau.'),
      p('Mama ke zola beto mingi.', 'Maman nous aime beaucoup.'),
      p('Mono ke tonda beno yonso.', 'Je vous remercie tous.', { av: true }),
      p('Nge me mona bo?', 'Tu les as vus ?'),
      p('Beto ke zolela nge kiese mingi.', 'Nous te souhaitons beaucoup de bonheur.', { av: true }),
      p('Sumbila yandi gato.', 'Achète-lui un gâteau.', { av: true }),
      p('Feti ya mbote!', 'Bonne fête !', { vf: ['Joyeux anniversaire !'], av: true })
    ],
    exercices: [
      tr('Mono ke binga ___ na feti.', "Je t'invite à la fête.", ['nge', 'beto', 'bo'], 0, "« Te » se dit nge, et il se place après le verbe : mono ke binga nge."),
      ch("Comment dis-tu « ils vont lui offrir un cadeau » ?", ['Bo ta pesa yandi lukabu.', 'Yandi ta pesa bo lukabu.', 'Bo ta pesa lukabu.'], 0, "Celui qui reçoit vient juste après le verbe, puis la chose : pesa yandi lukabu. La deuxième phrase inverse les rôles."),
      tr('Mama ke zola ___ mingi.', 'Maman nous aime beaucoup.', ['beto', 'beno', 'bo'], 0, "Nous : beto, même en complément."),
      ch('Où se place le pronom complément (moi, toi, lui…) ?', ['Juste après le verbe', 'Devant le verbe', 'Tout à la fin, après ve'], 0, "Mono ke zola nge : je t'aime. Le pronom suit le verbe, comme un nom."),
      tr('Sumbila ___ gato.', 'Achète-lui un gâteau.', ['yandi', 'mono', 'yo'], 0, "Lui, elle : yandi. Yo désigne une chose, pas une personne.", { av: true }),
      ch('« Nge me mona bo ? » veut dire…', ['Tu les as vus ?', "Ils t'ont vu ?", 'Tu nous as vus ?'], 0, "Nge est le sujet (devant le verbe), bo le complément (après) : toi, tu les as vus."),
      ch('Pour remercier tous tes invités, tu dis…', ['Mono ke tonda beno yonso.', 'Beno ke tonda mono yonso.', 'Mono ke binga beno yonso.'], 0, "Kutonda : remercier. La deuxième phrase dirait que ce sont eux qui te remercient.", { av: true })
    ],
    scene: sc('cour-ecole', 'midi', 'fleuve',
      [NSINGI_ECOLE('parle', 'droite', null, 'Mono ke binga nge!'), MBUKU('rit', 'gauche', null, 'Matondo!')],
      ['ecole'],
      "Lundi, à la récréation, dans la cour de l'école. Nsingi aura seize ans dimanche ; sa mère lui a permis d'inviter trois amies. Elle commence par Mbuku, sa voisine de banc.",
      [
        r('Nsingi', 'Mbuku, mono ke binga nge na feti na mono.', "Mbuku, je t'invite à ma fête."),
        r('Mbuku', 'Feti ya inki?', 'Quelle fête ?'),
        r('Nsingi', 'Kilumbu ya kubutuka na mono, na lumingu.', "Mon anniversaire, dimanche.", { av: true }),
        r('Mbuku', 'Matondo! Mono ta sumbila nge gato.', "Merci ! Je t'achèterai un gâteau.", { av: true })
      ]),
    situations: [
      si("Tu invites ta voisine, Mama Kintoki, au mariage de ta sœur.", ['Mama, mono ke binga nge na makwela.', 'Mama, nge ke binga mono na makwela.', 'Mama, mono ke yamba nge na makwela.'], 0, "C'est toi qui invites : mono est le sujet, nge le complément. Yamba, c'est accueillir quelqu'un qui arrive."),
      si("Ta fête est finie. Tu remercies tous tes invités.", ['Mono ke tonda beno yonso!', 'Mono ke binga beno yonso!', 'Mono ke yamba beno yonso!'], 0, "Kutonda : remercier. Inviter et accueillir, c'était avant la fête.", { av: true }),
      si("Ton petit frère ne sait pas quoi offrir à maman. Tu lui conseilles de lui acheter un pagne.", ['Sumbila yandi lele.', 'Sumbila mono lele.', 'Tekila yandi lele.'], 0, "Sumbila yandi : achète-lui. Sumbila mono, ce serait pour toi, et tekila, lui vendre !"),
      si("Ton ami fête ses quinze ans aujourd'hui.", ['Feti ya mbote!', 'Mono ke lomba nge pardo.', 'Ngemba na beno yonso!'], 0, "Pour souhaiter une bonne fête. Les autres phrases demandent pardon ou souhaitent la paix.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, le diplôme ═══════════
  lv('u21-l4', 'Le diplôme de Disasi', 'dialogue', [
    m('dipolome', 'dipolome', 'diplôme', 'nom', { pl: 'badipolome', cl: '1a/2 (Ø/ba-)', note: 'Du français.', av: true }),
    m('lukumu', 'lukumu', 'honneur', 'nom', { autres: ['gloire', 'fierté'], note: "Yo kele lukumu sambu na beto : c'est un honneur pour nous.", av: true }),
    m('kusakumuna', 'kusakumuna', 'bénir', 'verbe', { note: "Nzambi sakumuna nge ! : que Dieu te bénisse ! Une formule qu'on entend souvent dans la bouche des parents.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Samedi matin, cour du lycée, à Matadi. Le préfet lit les noms des élèves qui reçoivent leur diplôme. Tata Mfutila est venu en costume.",
      personnes: { A: 'Tata Mfutila', B: 'Disasi' },
      repliques: [
        r('A', 'Disasi! Bo me binga zina na nge!', 'Disasi ! Ils ont appelé ton nom !'),
        r('B', 'Ee, tata! Mono me nunga! Tala dipolome!', "Oui, papa ! J'ai réussi ! Regarde le diplôme !"),
        r('A', 'Mbote kibeni, mwana na mono! Mono ke sepela mingi.', 'Bravo, mon fils ! Je suis très content.'),
        r('B', 'Matondo, tata. Nge sadisaka mono mingi.', "Merci, papa. Tu m'as beaucoup aidé."),
        r('A', 'Yo kele lukumu sambu na dibuta mvimba.', "C'est un honneur pour toute la famille.", { av: true }),
        r('B', 'Mama kele wapi? Mono ke zola kumonisa yandi dipolome.', 'Où est maman ? Je veux lui montrer le diplôme.'),
        r('A', 'Yandi kele kuna, ti Nsingi. Bo ke kina!', 'Elle est là-bas, avec Nsingi. Elles dansent !'),
        r('B', 'Beto kwenda! Mbasi, beto ta sala feti na nzo.', 'Allons-y ! Demain, on fera la fête à la maison.'),
        r('A', 'Ee. Nzambi sakumuna nge, mwana na mono.', 'Oui. Que Dieu te bénisse, mon fils.', { av: true }),
        r('B', 'Matondo mingi, tata!', 'Merci beaucoup, papa !')
      ]
    },
    exercices: [
      ch("Qu'est-ce que Disasi a reçu ?", ['Son diplôme', 'Un vélo', 'Une bague'], 0, "« Mono me nunga! Tala dipolome! »"),
      ch('Que ressent son père ?', ['Il est très content.', 'Il est triste.', 'Il a honte.'], 0, "« Mono ke sepela mingi » : je suis très content."),
      ch('Où est la maman ?', ['Là-bas, elle danse avec Nsingi.', 'À la maison.', 'Au marché.'], 0, "« Yandi kele kuna, ti Nsingi. Bo ke kina! »"),
      ch('Que feront-ils demain ?', ['Une fête à la maison', 'Un voyage à Kinshasa', 'Le ménage de la classe'], 0, "« Mbasi, beto ta sala feti na nzo. »")
    ],
    scene: sc('cour-ecole', 'matin', 'fleuve',
      [MFUTILA('rit', 'droite', null, 'Mbote kibeni!'), DISASI('montre', 'gauche', 'livre', 'Mono me nunga!')],
      ['ecole'],
      "Samedi, dix heures, dans la cour du lycée. Les parents sont assis sous une bâche. Quand le préfet appelle « Disasi Mfutila », son père se lève avant même que le garçon ait atteint l'estrade."),
    situations: [
      si("Ton cousin vient d'obtenir son diplôme. Tu le félicites.", ['Mbote kibeni! Nge me nunga!', 'Mono ke lomba nge pardo.', 'Nge me lemba?'], 0, "Mbote kibeni : bravo. Nge me nunga : tu as réussi."),
      si("Ta grand-mère te bénit avant ton départ. Tu la remercies.", ['Matondo mingi, nkaka!', 'Mbote kibeni, nkaka!', 'Feti ya mbote, nkaka!'], 0, "On remercie avec matondo. Mbote kibeni la féliciterait, et feti ya mbote lui souhaiterait une bonne fête."),
      si("Ton père dit que ta réussite est un honneur. Tu réponds que c'est grâce à son aide.", ['Nge sadisaka mono mingi, tata.', 'Mono sadisaka nge mingi, tata.', 'Nge ta sadisa mono mbasi, tata.'], 0, "Nge (sujet) sadisaka mono (complément) : tu m'as aidé. La deuxième phrase inverse les rôles, la troisième parle de demain.")
    ]
  })
], {
  images: {},
  noms: ['nsingi', 'disasi', 'nzolani', 'mfutila', 'batantu', 'kintoki'],
  fiche: {
    id: 'g-complements',
    titre: "Je t'invite, il nous remercie : le pronom complément",
    resume: "Le pronom complément (moi, toi, lui, nous, vous, eux) a la même forme que le pronom sujet et se place juste après le verbe : mono ke binga nge, je t'invite.",
    blocs: [
      T("Pour inviter, remercier ou féliciter quelqu'un, il faut dire QUI reçoit l'action : je t'invite, il nous remercie. Bonne nouvelle : en kikongo ya leta, le pronom complément est le même mot que le pronom sujet. Ce qui change, c'est sa place. Devant le verbe, il fait l'action ; après le verbe, il la reçoit."),
      TAB(['Français', 'Sujet (devant)', 'Complément (après)', 'Exemple'], [
        ['moi', 'mono', 'mono', 'Yandi ke binga mono. (Il m’invite.)'],
        ['toi', 'nge', 'nge', 'Mono ke binga nge. (Je t’invite.)'],
        ['lui, elle', 'yandi', 'yandi', 'Beto ke tonda yandi. (Nous le remercions.)'],
        ['nous', 'beto', 'beto', 'Mama ke zola beto. (Maman nous aime.)'],
        ['vous', 'beno', 'beno', 'Mono ke tonda beno. (Je vous remercie.)'],
        ['eux, elles', 'bo', 'bo', 'Nge me mona bo ? (Tu les as vus ?)'],
        ['cela (une chose)', 'yo', 'yo', 'Mono me mona yo. (Je l’ai vu.)']
      ]),
      T("Avec un verbe qui donne quelque chose (kupesa, donner ; kusumbila, acheter pour), il y a deux compléments. La personne vient d'abord, la chose ensuite : bo ta pesa yandi lukabu, ils vont lui offrir un cadeau ; sumbila mama gato, achète un gâteau à maman. C'est l'ordre inverse du français « offrir un cadeau à quelqu'un »."),
      T("Pour souhaiter, on prend kuzolela, « vouloir pour quelqu'un » : beto ke zolela nge kiese, nous te souhaitons de la joie. Et pour bénir, la phrase se dit sans ke ni ta, comme un vœu : Nzambi sakumuna nge !, que Dieu te bénisse !"),
      EX(
        ['Mono ke binga nge na feti na mono.', "Je t'invite à ma fête."],
        ['Bo ta pesa yandi lukabu.', 'Ils vont lui offrir un cadeau.'],
        ['Mono ke tonda beno yonso.', 'Je vous remercie tous.', true],
        ['Beto ke zolela nge kiese mingi.', 'Nous te souhaitons beaucoup de bonheur.', true]
      ),
      A("Pour ne pas confondre qui fait quoi, regarde le verbe : ce qui est devant fait, ce qui est derrière reçoit. Mono ke binga nge, je t'invite ; nge ke binga mono, tu m'invites. Mêmes mots, sens inverse.")
    ]
  }
});
