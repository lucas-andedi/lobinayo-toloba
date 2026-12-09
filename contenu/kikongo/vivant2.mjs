// Version 2 du cours (contrat §7, SCENES.md) : unités 6 à 10.
// Même forme que vivant1.mjs.
import { p, r, pe, sc, si, pl } from './aides.mjs';

const P = (nom, age, genre, tenue, peau, coiffure) => (pose, regard, tient = null, bulle = null) =>
  pe(nom, age, genre, tenue, peau, coiffure, pose, regard, tient, bulle);

// ── U06, Bandundu-ville : Ntoni, le cousin du village, chez Lukau ──
const LUKAU = P('Lukau', 'ado', 'm', 'tshirt', 'cacao', 'courts');
const NTONI = P('Ntoni', 'ado', 'm', 'chemise', 'noisette', 'ras');
const NGOMA = P('Papa Ngoma', 'adulte', 'm', 'chemise', 'ebene', 'ras');

// ── U07, Mbanza-Ngungu : Malanda tombe malade ──
const MALANDA = P('Malanda', 'ado', 'm', 'tshirt', 'brun', 'ras');
const MAMAN7 = P('Maman', 'adulte', 'f', 'pagne', 'cacao', 'foulard');
const INFIRMIERE = P("L'infirmière", 'adulte', 'f', 'blouse', 'miel', 'chignon');
const DOCTEUR = P('Le docteur', 'adulte', 'm', 'blouse', 'ebene', 'ras');

// ── U08, de Boma à Matadi : le voyage de Ndombasi ──
const NDOMBASI = P('Ndombasi', 'ado', 'm', 'chemise', 'noisette', 'courts');
const CHAUFFEUR = P('Le chauffeur', 'adulte', 'm', 'chemise', 'ebene', 'casquette');
const LUTETE8 = P('Lutete', 'ado', 'm', 'tshirt', 'cacao', 'casquette');
const BAZOLA = P('Mama Bazola', 'adulte', 'f', 'pagne', 'brun', 'foulard');

// ── U09, Boma : le dimanche de Mbemba ──
const MBEMBA = P('Mbemba', 'ado', 'm', 'chemise', 'cannelle', 'courts');
const MBEMBA_SPORT = P('Mbemba', 'ado', 'm', 'sport', 'cannelle', 'courts');
const NKEMBO = P('Nkembo', 'adulte', 'm', 'chemise', 'cacao', 'ras');
const NZINGA9 = P('Mama Nzinga', 'aine', 'f', 'boubou', 'noisette', 'foulard');
const MPEMBA9 = P('Mpemba', 'ado', 'm', 'sport', 'ebene', 'ras');
const MABIALA = P('Nkaka Mabiala', 'aine', 'f', 'pagne', 'brun', 'gris');

// ── U10, Kikwit : Zola veut devenir médecin ──
const ZOLA = P('Zola', 'ado', 'f', 'uniforme', 'cacao', 'tresses');
const ZOLA_CHAMP = P('Zola', 'ado', 'f', 'tshirt', 'cacao', 'tresses');
const MUKOKO = P('Tata Mukoko', 'adulte', 'm', 'chemise', 'brun', 'ras');
const KIALA10 = P('Kiala', 'ado', 'm', 'uniforme', 'ebene', 'courts');
const MAMAN10 = P('Maman', 'adulte', 'f', 'pagne', 'ebene', 'foulard');

