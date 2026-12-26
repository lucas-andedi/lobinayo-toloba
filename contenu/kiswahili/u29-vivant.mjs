// Unité 29, version 2. Le feuilleton : à Goma, quartier Birere, Kahindo, 15
// ans, écrit des chansons en secret. Elle se confie à sa meilleure amie
// Masika ; le lendemain, la bande de Kasereka se moque d'elle en classe : le
// secret a fui. Dispute, puis Masika vient demander pardon chez Kahindo, et
// les deux amies tiennent tête ensemble à la bande.
import { P, E, S, L, p } from './h.mjs';

export const images = {};

const kahindo = (pose, regard, bulle, tenue = 'uniforme') => P('Kahindo', 'ado', 'f', tenue, 'brun', 'nattes', pose, regard, null, bulle);
const masika = (pose, regard, bulle, tenue = 'uniforme') => P('Masika', 'ado', 'f', tenue, 'ebene', 'tresses', pose, regard, null, bulle);
const kasereka = (pose, regard, bulle) => P('Kasereka', 'ado', 'm', 'uniforme', 'cacao', 'ras', pose, regard, null, bulle);
const kahambu = (pose, regard, bulle) => P('Mama Kahambu', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, null, bulle);

export default [
  // l1 : Un vrai ami
  {
    scene: {
      decor: 'rue', moment: 'soir', paysage: 'volcan',
      personnages: [
        kahindo('parle', 'droite', 'Nina siri moja.'),
        masika('ecoute', 'gauche', 'Unaweza kuniamini.'),
      ],
      objets: ['cahier'],
      recit: "Cinq heures, au retour de l'école, dans une rue de Birere couverte de poussière noire. Kahindo serre contre elle un vieux cahier. Elle y écrit des chansons depuis deux ans, et personne ne le sait.",
      echange: [
        E('Kahindo', 'Masika, nina siri moja.', "Masika, j'ai un secret."),
        E('Masika', 'Sema. Ninatunza siri, unajua.', 'Dis. Je sais garder un secret, tu le sais.'),
        E('Kahindo', 'Ninaandika nyimbo. Usimwambie mtu!', "J'écris des chansons. Ne le dis à personne !"),
      ],
    },
    situations: [
      S("Ton ami te confie qu'il a peur de redoubler. Tu lui promets de ne rien répéter.", ['Sitamwambia mtu.', 'Nitamwambia mwalimu.', 'Nitawaambia wote.'], "Sitamwambia mtu : je ne le dirai à personne. Les deux autres, c'est exactement le contraire !"),
      S("Ta sœur veut savoir si elle peut compter sur ta camarade Masika. Tu la rassures.", ['Ndiyo, Masika ni mwaminifu.', 'Hapana, Masika anadanganya.', 'Ndiyo, Masika amecoka.'], "Mwaminifu : digne de confiance, fidèle."),
      S("Ton petit frère a caché les clés de papa. Tu le dis à ta mère.", ['Amefica funguo.', 'Amepoteza funguo.', 'Amenunua funguo.'], "Kufica : cacher. Il ne les a ni perdues ni achetées : il les a cachées."),
    ],
    phrases: [
      p('Siri yetu iko salama.', 'Notre secret est bien gardé.'),
      p('Rafiki mwaminifu ni kama ndugu.', 'Un ami fidèle, c\'est comme un frère.'),
    ],
    plusLoin: [
      L('uaminifu', 'fidélité, loyauté'),
      L('mwenzangu', 'mon compagnon, mon camarade'),
      L('rafiki wa karibu', 'ami proche'),
      L('kwa siri', 'en secret'),
      L('kufunua siri', 'révéler un secret', { v: true }),
    ],
  },
  // l2 : La dispute
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'volcan',
      personnages: [
        kasereka('rit', 'droite', null),
        kahindo('parle', 'droite', 'Umeniumiza sana!'),
        masika('ecoute', 'gauche', 'Nimekosea...'),
      ],
      objets: ['tableau-noir', 'cahier'],
      recit: "Le lendemain, avant l'arrivée du professeur. Kasereka chante à tue-tête une chanson du cahier de Kahindo, et toute la classe rit. Kahindo se tourne vers la seule personne qui savait.",
      echange: [
        E('Kahindo', 'Masika, kwa nini umemwambia Kasereka?', "Masika, pourquoi tu l'as dit à Kasereka ?"),
        E('Masika', 'Nimekosea, Kahindo. Ninakuomba msamaha.', "J'ai eu tort, Kahindo. Je te demande pardon."),
        E('Kahindo', 'Umeniumiza sana. Niace!', "Tu m'as fait très mal. Laisse-moi !"),
      ],
    },
    situations: [
      S("Tu as répété le secret d'un ami, et il l'a appris. Tu reconnais ta faute.", ['Nimekosea. Ninakuomba msamaha.', 'Sijakosea. Niace.', 'Umekosea wewe.'], "Nimekosea : j'ai eu tort. Kuomba msamaha : demander pardon."),
      S("Des garçons rient de la nouvelle élève à cause de son accent. Tu les arrêtes.", ['Musimcekelee!', 'Mumcekelee!', 'Mumsaidie kuceka!'], "Musimcekelee : ne vous moquez pas d'elle. Le -si- fait la défense."),
      S("Ton frère jure qu'il n'a pas mangé le pain, mais il a des miettes sur la bouche.", ['Usinidanganye!', 'Usinisaidie!', 'Usinisamehe!'], "Kudanganya : mentir à quelqu'un. Usinidanganye : ne me mens pas."),
      S("Ta mère demande pourquoi tes deux petites sœurs ne se parlent plus.", ['Wamegombana.', 'Wamepatana.', 'Wamelala.'], "Kugombana : se disputer. Kupatana, c'est se réconcilier : pas encore !"),
    ],
    phrases: [
      p('Usigombane na rafiki yako.', 'Ne te dispute pas avec ton ami.'),
      p('Uongo unaumiza moyo.', 'Le mensonge fait mal au cœur.'),
    ],
    plusLoin: [
      L('kinyongo', 'rancune', { v: true }),
      L('kusameheana', 'se pardonner l\'un l\'autre'),
      L('utani', 'plaisanterie, taquinerie'),
      L('tetesi', 'rumeur, ragot', { v: true }),
      L('kosa', 'faute (unité 19) ; makosa : des fautes'),
    ],
  },
  // l3 : Tu peux me faire confiance
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'volcan',
      personnages: [
        masika('parle', 'droite', 'Unaweza kunisamehe?', 'robe'),
        kahindo('ecoute', 'gauche', null, 'tshirt'),
        kahambu('debout', 'gauche', null),
      ],
      objets: ['maison', 'arbre'],
      recit: "Le soir, Masika pousse le portail de la parcelle de Kahindo. Mama Kahambu, la mère de Kahindo, l'accueille comme toujours, puis s'éloigne vers la cuisine pour laisser les deux amies parler.",
      echange: [
        E('Masika', 'Kahindo, unaweza kunisamehe?', 'Kahindo, tu peux me pardonner ?'),
        E('Kahindo', 'Sijui. Siwezi kukuamini sasa.', "Je ne sais pas. Je ne peux pas te faire confiance maintenant."),
        E('Masika', 'Nitatunza siri zako. Nina hakika.', "Je garderai tes secrets. J'en suis sûre."),
      ],
    },
    situations: [
      S("Ton ami te demande de l'aider à porter un sac de ciment, mais tu as le bras blessé.", ['Pole, siwezi kukusaidia leo.', 'Pole, sijui kukusaidia leo.', 'Pole, sitaki kukuona leo.'], "Siwezi : je ne peux pas (aujourd'hui, à cause du bras). Sijui, ce serait « je ne sais pas »."),
      S("Ta camarade hésite à te prêter son cahier. Tu la rassures.", ['Unaweza kuniamini.', 'Huwezi kuniamini.', 'Siwezi kukuamini.'], "Unaweza kuniamini : tu peux me faire confiance."),
      S("Tu n'as pas pu venir à l'anniversaire de ton ami hier. Tu t'excuses.", ['Samahani, sikuweza kuja jana.', 'Samahani, sitaweza kuja kesho.', 'Samahani, ninaweza kuja sasa.'], "Si-ku-weza : je n'ai pas pu. Jana : hier."),
    ],
    phrases: [
      p('Ninaweza kutunza siri.', 'Je sais garder un secret.', { vfr: ['Je peux garder un secret.'] }),
    ],
  },
  // l4 : La bande de Kasereka (dialogue)
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'volcan',
      personnages: [
        kasereka('montre', 'droite', 'Twende ziwani!'),
        kahindo('parle', 'gauche', 'Hapana. Ninakataa.'),
        masika('debout', 'gauche', null),
      ],
      objets: ['ecole'],
      recit: "Mercredi, à la récréation. Quelques garçons de la bande attendent près du portail de l'école, prêts à filer vers le lac. Kasereka vient chercher Kahindo.",
    },
    situations: [
      S("Des copains veulent t'emmener en ville pendant le cours de maths. Tu refuses.", ['Hapana, ninakataa.', 'Ndiyo, twende.', 'Sawa, ninakuja.'], "Ninakataa : je refuse."),
      S("Un grand de la bande te pousse à fumer et ne te lâche pas. Tu lui demandes d'arrêter.", ['Usinilazimishe!', 'Usinisahau!', 'Usinisubiri!'], "Kulazimisha : forcer. Usinilazimishe : ne me force pas."),
      S("Ton amie a refusé avec toi de suivre la bande. Tu la remercies.", ['Asante, wewe ni rafiki wa kweli.', 'Asante, wewe ni mwizi.', 'Asante, wewe ni mgeni.'], "Rafiki wa kweli : un vrai ami."),
    ],
  },
];
