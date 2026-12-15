// Unité 24 (niveau 3, programme national) : Les artisans. Le feuilleton : Ilunga,
// quinze ans, à Mbuji-Mayi, passe les grandes vacances à apprendre un métier,
// comme le conseille le manuel de 3e année. La forge de Tatu Mbaya près du
// marché, les paniers de Kaku Mujinga, la leçon des métiers, puis une cliente
// qui commande une table à son oncle, Tatu Mpoyi, le menuisier.
// Vocabulaire du programme (« Midimu ya bianza », « Longa mudimu wa bianza ») :
// mudimu wa bianza, nsenda, kufula, biamu, musongi, kusonga, mpingu, kuluka,
// citunga, ciata, madiba, mabaya, budikadidi, kuibaka, mulombodi, dikuacisha,
// bubanji.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { mubaji: 'menuisier' };

export const fiches = [
  {
    id: 'g-metiers',
    titre: 'Du verbe au métier : kudima, mudimi',
    resume: "Beaucoup de noms de métiers viennent d'un verbe : on enlève ku-, on met mu- devant et le a final devient i. Kudima, cultiver : mudimi, le cultivateur ; au pluriel, badimi.",
    blocs: [
      texte("Tu connais déjà plusieurs noms de métiers sans le savoir : mudimi, mulobi, mutungi, mulongeshi. Ils sont tous fabriqués de la même façon, à partir du verbe qui dit ce que fait la personne. On enlève ku-, on met mu- devant, et le a de la fin devient i. Celui qui cultive, kudima, est un mudimi. Au pluriel, mu- devient ba-, comme pour toutes les personnes : badimi."),
      tableau(['Verbe', 'Le métier', 'Au pluriel'], [
        ['kudima (cultiver)', 'mudimi, cultivateur', 'badimi'],
        ['kuloba (pêcher)', 'mulobi, pêcheur', 'balobi'],
        ['kutunga (coudre)', 'mutungi, couturier', 'batungi'],
        ['kusonga (sculpter)', 'musongi, sculpteur', 'basongi'],
        ['kufunda (écrire)', 'mufundi, secrétaire', 'bafundi'],
        ['kulongesha (enseigner)', 'mulongeshi, enseignant', 'balongeshi'],
        ['kulombola (diriger)', 'mulombodi, directeur', 'balombodi']
      ]),
      texte("Regarde la dernière ligne : kulombola donne mulombodi, avec un d. Devant ce i final, le l du verbe devient d. Et quelques métiers, souvent très anciens, n'ont pas de verbe derrière eux : nsenda, le forgeron ; cilembi, le chasseur ; munganga, le médecin. Ceux-là, il faut les apprendre par cœur."),
      exemples(
        X('Tatu wanyi udi mudimi.', 'Mon père est cultivateur.'),
        X('Mutungi udi utunga bilamba.', 'Le couturier coud des habits.'),
        X('Musongi udi usonga mpingu.', 'Le sculpteur sculpte une statue.'),
        X('Balobi badi ku musulu.', 'Les pêcheurs sont à la rivière.'),
        X('Mufundi udi ufunda mukanda.', 'Le secrétaire écrit une lettre.'),
        X('Mulombodi wa cilongelu udi muimpe.', "Le directeur de l'école est gentil.")
      ),
      astuce("Pour retrouver le sens d'un métier inconnu, fais le chemin à l'envers : enlève mu- et le i, remets ku- et a. Muendeshi ? Kuendesha, conduire : c'est le chauffeur, ou le pilote de l'avion.")
    ]
  }
];

const ilunga = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Ilunga', 'ado', 'm', tenue, 'cacao', 'ras', pose, regard, tient, bulle);
const mpoyi = (pose, regard, bulle = null, tient = null) => Pe('Tatu Mpoyi', 'adulte', 'm', 'chemise', 'ebene', 'casquette', pose, regard, tient, bulle);

