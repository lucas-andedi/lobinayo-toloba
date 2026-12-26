// Unité 33, version 2. Le feuilleton : à Kalemie, au bord du lac Tanganyika,
// Shukuru, 15 ans, sa grande sœur Amina, leur mère Mama Asha et le grand-père
// Babu Mulongo. La batterie à plat au kiosque du coin ; les photos d'Amina
// pour la cousine de Lubumbashi ; l'appel manqué de maman ; puis la nuit
// d'écran de Shukuru.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  televizyo: 'television',
};

const shukuru = (pose, regard, bulle, tient = null) => P('Shukuru', 'ado', 'm', 'tshirt', 'brun', 'courts', pose, regard, tient, bulle);
const amina = (pose, regard, bulle, tient = null) => P('Amina', 'ado', 'f', 'robe', 'cacao', 'tresses', pose, regard, tient, bulle);
const asha = (pose, regard, bulle) => P('Mama Asha', 'adulte', 'f', 'pagne', 'ebene', 'foulard', pose, regard, null, bulle);
const mulongo = (pose, regard, bulle) => P('Babu Mulongo', 'aine', 'm', 'chemise', 'ebene', 'gris', pose, regard, null, bulle);

export default [
  // l1 : Allô ?
  {
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        shukuru('parle', 'droite', 'Betri imeisha!', 'telephone'),
        amina('ecoute', 'gauche', null),
      ],
      objets: ['boutique'],
      recit: "Midi, à Kalemie. Shukuru veut appeler leur grand-mère à Moba pour lui souhaiter son anniversaire, mais l'écran de son téléphone s'éteint. Devant le kiosque jaune du coin, sa sœur Amina sort une pièce de cent francs.",
      echange: [
        E('Shukuru', 'Amina, betri imeisha. Siwezi kupiga simu.', "Amina, la batterie est à plat. Je ne peux pas appeler."),
        E('Amina', 'Twende kucaji simu kwa kiosk.', 'Allons recharger le téléphone au kiosque.', { v: true }),
        E('Shukuru', 'Halafu tumpigie bibi simu.', 'Ensuite, appelons grand-mère.'),
      ],
    },
    situations: [
      S("Ton téléphone sonne : c'est ton père. Ta petite sœur le tient et regarde l'écran sans rien faire.", ['Pokea simu, ni baba!', 'Zima simu, ni baba!', 'Tupa simu, ni baba!'], "Kupokea simu : décrocher."),
      S("Ta tante t'appelle du marché, mais tu entends seulement des bruits.", ['Sauti yako haisikiki.', 'Sauti yako ni nzuri sana.', 'Sina sauti leo.'], "Sauti yako haisikiki : on ne t'entend pas."),
      S("Ton ami demande pourquoi tu ne l'as pas appelé du village. Il n'y avait aucune barre de réseau.", ['Hakukuwa na mtandao.', 'Hakukuwa na cakula.', 'Hakukuwa na watu.'], "Mtandao : le réseau."),
      S("Ta cousine te demande si tu as eu son SMS de ce matin. Oui.", ['Ndiyo, nimepata ujumbe wako.', 'Ndiyo, nimepata zawadi yako.', 'Hapana, sina simu.'], "Ujumbe : le message."),
    ],
    phrases: [
      p('Nipigie simu kesho asubuhi.', 'Appelle-moi demain matin.'),
      p('Mama anapokea ujumbe kila siku.', 'Maman reçoit des messages chaque jour.'),
    ],
    plusLoin: [
      L('salio', 'solde, crédit restant'),
      L('simu ya mkononi', 'téléphone portable'),
      L('kupiga tena', 'rappeler'),
      L('nambari ya simu', 'numéro de téléphone'),
      L('caja', 'chargeur', { v: true }),
    ],
  },
  // l2 : Photos et messages
  {
    scene: {
      decor: 'fleuve', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        amina('montre', 'droite', 'Tupige pica!', 'telephone'),
        shukuru('rit', 'gauche', null),
        mulongo('debout', 'gauche', null),
      ],
      objets: ['pirogue', 'soleil'],
      recit: "Le soir, sur la rive du lac, au coucher du soleil. Amina fait poser son frère et son grand-père devant les pirogues des pêcheurs. Elle veut envoyer la photo à leur cousine Mwamini, partie étudier à Lubumbashi.",
      echange: [
        E('Amina', 'Babu, Shukuru, tupige pica hapa!', 'Grand-père, Shukuru, faisons une photo ici !'),
        E('Babu Mulongo', 'Pica hii utaipeleka wapi?', 'Cette photo, tu vas l\'envoyer où ?'),
        E('Amina', 'Nitamtumia binamu kwa intaneti.', "Je vais l'envoyer à notre cousine par internet.", { v: true }),
      ],
    },
    situations: [
      S("Ta mère trouve une photo floue de son visage sur ton téléphone. Elle te demande de la supprimer.", ['Futa pica hii!', 'Tuma pica hii!', 'Piga pica hii!'], "Kufuta : effacer. Kutuma, c'est envoyer : surtout pas !"),
      S("Ton oncle de Kinshasa veut voir le bébé. Tu lui proposes d'envoyer une photo.", ['Nitakutumia pica.', 'Nitakupigia kelele.', 'Nitakupigia simu.'], "Kutuma : envoyer. Nitakutumia : je t'enverrai."),
      S("Ton petit frère a laissé son téléphone sur un banc du marché. Tu le grondes.", ['Usipoteze simu yako!', 'Usicaji simu yako!', 'Usiangalie simu yako!'], "Kupoteza : perdre."),
    ],
    phrases: [
      p('Babu hapendi pica.', "Grand-père n'aime pas les photos."),
      p('Tuma video hii kwa Amina.', 'Envoie cette vidéo à Amina.'),
    ],
    plusLoin: [
      L('kupiga pica', 'prendre une photo'),
      L('sanamu', 'image (le mot des livres de l\'école)'),
      L('mtandao wa kijamii', 'réseau social', { v: true }),
      L('kompyuta', 'ordinateur', { v: true }),
      L('kupakua', 'télécharger (aussi : décharger, unité 25)', { v: true }),
      L('mtandaoni', 'en ligne', { v: true }),
    ],
  },
  // l3 : Quand j'ai appelé…
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        asha('parle', 'droite', 'Wakati nilipiga simu...'),
        shukuru('ecoute', 'gauche', 'Sikusikia, mama!', 'telephone'),
      ],
      objets: ['television'],
      recit: "Mama Asha rentre du marché, fâchée : elle a appelé trois fois pour qu'on vienne l'aider à porter les sacs. Shukuru était devant la télévision, le téléphone en silencieux.",
      echange: [
        E('Mama Asha', 'Wakati nilipiga simu, hukujibu!', "Quand j'ai appelé, tu n'as pas répondu !"),
        E('Shukuru', 'Pole, mama. Sikusikia.', "Pardon, maman. Je n'ai pas entendu."),
        E('Mama Asha', 'Unatumia simu kila wakati, lakini haupokei!', "Tu es tout le temps sur ton téléphone, mais tu ne décroches pas !"),
      ],
    },
    situations: [
      S("Ton ami part pour Moba en bateau. Tu lui demandes de t'appeler à son arrivée.", ['Wakati utafika, unipigie simu.', 'Wakati ulifika, ulinipigia simu.', 'Wakati ninafika, ninakupigia simu.'], "Pour l'avenir : wakati utafika, quand tu arriveras."),
      S("Ta sœur t'invite à jouer, mais tu dois finir tes devoirs avant la nuit.", ['Sina wakati sasa.', 'Sina simu sasa.', 'Sina sauti sasa.'], "Sina wakati : je n'ai pas le temps."),
      S("Ta mère te demande si tu écris souvent à ta cousine. Oui, presque chaque soir.", ['Ndiyo, mara nyingi.', 'Hapana, mara moja tu.', 'Ndiyo, kesho.'], "Mara nyingi : souvent."),
    ],
    phrases: [
      p('Mara nyingi babu anaangalia televizyo.', 'Grand-père regarde souvent la télévision.'),
    ],
  },
  // l4 : Trop d'écran (dialogue)
  {
    scene: {
      decor: 'chambre', moment: 'nuit', paysage: 'collines-lac',
      personnages: [
        mulongo('parle', 'droite', 'Bado uko na simu?'),
        shukuru('allonge', 'gauche', null, 'telephone'),
      ],
      objets: ['lit', 'moustiquaire'],
      recit: "Minuit passé. Toute la maison dort, sauf Shukuru, allongé sous sa moustiquaire, le visage éclairé par l'écran. Babu Mulongo, qui dort mal, pousse la porte de la chambre.",
    },
    situations: [
      S("Ton petit cousin joue sur ta tablette depuis trois heures. Tu lui parles.", ['Unapoteza wakati wako.', 'Unapata wakati wako.', 'Unapika wakati wako.'], "Kupoteza wakati : perdre son temps."),
      S("Ta grand-mère dit que se coucher avec le téléphone, c'est mauvais. Tu reconnais qu'elle a raison.", ['Ni kweli, ni tabia mbaya.', 'Ni kweli, ni tabia nzuri.', 'Hapana, ni bora sana.'], "Tabia mbaya : une mauvaise habitude."),
      S("Ton père te demande de couper ton téléphone avant de dormir. Tu promets.", ['Nitazima simu saa tatu.', 'Nitawasha simu saa tatu.', 'Nitacaji simu usiku wote.'], "Kuzima : éteindre (unité 11). Kuwasha, c'est allumer."),
    ],
  },
];
