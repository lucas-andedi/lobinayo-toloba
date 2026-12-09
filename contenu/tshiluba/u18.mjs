// Unité 18 (niveau 2) : Transports et orientation. Le feuilleton : Ngandu,
// quinze ans, part seul de Mbuji-Mayi pour rendre visite à son oncle, Tatu
// Kalala, à Kananga. Le départ en bus, l'arrivée et la recherche de la maison,
// la conversation avec une passagère, puis l'appel à l'oncle depuis l'arrêt.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { bisi: 'taxi-bus', moto: 'moto', shofele: 'chauffeur', masuwa: 'bateau' };

export const fiches = [
  {
    id: 'g-trajet',
    titre: 'En bus, à pied : dire comment et combien de temps',
    resume: "Le moyen de transport se dit avec ne, « avec » : ndi nya ne bisi ; seule la marche fait exception, ku makasa. Pour la durée, on demande meba bungi munyi ?",
    blocs: [
      texte("Pour dire comment tu voyages, le ciluba emploie ne, le petit mot qui veut dire « et » et « avec » : ndi nya ku Kananga ne bisi, je vais à Kananga en bus (« avec le bus ») ; ne moto, à moto ; ne ndeke, en avion. La marche fait exception : on va ku makasa, « aux pieds ». Pour le trajet, tu connais déjà kufuma, venir de, et too ne, jusqu'à : kufuma ku Mbujimayi too ne ku Kananga."),
      tableau(['Comment ?', 'Ciluba'], [
        ['en bus', 'ne bisi'],
        ['à moto', 'ne moto'],
        ['en voiture', 'ne mashinyi'],
        ['en avion', 'ne ndeke'],
        ['en pirogue', 'ne buatu'],
        ['en bateau', 'ne masuwa'],
        ['à pied', 'ku makasa']
      ]),
      texte("Pour les questions du voyageur : udi uya ne cinyi ?, « tu y vas avec quoi ? » ; udi ufuma kuepi ?, d'où viens-tu ? ; kudi kule anyi ?, c'est loin ? Et pour la durée, compte les heures, meba (le pluriel de diba) : meba bungi munyi ?, combien d'heures ? Le verbe kushala, rester, sert à dire combien de temps dure une chose : tudi tushala meba asatu mu bisi, nous restons trois heures dans le bus."),
      tableau(['Question', 'Réponse'], [
        ['Udi uya ne cinyi ?', 'Ndi nya ne bisi.'],
        ['Udi ufuma kuepi ?', 'Ndi mfuma ku Mbujimayi.'],
        ['Kudi kule anyi ?', 'To, kudi pabuipi.'],
        ['Meba bungi munyi ?', 'Meba asatu.']
      ]),
      exemples(
        X('Ndi nya ku Kananga ne bisi.', 'Je vais à Kananga en bus.'),
        X('Tatu udi uya ku mudimu ku makasa.', 'Papa va au travail à pied.'),
        X('Tudi tushala meba asatu mu bisi.', 'Nous restons trois heures dans le bus.', true),
        X('Moto udi wenda ne lubilu.', 'La moto roule à toute vitesse.')
      ),
      astuce("Ne confonds pas « Diba kayi ? » et « Meba bungi munyi ? ». Le premier demande l'heure qu'il est (diba, l'heure, la montre) ; le second demande une durée, un nombre d'heures. À la gare routière, tu poseras surtout la deuxième question !")
    ]
  }
];

const ngandu = (pose, regard, bulle = null, tient = null) => Pe('Ngandu', 'ado', 'm', 'chemise', 'cannelle', 'courts', pose, regard, tient, bulle);
const kabongo = (pose, regard, bulle = null) => Pe('Tatu Kabongo', 'adulte', 'm', 'chemise', 'ebene', 'casquette', pose, regard, null, bulle);

