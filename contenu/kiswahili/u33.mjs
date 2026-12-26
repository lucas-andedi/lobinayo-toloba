// Niveau 4, unité 33 : Téléphone et écrans (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// kujibu, kupokea, ujumbe, sauti, pica, kutuma, kupoteza (wakati), televizyo,
// wakati, mara nyingi, tabia. Les mots du téléphone eux-mêmes (betri, kucaji,
// mtandao, intaneti, video, kufuta) n'y paraissent pas : aVerifier.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u33',
  titre: 'Téléphone et écrans',
  objectif: "Appeler, répondre et envoyer un message, parler de la batterie, du réseau et des photos, dire quand une chose s'est passée (wakati…), et parler du temps passé sur l'écran.",
  grammaire: ['g-wakati'],
  nomsPropres: 'kalemie shukuru amina asha mulongo moba lubumbashi tanganyika',
  culture: {
    titre: 'Le kiosque du coin',
    texte: "Dans chaque rue de Kalemie, de Goma ou de Lubumbashi, il y a un petit kiosque peint aux couleurs d'un réseau téléphonique. On y achète du crédit, on y recharge son téléphone pour quelques centaines de francs, on y envoie et retire de l'argent par mobile money. Beaucoup de familles n'ont pas l'électricité tous les jours : alors le téléphone part se recharger chez le voisin qui a un panneau solaire, ou au kiosque.\n\nPour le vocabulaire, le kiswahili du Congo prend volontiers les mots du français et de l'anglais : betri, kucaji (recharger), internete, video. Les vieux mots, eux, ont pris un sens nouveau : kupiga simu, mot à mot « frapper le téléphone », c'est appeler ; ujumbe, le message qu'un messager portait autrefois de village en village, est aujourd'hui le SMS ; et kupiga pica, « frapper une image », prendre une photo.",
  },
  fiche: {
    id: 'g-wakati',
    titre: 'Quand j\'ai appelé… : wakati + verbe',
    resume: "Pour dire « quand », mets wakati devant le verbe, conjugué au temps qu'il faut : wakati nilipiga simu, hukujibu (quand j'ai appelé, tu n'as pas répondu). Kila wakati : tout le temps. Mara nyingi : souvent.",
    blocs: [
      tx("Wakati, c'est le moment, le temps. Placé devant un verbe, il veut dire « quand, au moment où ». Au Congo, on le fait suivre du verbe conjugué normalement, au passé, au présent ou au futur : wakati nilipiga simu (quand j'ai appelé), wakati ninasoma (quand je lis), wakati utafika (quand tu arriveras). Les textes traduits au Congo en sont pleins : « wakati nilikuwa na miaka kumi », quand j'avais dix ans."),
      tab(['Temps', 'Exemple', 'Sens'], [
        ['passé', 'Wakati nilipiga simu, hukujibu.', "Quand j'ai appelé, tu n'as pas répondu."],
        ['présent', 'Wakati ninasoma, sipendi kelele.', "Quand je lis, je n'aime pas le bruit."],
        ['futur', 'Wakati utafika, unipigie simu.', 'Quand tu arriveras, appelle-moi.'],
        ['tout le temps', 'kila wakati', 'Unatumia simu kila wakati.'],
        ['souvent', 'mara nyingi', 'Mara nyingi ninatuma ujumbe.'],
      ]),
      tx("Dans les livres de Tanzanie, tu trouveras plutôt une autre forme, avec -po- glissé dans le verbe : nilipopiga simu, quand j'ai appelé ; utakapofika, quand tu arriveras. C'est le même sens. Si tu la vois, reconnais-la ; pour parler, wakati + verbe te suffit."),
      ex(['Wakati nilipiga simu, hukujibu.', "Quand j'ai appelé, tu n'as pas répondu."], ['Wakati utafika, unipigie simu.', 'Quand tu arriveras, appelle-moi.'], ['Unatumia simu kila wakati.', 'Tu es tout le temps sur ton téléphone.'], ['Mara nyingi ninatuma ujumbe jioni.', "J'envoie souvent des messages le soir."]),
      ast("Wakati sert aussi seul : « Sina wakati », je n'ai pas le temps ; « kupoteza wakati », perdre son temps. Et ne le confonds pas avec saa, l'heure de la montre : « Saa ngapi ? », quelle heure est-il ?"),
    ],
  },
  lecons: [
    {
      titre: 'Allô ?',
      type: 'vocabulaire',
      mots: [
        m('kupiga simu', 'appeler', 'expression', { autres: ['téléphoner'], f: ['nilipiga', 'unipigie', 'nipigie', 'nimpigie', 'tumpigie', 'anipigie', 'nitakupigia', 'ninampigia', 'umenipigia', 'nilikupigia'], note: "Mot à mot « frapper le téléphone ». Appeler quelqu'un : kumpigia mtu simu, nitakupigia simu, je t'appellerai." }),
        verbe('kujibu', 'répondre', { note: "Hajibu : il ne répond pas. Jibu, la réponse (unité 19)." }),
        verbe('kupokea', 'recevoir', { autres: ['accueillir', 'décrocher'], note: "Kupokea simu : décrocher, prendre un appel." }),
        nom('ujumbe', 'message', null, '11 (u-)', { autres: ['SMS'], note: "Kutuma ujumbe : envoyer un message." }),
        nom('sauti', 'voix', 'sauti', '9/10 (n-)', { autres: ['son', 'bruit'], note: "Sauti yako haisikiki : on ne t'entend pas." }),
        nom('betri', 'batterie', 'betri', '9/10 (n-)', { v: true, note: "Betri imeisha : la batterie est à plat." }),
        verbe('kucaji', 'recharger', { v: true, note: "Venu de l'anglais charge. En Tanzanie, on écrit kuchaji." }),
        nom('mtandao', 'réseau', 'mitandao', '3/4 (m-/mi-)', { v: true, note: "Hakuna mtandao : il n'y a pas de réseau." }),
      ],
      phrases: [
        p('Nitakupigia simu jioni.', "Je t'appellerai ce soir."),
        p('Bibi hajibu simu.', 'Grand-mère ne répond pas au téléphone.'),
        p('Pokea simu, ni mama!', "Décroche, c'est maman !"),
        p('Nimepata ujumbe wako.', "J'ai reçu ton message."),
        p('Sauti yako ni ndogo sana.', 'Ta voix est très faible.', { vfr: ["Je t'entends très mal."] }),
        p('Betri yangu ni ndogo.', 'Ma batterie est presque vide.', { v: true }),
        p('Ninaenda kucaji simu.', 'Je vais recharger le téléphone.'),
        p('Hapa hakuna mtandao.', "Ici, il n'y a pas de réseau."),
      ],
    },
    {
      titre: 'Photos et messages',
      type: 'vocabulaire',
      mots: [
        nom('pica', 'photo', 'pica', '9/10 (n-)', { autres: ['image'], note: "Kupiga pica : prendre une photo. En Tanzanie, on écrit picha. Les livres de l'école disent aussi sanamu, l'image." }),
        verbe('kutuma', 'envoyer', { note: "Kutuma ujumbe : envoyer un message. Kutuma feza : envoyer de l'argent." }),
        nom('intaneti', 'internet', null, '9 (n-)', { v: true, note: "Au Congo, on entend aussi internete." }),
        nom('video', 'vidéo', 'video', '9/10 (n-)', { v: true }),
        verbe('kufuta', 'effacer', { autres: ['supprimer', 'essuyer'], v: true }),
        verbe('kupoteza', 'perdre', { autres: ['gaspiller'], note: "Kupoteza wakati : perdre son temps. Kupotea (unité 11), c'est se perdre soi-même." }),
        nom('televizyo', 'télévision', 'televizyo', '9/10 (n-)', { note: "La forme qu'on lit dans les textes du Congo. On dit aussi tele." }),
      ],
      phrases: [
        p('Amina anapiga pica.', 'Amina prend une photo.'),
        p('Nitakutumia pica hii.', "Je t'enverrai cette photo."),
        p('Tumetuma ujumbe kwa shangazi.', 'Nous avons envoyé un message à tata.'),
        p('Intaneti haifanyi kazi leo.', "Internet ne marche pas aujourd'hui."),
        p('Angalia video hii!', 'Regarde cette vidéo !'),
        p('Futa pica hii, tafazali.', "Efface cette photo, s'il te plaît."),
        p('Usipoteze simu yako!', 'Ne perds pas ton téléphone !'),
        p('Babu anaangalia televizyo.', 'Grand-père regarde la télévision.'),
      ],
    },
    {
      titre: 'Quand j\'ai appelé…',
      type: 'grammaire',
      fiche: 'g-wakati',
      mots: [
        nom('wakati', 'moment', 'nyakati', '11 (u-)', { autres: ['temps', 'quand'], note: "Devant un verbe : quand. Kila wakati : tout le temps. Sina wakati : je n'ai pas le temps." }),
        m('mara nyingi', 'souvent', 'expression', { note: "Mot à mot « beaucoup de fois ». Mara (unité 19) : la fois." }),
      ],
      phrases: [
        p('Wakati nilipiga simu, hukujibu.', "Quand j'ai appelé, tu n'as pas répondu."),
        p('Wakati utafika, unipigie simu.', 'Quand tu arriveras, appelle-moi.'),
        p('Unatumia simu kila wakati.', 'Tu es tout le temps sur ton téléphone.'),
        p('Mara nyingi ninatuma ujumbe jioni.', "J'envoie souvent des messages le soir."),
        p('Sina wakati sasa.', "Je n'ai pas le temps maintenant."),
        p('Wakati ninasoma, sipendi kelele.', "Quand je lis, je n'aime pas le bruit."),
        p('Usipoteze wakati wako.', 'Ne perds pas ton temps.'),
      ],
      exercices: [
        t('___ nilipiga simu, hukujibu.', "Quand j'ai appelé, tu n'as pas répondu.", ['Wakati', 'Kwa sababu', 'Ili'], "Wakati devant un verbe : quand, au moment où."),
        c('Comment dit-on « quand tu arriveras, appelle-moi » ?', ['Wakati utafika, unipigie simu.', 'Wakati ulifika, ulinipigia simu.', 'Ili ufike, unipigie simu.'], "Le verbe après wakati se met au temps voulu : u-ta-fika, tu arriveras."),
        t('Unatumia simu kila ___.', 'Tu es tout le temps sur ton téléphone.', ['wakati', 'mara', 'saa'], "Kila wakati : tout le temps, à chaque instant."),
        c('« Mara nyingi » veut dire :', ['souvent', 'plusieurs heures', 'rarement'], "Mot à mot « beaucoup de fois » : souvent."),
        t('Sina ___ sasa.', "Je n'ai pas le temps maintenant.", ['wakati', 'saa', 'mara'], "Le temps qu'on a ou qu'on n'a pas : wakati. Saa, c'est l'heure de la montre."),
        c('Que veut dire « kupoteza wakati » ?', ['perdre son temps', 'perdre sa montre', 'arriver en retard'], "Kupoteza : perdre ; wakati : le temps."),
        t('Wakati ___, sipendi kelele.', "Quand je lis, je n'aime pas le bruit.", ['ninasoma', 'nisome', 'kusoma'], "Après wakati, le verbe est conjugué normalement : ni-na-soma."),
        c('Laquelle de ces phrases dit « quand j\'ai appelé » à la manière de Tanzanie ?', ['nilipopiga simu', 'nitapiga simu', 'ninapiga simu'], "Le -po- glissé dans le verbe dit « quand ». Au Congo, on dit plutôt wakati nilipiga simu."),
      ],
    },
    {
      titre: "Trop d'écran",
      type: 'dialogue',
      mots: [
        nom('tabia', 'habitude', 'tabia', '9/10 (n-)', { autres: ['comportement', 'caractère'], note: "Tabia mbaya : une mauvaise habitude." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Minuit passé, à Kalemie. Toute la maison dort, sauf Shukuru : la lumière bleue de son téléphone éclaire le plafond. Babu Mulongo, qui ne dort pas bien, frappe à la porte de sa chambre.",
        personnes: { A: 'Babu Mulongo', B: 'Shukuru' },
        repliques: [
          r('A', 'Shukuru, bado uko na simu?', 'Shukuru, tu es encore sur ton téléphone ?'),
          r('B', 'Ndiyo, babu. Ninaangalia video tu.', "Oui, grand-père. Je regarde juste des vidéos."),
          r('A', 'Ni saa sita usiku! Kesho una shule.', "Il est minuit ! Demain, tu as école."),
          r('B', 'Najua. Lakini wakati ninalala mapema, siwezi kupata usingizi.', "Je sais. Mais quand je me couche tôt, je n'arrive pas à dormir."),
          r('A', 'Kwa sababu ya simu hiyo. Ni tabia mbaya.', "C'est à cause de ce téléphone. C'est une mauvaise habitude."),
          r('B', 'Lakini marafiki wangu wote wanatuma ujumbe usiku.', "Mais tous mes amis envoient des messages la nuit."),
          r('A', 'Wakati nilikuwa kijana, tulikuwa tunaongea pamoja nje.', 'Quand j\'étais jeune, on parlait ensemble dehors.'),
          r('B', 'Sawa, babu. Nitazima simu saa tatu kila usiku.', "D'accord, grand-père. J'éteindrai le téléphone à neuf heures chaque soir."),
          r('A', 'Vizuri. Na uniacie simu hapa usiku.', 'Bien. Et tu me laisses le téléphone ici la nuit.', { v: true }),
          r('B', 'Eh, babu! Sawa basi. Usiku mwema.', 'Eh, grand-père ! Bon, d\'accord. Bonne nuit.'),
        ],
      },
      exercices: [
        c('Que fait Shukuru à minuit ?', ['Il regarde des vidéos sur son téléphone', 'Il fait ses devoirs', 'Il parle avec son grand-père dehors'], "« Ninaangalia video tu » : je regarde juste des vidéos."),
        c('Pourquoi Shukuru dit-il qu\'il ne se couche pas tôt ?', ["Il n'arrive pas à dormir", "Il n'a pas sommeil le dimanche", 'Il attend son père'], "« Siwezi kupata usingizi » : je n'arrive pas à trouver le sommeil."),
        c('Que faisait le grand-père quand il était jeune ?', ['Il parlait avec ses amis dehors', 'Il écoutait la radio', 'Il travaillait la nuit'], "« Tulikuwa tunaongea pamoja nje »."),
        c('Que promet Shukuru ?', ['D\'éteindre son téléphone à neuf heures', 'De vendre son téléphone', 'De ne plus envoyer de messages'], "« Nitazima simu saa tatu kila usiku »."),
      ],
    },
  ],
};
