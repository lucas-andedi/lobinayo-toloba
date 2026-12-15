// Niveau 3, unité 25 : Routes, pistes et fleuve (contrat §10).
// Feuilleton : Nadine voyage avec son père, Papa Bolamba, commerçant, de Gemena à Lisala : la piste en camion jusqu'à Akula,
// le port sur la Mongala, le nom peint sur la baleinière, puis la nuit sur le fleuve.
// Vocabulaire du programme national (livre de 3e année, « Nzela ya bokumbi », « Bikumbi », « Ebale Likelemba ») :
// nzela, balabala, ebale, bwato, masuwa, motuka, nkinga, mpepo, ekumbi (bikumbi), kokumba, mokumba, moluka, esalemi.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-passif',
    titre: 'Le pont est construit : le passif en -ama',
    resume: "Pour dire ce qui arrive à une chose sans dire qui le fait, on glisse -am- avant la fin du verbe : kotonga, construire → kotongama, être construit. Quelques verbes font -em- : kosala → kosalema, être fait.",
    blocs: [
      tx("Sur la route, on parle surtout de l'état des choses : la route est bloquée, le pont est construit en bois, le bateau est fait en fer, le nom est écrit sur la pirogue. Qui a bloqué, construit, écrit ? On ne le sait pas, ou ça n'a pas d'importance. Pour cela, le lingala a le passif : on ajoute -am- au verbe, juste avant le -a de la fin."),
      tab(['Verbe', 'Passif', 'Ce qu’on dit le plus'], [
        ['kotonga, construire', 'kotongama, être construit', 'etongami : il est construit'],
        ['kokanga, fermer, attraper', 'kokangama, être bloqué', 'ekangami : il est bloqué'],
        ['kokoma, écrire', 'kokomama, être écrit', 'ekomami : c’est écrit'],
        ['kosala, faire', 'kosalema, être fait', 'esalemi : c’est fait'],
      ]),
      tx("Le passif se conjugue comme n'importe quel verbe. Avec -i, il dit l'état présent : « gbagba etongami na mabaya », le pont est construit en bois. Avec -aki, il raconte le passé : « gbagba etongamaki kala », le pont a été construit il y a longtemps. Avec ko-, le futur : « nzela ekotongama », la route sera construite."),
      tx("La matière, comme pour dire « en bois » ou « en fer », se met après na : esalemi na ebende, il est fait en fer. Et une chose est presque toujours sujet avec e- : ekangami, etongami, esalemi."),
      exs(
        ['Gbagba etongami na mabaya.', 'Le pont est construit en bois.'],
        ['Masuwa esalemi na ebende.', 'Le bateau est fait en fer.'],
        ['Nzela ekangami, kamio ekoki koleka te.', 'La route est bloquée, le camion ne peut pas passer.'],
        ['Gbagba oyo etongamaki kala.', 'Ce pont a été construit il y a longtemps.'],
      ),
      ast("Le passif retourne la phrase : « bato batongaki gbagba » (les gens ont construit le pont) devient « gbagba etongamaki » (le pont a été construit). Le pont passe devant, les gens disparaissent."),
    ],
  },
];

export const images = {
  gbagba: 'pont',
};

export const propres = ['Nadine', 'Bolamba', 'Gemena', 'Akula', 'Lisala', 'Mongala'];

