// Niveau 4, unité 35 : Bien vivre entre voisins (contrat §13).
// Feuilleton : à Kalamu (Kinshasa), trois familles partagent une parcelle. Mama Mamie et sa fille Carine, 15 ans, s'entendent bien
// avec Papa Ilunga, jusqu'aux nuits où sa radio joue la rumba à plein volume. Carine va lui parler ; il promet, s'excuse et tient parole.
// Mots et tournures relevés dans le corpus de textes traduits : boboto, bolamu, mongongo, elaka, kosenga bolimbisi, moko te.
// Les mots propres à Kinshasa (mozalani au sens de voisin, mokolo ndako, miziki, kofunda, kosilikisa, likambo te) portent aVerifier.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-personne',
    titre: 'Personne, rien, jamais : moko te',
    resume: "Moko te nie tout : moto moko te, personne ; eloko moko te, rien ; esika moko te, nulle part ; ata mokolo moko te, jamais ; lisusu te, ne… plus.",
    blocs: [
      tx("Pour dire « personne », « rien », « jamais », le lingala n'a pas de mot à part : il prend « un seul » et le nie. Moto moko, une seule personne ; moto moko te, pas une seule : personne. Eloko moko te, pas une seule chose : rien. Ata, « même », renforce : ata moto moko te, absolument personne."),
      tab(['Lingala', 'Français', 'Exemple'], [
        ['moto moko te', 'personne', 'Moto moko te ayokaki makelele.'],
        ['eloko moko te', 'rien', 'Nayebi eloko moko te.'],
        ['esika moko te', 'nulle part', 'Nakendeki esika moko te.'],
        ['ata mokolo moko te', 'jamais', 'Nakobosana yango ata mokolo moko te.'],
        ['ata moke te', 'pas du tout', 'Ayokaki ata moke te.'],
        ['lisusu te', 'ne… plus', 'Nakobeta miziki na butu lisusu te.'],
      ]),
      tx("Où se met te ? Quand « personne » est le sujet, moto moko te vient en tête et le verbe suit : « Moto moko te alalaki », personne n'a dormi. Partout ailleurs, te reste à la fin, comme toujours : « Nayebi eloko moko te », je ne sais rien ; « Nakobosana elaka na ngai ata mokolo moko te », je n'oublierai jamais ma promesse."),
      tx("Une seule négation suffit : pas de « ne… pas… rien » comme en français familier. Si tu ajoutes un second te, la phrase devient bizarre."),
      exs(
        ['Moto moko te ayokaki makelele.', "Personne n'a entendu le bruit."],
        ['Nayebi eloko moko te.', 'Je ne sais rien.'],
        ['Nakobeta miziki na butu lisusu te.', 'Je ne mettrai plus de musique la nuit.'],
        ['Sala oyo olakaki.', 'Fais ce que tu as promis.'],
      ),
      ast("Retiens la phrase des Kinois qui rassurent : « Likambo moko te », il n'y a aucun problème. C'est la même règle : likambo moko, une seule affaire ; te, pas même une."),
    ],
  },
];

export const images = {};

export const propres = ['Mamie', 'Ilunga', 'Carine', 'Kalamu', 'Ngaliema'];

