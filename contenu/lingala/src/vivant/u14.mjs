// Unité 14, version vivante : Prisca, son petit frère Gloire et Papa Kalala, à Kingabwa, au bord du fleuve.
// L'orage sur le linge étendu, la promenade sur la berge, la conversation du soir sur les saisons, puis la pirogue qui attendra.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u14-l1': {
    scene: Sc('parcelle', 'midi', 'fleuve', [
      Pe('Prisca', 'ado', 'f', 'tshirt', 'miel', 'nattes', 'montre', 'droite', null, 'Tala, mapata ezali mingi!'),
      Pe('Gloire', 'enfant', 'm', 'tshirt', 'miel', 'ras', 'porte', 'gauche', 'bassine', 'Mbula ekonoka?'),
    ], ['nuage', 'soleil'],
    "Mardi, deux heures de l'après-midi, à Kingabwa. Le soleil tapait encore il y a dix minutes ; maintenant le vent se lève et de gros nuages noirs arrivent du fleuve. Le linge de toute la famille sèche sur la corde.",
    [
      R('Prisca', 'Gloire, tala, mapata ezali mingi!', 'Gloire, regarde, il y a plein de nuages !'),
      R('Gloire', 'Mbula ekonoka?', 'Il va pleuvoir ?'),
      R('Prisca', 'Ee, mopepe ezali makasi. Yaka mbangu!', 'Oui, le vent est fort. Viens vite !'),
      R('Gloire', 'Bilamba ya mama!', 'Le linge de maman !'),
    ]),
    phrases: [
      P('Molunge ezali mingi.', 'Il fait très chaud.'),
      P('Na butu, tomonaka minzoto.', 'La nuit, on voit les étoiles.'),
      P('Eleko ya mbula ebandi.', 'La saison des pluies a commencé.'),
      P('Sanza ezali kitoko na butu.', 'La lune est belle cette nuit.'),
    ],
    situations: [
      Q("De gros nuages noirs arrivent et ton petit frère veut aller jouer au foot. Tu le préviens.",
        ['Mbula ekonoka.', 'Moi ezali makasi.', 'Mbula enoki lobi.'],
        "« Mbula ekonoka » : il va pleuvoir. « Mbula enoki lobi » parle de la pluie d'hier."),
      Q("Six heures du matin, en juillet, tu sors de la maison en tee-shirt et tu frissonnes. Tu le dis à ta mère.",
        ['Nazali koyoka malili.', 'Nazali koyoka molunge.', 'Nazali na nzala.'],
        "Koyoka malili : sentir le froid. Molunge, c'est la chaleur."),
      Q("Ta tante veut étendre le linge sur la corde. Tu lui dis que le vent souffle fort.",
        ['Mopepe ezali makasi.', 'Mapata ezali mingi.', 'Moi ezali makasi.'],
        "Mopepe : le vent. Mapata, ce sont les nuages, et moi, le soleil."),
      Q("Midi, en plein soleil. Ton cousin te propose de marcher jusqu'au marché. Tu préfères attendre.",
        ['Moi ezali makasi, tozela.', 'Mbula ezali konoka, tozela.', 'Malili ezali, tozela.'],
        "À midi en plein soleil, c'est le soleil qui tape : moi ezali makasi. Tozela : attendons."),
    ],
    plusLoin: [
      M('nkake', 'foudre, éclair, tonnerre'),
      M('mpio', 'fraîcheur, frais'),
      M('molili', 'obscurité, ombre'),
      M('monama', 'arc-en-ciel'),
    ],
  },

  'u14-l2': {
    scene: Sc('fleuve', 'matin', 'fleuve', [
      Pe('Papa Kalala', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'montre', 'droite', null, 'Tala esanga wana!'),
      Pe('Prisca', 'ado', 'f', 'tshirt', 'miel', 'nattes', 'ecoute', 'gauche', null, 'Ezali mosika?'),
      Pe('Gloire', 'enfant', 'm', 'tshirt', 'miel', 'ras', 'assis', 'gauche', null, null),
    ], ['pirogue', 'arbre', 'riviere'],
    "Le lendemain matin, sur la berge de Kingabwa, après l'orage. Les pieds dans la boue, Papa Kalala montre à ses enfants l'île verte qu'on voit au loin, au milieu du fleuve.",
    [
      R('Papa Kalala', 'Bana, tala esanga wana!', "Les enfants, regardez cette île-là !"),
      R('Prisca', 'Ezali mosika?', "C'est loin ?"),
      R('Papa Kalala', 'Te. Esanga ezali na kati ya ebale.', "Non. L'île est au milieu du fleuve."),
      R('Prisca', 'Tata, potopoto ezali mingi awa!', "Papa, il y a plein de boue ici !"),
    ]),
    phrases: [
      P('Mabele ezali makasi.', 'La terre est dure.'),
      P('Ngomba wana ezali mosika.', 'Cette colline-là est loin.'),
      P('Mai ya ebale ezali malili.', "L'eau du fleuve est fraîche."),
      P('Bana bazali kotala bafololo.', 'Les enfants regardent les fleurs.'),
    ],
    situations: [
      Q("Ton ami de Lubumbashi visite Kinshasa. Il demande comment s'appelle la grande eau devant la ville.",
        ['Ebale Kongo.', 'Esanga Kongo.', 'Ngomba Kongo.'],
        "Ebale : le fleuve. Esanga, c'est une île, et ngomba, une colline."),
      Q("Ta petite sœur glisse dans la boue après la pluie. Tu dis aux autres de faire attention.",
        ['Keba, potopoto!', 'Keba, libanga!', 'Keba, nzete!'],
        "Potopoto : la boue. On pourrait aussi trébucher sur une pierre, mais ici c'est la boue qui la fait glisser."),
      Q("Il fait chaud. Ton oncle cherche un endroit pour s'asseoir à l'ombre.",
        ['Fanda na nse ya nzete.', 'Fanda likolo ya nzete.', 'Fanda na kati ya ebale.'],
        "Na nse ya nzete : sous l'arbre, à l'ombre. Likolo ya nzete, ce serait grimper dedans !"),
      Q("Ton petit frère te demande ce qu'il y a au milieu du fleuve.",
        ['Esanga.', 'Ngomba.', 'Mabele.'],
        "Esanga : l'île. Au milieu du Pool Malebo, il y en a plusieurs."),
    ],
    plusLoin: [
      M('lipole', 'gué (endroit où l’on traverse à pied)'),
      M('mbu', 'mer, océan'),
      M('eziba', 'lac, étang'),
      M('moliba', 'ruisseau, petite rivière'),
      M('ngomba moto', 'volcan (« montagne de feu »)'),
    ],
  },

  'u14-l3': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Gloire', 'enfant', 'm', 'tshirt', 'miel', 'ras', 'parle', 'droite', null, 'Elanga ekobanda ntango nini?'),
      Pe('Papa Kalala', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'assis', 'gauche', 'calendrier', 'Na sanza ya motoba.'),
    ], ['calendrier', 'radio'],
    "Le soir, au salon. À la radio, on annonce encore de la pluie pour demain. Gloire, qui a hâte de rejouer au foot sur un terrain sec, interroge son père, le calendrier à la main.",
    [
      R('Gloire', 'Tata, elanga ekobanda ntango nini?', 'Papa, la saison sèche commence quand ?'),
      R('Papa Kalala', 'Na sanza ya motoba.', 'En juin.'),
      R('Gloire', 'Mpe lobi, mbula ekonoka?', 'Et demain, il va pleuvoir ?'),
      R('Papa Kalala', 'Ee. Na elanga, mbula enokaka te.', 'Oui. En saison sèche, il ne pleut pas.'),
    ]),
    phrases: [],
    situations: [
      Q("Ta grand-mère au village te demande quel temps il fait à Kinshasa aujourd'hui. Il pleut.",
        ['Mbula ezali konoka.', 'Mbula ekonoka.', 'Mbula enokaka te.'],
        "Ezali konoka : il pleut en ce moment. Ekonoka, c'est pour plus tard."),
      Q("Ta mère demande si le linge étendu ce matin est sec.",
        ['Ee, bilamba ekauki.', 'Ee, bilamba ezali mbindo.', 'Ee, bilamba ezali peto.'],
        "Kokauka : sécher. Ekauki : c'est sec. Mbindo et peto disent si le linge est sale ou propre, pas s'il est sec."),
      Q("Ton cousin de Belgique demande s'il pleut à Kinshasa en juillet.",
        ['Te, na elanga mbula enokaka te.', 'Ee, mbula enokaka mingi.', 'Te, molunge ezali mingi.'],
        "Juillet, c'est elanga, la saison sèche : il ne pleut presque pas."),
      Q("On t'annonce un mariage pour le dixième mois de l'année. Ta sœur demande quand c'est.",
        ['Na sanza ya zomi.', 'Na sanza zomi.', 'Na mibu zomi.'],
        "Avec ya, zomi devient le dixième mois : octobre. « Sanza zomi », ce sont dix mois !"),
    ],
  },

  'u14-l4': {
    scene: Sc('fleuve', 'matin', 'fleuve', [
      Pe('Prisca', 'ado', 'f', 'tshirt', 'miel', 'nattes', 'parle', 'droite', null, 'Bwato ekoki kozinda?'),
      Pe('Papa Kalala', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'montre', 'gauche', null, 'Tozonga na ndako mbangu!'),
    ], ['pirogue', 'nuage', 'riviere'],
    "Dimanche, sept heures, au petit port de Kingabwa. La pirogue louée pour aller sur l'île est là, mais le vent souffle de plus en plus fort et le fleuve se couvre de vagues."),
    situations: [
      Q("Le pêcheur te propose de monter dans sa pirogue alors que le fleuve est agité. Tu refuses.",
        ['Mbonge ezali makasi.', 'Mbonge ezali te.', 'Ebale ezali kitoko.'],
        "Mbonge : les vagues. Si elles sont fortes, on reste sur la berge."),
      Q("Ton père veut traverser l'avenue avec toi. Il te dit d'attendre que la voiture passe.",
        ['Zela, tokokatisa nsima.', 'Katisa mbangu sikawa.', 'Tokozinda.'],
        "Kokatisa : traverser. Nsima : après. On attend, puis on traverse."),
      Q("Tu racontes à ton ami qu'une vieille pirogue a coulé près du port.",
        ['Bwato moko ezindi.', 'Bwato moko ekatisi.', 'Bwato moko ekauki.'],
        "Kozinda : couler. « Ekauki » dirait qu'elle a séché."),
      Q("Tes amis veulent aller sur l'île. Tu demandes comment on y va.",
        ['Tokokende na bwato?', 'Tokokende na motuka?', 'Tokokende na wewa?'],
        "Pour une île au milieu du fleuve, ni voiture ni moto-taxi : il faut la pirogue, bwato."),
    ],
  },
};