export default {
  id: 'u25',
  titre: 'Routes, pistes et fleuve',
  objectif: "Parler des routes, des pistes, des ponts et du fleuve, voyager en camion et en bateau, et dire dans quel état sont les chemins.",
  grammaire: ['g-passif'],
  culture: {
    titre: 'Le fleuve, la plus longue route du pays',
    texte: "La RD Congo est grande comme quatre fois la France, et il n'y a que quelques milliers de kilomètres de routes goudronnées pour la traverser. Ailleurs, ce sont des pistes de terre : en saison sèche, la poussière rouge recouvre tout ; en saison des pluies, les camions s'enfoncent dans la boue et les passagers descendent pour pousser. Un trajet de deux cents kilomètres peut prendre une journée ou une semaine, selon l'état de la piste et des ponts, souvent faits de rondins.\n\nAlors on prend le fleuve. Le Congo et ses rivières, la Mongala, l'Ubangi, le Kasaï, la Tshopo, forment des milliers de kilomètres de routes d'eau. Des baleinières, longs bateaux de bois à moteur, et de grandes barges poussées par des remorqueurs transportent des centaines de passagers avec leurs sacs, leurs chèvres et leurs marchandises, de Kinshasa à Mbandaka, Lisala ou Kisangani. Le voyage dure des jours, parfois des semaines, et on vit à bord : on y cuisine, on y vend, on y dort sous les étoiles. Pour les petits trajets, il reste la pirogue et la pagaie.",
  },
  lecons: [
    {
      id: 'u25-l1', titre: 'La route et la piste', type: 'vocabulaire',
      nouveaux: [
        L('nzela-ya-mabele', 'nzela ya mabele', 'piste', 'expression', { autresFr: ['route en terre'], note: "Mot à mot « le chemin de terre ». Hors des grandes villes, la plupart des routes du Congo sont des pistes." }),
        L('gbagba', 'gbagba', 'pont', 'nom', { pluriel: 'bagbagba', note: "À Kinshasa, on dit souvent « pont », comme en français.", aVerifier: true }),
        L('kamio', 'kamio', 'camion', 'nom', { pluriel: 'bakamio', note: "Du français. Sur les pistes, on voyage souvent assis sur la marchandise, à l'arrière du camion.", aVerifier: true }),
        L('ekumbi', 'ekumbi', 'moyen de transport', 'nom', { autresFr: ['véhicule'], pluriel: 'bikumbi', classe: '7/8 (e-/bi-)', note: "De kokumba, transporter. Le livre de 3e année appelle bikumbi tout ce qui transporte : vélo, voiture, bateau, avion." }),
        L('kokangama', 'kokangama', 'être bloqué', 'verbe', { autresFr: ['être coincé', 'être fermé'], ex: ['Kamio ekangami na potopoto.', 'Le camion est coincé dans la boue.'], note: "De kokanga, attraper, fermer." }),
        L('kopusa', 'kopusa', 'pousser', 'verbe', { ex: ['Topusa makasi!', 'Poussons fort !'] }),
        L('kobeba', 'kobeba', "s'abîmer", 'verbe', { autresFr: ['se gâter', 'tomber en panne'], ex: ['Nzela ebebi.', 'La route est abîmée.'], note: "Kobeba : s'abîmer tout seul ; kobebisa (unité 16) : abîmer quelque chose." }),
      ],
      phrases: [
        P('Nzela ya mabele ezali na mabulu ebele.', 'La piste est pleine de trous.'),
        P('Nzela ebebi mingi na eleko ya mbula.', 'La route est très abîmée à la saison des pluies.'),
        P('Kamio ekangami na potopoto.', 'Le camion est coincé dans la boue.'),
        P('Bato nyonso bakiti mpo na kopusa kamio.', 'Tout le monde est descendu pour pousser le camion.'),
        P('Topusa makasi!', 'Poussons fort !'),
        P('Gbagba oyo ezali ya mabaya.', 'Ce pont est en bois.'),
        P('Kamio ekatisi gbagba malembe.', 'Le camion a traversé le pont lentement.'),
        P('Nkinga ezali ekumbi ya bato ya mboka.', 'Le vélo est le moyen de transport des gens du village.'),
        P('Tolekaki na nzela ya mabele.', 'Nous sommes passés par la piste.'),
        P('Sofele atambwisi kamio malembe.', 'Le chauffeur conduit le camion doucement.'),
      ],
      exercices: [],
    },
    {
      id: 'u25-l2', titre: 'Au port', type: 'vocabulaire',
      nouveaux: [
        L('libongo', 'libongo', 'port', 'nom', { autresFr: ['berge', 'quai', 'rive'], pluriel: 'mabongo', classe: '5/6 (li-/ma-)', note: "Le bord du fleuve où accostent les pirogues et les bateaux. À Kinshasa, le grand port de passagers s'appelle « le Beach »." }),
        L('nkai', 'nkai', 'pagaie', 'nom', { autresFr: ['rame'], pluriel: 'bankai', classe: '9/10 (pluriel en ba-)' }),
        L('koluka-pagayer', 'koluka', 'pagayer', 'verbe', { autresFr: ['ramer'], note: "Même écriture que koluka, chercher, mais un autre mot : on le reconnaît à la pirogue et à la pagaie.", aVerifier: true }),
        L('motele', 'motele', 'moteur', 'nom', { pluriel: 'bamotele', note: "« Bwato ya motele » : la pirogue à moteur. Les grands bateaux de bois du fleuve s'appellent baleinières." }),
        L('mokumba', 'mokumba', 'bagage', 'nom', { autresFr: ['charge', 'fardeau', 'marchandise'], pluriel: 'mikumba', classe: '3/4 (mo-/mi-)' }),
        L('kokumba', 'kokumba', 'transporter', 'verbe', { autresFr: ['porter', 'charger'], ex: ['Masuwa ekumbi bato.', 'Le bateau transporte des gens.'] }),
        L('kapiteni', 'kapiteni', 'capitaine', 'nom', { pluriel: 'bakapiteni', note: "Le chef du bateau, et aussi le capitaine d'une équipe de football.", aVerifier: true }),
      ],
      phrases: [
        P('Bwato ezali kozela na libongo.', 'La pirogue attend au port.'),
        P('Mobomi mbisi azali koluka na nkai.', 'Le pêcheur pagaie.'),
        P('Bwato ya motele ekatisaka ebale mbangu.', 'La pirogue à moteur traverse vite le fleuve.'),
        P('Motele ebebi!', 'Le moteur est en panne !'),
        P('Bato bazali kokumba mikumba na masuwa.', 'Les gens chargent les bagages sur le bateau.'),
        P('Mokumba na yo ezali monene mingi!', 'Ton bagage est vraiment gros !'),
        P('Kapiteni alobi tokolongwa na ntongo.', 'Le capitaine a dit que nous partirons demain matin.'),
        P('Masuwa ekumbi bato mpe biloko.', 'Le bateau transporte des gens et des marchandises.'),
        P('Tokokita na libongo ya Lisala.', 'Nous descendrons au port de Lisala.'),
        P('Pesa ngai nkai, nasalisa yo.', "Donne-moi la pagaie, je t'aide."),
      ],
      exercices: [],
    },
    {
      id: 'u25-l3', titre: 'Fait en fer, construit en bois', type: 'grammaire', fiche: 'g-passif',
      nouveaux: [
        L('kosalema', 'kosalema', 'être fait', 'verbe', { autresFr: ['être fabriqué'], ex: ['Masuwa esalemi na ebende.', 'Le bateau est fait en fer.'] }),
        L('kotongama', 'kotongama', 'être construit', 'verbe', { ex: ['Gbagba etongami na mabaya.', 'Le pont est construit en bois.'] }),
        L('kokomama', 'kokomama', 'être écrit', 'verbe', { ex: ['Ekomami na mokanda.', "C'est écrit sur la lettre."] }),
      ],
      phrases: [
        P('Gbagba etongami na mabaya.', 'Le pont est construit en bois.'),
        P('Masuwa esalemi na ebende.', 'Le bateau est fait en fer.'),
        P('Nkombo ya bwato ekomami na langi motane.', 'Le nom de la pirogue est écrit en rouge.'),
        P('Nzela ekangami, kamio ekoki koleka te.', 'La route est bloquée, le camion ne peut pas passer.'),
        P('Gbagba oyo etongamaki kala.', 'Ce pont a été construit il y a longtemps.'),
        P('Nzela ya sika ekotongama mobu oyo ekoya.', "Une nouvelle route sera construite l'année prochaine."),
        P('Bwato oyo esalemi na nzete moko.', "Cette pirogue est faite d'un seul arbre."),
        P('Ekomami na mokanda ya kapiteni.', 'C’est écrit sur le papier du capitaine.'),
      ],
      exercices: [
        C('« Gbagba etongami na mabaya » veut dire :', ['Le pont est construit en bois', 'Le pont construit du bois', 'On construira le pont en bois'], 0, "Etongami : il est construit (passif, état présent). Na mabaya : en bois."),
        T('Masuwa ___ na ebende.', 'Le bateau est fait en fer.', ['esalemi', 'esali', 'ekosala'], 0, "Esali voudrait dire « il a fait ». Le passif de kosala est kosalema : esalemi."),
        C('Le passif de kotonga (construire) :', ['kotongama', 'kotongisa', 'kotongela'], 0, "-am- fait le passif. Kotongela, c'est construire pour quelqu'un."),
        T('Nzela ___, kamio ekoki koleka te.', 'La route est bloquée, le camion ne peut pas passer.', ['ekangami', 'ekangaki', 'ekokanga'], 0, "L'état de la route maintenant, au passif : ekangami."),
        C('« Gbagba oyo etongamaki kala » veut dire :', ['Ce pont a été construit il y a longtemps', 'Ce pont sera construit bientôt', 'On construit ce pont'], 0, "-aki raconte le passé : etongamaki, il a été construit."),
        T('Nzela ya sika ___ mobu oyo ekoya.', "Une nouvelle route sera construite l'année prochaine.", ['ekotongama', 'etongamaki', 'etongami'], 0, "Le futur : ko- après le préfixe, e-ko-tongama."),
        C("Comment dit-on « c'est écrit » ?", ['Ekomami.', 'Ekomaki.', 'Akomi.'], 0, "Kokomama : être écrit. Akomi : il a écrit, ou il est arrivé."),
      ],
    },
    {
      id: 'u25-l4', titre: 'La nuit sur la baleinière', type: 'dialogue',
      nouveaux: [
        L('molongo', 'molongo', 'file', 'nom', { autresFr: ['rang', 'ligne', 'queue'], pluriel: 'milongo', classe: '3/4 (mo-/mi-)', note: "« Kotelema na molongo » : faire la queue." }),
        L('kotungisa', 'kotungisa', 'inquiéter', 'verbe', { autresFr: ['déranger', 'tracasser'], ex: ['Kotungisa ngai te!', 'Ne me dérange pas !'], note: "« Kotungisa motema te » : ne t'inquiète pas, mot à mot « ne trouble pas ton cœur »." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Le soir, au port d'Akula, puis sur la baleinière qui descend la Mongala vers le fleuve et Lisala. Nadine, qui prend le bateau pour la première fois, ne lâche pas la main de son père.",
        personnes: { A: 'Nadine', B: 'Papa Bolamba' },
        repliques: [
          R('A', 'Tata, bato bazali ebele na libongo!', 'Papa, il y a un monde fou au port !'),
          R('B', 'Ee. Telema na molongo.', 'Oui. Mets-toi dans la file.'),
          R('A', 'Bwato ekokoma na Lisala ntango nini?', 'Quand le bateau arrivera-t-il à Lisala ?'),
          R('B', 'Soki mbula ezali te, na mikolo mibale.', "S'il ne pleut pas, dans deux jours."),
          R('A', 'Mbonge ezali makasi, nazali kobanga.', "Les vagues sont fortes, j'ai peur."),
          R('B', 'Kotungisa motema te. Kapiteni ayebi ebale.', "Ne t'inquiète pas. Le capitaine connaît le fleuve."),
          R('A', 'Mpe nzela ya mabele? Ezalaki mabe mingi!', 'Et la piste ? Elle était vraiment mauvaise !'),
          R('B', 'Ee, kasi ebale ezali na mabulu te!', "Oui, mais le fleuve n'a pas de trous !"),
          R('A', 'Solo! Nalingi bwato koleka kamio.', "C'est vrai ! Je préfère le bateau au camion."),
        ],
      },
      exercices: [
        C('Que dit le père quand Nadine voit la foule au port ?', ['De faire la queue', 'De rentrer à la maison', 'De payer le capitaine'], 0, "« Telema na molongo » : mets-toi dans la file."),
        C('Quand arriveront-ils à Lisala ?', ["Dans deux jours, s'il ne pleut pas", 'Ce soir', 'Dans une semaine'], 0, "« Soki mbula ezali te, na mikolo mibale »."),
        C('Pourquoi Nadine a-t-elle peur ?', ['Les vagues sont fortes', 'Le moteur est en panne', 'Elle a perdu son sac'], 0, "« Mbonge ezali makasi » : les vagues sont fortes."),
        C('Que préfère Nadine à la fin ?', ['Le bateau', 'Le camion', "L'avion"], 0, "« Nalingi bwato koleka kamio » : je préfère le bateau au camion."),
      ],
    },
  ],
};