export const unite = {
  id: 'u18',
  titre: 'Transports et orientation',
  objectif: "Prendre le bus ou la moto, monter et descendre, demander son chemin, dire où se trouve un lieu, et parler de la durée d'un trajet.",
  grammaire: ['g-trajet'],
  culture: {
    titre: 'Moto, bus, train et bateau au Kasaï',
    texte:
      "À Mbuji-Mayi comme à Kananga, la moto-taxi est partout : on la hèle au bord de la rue, on discute le prix, et on monte derrière le conducteur. Pour aller d'une ville à l'autre, on prend le bus ou le camion à la gare routière, et les deux villes ont aussi leur aéroport. Le chemin de fer qui part de Lubumbashi traverse le Kasaï par Mwene-Ditu et Kananga jusqu'au port d'Ilebo, sur la rivière Kasaï, d'où les bateaux descendent vers Kinshasa.\n\nPour s'orienter, les anciens se repèrent au soleil : là où il sort, ku diba dipatuka, et là où il entre, ku diba dibuela, c'est-à-dire l'est et l'ouest. Pour le nord et le sud, la plupart des gens emploient tout simplement les mots français. En ville, on indique plutôt le chemin par les repères : l'église, le marché, la pharmacie du coin."
  },
  lecons: [
    {
      id: 'u18-l1', titre: 'Prendre le bus', type: 'vocabulaire',
      lex: [
        L('bisi', 'bisi', 'bus', 'nom', { af: ['autobus', 'taxi-bus'], pl: 'bisi', cl: '9/10 (n-)', ex: ['Ndi nya ku Kananga ne bisi.', 'Je vais à Kananga en bus.'], note: 'Emprunté au français « bus ».', av: true }),
        L('moto', 'moto', 'moto', 'nom', { af: ['moto-taxi'], pl: 'moto', cl: '9/10 (n-)', note: 'Emprunté au français.', av: true }),
        L('shofele', 'shofele', 'chauffeur', 'nom', { af: ['conducteur'], pl: 'bashofele', cl: '1/2', note: 'Emprunté au français « chauffeur ».', av: true }),
        L('masuwa', 'masuwa', 'bateau', 'nom', { af: ['navire'], pl: 'masuwa', cl: '9/10 (n-)', ex: ['Masuwa udi pa musulu.', 'Le bateau est sur la rivière.'], note: 'Le grand bateau à moteur ; la pirogue, c’est buatu.', av: true }),
        L('kubanda', 'kubanda', 'monter', 'verbe', { af: ['grimper', 'monter dans (un véhicule)'], ex: ['Banda mu bisi !', 'Monte dans le bus !'], note: 'Sur une moto, on dit kubanda pa moto.' }),
        L('kutuluka', 'kutuluka', 'descendre', 'verbe', { ex: ['Ndi ntuluka kuno.', 'Je descends ici.'] }),
        L('kuimana', 'kuimana', "s'arrêter", 'verbe', { af: ['se tenir debout'], ex: ['Shofele, imana kuno !', 'Chauffeur, arrête-toi ici !'] }),
        L('kuenda', 'kuenda', 'marcher', 'verbe', { af: ['rouler', 'avancer'], ex: ['Bisi udi wenda lukasa.', 'Le bus roule vite.'] }),
        L('mulongo', 'mulongo', 'file', 'nom', { af: ['rang', 'queue'], pl: 'milongo', cl: '3/4 (mu-/mi-)', ex: ['Bantu badi mu mulongo.', 'Les gens font la queue.'], av: true })
      ],
      phrases: [
        P('Banda mu bisi !', 'Monte dans le bus !'),
        P('Shofele, imana kuno !', 'Chauffeur, arrête-toi ici !'),
        P('Ndi ntuluka kuno.', 'Je descends ici.'),
        P('Bisi udi wenda lukasa.', 'Le bus roule vite.'),
        P('Bantu badi mu mulongo.', 'Les gens font la queue.'),
        P('Moto udi ne mushinga mutekete.', "La moto, ce n'est pas cher.", { av: true }),
        P('Shofele wa bisi udi muimpe.', 'Le chauffeur du bus est gentil.'),
        P('Masuwa udi pa musulu.', 'Le bateau est sur la rivière.'),
        P('Bisi wakafika !', 'Le bus est arrivé !')
      ],
      scene: {
        decor: 'arret-bus', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          kabongo('montre', 'droite', 'Kananga ! Banda mu bisi !'),
          Pe('Mamu Mbuyi', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'parle', 'gauche', null, 'Ngandu, banda mu bisi.'),
          ngandu('salue', 'gauche', 'Eyo, mamu. Shala bimpe !', 'cartable')
        ],
        objets: ['taxi-bus', 'moto'],
        recit: "Six heures du matin, à la gare routière de Mbuji-Mayi. Les chauffeurs crient le nom des villes, les motos se faufilent entre les bus. Ngandu part seul pour la première fois, chez son oncle à Kananga ; sa mère l'accompagne jusqu'à la portière.",
        echange: [
          E('Tatu Kabongo', 'Kananga ! Kananga ! Banda mu bisi !', 'Kananga ! Kananga ! Monte dans le bus !'),
          E('Mamu Mbuyi', 'Ngandu, banda mu bisi.', 'Ngandu, monte dans le bus.'),
          E('Ngandu', 'Eyo, mamu. Shala bimpe !', 'Oui, maman. Au revoir !')
        ]
      },
      situations: [
        S("Ton petit frère traîne sur le trottoir alors que le bus va partir. Tu lui dis de monter.", ['Banda mu bisi !', 'Ndi ntuluka kuno.', 'Shofele, imana kuno !'], 0, 'banda, monte. Ntuluka, ce serait « je descends ».'),
        S("Tu es arrivé devant chez ton oncle. Tu demandes au chauffeur de s'arrêter.", ['Shofele, imana kuno !', 'Banda mu bisi !', 'Bisi udi wenda lukasa.'], 0, 'imana, arrête-toi ; kuno, ici.'),
        S("Le receveur demande qui descend au prochain arrêt. C'est toi.", ['Ndi ntuluka kuno.', 'Banda mu bisi !', 'Bantu badi mu mulongo.'], 0, 'ndi ntuluka, je descends.'),
        S("Ta tante demande pourquoi tu attends depuis si longtemps à l'arrêt. Beaucoup de gens font la queue.", ['Bantu badi mu mulongo.', 'Bisi wakafika !', 'Masuwa udi pa musulu.'], 0, 'mu mulongo, dans la file. Si le bus était arrivé, tu ne serais plus là !')
      ],
      plusLoin: [
        M('bashofele', 'les chauffeurs', true),
        M('velo', 'vélo (emprunt)', true),
        M('luendu lule', 'un long voyage'),
        M('kuenda ku makasa', 'marcher, aller à pied')
      ]
    },
    {
      id: 'u18-l2', titre: 'Où est la maison ?', type: 'vocabulaire',
      lex: [
        L('kupatuka', 'kupatuka', 'sortir', 'verbe', { ex: ['Ndi mpatuka mu nzubu.', 'Je sors de la maison.'] }),
        L('kubuela', 'kubuela', 'entrer', 'verbe', { ex: ['Badi babuela mu ekeleziya.', "Ils entrent dans l'église."], note: 'Tu le connais dans buelaku, entre donc.' }),
        L('luseka', 'luseka', 'côté', 'nom', { pl: 'nseka', cl: '11/10 (lu-/n-)', ex: ['Lupitadi ludi ku luseka lua ekeleziya.', "L'hôpital est à côté de l'église."], note: 'Ku luseka lua… : à côté de…' }),
        L('munkaci', 'munkaci', 'au milieu', 'adverbe', { af: ['au centre', 'entre'], ex: ['Cisalu cidi munkaci mua cimenga.', 'Le marché est au milieu de la ville.'], av: true }),
        L('kuinshi', 'kuinshi', 'en bas', 'adverbe', { af: ['sous', 'dessous'], ex: ['Mbua udi kuinshi kua mesa.', 'Le chien est sous la table.'] }),
        L('kulu', 'kulu', 'en haut', 'adverbe', { af: ['dessus', 'au-dessus'], ex: ['Nyunyi udi kulu kua muci.', "L'oiseau est en haut de l'arbre."] }),
        L('kutangila', 'kutangila', 'regarder (vers)', 'verbe', { af: ['se tourner vers'], ex: ['Tangila ku dia balume.', 'Regarde à droite.'], av: true })
      ],
      phrases: [
        P('Lupitadi ludi ku luseka lua ekeleziya.', "L'hôpital est à côté de l'église."),
        P('Cisalu cidi munkaci mua cimenga.', 'Le marché est au milieu de la ville.'),
        P('Mbua udi kuinshi kua mesa.', 'Le chien est sous la table.'),
        P('Nyunyi udi kulu kua muci.', "L'oiseau est en haut de l'arbre."),
        P('Ndi mpatuka mu nzubu.', 'Je sors de la maison.'),
        P('Badi babuela mu ekeleziya.', "Ils entrent dans l'église."),
        P('Tangila ku dia balume.', 'Regarde à droite.'),
        P('Nzubu wa manseba udi kuepi ?', "Où est la maison de l'oncle ?"),
        P('Udi pabuipi ne cisalu.', 'Elle est près du marché.')
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ngandu('parle', 'droite', 'Nzubu wa Kalala udi kuepi ?', 'cartable'),
          Pe('Mamu Tshianda', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'montre', 'gauche', null, 'Ku luseka lua ekeleziya.')
        ],
        objets: ['eglise', 'boutique'],
        recit: "Midi, dans une rue de Kananga. Ngandu est descendu du bus avec l'adresse de son oncle griffonnée sur un papier. Il demande son chemin à Mamu Tshianda, qui vend des beignets devant sa boutique.",
        echange: [
          E('Ngandu', 'Mamu, nzubu wa Tatu Kalala udi kuepi ?', 'Maman, où est la maison de Papa Kalala ?'),
          E('Mamu Tshianda', 'Udi pabuipi ne cisalu, ku luseka lua ekeleziya.', "Elle est près du marché, à côté de l'église."),
          E('Ngandu', 'Tuasakidila, mamu !', 'Merci, maman !')
        ]
      },
      situations: [
        S("Un inconnu demande où est l'hôpital. Il est juste à côté de l'église.", ['Lupitadi ludi ku luseka lua ekeleziya.', 'Lupitadi ludi kule.', 'Cisalu cidi munkaci mua cimenga.'], 0, 'ku luseka lua ekeleziya, à côté de l’église.'),
        S("Ta petite sœur cherche le chat. Il dort sous la table.", ['Kambishi udi kuinshi kua mesa.', 'Kambishi udi kulu kua muci.', 'Kambishi udi mu bisi.'], 0, 'kuinshi kua mesa, sous la table. Kulu kua muci, ce serait en haut de l’arbre.'),
        S("Au carrefour, tu dis à ton ami de regarder à droite avant de traverser.", ['Tangila ku dia balume.', 'Tangila ku dia bakaji.', 'Ndi mpatuka mu nzubu.'], 0, 'ku dia balume, à droite ; ku dia bakaji, à gauche.'),
        S("Ta mère t'appelle de la cuisine. Tu es justement en train de sortir de la maison.", ['Ndi mpatuka mu nzubu.', 'Badi babuela mu ekeleziya.', 'Udi pabuipi ne cisalu.'], 0, 'ndi mpatuka, je sors.')
      ],
      plusLoin: [
        M('ku diba dipatuka', "à l'est (là où sort le soleil)", true),
        M('ku diba dibuela', "à l'ouest (là où le soleil se couche)", true),
        M('nord, sud', 'le plus souvent dits en français', true),
        M('kunyima kua', 'derrière')
      ]
    },
    {
      id: 'u18-l3', titre: 'En bus, à pied : comment et combien de temps', type: 'grammaire', fiche: 'g-trajet',
      lex: [
        L('munyi', 'munyi', 'comment', 'mot-outil', { af: ['combien (avec bungi)'], note: 'Bungi munyi ? : combien ? Meba bungi munyi ? : combien d’heures ?' }),
        L('kushala', 'kushala', 'rester', 'verbe', { af: ['demeurer', 'durer'], note: 'Tu le connais dans shala bimpe, « reste bien ».' }),
        L('lubilu', 'lubilu', 'vitesse', 'nom', { af: ['course'], cl: '11 (lu-)', ex: ['Moto udi wenda ne lubilu.', 'La moto roule à toute vitesse.'] })
      ],
      phrases: [
        P('Ndi nya ku Kananga ne bisi.', 'Je vais à Kananga en bus.'),
        P('Udi uya ne cinyi ?', 'Tu y vas comment ?', { vf: ['Avec quoi y vas-tu ?'] }),
        P('Meba bungi munyi ?', "Combien d'heures ?"),
        P('Tudi tushala meba asatu mu bisi.', 'Nous restons trois heures dans le bus.', { av: true }),
        P('Ndi mfuma ku Mbujimayi.', 'Je viens de Mbuji-Mayi.'),
        P('Kudi kule anyi ?', "C'est loin ?"),
        P('Tatu udi uya ku mudimu ku makasa.', 'Papa va au travail à pied.'),
        P('Moto udi wenda ne lubilu.', 'La moto roule à toute vitesse.')
      ],
      exercices: [
        T('Ndi nya ku Kananga ___ bisi.', 'Je vais à Kananga en bus.', ['ne', 'ku', 'mu'], 0, 'Pour le moyen de transport : ne, « avec ».'),
        T('Tatu udi uya ku mudimu ___ makasa.', 'Papa va au travail à pied.', ['ku', 'ne', 'pa'], 0, "À pied, c'est l'exception : ku makasa, « aux pieds »."),
        C("Comment demande-t-on « combien d'heures ? » ?", ['Meba bungi munyi ?', 'Diba kayi ?', 'Meba kuepi ?'], 0, "Diba kayi ? demande l'heure qu'il est ; meba bungi munyi ? demande une durée."),
        T('Ndi ___ ku Mbujimayi.', 'Je viens de Mbuji-Mayi.', ['mfuma', 'ufuma', 'bafuma'], 0, 'Avec « je », le f devient mf : ndi mfuma.'),
        C('« Udi uya ne cinyi ? » veut dire…', ['Tu y vas avec quoi (comment) ?', 'Avec qui y vas-tu ?', 'Quand y vas-tu ?'], 0, 'ne cinyi, avec quoi : on demande le moyen de transport.'),
        T('Tudi tushala meba ___ mu bisi.', 'Nous restons trois heures dans le bus.', ['asatu', 'isatu', 'basatu'], 0, 'meba, pluriel de diba, est en ma- : asatu.'),
        C('Pourquoi dit-on « ne ndeke » mais « ku makasa » ?', ['On voyage « avec » un véhicule, mais « aux pieds » quand on marche', 'Ndeke est un nom de personne', "Il n'y a pas de différence"], 0, 'ne : avec (bisi, moto, ndeke). Pour la marche : ku makasa.'),
        T('Moto udi wenda ne ___ .', 'La moto roule à toute vitesse.', ['lubilu', 'luendu', 'lukasu'], 0, "lubilu, la vitesse. Luendu, c'est le voyage ; lukasu, la houe !")
      ],
      scene: {
        decor: 'arret-bus', moment: 'matin', paysage: 'savane',
        personnages: [
          Pe('Mamu Biaya', 'aine', 'f', 'pagne', 'brun', 'gris', 'assis', 'droite', null, 'Udi ufuma kuepi ?'),
          ngandu('assis', 'gauche', 'Ndi mfuma ku Mbujimayi.', 'cartable')
        ],
        objets: ['taxi-bus', 'route'],
        recit: "Neuf heures, au bord de la route entre Mbuji-Mayi et Kananga. Le bus s'est arrêté pour laisser descendre des passagers. Mamu Biaya, une vieille dame assise à côté de Ngandu, engage la conversation.",
        echange: [
          E('Mamu Biaya', 'Udi ufuma kuepi, muananyi ?', "D'où viens-tu, mon enfant ?"),
          E('Ngandu', 'Ndi mfuma ku Mbujimayi.', 'Je viens de Mbuji-Mayi.'),
          E('Ngandu', 'Kananga kudi kule anyi ?', "Kananga, c'est encore loin ?"),
          E('Mamu Biaya', 'Kudi kule kakese.', "C'est encore un peu loin.")
        ]
      },
      situations: [
        S("Un camarade demande comment tu vas à l'école. Tu y vas à pied.", ['Ndi nya ku makasa.', 'Ndi nya ne bisi.', 'Ndi nya ne ndeke.'], 0, 'ku makasa, à pied. En avion pour aller à l’école, ce serait du luxe !'),
        S("Ton oncle veut savoir comment tu viendras à Kananga. Tu prendras le bus.", ['Ndi nya ne bisi.', 'Ndi nya ku makasa.', 'Ndi mfuma ku Mbujimayi.'], 0, 'ne bisi, en bus (« avec le bus »).'),
        S("Avant de partir, tu veux savoir combien d'heures durera le voyage.", ['Meba bungi munyi ?', 'Diba kayi ?', 'Udi uya ne cinyi ?'], 0, "meba bungi munyi ?, combien d'heures. Diba kayi ? demanderait l'heure qu'il est."),
        S("Une passagère demande d'où tu viens. Tu viens de Mbuji-Mayi.", ['Ndi mfuma ku Mbujimayi.', 'Ndi nya ku Mbujimayi.', 'Ndi muena Kananga.'], 0, "ndi mfuma, je viens de. Ndi nya, je vais : c'est l'inverse !")
      ]
    },
    {
      id: 'u18-l4', titre: "Allô, tonton ?", type: 'dialogue',
      lex: [
        L('kuteleja', 'kuteleja', 'écouter', 'verbe', { af: ['entendre'], ex: ['Ciena nkuteleja bimpe to.', "Je ne t'entends pas bien."], av: true })
      ],
      dialogue: {
        contexte: "Midi passé, à Kananga. Ngandu s'est perdu dans les rues autour du marché. Il appelle son oncle, Tatu Kalala, depuis le bord de la route ; la ligne est mauvaise.",
        personnes: { A: 'Ngandu', B: 'Tatu Kalala' },
        repliques: [
          R('A', 'Manseba, moyo ! Ndi Ngandu.', "Tonton, bonjour ! C'est Ngandu."),
          R('B', 'Moyo, Ngandu ! Udi kuepi ?', 'Bonjour, Ngandu ! Où es-tu ?'),
          R('A', 'Ngakafika ku Kananga. Bisi wakaimana kuno.', 'Je suis arrivé à Kananga. Le bus s’est arrêté ici.'),
          R('B', 'Ciena nkuteleja bimpe to. Wakafika anyi ?', "Je ne t'entends pas bien. Tu es arrivé ?", true),
          R('A', 'Eyo, ngakafika ! Nzubu webe udi kule anyi ?', 'Oui, je suis arrivé ! Ta maison est loin ?'),
          R('B', 'Kudi kule kakese. Banda pa moto.', "C'est un peu loin. Prends une moto."),
          R('A', 'Ndi ntuluka kuepi ?', 'Je descends où ?'),
          R('B', 'Ku cisalu, ku luseka lua ekeleziya. Ndi nkuindila.', "Au marché, à côté de l'église. Je t'attends.", true),
          R('A', 'Bimpe. Meba bungi munyi ne moto ?', 'D’accord. Combien de temps à moto ?'),
          R('B', 'Kakese be. Lua lukasa !', 'Très peu. Viens vite !')
        ]
      },
      exercices: [
        C('Où se trouve Ngandu quand il appelle ?', ["À l'endroit où le bus s'est arrêté, à Kananga", 'Chez lui, à Mbuji-Mayi', "Devant l'église"], 0, '« Ngakafika ku Kananga. Bisi wakaimana kuno. »'),
        C("Que conseille l'oncle pour venir chez lui ?", ['Prendre une moto', 'Venir à pied', 'Attendre le bus du soir'], 0, '« Banda pa moto » : monte sur une moto.'),
        C('Où Ngandu doit-il descendre ?', ["Au marché, à côté de l'église", "Devant l'hôpital", 'Au bord de la rivière'], 0, '« Ku cisalu, ku luseka lua ekeleziya. »'),
        C("Pourquoi l'oncle demande-t-il deux fois si Ngandu est arrivé ?", ["Il ne l'entend pas bien au téléphone", 'Il est fâché', "Il n'aime pas les motos"], 0, '« Ciena nkuteleja bimpe to » : je ne t’entends pas bien.')
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ngandu('parle', 'droite', 'Manseba, moyo ! Ndi Ngandu.', 'telephone'),
          Pe('Conducteur de moto', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'debout', 'gauche')
        ],
        objets: ['moto', 'eglise'],
        recit: "Midi et demi. Ngandu, téléphone collé à l'oreille, se bouche l'autre oreille pour couvrir le bruit des motos. Un conducteur de moto-taxi attend à côté, prêt à démarrer."
      },
      situations: [
        S("Au téléphone, la voix de ton ami grésille. Tu lui dis que tu ne l'entends pas bien.", ['Ciena nkuteleja bimpe to.', 'Ciena mumanye to.', 'Ndi nkubikila.'], 0, 'nkuteleja, je t’écoute, je t’entends (n- je, -ku- te). Ciena mumanye to, je ne sais pas.', true),
        S("Sur la moto, tu ne sais pas où descendre. Tu le demandes à ton oncle au téléphone.", ['Ndi ntuluka kuepi ?', 'Ndi mpatuka kuepi ?', 'Udi uya ne cinyi ?'], 0, 'ntuluka, je descends (d’un véhicule). Mpatuka, je sors (d’une maison).'),
        S("Ta cousine t'attend et trouve que tu traînes. Elle te dit de venir vite.", ['Lua lukasa !', 'Indila kuno.', 'Shofele, imana kuno !'], 0, 'lua, viens ; lukasa, vite.')
      ]
    }
  ]
};