export const unite = {
  id: 'u24',
  titre: 'Les artisans',
  objectif: 'Nommer les artisans et leurs outils, dire ce qu’ils fabriquent, former un nom de métier à partir d’un verbe, et commander un objet.',
  grammaire: ['g-metiers'],
  culture: {
    titre: 'Mudimu wa bianza : le travail des mains',
    texte:
      "Le manuel de 3e année met ces mots dans la bouche d'un père : « Pendant les vacances, apprends un métier manuel. Ton grand-père était un grand forgeron. » Au Kasaï, le forgeron, nsenda, a longtemps été un personnage respecté : c'est lui qui fabriquait les houes, les haches et les couteaux sans lesquels on ne cultive pas. Les sculpteurs, basongi, taillent des statues, des tabourets et des masques dans le bois, et l'art des Baluba est connu dans les musées du monde entier. Les femmes tressent des nattes, biata, et des paniers, bitunga, en feuilles de palmier ou en raphia, et façonnent les marmites d'argile.\n\nAujourd'hui, à Mbuji-Mayi comme à Kananga, l'atelier du menuisier, du soudeur ou du couturier est au bord de la route, ouvert sur la rue. Les apprentis y entrent jeunes et apprennent en regardant. Le programme le dit franchement : un métier des mains donne de l'argent et la liberté, budikadidi, de ne dépendre de personne."
  },
  lecons: [
    {
      id: 'u24-l1', titre: 'À la forge', type: 'vocabulaire',
      lex: [
        L('mudimu-wa-bianza', 'mudimu wa bianza', 'artisanat', 'expression', { af: ['métier manuel', 'travail manuel'], ex: ['Ilunga udi ulonga mudimu wa bianza.', 'Ilunga apprend un métier manuel.'], note: 'Mot à mot « le travail des mains ». Bena midimu ya bianza : les artisans.' }),
        L('nsenda', 'nsenda', 'forgeron', 'nom', { pl: 'bansenda', cl: '1a/2 (ba-)', ex: ['Kaku wanyi uvua nsenda munene.', 'Mon grand-père était un grand forgeron.'] }),
        L('kufula', 'kufula', 'forger', 'verbe', { ex: ['Nsenda udi ufula biamu.', 'Le forgeron forge des outils.'] }),
        L('biamu', 'biamu', 'outils en fer', 'nom', { af: ['fer', 'objets en fer'], cl: '8 (bi-)', ex: ['Nsenda udi ufula biamu bia kudima.', 'Le forgeron forge des outils pour cultiver.'] }),
        L('nyundu', 'nyundu', 'marteau', 'nom', { cl: '9/10 (n-)', ex: ['Nsenda udi ne nyundu.', 'Le forgeron a un marteau.'], av: true }),
        L('musongi', 'musongi', 'sculpteur', 'nom', { pl: 'basongi', cl: '1/2 (mu-/ba-)', ex: ['Musongi udi usonga mpingu.', 'Le sculpteur sculpte une statue.'] }),
        L('kusonga', 'kusonga', 'sculpter', 'verbe', { af: ['tailler (le bois)'] }),
        L('mpingu', 'mpingu', 'statue', 'nom', { af: ['statuette'], cl: '9/10 (n-)', ex: ['Mpingu eyi idi milengele.', 'Ces statues sont belles.'] })
      ],
      phrases: [
        P('Ilunga udi ulonga mudimu wa bianza.', 'Ilunga apprend un métier manuel.'),
        P('Nsenda udi ufula biamu.', 'Le forgeron forge des outils.'),
        P('Tatu Mbaya udi ufula lukasu.', 'Papa Mbaya forge une houe.'),
        P('Nsenda udi ufula biamu bia kudima.', 'Le forgeron forge des outils pour cultiver.'),
        P('Nsenda udi ne nyundu.', 'Le forgeron a un marteau.', { av: true }),
        P('Kaku wanyi uvua nsenda munene.', 'Mon grand-père était un grand forgeron.'),
        P('Musongi udi usonga mpingu.', 'Le sculpteur sculpte une statue.'),
        P('Mpingu eyi idi milengele.', 'Ces statues sont belles.'),
        P('Mudimu wa bianza udi muimpe.', 'Le travail manuel est un bon métier.')
      ],
      scene: {
        decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          Pe('Tatu Mbaya', 'adulte', 'm', 'tshirt', 'ebene', 'ras', 'parle', 'droite', null, 'Ndi mfula lukasu.'),
          ilunga('ecoute', 'gauche', 'Tatu, udi wenza cinyi ?')
        ],
        objets: ['feu'],
        recit: "Lundi, huit heures, derrière le marché de Bipemba. Sous un toit de tôles, le feu de Tatu Mbaya rougit déjà. Ilunga, qui commence ses vacances d'apprenti, s'arrête pour regarder les étincelles.",
        echange: [
          E('Ilunga', 'Tatu, udi wenza cinyi ?', 'Papa, que fais-tu ?'),
          E('Tatu Mbaya', 'Ndi mfula lukasu.', 'Je forge une houe.'),
          E('Ilunga', 'Kaku wanyi uvua nsenda munene.', 'Mon grand-père était un grand forgeron.')
        ]
      },
      situations: [
        S("La houe de ton père s'est cassée. Il demande qui pourra en faire une neuve.", ['Nsenda udi ufula biamu.', 'Musongi udi usonga mpingu.', 'Mutungi udi utunga bilamba.'], 0, 'nsenda, le forgeron : il forge les outils.'),
        S("Un visiteur demande qui est l'homme qui taille un morceau de bois avec un couteau, sous l'arbre.", ['Udi musongi wa mpingu.', 'Udi nsenda.', 'Udi mulobi.'], 0, 'musongi : le sculpteur.'),
        S("Ton oncle demande ce que tu veux apprendre pendant les vacances.", ['Ndi musue kulonga mudimu wa bianza.', 'Ndi musue kulala.', 'Ndi musue kuya ku cisalu.'], 0, 'mudimu wa bianza : un métier manuel.'),
        S("Ta petite sœur demande avec quoi le forgeron frappe le fer rouge.", ['Nsenda udi ne nyundu.', 'Nsenda udi ne lukasu.', 'Nsenda udi ne cisui.'], 0, 'nyundu : le marteau.', true)
      ],
      plusLoin: [
        M('bansenda', 'les forgerons'),
        M('basongi ba mpingu', 'les sculpteurs'),
        M('bena midimu ya bianza', 'les artisans'),
        M('miele', 'des couteaux'),
        M('tusuyi', 'de petites haches', true),
        M('bikasu', 'des houes', true)
      ]
    },
    {
      id: 'u24-l2', titre: 'Paniers, nattes et planches', type: 'vocabulaire',
      lex: [
        L('kuluka', 'kuluka', 'tresser', 'verbe', { af: ['tisser'], ex: ['Kaku udi uluka citunga.', 'Grand-mère tresse un panier.'], note: 'Kuluka nsuki : tresser les cheveux.' }),
        L('citunga', 'citunga', 'panier', 'nom', { af: ['corbeille'], pl: 'bitunga', cl: '7/8 (ci-/bi-)' }),
        L('ciata', 'ciata', 'natte', 'nom', { pl: 'biata', cl: '7/8 (ci-/bi-)', ex: ['Ciata cidi panshi.', 'La natte est par terre.'] }),
        L('madiba', 'madiba', 'feuilles de palmier', 'nom', { af: ['palmes', 'raphia'], cl: '6 (ma-)', ex: ['Kaku udi uluka biata ne madiba.', 'Grand-mère tresse des nattes avec des feuilles de palmier.'], av: true }),
        L('mubumbi', 'mubumbi', 'potier', 'nom', { af: ['potière'], pl: 'babumbi', cl: '1/2 (mu-/ba-)', ex: ['Mubumbi udi wenza nyingu.', 'Le potier fait des marmites.'], note: 'De kubumba, façonner l’argile.', av: true }),
        L('mubaji', 'mubaji', 'menuisier', 'nom', { af: ['charpentier'], pl: 'babaji', cl: '1/2 (mu-/ba-)', ex: ['Mubaji udi wenza nkuasa.', 'Le menuisier fait des chaises.'], av: true }),
        L('mabaya', 'mabaya', 'planches', 'nom', { cl: '6 (ma-)', ex: ['Mubaji udi ne mabaya.', 'Le menuisier a des planches.'] }),
        L('budikadidi', 'budikadidi', 'indépendance', 'nom', { af: ['autonomie', 'liberté'], cl: '14 (bu-)', ex: ['Mudimu wa bianza udi ufila budikadidi.', "Le travail manuel donne l'indépendance."] })
      ],
      phrases: [
        P('Kaku udi uluka citunga.', 'Grand-mère tresse un panier.'),
        P('Ciata cidi panshi.', 'La natte est par terre.'),
        P('Kaku udi uluka biata ne madiba.', 'Grand-mère tresse des nattes avec des feuilles de palmier.', { av: true }),
        P('Mubumbi udi wenza nyingu.', 'Le potier fait des marmites.', { av: true, vf: ['La potière fait des marmites.'] }),
        P('Mubaji udi wenza nkuasa.', 'Le menuisier fait des chaises.', { av: true }),
        P('Mubaji udi ne mabaya.', 'Le menuisier a des planches.', { av: true }),
        P('Mudimu wa bianza udi ufila budikadidi.', "Le travail manuel donne l'indépendance."),
        P('Bitunga bidi ku cisalu.', 'Les paniers sont au marché.'),
        P('Nsenda ne mubaji badi bena midimu ya bianza.', 'Le forgeron et le menuisier sont des artisans.', { av: true })
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          Pe('Kaku Mujinga', 'aine', 'f', 'pagne', 'brun', 'gris', 'assis', 'droite', null, 'Ndi nduka citunga.'),
          ilunga('ecoute', 'gauche', 'Kaku, ndongeshaku !')
        ],
        objets: ['bassine', 'chaise'],
        recit: "Le soir, dans la parcelle. Kaku Mujinga, la grand-mère d'Ilunga, est assise sur une natte, un tas de feuilles de palmier à côté d'elle. Ses doigts vont si vite qu'Ilunga ne voit pas comment le panier prend forme.",
        echange: [
          E('Ilunga', 'Kaku, udi wenza cinyi ?', 'Grand-mère, que fais-tu ?'),
          E('Kaku Mujinga', 'Ndi nduka citunga ne madiba.', 'Je tresse un panier avec des feuilles de palmier.', true),
          E('Ilunga', 'Kaku, ndongeshaku !', "Grand-mère, apprends-moi, s'il te plaît !", true)
        ]
      },
      situations: [
        S("Ta mère cherche quelqu'un pour fabriquer une armoire en bois.", ['Mubaji udi wenza nkuasa ne mesa.', 'Mubumbi udi wenza nyingu.', 'Nsenda udi ufula biamu.'], 0, 'mubaji : le menuisier, qui travaille le bois.', true),
        S("Une cousine de Kinshasa demande ce que fait ta grand-mère avec ces feuilles de palmier.", ['Kaku udi uluka citunga.', 'Kaku udi ulamba bidia.', 'Kaku udi ukomba lupangu.'], 0, 'kuluka : tresser.'),
        S("Un invité arrive et il n'y a plus de chaise. Tu lui montres où s'asseoir.", ['Ciata cidi panshi.', 'Mubaji udi ne mabaya.', 'Bitunga bidi ku cisalu.'], 0, 'ciata : la natte, par terre.'),
        S("Ton ami se moque des métiers manuels. Tu lui réponds avec le programme de l'école.", ['Mudimu wa bianza udi ufila budikadidi.', 'Mudimu wa bianza udi mubi.', 'Ciata cidi panshi.'], 0, 'budikadidi : l’indépendance.')
      ],
      plusLoin: [
        M('bitunga', 'les paniers'),
        M('biata', 'les nattes'),
        M('kubumba', "façonner l'argile", true),
        M('nyingu ya buloba', 'les marmites en terre', true),
        M('kuluka nsuki', 'tresser les cheveux'),
        M('mutungi', 'le couturier')
      ]
    },
    {
      id: 'u24-l3', titre: 'Les noms de métiers', type: 'grammaire', fiche: 'g-metiers',
      lex: [
        L('kuibaka', 'kuibaka', 'construire', 'verbe', { af: ['bâtir'], ex: ['Tatu udi wibaka nzubu.', 'Papa construit une maison.'] }),
        L('mulombodi', 'mulombodi', 'directeur', 'nom', { af: ['chef', 'responsable'], pl: 'balombodi', cl: '1/2 (mu-/ba-)', note: 'De kulombola, diriger, conduire.' })
      ],
      phrases: [
        P('Tatu wanyi udi mudimi.', 'Mon père est cultivateur.'),
        P('Mutungi udi utunga bilamba.', 'Le couturier coud des habits.'),
        P('Musongi udi usonga mpingu.', 'Le sculpteur sculpte une statue.'),
        P('Balobi badi ku musulu.', 'Les pêcheurs sont à la rivière.'),
        P('Mufundi udi ufunda mukanda.', 'Le secrétaire écrit une lettre.'),
        P('Mulombodi wa cilongelu udi muimpe.', "Le directeur de l'école est gentil."),
        P('Tatu udi wibaka nzubu.', 'Papa construit une maison.')
      ],
      exercices: [
        T('Tatu wanyi udi ___.', 'Mon père est cultivateur.', ['mudimi', 'kudima', 'badimi'], 0, 'kudima → mudimi. Badimi, c’est le pluriel.'),
        C('Quel métier vient de kusonga, sculpter ?', ['musongi', 'mutungi', 'mulobi'], 0, 'ku-song-a → mu-song-i.'),
        C('Quel est le pluriel de mulobi ?', ['balobi', 'mulobi', 'milobi'], 0, 'Pour les personnes, mu- devient ba- : balobi.'),
        T('___ wa cilongelu udi muimpe.', "Le directeur de l'école est gentil.", ['Mulombodi', 'Mulombola', 'Kulombola'], 0, 'kulombola → mulombodi : le l devient d devant le i final.'),
        C('Que fait un muendeshi ?', ['Il conduit', 'Il pêche', 'Il cultive'], 0, 'muendeshi ← kuendesha, conduire.'),
        T('Mufundi udi ___ mukanda.', 'Le secrétaire écrit une lettre.', ['ufunda', 'udima', 'usonga'], 0, 'Le mufundi fait l’action de kufunda : il écrit.'),
        C('Lequel de ces métiers ne vient PAS d’un verbe en ku- ?', ['nsenda', 'mutungi', 'mudimi'], 0, 'nsenda, le forgeron, est un mot ancien, sans verbe derrière lui.'),
        C('Que veut dire « Tatu udi wibaka nzubu » ?', ['Papa construit une maison', 'Papa vend une maison', 'Papa balaie la maison'], 0, 'kuibaka : construire.')
      ],
      scene: {
        decor: 'salle-de-classe', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          Pe('Mamu Tshiamala', 'adulte', 'f', 'robe', 'cacao', 'chignon', 'parle', 'droite', 'craie', 'Kudima : mudimi.'),
          ilunga('ecrit', 'gauche', 'Kusonga : musongi !', 'uniforme')
        ],
        objets: ['tableau-noir', 'cahier'],
        recit: "Rentrée de septembre, à l'école d'Ilunga. Mamu Tshiamala demande à chacun ce qu'il a fait pendant les vacances. Ilunga parle de la forge et du sculpteur, et la maîtresse en profite pour écrire au tableau des verbes et des métiers.",
        echange: [
          E('Mamu Tshiamala', 'Kudima : mudimi.', 'Cultiver : le cultivateur.'),
          E('Ilunga', 'Kusonga : musongi !', 'Sculpter : le sculpteur !'),
          E('Mamu Tshiamala', 'Bimpe be ! Kuloba ?', 'Très bien ! Et pêcher ?')
        ]
      },
      situations: [
        S("On te demande le métier de ton père, qui cultive le manioc et le maïs.", ['Tatu wanyi udi mudimi.', 'Tatu wanyi udi mulobi.', 'Tatu wanyi udi mutungi.'], 0, 'mudimi : celui qui cultive.'),
        S("Au téléphone, ta tante demande où sont les hommes du village ce matin. Ils pêchent.", ['Balobi badi ku musulu.', 'Badimi badi ku cisalu.', 'Balongeshi badi ku kalasa.'], 0, 'balobi : les pêcheurs.'),
        S("Ta camarade demande qui signe les bulletins de l'école.", ['Mulombodi wa cilongelu.', 'Mutungi wa cilongelu.', 'Mulobi wa cilongelu.'], 0, 'mulombodi : le directeur.'),
        S("Ton petit frère demande ce que fait papa avec ces briques et ce ciment.", ['Tatu udi wibaka nzubu.', 'Tatu udi usonga mpingu.', 'Tatu udi uluka citunga.'], 0, 'kuibaka : construire.')
      ]
    },
    {
      id: 'u24-l4', titre: 'Une table chez le menuisier', type: 'dialogue',
      lex: [
        L('dikuacisha', 'dikuacisha', 'utilité', 'nom', { af: ['valeur', 'aide'], cl: '5 (di-)', note: 'Le programme : bena midimu ya bianza badi ne dikuacisha divule, les artisans sont très utiles.', av: true }),
        L('bubanji', 'bubanji', 'richesse', 'nom', { cl: '14 (bu-)', note: 'Même famille que mubanji, le riche.' })
      ],
      dialogue: {
        contexte: "Mercredi, à l'atelier de Tatu Mpoyi, au bord de la route de Bipemba. Mamu Kabedi, qui va marier sa fille, vient commander des meubles. Ilunga ponce une planche dans un coin.",
        personnes: { A: 'Mamu Kabedi', B: 'Tatu Mpoyi' },
        repliques: [
          R('A', 'Moyo, Tatu Mpoyi ! Udi mubaji anyi ?', "Bonjour, Papa Mpoyi ! C'est toi, le menuisier ?", true),
          R('B', 'Eyo, mamu. Udi musue cinyi ?', 'Oui, madame. Que veux-tu ?'),
          R('A', 'Ndi musue mesa ne nkuasa inayi.', 'Je veux une table et quatre chaises.'),
          R('B', 'Bimpe. Ndi ne mabaya mimpe.', "D'accord. J'ai de bonnes planches."),
          R('A', 'Kadi bungi kayi ?', 'Et combien ?'),
          R('B', 'Falanga binunu makumi atanu.', 'Cinquante mille francs.', true),
          R('A', 'Puekesha kakese, tatu !', 'Baisse un peu, papa !'),
          R('B', 'Binunu makumi anayi. Mudimu wa bianza udi ne dikuacisha !', "Quarante mille. Le travail des mains, ça a de la valeur !", true),
          R('A', 'Bimpe. Ilunga udi ulonga mudimu ewu anyi ?', "D'accord. Ilunga apprend ce métier ?"),
          R('B', 'Eyo. Mudimu wa bianza udi bubanji bunene.', 'Oui. Un métier manuel, c’est une grande richesse.')
        ]
      },
      exercices: [
        C('Que commande Mamu Kabedi ?', ['Une table et quatre chaises', 'Un panier', 'Une houe'], 0, '« Ndi musue mesa ne nkuasa inayi. »'),
        C('Quel est le prix final ?', ['Quarante mille francs', 'Cinquante mille francs', 'Quatre mille francs'], 0, 'Elle demande une baisse : binunu makumi anayi.'),
        C('Selon Tatu Mpoyi, un métier manuel, c’est…', ['une grande richesse', 'un travail fatigant', 'un métier de pauvre'], 0, '« Mudimu wa bianza udi bubanji bunene. »'),
        C('Qui apprend le métier dans l’atelier ?', ['Ilunga', 'Mamu Kabedi', 'La fille de Mamu Kabedi'], 0, '« Ilunga udi ulonga mudimu ewu anyi ? — Eyo. »')
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          Pe('Mamu Kabedi', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'parle', 'droite', null, 'Puekesha kakese, tatu !'),
          mpoyi('ecoute', 'gauche', 'Binunu makumi anayi.'),
          ilunga('assis', 'gauche')
        ],
        objets: ['table', 'chaise'],
        recit: "Midi, au bord de la route. Devant l'atelier de Tatu Mpoyi, une table neuve attend son vernis et des chaises sont empilées. Mamu Kabedi tâte le bois avant de parler prix."
      },
      situations: [
        S("Chez le menuisier, tu demandes une table pour la maison.", ['Ndi musue mesa.', 'Ndi musue citunga.', 'Ndi musue lukasu.'], 0, 'mesa : la table, que fait le menuisier.'),
        S("Le prix annoncé te paraît trop haut.", ['Puekesha kakese, tatu !', 'Bimpe be, tatu !', 'Tuasakidila, tatu !'], 0, 'puekesha : baisse (le prix).'),
        S("Un ami te demande pourquoi tu passes tes vacances à l'atelier. Tu reprends le mot de Tatu Mpoyi.", ['Mudimu wa bianza udi bubanji bunene.', 'Mudimu wa bianza udi mubi.', 'Ndi musue kulala.'], 0, 'bubanji : la richesse.')
      ]
    }
  ]
};