export default {
  id: 'u35',
  titre: 'Bien vivre entre voisins',
  objectif: "Parler de ses voisins, partager et s'entraider, se plaindre du bruit sans se fâcher, s'excuser et tenir sa promesse.",
  grammaire: ['g-personne'],
  culture: {
    titre: 'Une parcelle, plusieurs familles',
    texte: "À Kinshasa, beaucoup de parcelles abritent plusieurs ménages : le propriétaire, ou sa famille, dans la maison principale, et des locataires dans les pièces construites autour de la cour. On partage le robinet, les toilettes, la corde à linge et parfois le même mbabula. On se prête du sel, du charbon, une marmite ; on garde les enfants des autres quand la maman va au marché ; et quand un malheur frappe une famille, toute la parcelle s'assoit avec elle.\n\nCette vie commune a ses frictions : le bruit d'une radio la nuit, l'eau qu'on gaspille, le tour de balayage oublié. On évite de crier : on va voir la personne, on lui parle d'abord en tête-à-tête, puis, si rien ne change, on porte l'affaire au propriétaire ou au chef de rue. Quelqu'un qui reconnaît son tort et revient avec un petit geste, du pain pour les enfants, une bouteille, est vite pardonné. Celui qui ne tient jamais sa parole, en revanche, tout le quartier finit par le savoir.",
  },
  lecons: [
    {
      id: 'u35-l1', titre: 'Mes voisins', type: 'vocabulaire',
      nouveaux: [
        L('mozalani', 'mozalani', 'voisin', 'nom', { autresFr: ['voisine', 'prochain'], pluriel: 'bazalani', classe: '1/2 (mo-/ba-)', note: "Dans les livres, le mot veut souvent dire « le prochain », les autres. À Kinshasa, on entend aussi « voisin », du français.", aVerifier: true }),
        L('boboto', 'boboto', 'gentillesse', 'nom', { autresFr: ['bonté', 'douceur'], classe: '14 (bo-)', note: "« Kozala na boboto » : être gentil." }),
        L('bolamu', 'bolamu', 'bienfait', 'nom', { autresFr: ['bonté', 'générosité'], classe: '14 (bo-)', note: "De malamu, bien. « Kosala moto bolamu » : faire du bien à quelqu'un." }),
        L('kokabolela', 'kokabolela', 'partager avec', 'verbe', { autresFr: ['offrir une part à'], ex: ['Akabolelaki biso bilei.', 'Elle a partagé son repas avec nous.'], note: "Kokabola, partager (unité 19), avec la finale -ela, « pour quelqu'un » (unité 16).", aVerifier: true }),
        L('mokolo-ndako', 'mokolo ndako', 'propriétaire', 'nom', { autresFr: ['bailleur'], note: "Mot à mot « le maître de la maison ».", aVerifier: true }),
      ],
      phrases: [
        P('Tata Ilunga azali mozalani na biso.', 'Papa Ilunga est notre voisin.'),
        P('Mama Mamie azali moto ya boboto.', 'Maman Mamie est quelqu’un de gentil.'),
        P('Asalaka bato bolamu.', 'Elle fait du bien aux gens.'),
        P('Akabolelaki biso bilei.', 'Elle a partagé son repas avec nous.'),
        P('Mokolo ndako afandaka na Ngaliema.', 'Le propriétaire habite à Ngaliema.'),
        P('Bazalani basalisanaka.', "Les voisins s'entraident."),
        P('Tofandi lopango moko na bango.', "Nous vivons dans la même parcelle qu'eux."),
        P('Mokolo ndako alingi mbongo ya ndako.', 'Le propriétaire veut le loyer.'),
        P('Boboto na ye esepelisaka biso.', 'Sa gentillesse nous fait plaisir.'),
        P('Kabolela mozalani na yo mai.', "Partage l'eau avec ton voisin."),
      ],
      exercices: [],
    },
    {
      id: 'u35-l2', titre: 'Le bruit et la dispute', type: 'vocabulaire',
      nouveaux: [
        L('miziki', 'miziki', 'musique', 'nom', { note: "Du français. « Kobeta miziki » : mettre de la musique, ou en jouer.", aVerifier: true }),
        L('mongongo', 'mongongo', 'voix', 'nom', { autresFr: ['son', 'volume'], pluriel: 'mingongo', classe: '3/4 (mo-/mi-)', note: "« Kitisa mongongo » : baisse le son." }),
        L('kosilikisa', 'kosilikisa', 'énerver', 'verbe', { autresFr: ['mettre en colère', 'agacer'], note: "De kosilika, se fâcher (unité 20), avec -isa (unité 30).", aVerifier: true }),
        L('kofunda', 'kofunda', 'se plaindre de', 'verbe', { autresFr: ['accuser', 'porter plainte contre'], ex: ['Akofunda ye.', 'Elle va se plaindre de lui.'], aVerifier: true }),
      ],
      phrases: [
        P('Tata Ilunga abetaka miziki makasi.', 'Papa Ilunga met la musique très fort.'),
        P('Makelele ezali kopekisa bana kolala.', 'Le bruit empêche les enfants de dormir.'),
        P('Kitisa mongongo ya miziki, nabondeli yo.', "Baisse le son de la musique, s'il te plaît."),
        P('Makelele oyo esilikisi ngai.', "Ce bruit m'énerve."),
        P('Akofunda ye epai ya mokolo ndako.', 'Elle va se plaindre de lui au propriétaire.'),
        P('Bazalani bazali koswana.', 'Les voisins se disputent.'),
        P('Mongongo na ye ezali makasi.', 'Sa voix est forte.'),
        P('Na butu, tosengeli kofanda nyee.', 'La nuit, il faut rester calme.'),
        P('Miziki ya kitoko, kasi makasi koleka.', 'Belle musique, mais beaucoup trop forte.'),
        P('Kosilikisa bazalani na yo te.', "N'énerve pas tes voisins."),
      ],
      exercices: [],
    },
    {
      id: 'u35-l3', titre: 'Personne n’a dormi', type: 'grammaire', fiche: 'g-personne',
      nouveaux: [
        L('elaka', 'elaka', 'promesse', 'nom', { autresFr: ['rendez-vous'], pluriel: 'bilaka', classe: '7/8 (e-/bi-)' }),
        L('kolaka', 'kolaka', 'promettre', 'verbe', { ex: ['Nalaki yo.', 'Je te le promets.'], aVerifier: true }),
      ],
      phrases: [
        P('Moto moko te ayokaki makelele.', "Personne n'a entendu le bruit."),
        P('Nayebi eloko moko te.', 'Je ne sais rien.'),
        P('Nakobeta miziki na butu lisusu te.', 'Je ne mettrai plus de musique la nuit.'),
        P('Nakobosana elaka na ngai ata mokolo moko te.', "Je n'oublierai jamais ma promesse."),
        P('Alakaki ngai ete akosalisa.', "Il m'a promis qu'il aiderait."),
        P('Sala oyo olakaki.', 'Fais ce que tu as promis.'),
        P('Nakendeki esika moko te.', "Je ne suis allé nulle part."),
        P('Ayokaki ata moke te.', "Il n'a rien entendu du tout."),
      ],
      exercices: [
        C('Comment dit-on « personne » dans une phrase négative ?', ['moto moko te', 'moto moko', 'bato nyonso'], 0, "Moto moko : une personne ; avec te : pas une seule, personne."),
        T('Nayebi ___ moko te.', 'Je ne sais rien.', ['eloko', 'moto', 'esika'], 0, "Eloko moko te : rien. Moto moko te, ce serait personne."),
        C('« Ata mokolo moko te » veut dire :', ['jamais', 'toujours', 'un jour'], 0, "Pas même un seul jour : jamais."),
        T('Nakobeta miziki na butu ___ te.', 'Je ne mettrai plus de musique la nuit.', ['lisusu', 'mingi', 'moke'], 0, "Lisusu te : ne… plus."),
        C('« Esika moko te » veut dire :', ['nulle part', 'partout', 'quelque part'], 0, "Pas un seul endroit : nulle part."),
        T('Sala oyo ___.', 'Fais ce que tu as promis.', ['olakaki', 'olobaki', 'olingaki'], 0, "Kolaka : promettre. Olobaki voudrait dire « ce que tu as dit »."),
        C('Dans « Moto moko te alalaki », où est te ?', ['Juste après moto moko, avant le verbe', 'Tout au début de la phrase', 'Il n’y a pas de te'], 0, "Quand personne est le sujet, moto moko te vient en tête. Ailleurs, te reste à la fin : nayebi eloko moko te."),
      ],
    },
    {
      id: 'u35-l4', titre: 'Du pain pour les enfants', type: 'dialogue',
      nouveaux: [
        L('likambo-te', 'likambo te', "ce n'est rien", 'expression', { autresFr: ['pas de problème', 'ça ne fait rien'], note: "Pour accepter des excuses ou rassurer. On dit aussi « likambo moko te ».", aVerifier: true }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Le lendemain matin, dans la cour de la parcelle à Kalamu. Papa Ilunga traverse la cour avec un sachet de pain chaud et frappe à la porte de Mama Mamie. Carine regarde par la fenêtre.",
        personnes: { A: 'Papa Ilunga', B: 'Mama Mamie' },
        repliques: [
          R('A', 'Mbote, mama Mamie. Nayei kosenga bolimbisi.', 'Bonjour, maman Mamie. Je viens vous demander pardon.'),
          R('B', 'Mpo na miziki ya butu?', 'Pour la musique de la nuit ?'),
          R('A', 'Ee. Carine ayebisi ngai ete bana balalaki te.', "Oui. Carine m'a dit que les enfants n'ont pas dormi."),
          R('B', 'Ezalaki makasi mpenza, tata.', "C'était vraiment fort, papa."),
          R('A', 'Nalaki yo: nakobeta miziki na butu lisusu te.', 'Je vous le promets : je ne mettrai plus de musique la nuit.'),
          R('B', 'Matondi. Likambo te.', "Merci. Ce n'est rien."),
          R('A', 'Mpe pesa bana lipa oyo.', 'Et donnez ce pain aux enfants.'),
          R('B', 'Ozali na boboto mingi!', 'Vous êtes bien gentil !'),
          R('A', 'Bazalani basengeli kosalisana.', "Les voisins doivent s'entraider."),
          R('B', 'Solo. Moto moko te akoki kofanda ye moko.', "C'est vrai. Personne ne peut vivre tout seul."),
        ],
      },
      exercices: [
        C('Pourquoi Papa Ilunga vient-il voir Mama Mamie ?', ['Pour demander pardon', 'Pour réclamer le loyer', 'Pour emprunter du sel'], 0, "« Nayei kosenga bolimbisi »."),
        C('Qui lui a parlé des enfants qui n’ont pas dormi ?', ['Carine', 'Le propriétaire', 'Le chef de rue'], 0, "« Carine ayebisi ngai ete bana balalaki te »."),
        C("Qu'est-ce qu'il promet ?", ['De ne plus mettre de musique la nuit', 'De déménager', 'De payer une amende'], 0, "« Nakobeta miziki na butu lisusu te »."),
        C("Qu'apporte-t-il pour les enfants ?", ['Du pain', 'Des bonbons', 'Un ballon'], 0, "« Pesa bana lipa oyo »."),
      ],
    },
  ],
};
