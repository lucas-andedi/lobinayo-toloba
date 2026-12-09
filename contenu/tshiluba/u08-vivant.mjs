// Unité 8, version 2. Le feuilleton : Kabongo quitte Tshikapa pour rendre
// visite à sa grand-mère hospitalisée à Mbuji-Mayi. Il prend le car, descend
// dans une ville inconnue, achète du pain au marché, puis demande le chemin de
// l'hôpital.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { njila: 'route', mashinyi: 'voiture', ekeleziya: 'eglise', ndeke: 'avion' };

const kabongo = (pose, regard, bulle = null) => Pe('Kabongo', 'ado', 'm', 'chemise', 'cacao', 'courts', pose, regard, null, bulle);

export default [
  // l1 : Où vas-tu ?
  {
    scene: {
      decor: 'arret-bus', moment: 'matin', paysage: 'savane',
      personnages: [
        Pe('Tatu Lukusa', 'aine', 'm', 'boubou', 'brun', 'gris', 'parle', 'droite', null, 'Kabongo, udi uya kuepi ?'),
        kabongo('parle', 'gauche', 'Ndi nya ku Mbujimayi.')
      ],
      objets: ['taxi-bus', 'route'],
      recit: "Six heures du matin, au bord de la grand-route, à Tshikapa. Kabongo attend le car avec son sac : sa grand-mère est hospitalisée à Mbuji-Mayi. Tatu Lukusa, un vieux voisin, passe par là.",
      echange: [
        E('Tatu Lukusa', 'Kabongo, udi uya kuepi ?', 'Kabongo, où vas-tu ?'),
        E('Kabongo', 'Ndi nya ku Mbujimayi.', 'Je vais à Mbuji-Mayi.'),
        E('Tatu Lukusa', 'Ku mashinyi anyi ?', 'En voiture ?'),
        E('Kabongo', 'Eyo, tatu.', 'Oui, papa.')
      ]
    },
    situations: [
      S("Tu croises ton ami qui marche à grands pas. Tu veux savoir où il va.", ['Udi uya kuepi ?', 'Ndi nya ku cisalu.', 'Udi mufume kuepi ?'], 0, "udi uya, tu vas, et kuepi ?, où ? « Udi mufume kuepi ? » demanderait d'où il vient."),
      S("Ta mère te voit sortir et demande où tu vas. Tu vas au marché.", ['Ndi nya ku cisalu.', 'Tudi tuya ku ekeleziya.', 'Udi uya kuepi ?'], 0, "ndi nya, je vais, ku cisalu, au marché. « Udi uya kuepi ? », c'est sa question, pas ta réponse."),
      S("Un passant perdu te demande la direction. Il doit continuer tout droit.", ['Ya kumpala !', 'Udi uya kuepi ?', 'Ndi mfika ku nzubu.'], 0, "« Ya kumpala ! », va devant, tout droit.", true),
      S("Ta tante t'appelle au téléphone pour savoir où tu es. Tu es presque devant chez toi.", ['Ndi mfika ku nzubu.', 'Ndi nya ku cisalu.', 'Badi balua ku mashinyi.'], 0, "ndi mfika, j'arrive (de kufika), ku nzubu, à la maison.")
    ],
    phrases: [
      P('Ndi nya ku Mbujimayi.', 'Je vais à Mbuji-Mayi.'),
      P('Tatu udi uya ku ekeleziya.', "Papa va à l'église.")
    ],
    plusLoin: [
      M('kubuela', 'entrer'),
      M('kupatuka', 'sortir'),
      M('kubanda', 'monter (dans un véhicule, sur une colline)'),
      M('kupueka', 'descendre'),
      M('buatu', 'bateau', true)
    ]
  },
  // l2 : Près, loin, à droite
  {
    scene: {
      decor: 'arret-bus', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kabongo('parle', 'droite', 'Ndi nya ku makasa !'),
        Pe('Tatu Kalombo', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'montre', 'gauche', null, 'To, cidi pabuipi.')
      ],
      objets: ['taxi-bus'],
      recit: "Fin d'après-midi : le car arrive enfin à Mbuji-Mayi, couvert de poussière rouge. Kabongo descend, courbaturé. Avant l'hôpital, il veut acheter quelque chose pour sa grand-mère, et il interroge le chauffeur, Tatu Kalombo.",
      echange: [
        E('Kabongo', 'Tatu, cisalu cidi kule anyi ?', 'Papa, le marché est loin ?'),
        E('Tatu Kalombo', 'To, cidi pabuipi.', "Non, c'est tout près."),
        E('Tatu Kalombo', 'Ku dia bakaji.', 'À gauche.', true),
        E('Kabongo', 'Ndi nya ku makasa !', "J'y vais à pied !")
      ]
    },
    situations: [
      S("Une visiteuse te demande si ta maison est loin. Elle est à deux pas.", ['Nzubu wetu udi pabuipi.', 'Kananga udi kule.', 'Cisalu cidi ku dia bakaji.'], 0, "pabuipi, près. Kule, c'est loin, et la visiteuse t'a demandé ta maison, pas le marché."),
      S("Ton ami veut prendre un taxi. Toi, tu préfères marcher.", ['Ndi nya ku makasa.', 'Ndi nya ku mashinyi.', 'Udi umuka mpindieu anyi ?'], 0, "ku makasa, « sur les pieds », à pied. Ku mashinyi, ce serait en voiture."),
      S("La fête est finie, il est tard. Tu annonces à ta tante que vous rentrez à la maison.", ['Tudi tupingana ku nzubu.', 'Tudi tuya ku ekeleziya.', 'Udi umuka mpindieu anyi ?'], 0, "kupingana, rentrer, revenir : tudi tupingana ku nzubu, nous rentrons à la maison."),
      S("Un chauffeur te demande où est le marché. Il est sur la gauche.", ['Cisalu cidi ku dia bakaji.', 'Cisalu cidi ku dia balume.', 'Cisalu cidi kule.'], 0, "La gauche, c'est « le côté des femmes », ku dia bakaji. Ku dia balume, le côté des hommes, c'est la droite.", true)
    ],
    phrases: [
      P('Cisalu cidi pabuipi.', 'Le marché est tout près.', { vf: ['Le marché est près.'] }),
      P('Udi uya ku makasa anyi ?', 'Tu y vas à pied ?'),
      P('Tudi tupingana ku makasa.', 'Nous rentrons à pied.')
    ],
    plusLoin: [
      M('kunyima', 'derrière'),
      M('kuulu', 'en haut', true),
      M('kusambuka', 'traverser (une route, une rivière)', true),
      M('miaba', 'les endroits (pluriel de muaba)')
    ]
  },
  // l3 : Mu, ku, pa : dans, à, sur
  {
    scene: {
      decor: 'marche', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kabongo('parle', 'droite', 'Ndi nsumba mampa abidi.'),
        Pe('Mamu Tshianda', 'adulte', 'f', 'pagne', 'noisette', 'foulard', 'montre', 'gauche', null, 'Eyo, mampa adi pa mesa.')
      ],
      objets: ['pain', 'table', 'banane'],
      recit: "Au marché, les étals commencent à fermer. Kabongo cherche du pain frais pour sa grand-mère. Mamu Tshianda range ses dernières marchandises sur une petite table.",
      echange: [
        E('Kabongo', 'Mamu, kudi mampa anyi ?', 'Maman, il y a du pain ?'),
        E('Mamu Tshianda', 'Eyo, mampa adi pa mesa.', 'Oui, les pains sont sur la table.'),
        E('Kabongo', 'Ndi nsumba mampa abidi.', "J'achète deux pains.")
      ]
    },
    situations: [
      S("Ta mère cherche le pain. Il est sur la table.", ['Diampa didi pa mesa.', 'Diampa didi mu cikuku.', 'Diampa didi panshi.'], 0, "pa, sur : pa mesa, sur la table. Mu cikuku, ce serait dans la cuisine, et panshi, par terre."),
      S("Un ami demande où est ton père. Il est à l'hôpital.", ['Tatu udi ku lupitadi.', 'Tatu udi mu nzubu.', 'Ndi nya kudi tatu.'], 0, "tatu udi ku lupitadi, papa est à l'hôpital. « Ndi nya kudi tatu » dit seulement que tu vas chez lui."),
      S("Tu passes devant la maison du voisin et tu entends des voix : il y a du monde dedans.", ['Mu nzubu mudi bantu.', 'Mu nzubu kamuena bantu to.', 'Bantu badi baya ku nzubu.'], 0, "mu… mudi, il y a dedans. Kamuena… to dirait qu'il n'y a personne."),
      S("Le bébé s'est assis par terre pour jouer. Ta mère demande où il est.", ['Muana udi panshi.', 'Muana udi pa mesa.', 'Muana udi mu lupitadi.'], 0, "panshi, par terre. Sur la table, ta mère aurait de quoi s'inquiéter !")
    ],
    phrases: [
      P('Ndi nya kudi kaku.', 'Je vais chez grand-mère.', { vf: ['Je vais chez grand-père.'] }),
      P('Pa mesa padi diampa.', 'Il y a du pain sur la table.'),
      P('Mu cisalu kamuena losa to.', "Il n'y a pas de riz au marché.")
    ]
  },
  // l4 : Demander son chemin
  {
    scene: {
      decor: 'rue', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kabongo('parle', 'droite', 'Moyo ! Ndi nkeba lupitadi.'),
        Pe('Biaya', 'ado', 'm', 'tshirt', 'brun', 'casquette', 'montre', 'gauche', null, 'Pashishe, ku dia balume.')
      ],
      objets: ['boutique', 'pain'],
      recit: "Ses pains sous le bras, Kabongo cherche maintenant l'hôpital dans une rue qu'il ne connaît pas. Devant une boutique, un jeune homme, Biaya, est assis sur un tabouret."
    },
    situations: [
      S("Tu es perdu dans une ville que tu ne connais pas. Tu cherches l'hôpital.", ['Ndi nkeba lupitadi.', 'Ndi nya ku lupitadi.', 'Udi mua kuya ku makasa.'], 0, "ndi nkeba, je cherche. « Ndi nya ku lupitadi » dit que tu y vas, sans demander d'aide."),
      S("Un passant te demande le chemin de l'église. Il doit aller tout droit jusqu'à elle.", ['Ya kumpala too ne ku ekeleziya.', 'Pashishe, ku dia balume.', 'Ndi nkeba lupitadi.'], 0, "kumpala, devant, tout droit, et too ne, jusqu'à.", true),
      S("Tu veux savoir si l'endroit est assez près pour y aller à pied.", ['Ndi mua kuya ku makasa anyi ?', 'Udi mua kuya ku makasa.', 'Ki nkule to.'], 0, "ndi mua, je peux, et anyi pour la question. « Udi mua kuya ku makasa », c'est la réponse qu'on te fera."),
      S("Un jeune t'a montré le chemin. Tu le remercies et tu t'en vas.", ['Tuasakidila be ! Shala bimpe.', 'Waya bimpe !', 'Ndi nkeba lupitadi.'], 0, "Tu pars et lui reste : merci, puis « Shala bimpe ». « Waya bimpe », c'est lui qui te le dira.")
    ]
  }
];