export const vivant2 = {
  // ═══════════════════════ U06 LA MAISON ET LA JOURNÉE ═══════════════════════
  'u06-l1': {
    scene: sc('parcelle', 'midi', 'savane',
      [NTONI('debout', 'droite', null, 'Nzo na beno kele nene!'), LUKAU('montre', 'gauche', null, 'Mama kele na kikuku.')],
      ['chaise', 'seau', 'balai'],
      "Samedi, à Bandundu-ville. Ntoni, le cousin de Lukau, arrive du village avec son sac : il va vivre chez eux pendant ses études. Lukau lui fait faire le tour de la maison.",
      [
        r('Ntoni', 'Nzo na beno kele nene!', 'Votre maison est grande !'),
        r('Lukau', 'Ee, kansi lupangu kele fioti.', 'Oui, mais la parcelle est petite.'),
        r('Ntoni', 'Mama kele wapi?', 'Où est maman ?'),
        r('Lukau', 'Mama kele na kikuku.', 'Maman est à la cuisine.')
      ]),
    phrases: [
      p('Nzo na beno kele wapi?', 'Où est votre maison ?'),
      p('Mama ke lamba na tiya.', 'Maman cuisine sur le feu.')
    ],
    situations: [
      si("Ta mère cherche le grand-père. Il est assis dehors, dans la cour.", ['Nkaka kele na lupangu.', 'Nkaka kele na kikuku.', 'Nkaka kele na mbeto.'], 0, "Lupangu : la parcelle, la cour. Kikuku, c'est la cuisine ; mbeto, le lit."),
      si("Tu entres pour la première fois chez ton oncle et tu admires sa maison.", ['Nzo na nge kele kitoko!', 'Nzo na nge kele fioti!', 'Nzo na nge kele wapi?'], 0, "Kitoko : beau. Dire à quelqu'un que sa maison est petite (fioti) ne lui fera pas plaisir !"),
      si("Ta petite sœur cherche maman. Elle est en train de faire le feu dans la cuisine.", ['Mama kele na kikuku.', 'Mama kele na mbeto.', 'Tiya kele na kikuku.'], 0, "On te demande où est maman : mama kele na kikuku. La troisième phrase parle du feu, pas de maman.")
    ],
    plusLoin: [
      pl('makala', 'le charbon de bois, la braise'),
      pl('nkuni', 'le bois de chauffage'),
      pl('nsinga', 'la corde, la ficelle'),
      pl('sanduku', 'une caisse, une malle')
    ]
  },
  'u06-l2': {
    scene: sc('parcelle', 'soir', 'savane',
      [LUKAU('assis', 'droite', null, 'Ee, na suka.'), NTONI('assis', 'gauche', null, 'Mpi na nkokila?')],
      ['lampe', 'chaise'],
      "Le soir, les deux garçons sont assis dans la cour, la lampe posée par terre. Ntoni veut savoir comment se passe une journée dans la maison de son oncle.",
      [
        r('Ntoni', 'Beno ke telama na suka?', 'Vous vous levez de bonne heure ?'),
        r('Lukau', 'Ee, na suka. Mayala ke komba lupangu, mono ke yobila.', 'Oui, le matin. Mayala balaie la parcelle, moi je me lave.'),
        r('Ntoni', 'Mpi na nkokila?', 'Et le soir ?'),
        r('Lukau', 'Na nkokila beto ke dia, na mpimpa beto ke lala.', 'Le soir on mange, et la nuit on dort.')
      ]),
    phrases: [
      p('Mama ke komba lupangu na suka.', 'Maman balaie la parcelle le matin.'),
      p('Bana ke yobila na nkokila.', 'Les enfants se lavent le soir.'),
      p('Telama, mwana na mono!', 'Lève-toi, mon enfant !')
    ],
    situations: [
      si("Il est six heures du matin, ton petit frère dort encore et l'école commence bientôt.", ['Telama, mpangi!', 'Lala, mpangi!', 'Kwenda mbote, mpangi!'], 0, "Telama : lève-toi. Lala, ce serait lui dire de dormir !"),
      si("Ta mère demande ce que fait ta sœur dans la cour avec le balai.", ['Yandi ke komba lupangu.', 'Yandi ke yobila na lupangu.', 'Yandi ke lala na lupangu.'], 0, "Kukomba : balayer."),
      si("Ton ami veut passer à l'heure du repas. Chez toi, on mange le soir.", ['Beto ke dia na nkokila.', 'Beto ke dia na suka.', 'Beto ke lala na nkokila.'], 0, "Nkokila : le soir. Suka, c'est le matin.")
    ],
    plusLoin: [
      pl('kupedisa', 'allumer (le feu, la lampe)', { av: true }),
      pl('kuzima', 'éteindre'),
      pl('kusukula', 'laver, rincer'),
      pl('kupangusa', 'essuyer'),
      pl('kusanula', 'peigner', { av: true }),
      pl('kulota', 'rêver', { av: true })
    ]
  },
  'u06-l3': {
    scene: sc('chambre', 'nuit', 'savane',
      [NTONI('assis', 'droite', null, 'Lukau, nge ke lala ve?'), LUKAU('allonge', 'gauche', null, 'Mono ke wa nzala.')],
      ['lit', 'moustiquaire', 'lampe'],
      "Il est tard. Dans la chambre des garçons, la lampe est éteinte depuis longtemps, mais Lukau se retourne sans arrêt sous la moustiquaire. Demain, il aura du mal à se lever.",
      [
        r('Ntoni', 'Lukau, nge ke lala ve?', 'Lukau, tu ne dors pas ?'),
        r('Lukau', 'Ve, mono ke lala ve. Mono ke wa nzala.', "Non, je ne dors pas. J'ai faim."),
        r('Ntoni', 'Kima mosi ve na kikuku. Lala!', "Il n'y a rien à la cuisine. Dors !", { av: true })
      ]),
    phrases: [
      p('Ntangu kele makasi.', 'Le soleil tape fort.', { vf: ['Il fait très chaud.'] }),
      p('Mono ke wa nzala ve.', "Je n'ai pas faim.")
    ],
    situations: [
      si("Ton père demande si tu as faim. Tu as déjà mangé chez la voisine.", ['Ve, tata, mono ke wa nzala ve.', 'Ee, tata, mono ke wa nzala.', 'Mono ke dia mbisi ve.'], 0, "Ve pour répondre non, puis la phrase normale avec ve à la fin."),
      si("Ta mère demande ce que fait ton frère dans sa chambre. Il ne fait rien du tout.", ['Yandi ke sala kima mosi ve.', 'Yandi ke sala mingi.', 'Yandi ke lala ve.'], 0, "Kima mosi ve : pas une seule chose, rien."),
      si("À midi, ton petit frère veut sortir jouer en plein soleil. Tu le préviens.", ['Ntangu kele makasi!', 'Bantu yonso ke lala!', 'Kwenda mbote!'], 0, "Ntangu kele makasi : le soleil tape fort."),
      si("Ton cousin s'endort sur une chaise du salon. Tu lui dis de ne pas dormir là.", ['Lala ve na kiti!', 'Lala na kiti!', 'Mono ke lala ve.'], 0, "Pour défendre quelque chose : le verbe seul, puis ve.")
    ]
  },
  'u06-l4': {
    scene: sc('chambre', 'matin', 'savane',
      [LUKAU('allonge', 'droite', null, 'Tata, mono me lala mbote ve…'), NGOMA('montre', 'gauche', null, 'Lukau, telama!')],
      ['lit', 'moustiquaire'],
      "Six heures, un jour d'école. Papa Ngoma ouvre la porte de la chambre : Lukau est encore roulé dans son drap, et dans la cour on entend déjà le balai de Mayala."),
    situations: [
      si("Tu es en retard pour l'école et ta sœur traîne encore. Tu la presses.", ['Sala nswalu!', 'Kwenda malembe!', 'Lala mbote!'], 0, "Nswalu : vite. Malembe dit le contraire : doucement."),
      si("Après le repas, ta mère te demande de faire la vaisselle. Tu lui réponds que tu y vas.", ['Ee, mama, mono ke yobisa malonga.', 'Ee, mama, mono ke yobila.', 'Ve, mama, mono ke lala.'], 0, "Kuyobisa malonga : laver les assiettes. Kuyobila, c'est se laver soi-même."),
      si("Il fait nuit et ton petit frère a peur dans la chambre. Il veut de la lumière.", ['Mwinda kele wapi?', 'Shambre kele wapi?', 'Nzo-nkanda kele wapi?'], 0, "Mwinda : la lampe, la lumière.")
    ]
  },

  // ═══════════════════════ U07 LE CORPS ET LA SANTÉ ═══════════════════════
  'u07-l1': {
    scene: sc('parcelle', 'matin', 'savane',
      [MAMAN7('porte', 'droite', 'bebe', 'Yai kele mbombo.'), MALANDA('montre', 'gauche', null, 'Mama, yai kele inki?')],
      ['seau', 'savon'],
      "Dimanche matin à Mbanza-Ngungu. Maman porte la petite Vuvu au dos. Malanda, le grand frère, joue avec elle : il touche son nez, sa bouche, ses yeux, et Maman nomme chaque chose.",
      [
        r('Malanda', 'Mama, yai kele inki?', "Maman, ça, c'est quoi ?"),
        r('Maman', 'Yai kele mbombo. Yai kele munoko.', "Ça, c'est le nez. Ça, c'est la bouche."),
        r('Malanda', 'Mpi meso na yandi kele kitoko!', 'Et elle a de beaux yeux !')
      ]),
    phrases: [
      p('Meso na nge kele kitoko.', 'Tu as de beaux yeux.'),
      p('Ntu na mono kele nene.', "J'ai une grosse tête.", { vf: ['Ma tête est grosse.'] }),
      p('Dikutu na mono kele mbote ve.', "Mon oreille ne va pas bien.", { vf: ["J'ai un problème à l'oreille."] })
    ],
    situations: [
      si("Le petit voisin te montre son nez et demande comment on le dit en kikongo.", ['Yai kele mbombo.', 'Yai kele munoko.', 'Yai kele dikutu.'], 0, "Mbombo : le nez. Munoko, c'est la bouche ; dikutu, l'oreille."),
      si("Ton ami a une poussière dans l'œil. Il te dit que son œil ne va pas.", ['Disu na mono kele mbote ve.', 'Dikutu na mono kele mbote ve.', 'Munoko na mono kele mbote ve.'], 0, "Disu : l'œil. Dikutu, c'est l'oreille."),
      si("Ta tante admire le nouveau-né et ses grands yeux.", ['Meso na yandi kele nene!', 'Meno na yandi kele nene!', 'Makutu na yandi kele nene!'], 0, "Meso : les yeux. Meno, ce sont les dents : les deux mots se ressemblent, fais attention !")
    ],
    plusLoin: [
      pl('nsuki', 'les cheveux'),
      pl('kingu', 'le cou', { av: true }),
      pl('ditama', 'la joue'),
      pl('mandefu', 'la barbe'),
      pl('ngongolo', 'la gorge', { av: true }),
      pl('musapi', 'le doigt')
    ]
  },
  'u07-l2': {
    scene: sc('chambre', 'nuit', 'savane',
      [MALANDA('allonge', 'droite', null, 'Mono ke wa mpasi na divumu.'), MAMAN7('assis', 'gauche', 'lampe', 'Nge ke bela?')],
      ['lit', 'moustiquaire'],
      "Onze heures du soir. Malanda n'arrive pas à dormir : il se tient le ventre. Sa mère allume la lampe et s'assoit au bord du lit.",
      [
        r('Malanda', 'Mama, mono ke wa mpasi na divumu.', "Maman, j'ai mal au ventre.", { av: true }),
        r('Maman', 'Nge ke bela? Na suka, kwenda na lupitalu.', 'Tu es malade ? Demain matin, va au centre de santé.', { av: true }),
        r('Malanda', 'Ee, mama.', 'Oui, maman.')
      ]),
    phrases: [
      p('Kwenda na lupitalu!', "Va à l'hôpital !", { vf: ['Va au centre de santé !'] }),
      p('Mono ke wa mpasi na diboko.', "J'ai mal au bras.", { av: true }),
      p('Mama kele na maladi ve.', "Maman n'est pas malade.")
    ],
    situations: [
      si("Tu es tombé de vélo et ta jambe te fait mal. Ta mère demande ce qui ne va pas.", ['Mono ke wa mpasi na dikulu.', 'Mono ke wa mpasi na diboko.', 'Mono ke wa nzala.'], 0, "Dikulu : la jambe. Diboko, c'est le bras.", { av: true }),
      si("Ta petite sœur a de la fièvre depuis hier. Ta mère dit qu'il faut voir le médecin.", ['Kwenda na lupitalu!', 'Kwenda na zandu!', 'Kwenda na nzo-nkanda!'], 0, "Lupitalu : l'hôpital, le centre de santé. C'est là qu'on trouve le munganga."),
      si("Le voisin demande des nouvelles de ton père, malade depuis trois jours.", ['Yandi kele na maladi.', 'Yandi kele mbote mingi.', 'Yandi kele munganga.'], 0, "Kele na maladi : « être avec une maladie », être malade.")
    ],
    plusLoin: [
      pl('kukosola', 'tousser', { av: true }),
      pl('mputa', 'une blessure, une plaie'),
      pl('kuvimba', 'enfler, gonfler'),
      pl('pulupulu', 'la diarrhée'),
      pl('kulemba', 'se fatiguer, être fatigué'),
      pl('dokotolo', 'le docteur')
    ]
  },
  'u07-l3': {
    scene: sc('centre-de-sante', 'matin', 'savane',
      [MALANDA('assis', 'droite', null, 'Ve, mono me dia ve.'), INFIRMIERE('parle', 'gauche', 'cahier', 'Nge me nwa nkisi?')],
      [],
      "Sept heures du matin, au centre de santé de Mbanza-Ngungu. Malanda est venu seul. Sur le banc d'attente, une infirmière passe de malade en malade, un cahier à la main.",
      [
        r("L'infirmière", 'Nge me dia na suka?', 'Tu as mangé ce matin ?'),
        r('Malanda', 'Ve, mono me dia ve.', "Non, je n'ai pas mangé."),
        r("L'infirmière", 'Nge me nwa nkisi?', 'Tu as pris un médicament ?'),
        r('Malanda', 'Ve, mama.', 'Non, madame.')
      ]),
    phrases: [
      p('Mwana me dila mingi.', "L'enfant a beaucoup pleuré."),
      p('Nge me beluka?', 'Tu es guéri ?', { vf: ['Tu vas mieux ?'] })
    ],
    situations: [
      si("Ta grand-mère t'appelle à table, mais tu sors de chez ta tante où tu as déjà mangé.", ['Mono me dia, nkaka.', 'Mono ke wa nzala, nkaka.', 'Mono ke dia, nkaka.'], 0, "Me dia : j'ai mangé, c'est fait."),
      si("Ton ami a eu le paludisme la semaine dernière. Il revient en classe. Tu lui demandes si c'est fini.", ['Nge me beluka?', 'Nge me bela?', 'Nge ke wa madidi?'], 0, "Me beluka : être guéri. Me bela, ce serait demander s'il vient de tomber malade."),
      si("Le petit voisin a les yeux rouges et les joues mouillées. Tu expliques à ta mère.", ['Yandi me dila.', 'Yandi me beluka.', 'Yandi me dia.'], 0, "Me dila : il a pleuré."),
      si("Il pleut, les fenêtres du bus sont ouvertes et tu grelottes.", ['Mono ke wa madidi.', 'Mono ke wa nzala.', 'Mono me beluka.'], 0, "Kuwa madidi : avoir froid.")
    ]
  },
  'u07-l4': {
    scene: sc('centre-de-sante', 'matin', 'savane',
      [DOCTEUR('parle', 'droite', null, 'Nge ke wa mpasi wapi?'), MALANDA('assis', 'gauche', null, 'Mono ke wa mpasi na divumu.')],
      ['table', 'chaise'],
      "Le docteur fait entrer Malanda dans la petite salle de consultation. Il pose son stylo, écoute, et pose ses questions une à une."),
    situations: [
      si("Le médecin a dit : le matin, à midi et le soir. Ta mère te demande combien de fois par jour.", ['Mbala tatu.', 'Mbala zole.', 'Mbala mosi.'], 0, "Matin, midi, soir : trois fois, mbala tatu."),
      si("Le médecin veut savoir où tu as mal. Tu as mal à la tête.", ['Mono ke wa mpasi na ntu.', 'Mono ke wa mpasi na divumu.', 'Mono ke wa nzala.'], 0, "Ntu : la tête. Divumu, c'est le ventre.", { av: true }),
      si("Tu t'es coupé en épluchant le manioc, ta main saigne. Tu appelles ta mère.", ['Mama, mono ke wa mpasi na diboko.', 'Mama, mono ke wa madidi.', 'Mama, mono me beluka.'], 0, "Diboko, c'est le bras et aussi la main.", { av: true })
    ]
  },

  // ═══════════════════════ U08 EN VILLE ═══════════════════════
  'u08-l1': {
    scene: sc('arret-bus', 'matin', 'fleuve',
      [NDOMBASI('parle', 'droite', null, 'Bisi yai ke kwenda na Matadi?'), CHAUFFEUR('montre', 'gauche', null, 'Ee, mata nswalu!')],
      ['taxi-bus', 'route'],
      "Six heures du matin, au bord de la route, à Boma. Ndombasi a son sac et l'adresse de sa tante dans la poche : c'est la première fois qu'il va seul à Matadi. Le chauffeur crie sa destination.",
      [
        r('Le chauffeur', 'Matadi! Matadi! Beno kwisa!', 'Matadi ! Matadi ! Venez !'),
        r('Ndombasi', 'Shofere, bisi yai ke kwenda na Matadi?', 'Chauffeur, ce bus va à Matadi ?'),
        r('Le chauffeur', 'Ee, mata nswalu!', 'Oui, monte vite !')
      ]),
    phrases: [
      p('Kwisa nswalu!', 'Viens vite !'),
      p('Beto ke kwenda na bisi.', 'Nous y allons en bus.', { av: true }),
      p('Mono ke vutuka na nkokila.', 'Je rentre le soir.')
    ],
    situations: [
      si("Ton ami est de l'autre côté de la rue et tu veux qu'il te rejoigne.", ['Kwisa, mpangi!', 'Kwenda, mpangi!', 'Mata, mpangi!'], 0, "Kwisa : viens. Kwenda, c'est va, pars."),
      si("Le taxi-bus roule beaucoup trop vite sur la route de Matadi. Tu as peur.", ['Shofere, kwenda malembe!', 'Shofere, kwenda nswalu!', 'Shofere, mata!'], 0, "Malembe : doucement. Nswalu voudrait dire « plus vite » !"),
      si("Tu es chez ta tante et ta mère t'appelle : quand rentres-tu ? Tu rentres ce soir.", ['Mono ke vutuka na nkokila.', 'Mono ke kwisa na suka.', 'Mono ke mata na bisi.'], 0, "Kuvutuka : rentrer. Na nkokila : le soir.")
    ],
    plusLoin: [
      pl('masini', 'le train'),
      pl('bwatu', 'la pirogue, le bateau'),
      pl('kutambula', 'marcher'),
      pl('balabala', 'la rue, l’avenue', { av: true }),
      pl('mpepo', "l'avion (le mot veut d'abord dire « le vent »)", { av: true })
    ]
  },
  'u08-l2': {
    scene: sc('arret-bus', 'midi', 'fleuve',
      [NDOMBASI('parle', 'droite', null, 'Mono ke lumuka na ntwala!'), CHAUFFEUR('assis', 'gauche', null, 'Lumuka malembe, mwana.')],
      ['taxi-bus'],
      "Midi. Après des heures de route, le bus entre dans Matadi, et la ville se met à monter et à descendre de partout. Ndombasi voit le fleuve tout en bas, et une petite place où les bus s'arrêtent.",
      [
        r('Ndombasi', 'Shofere, mono ke lumuka na ntwala!', 'Chauffeur, je descends là devant !', { av: true }),
        r('Le chauffeur', 'Lumuka malembe, mwana.', 'Descends doucement, mon garçon.'),
        r('Ndombasi', 'Lupitalu kele pene-pene?', "L'hôpital est tout près ?"),
        r('Le chauffeur', 'Ve, yo kele ntama fioti.', "Non, c'est un peu loin.", { av: true })
      ]),
    phrases: [
      p('Nzo na mono kele pene-pene ya zandu.', 'Ma maison est près du marché.'),
      p('Kikwit kele ntama.', 'Kikwit est loin.')
    ],
    situations: [
      si("Le bus passe devant le marché, là où tu dois descendre.", ['Shofere, mono ke lumuka!', 'Shofere, mono ke mata!', 'Shofere, kwenda nswalu!'], 0, "Kulumuka : descendre. Kumata, c'est monter."),
      si("Un passant te demande si la boutique de crédit est loin. Elle est juste à côté.", ['Yo kele pene-pene.', 'Yo kele ntama mingi.', 'Mono ke zaba ve.'], 0, "Pene-pene : tout près. Ntama, c'est loin."),
      si("Une dame cherche le marché. Il est à droite.", ['Zandu kele na diboko ya kitata.', 'Zandu kele na diboko ya kimama.', 'Zandu kele na nima.'], 0, "Kitata, le côté du père : la droite. Kimama, la gauche.")
    ],
    plusLoin: [
      pl('dibanga', 'une pierre (Matadi, ce sont les pierres)'),
      pl('kulanda', 'suivre'),
      pl('kuzunga', 'tourner autour, entourer'),
      pl('kubwa', 'tomber')
    ]
  },
  'u08-l3': {
    scene: sc('rue', 'midi', 'fleuve',
      [NDOMBASI('parle', 'droite', null, 'Mono ke sosa lupitalu.'), LUTETE8('montre', 'gauche', 'telephone', 'Lomba mama yina.')],
      ['boutique'],
      "Dans une rue en pente près de la place, Ndombasi s'arrête au kiosque où un garçon vend du crédit téléphonique. Il a beau regarder en haut et en bas, il ne voit aucun hôpital.",
      [
        r('Ndombasi', 'Pardo, mono ke sosa lupitalu.', "Pardon, je cherche l'hôpital."),
        r('Lutete', 'Lupitalu? Mono ke zaba ve.', "L'hôpital ? Je ne sais pas."),
        r('Lutete', 'Lomba mama yina.', 'Demande à cette dame-là.')
      ]),
    phrases: [
      p('Mono ke sosa lupitalu.', "Je cherche l'hôpital."),
      p('Mono me zwa mbongo.', "J'ai trouvé de l'argent.", { vf: ["J'ai reçu de l'argent."] })
    ],
    situations: [
      si("La pluie arrive et ton ami reste dans la cour. Tu l'invites à entrer.", ['Kota na nzo!', 'Basika na nzo!', 'Luta na nima ya nzo!'], 0, "Kukota : entrer. Kubasika, c'est sortir."),
      si("Ta mère cherche son téléphone partout. Il est sur la table.", ['Yo kele na zulu ya mesa.', 'Yo kele na nsi ya mesa.', 'Yo kele na nima ya nzo.'], 0, "Na zulu ya : sur, au-dessus de. Na nsi ya, c'est sous."),
      si("Ton petit frère fouille sous tous les lits. Tu lui demandes ce qu'il cherche.", ['Nge ke sosa inki?', 'Nge ke kwenda wapi?', 'Nge ke zola inki?'], 0, "Kusosa : chercher. Et inki pour « quoi »."),
      si("Tu as enfin trouvé la poule : elle s'est cachée sous le lit.", ['Nsusu kele na nsi ya mbeto.', 'Nsusu kele na zulu ya mbeto.', 'Nsusu kele na kikuku.'], 0, "Na nsi ya mbeto : sous le lit.")
    ]
  },
  'u08-l4': {
    scene: sc('rue', 'midi', 'fleuve',
      [NDOMBASI('parle', 'droite', null, 'Pardo, lupitalu kele wapi?'), BAZOLA('montre', 'gauche', null, 'Yo kele ntama ve.')],
      ['eglise', 'hopital'],
      "Au coin de la rue, une vendeuse range sa bassine. Mama Bazola connaît Matadi par cœur, et elle a l'habitude des jeunes perdus qui descendent du bus."),
    situations: [
      si("Tu veux savoir où se trouve l'église.", ['Dibundu kele wapi?', 'Lupitalu kele wapi?', 'Nge ke kwenda wapi?'], 0, "Dibundu : l'église."),
      si("On te demande jusqu'où il faut marcher. Jusqu'au marché.", ['Tii na zandu.', 'Pene-pene ya zandu.', 'Na nima ya zandu.'], 0, "Tii : jusqu'à."),
      si("Un visiteur demande où est le fleuve. Tu lui montres l'eau tout en bas, au loin.", ['Nzadi kele kuna.', 'Mfinda kele kuna.', 'Nzadi kele ntama ve.'], 0, "Kuna : là-bas. Mfinda, c'est la forêt.")
    ]
  },

  // ═══════════════════════ U09 HIER ET DEMAIN ═══════════════════════
  'u09-l1': {
    scene: sc('eglise', 'matin', 'fleuve',
      [MBEMBA('parle', 'droite', null, 'Bubu kele lumingu!'), NKEMBO('ecoute', 'gauche', null, 'Ee, kilumbu ya dibundu.')],
      [],
      "Dimanche matin à Boma. Mbemba et son grand frère Nkembo, en chemise repassée, arrivent devant l'église au milieu des familles endimanchées.",
      [
        r('Mbemba', 'Bubu kele lumingu!', "Aujourd'hui, c'est dimanche !"),
        r('Nkembo', 'Ee, kilumbu ya dibundu.', "Oui, le jour de l'église."),
        r('Mbemba', 'Mbasi mono ke kwenda na nzo-nkanda.', "Demain, je vais à l'école.")
      ]),
    phrases: [
      p('Mbasi kele lumingu.', "Demain, c'est dimanche."),
      p('Bilumbu yonso mono ke kwenda na nzo-nkanda.', "Tous les jours, je vais à l'école."),
      p('Tata kele ti bamvula makumi iya.', 'Papa a quarante ans.')
    ],
    situations: [
      si("Ton ami a perdu le fil des jours et te demande quel jour on est. C'est dimanche.", ['Bubu kele lumingu.', 'Mbasi kele lumingu.', 'Mposo yai kele mbote.'], 0, "Bubu : aujourd'hui. Mbasi, c'est demain."),
      si("Ton nouveau professeur te demande ton âge. Tu as quinze ans.", ['Mono kele ti bamvula kumi na tanu.', 'Mono kele ti bamvula makumi tanu.', 'Nge kele ti bamvula ikwa?'], 0, "Kumi na tanu : dix et cinq. Makumi tanu, ce serait cinquante ans !"),
      si("Ta tante demande quand tu pars à Kikwit. Tu pars demain.", ['Mbasi mono ke kwenda na Kikwit.', 'Bubu mono ke kwenda na Kikwit.', 'Mono ke zinga na Kikwit.'], 0, "Mbasi : demain.")
    ],
    plusLoin: [
      pl('mwini', 'le soleil, la lumière du jour', { av: true }),
      pl('mupepe', 'le vent'),
      pl('mukiama', "l'arc-en-ciel"),
      pl('kuduma', 'tonner', { av: true }),
      pl('dibungi', 'le brouillard, la brume', { av: true })
    ]
  },
  'u09-l2': {
    scene: sc('eglise', 'midi', 'fleuve',
      [MBEMBA('debout', 'droite', null, 'Mvula ke noka!'), NKEMBO('ecoute', 'droite'), NZINGA9('parle', 'gauche', null, 'Mvula yai ke mana nswalu.')],
      ['pluie', 'nuage'],
      "L'office vient de finir quand le ciel devient noir. En une minute, la pluie tombe à verse sur Boma. Tout le monde se serre sous l'avancée du toit de l'église, et on en profite pour bavarder.",
      [
        r('Mbemba', 'Mvula ke noka!', 'Il pleut !'),
        r('Nkembo', 'Ee. Beto ke solula fioti ti mama Nzinga.', 'Oui. On va bavarder un peu avec maman Nzinga.', { av: true }),
        r('Mama Nzinga', 'Mbote, bana! Mvula yai ke mana nswalu.', 'Bonjour, les enfants ! Cette pluie va vite s’arrêter.', { av: true })
      ]),
    phrases: [
      p('Beto ke solula mingi.', 'Nous bavardons beaucoup.')
    ],
    situations: [
      si("Tu as reçu ton bulletin : tu es premier de la classe. Ta mère te demande comment tu te sens.", ['Mono me sepela mingi!', 'Madia me mana!', 'Mvula ke noka!'], 0, "Kusepela : être content. Me sepela mingi : je suis très content."),
      si("Ton frère soulève le couvercle de la marmite : elle est vide.", ['Madia me mana.', 'Madia ke yantika.', 'Madia kele mbote.'], 0, "Me mana : c'est fini, il n'y en a plus."),
      si("Ton ami veut passer devant toi au robinet, mais tu étais là le premier.", ['Mono ntete, nge na nima.', 'Nge ntete, mono na nima.', 'Mono ke solula ti nge.'], 0, "Ntete : d'abord. Na nima : après.", { av: true })
    ],
    plusLoin: [
      pl('kubanda', 'commencer (comme kuyantika)'),
      pl('kusukisa', 'finir, terminer'),
      pl('kumeka', 'essayer'),
      pl('kupona', 'choisir'),
      pl('kundima', 'accepter, être d’accord ; croire')
    ]
  },
  'u09-l3': {
    scene: sc('terrain-foot', 'soir', 'fleuve',
      [MPEMBA9('debout', 'droite', 'ballon', 'Mazono nge kwisaka ve!'), MBEMBA_SPORT('parle', 'gauche', null, 'Mono kwendaka na Matadi.')],
      [],
      "Dimanche après-midi, le terrain de terre est plein. Mpemba, le gardien de l'équipe, n'a pas oublié que Mbemba a manqué le match de samedi.",
      [
        r('Mpemba', 'Mazono nge kwisaka ve!', "Hier, tu n'es pas venu !"),
        r('Mbemba', 'Ve, mono kwendaka na Matadi.', 'Non, je suis allé à Matadi.'),
        r('Mpemba', 'Mbasi nge ta kwisa?', 'Demain, tu viendras ?'),
        r('Mbemba', 'Ee, mbasi mono ta kwisa!', 'Oui, demain je viendrai !')
      ]),
    phrases: [
      p('Vila ve!', "N'oublie pas !"),
      p('Mono ke yibuka nkaka na mono.', 'Je me souviens de ma grand-mère.', { vf: ['Je me souviens de mon grand-père.'] }),
      p('Mazono beto solulaka ti nkaka.', 'Hier, nous avons bavardé avec grand-mère.', { vf: ['Hier, nous avons bavardé avec grand-père.'] })
    ],
    situations: [
      si("Ta mère part et te rappelle d'acheter le pain. Tu promets de ne pas oublier.", ['Mono ta vila ve.', 'Mono vilaka.', 'Vila ve!'], 0, "Ta + verbe : le futur ; ve à la fin : je n'oublierai pas. « Vila ve ! », c'est ce que ta mère te dit, elle."),
      si("Ton professeur demande où tu étais hier, quand tu as manqué l'école. Tu étais à l'hôpital.", ['Mono vandaka na lupitalu.', 'Mono ta vanda na lupitalu.', 'Mono ke kwenda na lupitalu.'], 0, "Vandaka : kele au passé, « j'étais »."),
      si("Ton cousin repart à Kinshasa après les vacances. Tu lui promets que vous reviendrez le voir.", ['Beto ta vutuka diaka.', 'Beto vutukaka diaka.', 'Beto ke vutuka ve.'], 0, "Ta vutuka : nous reviendrons. Vutukaka raconterait un retour déjà fait.")
    ]
  },
  'u09-l4': {
    scene: sc('parcelle', 'soir', 'fleuve',
      [MABIALA('assis', 'droite', null, 'Mazono nge vandaka wapi?'), MBEMBA('assis', 'gauche', null, 'Mono kwendaka na Matadi.')],
      ['chaise', 'lampe', 'mbabula'],
      "Dimanche soir. Avant de rentrer, Mbemba passe voir sa grand-mère, Nkaka Mabiala, qui l'attend devant sa porte. Elle veut tout savoir du voyage d'hier à Matadi."),
    situations: [
      si("Ta grand-mère t'a servi un grand plat. Tu voudrais aussi de l'eau.", ['Nkaka, pesa mono masa, pardo.', 'Nkaka, nwa masa.', 'Nkaka, mono me nwa masa.'], 0, "Pesa mono : donne-moi. « Nwa masa », ce serait lui dire de boire, elle."),
      si("Tu bâilles sans arrêt pendant que ta grand-mère raconte. Elle demande ce qui ne va pas.", ['Mono ke wa mpongi, nkaka.', 'Mono ke wa nzala, nkaka.', 'Mono ke wa madidi, nkaka.'], 0, "Kuwa mpongi : avoir sommeil, comme kuwa nzala, avoir faim.", { av: true }),
      si("Tu promets à ta grand-mère de venir la voir demain soir.", ['Mbasi na nkokila, mono ta kwisa kutala nge.', 'Mazono mono kwisaka kutala nge.', 'Mono ke kwenda na nzo-nkanda.'], 0, "Mbasi et ta : demain, au futur. Kwisa kutala nge : venir te voir."),
      si("C'est dimanche, et ton cousin veut partir travailler au champ. Tu lui rappelles quel jour on est.", ['Lumingu kele kilumbu ya kupema.', 'Mbasi kele lumingu.', 'Mono me pema.'], 0, "Lumingu, kilumbu ya kupema : le dimanche, jour de repos.", { av: true })
    ]
  },

  // ═══════════════════════ U10 L'ÉCOLE ET LE TRAVAIL ═══════════════════════
  'u10-l1': {
    scene: sc('salle-de-classe', 'matin', 'savane',
      [MUKOKO('parle', 'droite', 'craie', 'Zola, tanga mukanda yai.'), ZOLA('assis', 'gauche', 'livre', 'Mbote, tata!'), KIALA10('assis', 'gauche')],
      ['tableau-noir', 'cahier'],
      "Huit heures, dans une salle de classe de Kikwit. Tata Mukoko, le professeur de français, a déjà écrit la date au tableau. Zola est assise au premier banc, son livre ouvert.",
      [
        r('Tata Mukoko', 'Mbote na beno! Bubu beto ke longuka Kifalansa.', "Bonjour à tous ! Aujourd'hui, nous étudions le français."),
        r('Zola', 'Mbote, tata!', 'Bonjour, monsieur !'),
        r('Tata Mukoko', 'Zola, tanga mukanda yai.', 'Zola, lis ce livre.', { av: true })
      ]),
    phrases: [
      p('Mono ke longuka Kikongo.', "J'apprends le kikongo."),
      p('Longi na beto kele mbote.', 'Notre maître est gentil.', { vf: ['Notre maîtresse est gentille.'], av: true }),
      p('Tanga mukanda yai.', 'Lis ce livre.')
    ],
    situations: [
      si("Le maître demande ce que fait ton voisin de banc, penché sur son cahier, un stylo à la main.", ['Yandi ke sonika.', 'Yandi ke tanga.', 'Yandi ke lala.'], 0, "Kusonika : écrire. Kutanga, c'est lire."),
      si("Ta grand-mère demande ce que fait ta mère à l'école du quartier. Elle est enseignante.", ['Yandi ke longa bana.', 'Yandi ke longuka Kifalansa.', 'Yandi kele mwana ya nzo-nkanda.'], 0, "Kulonga : enseigner. Kulonguka, c'est apprendre : ça, c'est le travail des élèves."),
      si("Un ami te prête un livre. Tu lui dis que tu aimes lire.", ['Mono ke zola kutanga mikanda.', 'Mono ke zola kusonika mikanda.', 'Mono ke zola mikanda ve.'], 0, "Kutanga mikanda : lire des livres.")
    ],
    plusLoin: [
      pl('kizabi', 'un savant, une personne instruite', { av: true }),
      pl('kumonisa', 'montrer, faire voir'),
      pl('kuzibula', 'ouvrir'),
      pl('kusana', 'éduquer, instruire', { av: true }),
      pl('makelele', 'le bruit, le vacarme')
    ]
  },
  'u10-l2': {
    scene: sc('champ', 'soir', 'savane',
      [MAMAN10('parle', 'droite', null, 'Zola, sadisa mono na kilanga.'), ZOLA_CHAMP('debout', 'gauche', null, 'Kisalu yai kele ngolo!')],
      ['manioc', 'mais'],
      "Après l'école, Zola rejoint sa mère au champ, à la sortie de Kikwit. Le soleil baisse sur les pieds de manioc, et il reste encore une rangée à désherber.",
      [
        r('Maman', 'Zola, sadisa mono na kilanga.', 'Zola, aide-moi au champ.'),
        r('Zola', 'Ee, mama. Kisalu yai kele ngolo!', 'Oui, maman. Ce travail est dur !', { av: true }),
        r('Maman', 'Ee. Kansi bilanga ke pesa beto madia.', 'Oui. Mais les champs nous donnent à manger.', { av: true })
      ]),
    phrases: [
      p('Kisalu yai kele mpasi.', 'Ce travail est difficile.'),
      p('Tata ke sala kisalu ya shofere.', 'Papa est chauffeur.', { vf: ['Papa fait le métier de chauffeur.'] })
    ],
    situations: [
      si("Ton ami veut savoir où travaille ton père. Il travaille dans un bureau.", ['Tata ke sala kisalu na bilo.', 'Tata ke sala bilanga.', 'Tata ke sala kisalu ya shofere.'], 0, "Bilo : le bureau. Kusala bilanga, c'est cultiver les champs."),
      si("Ta voisine porte trois seaux d'eau et n'en peut plus. Tu proposes de l'aider.", ['Mama, mono ke sadisa nge.', 'Mama, sadisa mono.', 'Mama, baka masa.'], 0, "Mono ke sadisa nge : je t'aide. « Sadisa mono », c'est demander de l'aide pour toi !"),
      si("Ton petit frère n'ose pas prendre le livre que tu lui tends.", ['Baka mukanda yai.', 'Sonika mukanda yai.', 'Kwenda na bilo.'], 0, "Kubaka : prendre."),
      si("Ton camarade a trouvé la réponse au problème le plus difficile. Tu le félicites.", ['Nge kele muntu ya mayele!', 'Nge kele mfumu!', 'Nge ke sala ngolo ve!'], 0, "Muntu ya mayele : une personne intelligente.")
    ],
    plusLoin: [
      pl('kutunga', 'coudre ; construire'),
      pl('kuloba', 'pêcher'),
      pl('soka', 'la hache'),
      pl('mbele', 'le couteau'),
      pl('luyalu', "l'administration, le gouvernement")
    ]
  },
  'u10-l3': {
    scene: sc('salle-de-classe', 'midi', 'savane',
      [MUKOKO('parle', 'droite', null, 'Nani lenda pesa mvutu?'), ZOLA('salue', 'gauche', null, 'Mono, tata!'), KIALA10('assis', 'gauche', null, 'Ee, tata!')],
      ['tableau-noir', 'craie'],
      "Fin de matinée. Tata Mukoko a écrit une question au tableau et attend. Dans le silence, la main de Zola se lève la première.",
      [
        r('Tata Mukoko', 'Keti beno me tanga mukanda?', 'Est-ce que vous avez lu le livre ?'),
        r('Kiala', 'Ee, tata!', 'Oui, monsieur !'),
        r('Tata Mukoko', 'Nani lenda pesa mvutu?', 'Qui peut donner la réponse ?', { av: true }),
        r('Zola', 'Mono, tata!', 'Moi, monsieur !')
      ]),
    phrases: [
      p('Nge lenda tanga mukanda yai?', 'Tu peux lire ce livre ?'),
      p('Mvutu na nge kele mbote.', 'Ta réponse est bonne.')
    ],
    situations: [
      si("Ton ami n'est pas venu en classe hier. Tu lui demandes pourquoi.", ['Sambu na inki nge kwisaka ve?', 'Inki mutindu nge kwisaka ve?', 'Nani kwisaka ve?'], 0, "Sambu na inki : pourquoi. Inki mutindu, c'est « comment »."),
      si("Tu ne sais pas écrire un mot difficile. Tu demandes au maître comment on l'écrit.", ['Inki mutindu bo ke sonika yo?', 'Sambu na inki bo ke sonika yo?', 'Nani ke sonika yo?'], 0, "Inki mutindu : de quelle manière, comment.", { av: true }),
      si("Tu portes un gros sac et la porte de la classe est fermée. Tu demandes de l'aide à un camarade.", ['Nge lenda sadisa mono?', 'Nge fwete sadisa mono!', 'Mono lenda sadisa nge.'], 0, "Lenda : pouvoir, pour demander gentiment. Fwete, c'est un ordre : tu dois !"),
      si("Ton petit frère veut aller jouer au lieu d'apprendre ses leçons. Tu lui rappelles qu'il doit étudier.", ['Nge fwete longuka.', 'Nge lenda longuka.', 'Keti nge ke longuka?'], 0, "Fwete, devant le verbe : devoir.")
    ]
  },
  'u10-l4': {
    scene: sc('cour-ecole', 'midi', 'savane',
      [MUKOKO('parle', 'droite', null, 'Nge ke zola kusala inki?'), ZOLA('parle', 'gauche', 'cartable', 'Mono ke zola kuvanda munganga')],
      [],
      "La cloche a sonné. Les élèves se dispersent dans la cour, mais Tata Mukoko retient Zola un instant près du mât du drapeau : il a remarqué ses notes."),
    situations: [
      si("Ton cousin a réussi son examen d'État. Tu le félicites.", ['Nge me nunga! Mbote kibeni!', 'Nge fwete longuka mingi.', 'Sambu na inki nge kele ve na nzo-nkanda?'], 0, "Me nunga : tu as réussi. Kibeni renforce : vraiment bien."),
      si("La veille de l'examen, ta petite sœur a peur. Tu l'encourages.", ['Longuka ngolo, nge ta nunga.', 'Nge ta nunga ve.', 'Kwenda kulala.'], 0, "Ta nunga : tu réussiras. Ngolo : avec force, dur.", { av: true }),
      si("Le maître te demande quel métier tu veux faire plus tard. Tu veux être enseignant.", ['Mono ke zola kuvanda longi.', 'Mono kele longi.', 'Mono ke zola kuvanda shofere.'], 0, "Kuzola kuvanda : vouloir devenir. « Mono kele longi » dirait que tu l'es déjà.")
    ]
  }
};

export const images2 = {
  nzo: 'maison', kiti: 'chaise', mesa: 'table', mbeto: 'lit', tiya: 'feu',
  mwinda: 'lampe', malonga: 'assiette', 'nzo-nkanda': 'ecole',
  ntu: 'tete', disu: 'oeil', dikutu: 'oreille', mbombo: 'nez', munoko: 'bouche', dinu: 'dent',
  diboko: 'bras', dikulu: 'jambe', divumu: 'ventre', munganga: 'medecin', lupitalu: 'hopital',
  bisi: 'taxi-bus', vwatire: 'voiture', shofere: 'chauffeur', nzila: 'route', dibundu: 'eglise', nzadi: 'riviere',
  longi: 'enseignant', mukanda: 'livre'
};
