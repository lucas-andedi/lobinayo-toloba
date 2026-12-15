// Niveau 3, unité 25 : Routes, pistes et fleuve (contrat §10).
// Vocabulaire du programme national (3e année, « Mto Kongo », « Kinga ya mjomba »,
// semaine « Barabara - wanda - jito » ; 2e année, « njia ya maji : mashua na
// mutumbwi ») : barabara, jito, mashua, ngambo, matope, vumbi, kuogelea, bahari.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u25',
  titre: 'Routes, pistes et fleuve',
  objectif: "Parler de l'état des routes et des pistes, du lac, du fleuve et du port, et dire ce qui est fait (la route est réparée, le pont a été construit) avec le passif.",
  grammaire: ['g-kutendwa'],
  nomsPropres: 'kalemie sudi kalunga ngoy kaseya moba lukuga tanganyika tanzania kongo',
  // Les passifs de kupakua (pakuliwa) et de kuharibu (haribiwa) ne sont pas reconnus seuls par le contrôle.
  formes: { 'u25-l3': ['iliharibiwa', 'imeharibiwa', 'inaharibiwa', 'wanapakuliwa', 'inapakuliwa', 'yanapakuliwa', 'ilipakuliwa', 'itapakiwa', 'itawekwa'] },
  culture: {
    titre: 'Kalemie, entre la boue et le lac',
    texte: "Kalemie, chef-lieu du Tanganyika, est un port sur la rive ouest du lac Tanganyika, à l'endroit où la rivière Lukuga sort du lac pour rejoindre le Lualaba. Le lac est immense : environ 670 kilomètres de long, et c'est le deuxième lac le plus profond du monde. Sur l'autre rive, la ngambo, il y a la Tanzanie. Entre Kalemie, Moba, Uvira et Kigoma, les gens et les marchandises voyagent en baleinière, ces grands bateaux de bois à moteur, souvent trop chargés quand le lac se lève.\n\nSur terre, c'est autre chose. Les routes goudronnées sont rares ; la plupart des pistes sont en terre rouge. En saison sèche, la poussière couvre tout ; en saison des pluies, les camions s'enlisent et restent bloqués parfois des jours entiers, pendant que les passagers poussent ou attendent. Les livres de l'école le résument ainsi : « Katika njia ya maji tunakuwa na mashua na mutumbwi », sur la voie d'eau, nous avons la barque et la pirogue."
  },
  fiche: {
    id: 'g-kutendwa',
    titre: 'La route est réparée : le passif en -wa',
    resume: "Pour dire ce que subit une chose, sans dire qui agit, on glisse -w- avant le -a final : kujenga (construire) → kujengwa (être construit). Daraja lilijengwa : le pont a été construit. Celui qui agit vient après na : na mvua, par la pluie.",
    blocs: [
      tx("Quand on parle des routes et des ponts, on ne sait souvent pas qui a fait le travail, ou ça n'a pas d'importance : « la route est réparée », « le pont a été construit ». C'est le passif. En kiswahili, on le fabrique en glissant un -w- juste avant le -a de la fin du verbe. Le sujet est la chose qui subit, et le verbe s'accorde avec elle, à tous les temps que tu connais."),
      tab(['Verbe', 'Passif', 'Exemple'], [
        ['kujenga (construire)', 'kujengwa', 'Daraja lilijengwa mwaka jana. (Le pont a été construit l\'an dernier.)'],
        ['kutengeneza (réparer)', 'kutengenezwa', 'Barabara inatengenezwa. (La route est en réparation.)'],
        ['kuziba (boucher)', 'kuzibwa', 'Mashimo yamezibwa. (Les trous ont été bouchés.)'],
        ['kusukuma (pousser)', 'kusukumwa', 'Lori lilisukumwa na watu. (Le camion a été poussé par des gens.)'],
        ['kupakia (charger)', 'kupakiwa', 'Mizigo inapakiwa. (Les bagages sont chargés.)'],
        ['kuharibu (abîmer)', 'kuharibiwa', 'Barabara iliharibiwa na mvua. (La route a été abîmée par la pluie.)'],
      ]),
      tx("Quand le verbe finit par deux voyelles, on ajoute -liw- ou -lew- : kupakua (décharger) → kupakuliwa, kufungua (ouvrir) → kufunguliwa. Les verbes qui ne finissent pas par -a, souvent venus de l'arabe, prennent -iwa : kuharibu → kuharibiwa, kujibu → kujibiwa. Pour dire PAR QUI, on ajoute na : Lori lilisukumwa na abiria, le camion a été poussé par les passagers."),
      ex(['Barabara inatengenezwa.', 'La route est en réparation.'], ['Daraja lilijengwa mwaka jana.', "Le pont a été construit l'an dernier."], ['Barabara iliharibiwa na mvua.', 'La route a été abîmée par la pluie.'], ['Abiria wanavushwa na mashua.', 'Les passagers sont transportés par la barque.']),
      ast("Les livres de l'école emploient beaucoup le passif : « Kucafua mto imekatazwa » (salir la rivière est interdit, unité 23), « nyumba zinajengwa » (les maisons sont construites). Imekatazwa, c'est justement le passif de kukataza, interdire : « ça a été interdit »."),
    ],
  },
  lecons: [
    {
      titre: 'La piste en saison des pluies',
      type: 'vocabulaire',
      mots: [
        nom('daraja', 'pont', 'madaraja', '5/6 (ji-/ma-)'),
        nom('matope', 'boue', null, '6 (ma-)', { note: "Toujours au pluriel : kuna matope mengi, il y a beaucoup de boue." }),
        nom('vumbi', 'poussière', null, '5/6 (ji-/ma-)', { note: "Les livres de l'école disent aussi kivumbi." }),
        nom('lami', 'goudron', null, '9/10 (n-)', { autres: ['asphalte'], note: "Barabara ya lami : une route goudronnée." }),
        verbe('kuharibika', 'tomber en panne', { autres: ["s'abîmer", 'se gâter'], note: "Gari limeharibika : la voiture est en panne. Barabara imeharibika : la route est abîmée." }),
        nom('lori', 'camion', 'malori', '5/6 (ji-/ma-)', { note: "On entend aussi « kamio », du français camion.", v: true }),
        verbe('kukwama', "s'enliser", { autres: ['être bloqué', 'être coincé'] }),
        m('polepole', 'doucement', 'adverbe', { autres: ['lentement', 'prudemment'], note: "À ne pas confondre avec pole, « courage, désolé ». Le proverbe : pole pole ndio mwendo." }),
      ],
      phrases: [
        p('Barabara hii ina mashimo mengi.', 'Cette route a beaucoup de trous.'),
        p('Leo kuna matope mengi.', "Aujourd'hui, il y a beaucoup de boue."),
        p('Barabara ya udongo ina vumbi.', 'La route en terre est poussiéreuse.'),
        p('Lori limekwama katika matope.', 'Le camion est enlisé dans la boue.'),
        p('Gari letu limeharibika.', 'Notre voiture est en panne.'),
        p('Daraja hili ni jipya.', 'Ce pont est neuf.'),
        p('Mjini kuna barabara za lami.', 'En ville, il y a des routes goudronnées.'),
        p('Dereva, polepole!', 'Chauffeur, doucement !'),
      ],
    },
    {
      titre: 'Le port de Kalemie',
      type: 'vocabulaire',
      mots: [
        nom('mashua', 'barque', 'mashua', '9/10 (n-)', { autres: ['baleinière', 'bateau'], note: "Le grand bateau de bois, souvent à moteur, du lac Tanganyika : la baleinière." }),
        nom('ngambo', 'autre rive', null, '9/10 (n-)', { autres: ["l'autre côté"], note: "Ngambo ya ziwa : l'autre rive du lac. En Tanzanie, on écrit ng'ambo." }),
        verbe('kupakia', 'charger', { autres: ['embarquer'], note: "Kupakia mizigo : charger les bagages." }),
        verbe('kupakua', 'décharger', { note: "Le contraire de kupakia. Il veut aussi dire servir le repas dans les assiettes." }),
        nom('jito', 'fleuve', 'majito', '5/6 (ji-/ma-)', { autres: ['grande rivière'], note: "Les livres de l'école : « Jito ni mto mkuu », le fleuve est une grande rivière. Jito Kongo : le fleuve Congo." }),
        verbe('kuogelea', 'nager'),
        nom('bahari', 'mer', 'bahari', '9/10 (n-)', { autres: ['océan'] }),
      ],
      phrases: [
        p('Mashua inaenda Moba.', 'La baleinière va à Moba.'),
        p('Wanapakia mizigo ndani ya mashua.', 'Ils chargent les bagages dans la baleinière.'),
        p('Wanapakua samaki bandarini.', 'Ils déchargent le poisson au port.'),
        p('Ngambo ya ziwa ni Tanzania.', "L'autre rive du lac, c'est la Tanzanie."),
        p('Jito Kongo ni refu sana.', 'Le fleuve Congo est très long.'),
        p('Ninajua kuogelea.', 'Je sais nager.'),
        p('Abiria wanashuka pwani.', 'Les passagers descendent sur la rive.'),
        p('Ziwa Tanganyika ni kama bahari.', 'Le lac Tanganyika est comme une mer.'),
      ],
    },
    {
      titre: 'La route est réparée',
      type: 'grammaire',
      fiche: 'g-kutendwa',
      mots: [
        verbe('kusukuma', 'pousser'),
        verbe('kuziba', 'boucher', { autres: ['fermer', 'obstruer'], note: "Kuziba mashimo : boucher les trous. Le proverbe : usipoziba ufa utajenga ukuta." }),
        verbe('kuharibu', 'abîmer', { autres: ['détruire', 'gâter'], note: "Kuharibu, c'est abîmer quelque chose ; kuharibika, c'est s'abîmer tout seul." }),
        verbe('kuvusha', 'faire traverser', { note: "De kuvuka, traverser : mvuvi anawavusha abiria, le pêcheur fait traverser les passagers." }),
      ],
      phrases: [
        p('Barabara inatengenezwa.', 'La route est en réparation.'),
        p('Daraja lilijengwa mwaka jana.', "Le pont a été construit l'an dernier."),
        p('Mashimo yamezibwa.', 'Les trous ont été bouchés.'),
        p('Mizigo inapakiwa ndani ya mashua.', 'Les bagages sont chargés dans la baleinière.'),
        p('Lori lilisukumwa na watu.', 'Le camion a été poussé par des gens.'),
        p('Barabara iliharibiwa na mvua.', 'La route a été abîmée par la pluie.'),
        p('Abiria wanavushwa na mashua.', 'Les passagers sont transportés par la barque.'),
      ],
      exercices: [
        t('Daraja lilijeng___ mwaka jana.', "Le pont a été construit l'an dernier.", ['wa', 'a', 'ia'], "Le passif glisse -w- avant le -a : jeng-w-a."),
        c('Comment dit-on « La route est en réparation » ?', ['Barabara inatengenezwa.', 'Barabara inatengeneza.', 'Barabara imetengeneza.'], "La route subit l'action : tengenez-w-a. Sans -w-, c'est la route qui répare quelque chose."),
        t('Lori lilisukumwa ___ watu.', 'Le camion a été poussé par des gens.', ['na', 'kwa', 'ya'], "Celui qui fait l'action, au passif, vient après na."),
        c('Quel est le passif de kupakia (charger) ?', ['kupakiwa', 'kupakuliwa', 'kupakiana'], "Paki-w-a : être chargé. Kupakuliwa, c'est être déchargé."),
        t('Mashimo ___.', 'Les trous ont été bouchés.', ['yamezibwa', 'yamezibika', 'wamezibwa'], "Mashimo est un nom en ma- : ya-me-zib-w-a."),
        c('« Barabara iliharibiwa na mvua » veut dire :', ['La route a été abîmée par la pluie.', 'La pluie a été abîmée par la route.', 'La route abîmera la pluie.'], "Barabara subit l'action, et na mvua dit qui l'a faite : la pluie."),
        c('Quel est le passif de kupakua (décharger) ?', ['kupakuliwa', 'kupakuwa', 'kupakiwa'], "Pakua finit par deux voyelles : on ajoute -liw-, paku-liw-a."),
        t('Abiria wana___ na mashua.', 'Les passagers sont transportés par la barque.', ['vushwa', 'vusha', 'vuka'], "Kuvusha (faire traverser), au passif : vush-w-a, être transporté de l'autre côté."),
      ],
    },
    {
      titre: 'La baleinière de Moba',
      type: 'dialogue',
      mots: [
        verbe('kuokoa', 'sauver', { autres: ['secourir'] }),
        m('jaketi la kuokolea', 'gilet de sauvetage', 'expression', { note: "Jaketi : la veste ; kuokolea, pour sauver. On dit aussi koti la kuokoa maisha.", v: true }),
        m('hali ya hewa', 'le temps', 'expression', { autres: ['la météo'], note: "Mot à mot « l'état de l'air ». Hali ya hewa ni nzuri : il fait beau." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Mercredi, en fin de matinée, au port de Kalemie. Sudi, 16 ans, doit rejoindre son oncle à Moba, plus au sud, au bord du lac. Il s'adresse au capitaine d'une baleinière qui charge des sacs de farine.",
        personnes: { A: 'Sudi', B: 'Nahoza Kaseya' },
        repliques: [
          r('A', 'Habari, nahoza. Mashua ya Moba inaondoka lini?', 'Bonjour, capitaine. La baleinière de Moba part quand ?'),
          r('B', 'Leo saa kumi jioni, kama hali ya hewa ni nzuri.', "Aujourd'hui à seize heures, si le temps est beau.", { v: true }),
          r('A', 'Safari ni ya muda gani?', 'Le voyage dure combien de temps ?'),
          r('B', 'Usiku mzima. Tutafika asubuhi.', 'Toute la nuit. Nous arriverons le matin.'),
          r('A', 'Mizigo yangu itapakiwa wapi?', 'Où mes bagages seront-ils chargés ?'),
          r('B', 'Itawekwa nyuma ya mashua.', "Ils seront mis à l'arrière du bateau."),
          r('A', 'Na kama mawimbi ni makubwa?', 'Et si les vagues sont fortes ?'),
          r('B', 'Usiogope. Kila abiria anapewa jaketi la kuokolea.', "N'aie pas peur. Chaque passager reçoit un gilet de sauvetage.", { v: true }),
          r('A', 'Vizuri. Tiketi ni bei gani?', 'Très bien. Combien coûte le billet ?'),
          r('B', 'Faranga elfu makumi tatu.', 'Trente mille francs.'),
        ],
      },
      exercices: [
        c('À quelle heure part la baleinière ?', ['À seize heures', 'À dix heures du matin', 'À minuit'], "« Saa kumi jioni » : à l'heure swahilie, qui compte à partir de six heures du matin, la dixième heure, soit seize heures."),
        c('Combien de temps dure le voyage ?', ['Toute la nuit', 'Une heure', 'Trois jours'], "« Usiku mzima. Tutafika asubuhi » : toute la nuit, on arrive le matin."),
        c('Où seront mis les bagages ?', ["À l'arrière du bateau", 'Sur le toit', 'Chez le capitaine'], "« Itawekwa nyuma ya mashua » : ils seront mis à l'arrière."),
        c('Que reçoit chaque passager ?', ['Un gilet de sauvetage', 'Un repas', 'Une couverture'], "« Jaketi la kuokolea » : un gilet de sauvetage."),
      ],
    },
  ],
};
