// Unité 16 (niveau 2) : La cuisine. Le feuilleton : Tshilanda, quatorze ans,
// prépare seule le repas de midi pour la première fois, à Mbuji-Mayi, sous l'œil
// de sa mère, Mamu Tshibola, avec l'aide (pas toujours utile) de son petit frère
// Mukendi. Les ustensiles, la préparation, les ordres de maman, puis la
// dégustation : il manque du sel.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { nyingu: 'marmite', mbabula: 'mbabula', cinu: 'mortier', nkutu: 'cuillere' };

export const fiches = [
  {
    id: 'g-imperatif',
    titre: "Coupe ! Ne coupe pas ! : l'impératif",
    resume: "Pour donner un ordre, on prend le verbe sans ku- ; on ajoute -ku pour être poli, -yi pour parler à plusieurs ; pour défendre, on dit ku-…-i : kukoshi, ne coupe pas (devant i, le s s'écrit sh).",
    blocs: [
      texte("Dans la cuisine, on donne beaucoup d'ordres ! En ciluba, c'est facile : enlève le ku- de l'infinitif et tu as l'ordre pour une personne. Kukosa, couper : kosa !, coupe ! Kuteka, mettre sur le feu : teka !, mets sur le feu ! Tu connais déjà ce -ku qui adoucit tout (sombaku, mpeshaku) : kosaku, coupe s'il te plaît. Et si tu parles à plusieurs personnes, ajoute -yi : kosayi, coupez !"),
      tableau(['Verbe', 'À une personne', 'Poliment', 'À plusieurs'], [
        ['kukosa (couper)', 'Kosa !', 'Kosaku !', 'Kosayi !'],
        ['kuteka (mettre au feu)', 'Teka !', 'Tekaku !', 'Tekayi !'],
        ['kukanga (frire)', 'Kanga !', 'Kangaku !', 'Kangayi !'],
        ['kutemesha (allumer)', 'Temesha !', 'Temeshaku !', 'Temeshayi !']
      ]),
      texte("Pour défendre quelque chose, on remet ku- devant le verbe, et le a de la fin devient i : kukoshi, ne coupe pas (devant i, le s devient sh, comme dans le programme scolaire) ; kuteki, ne mets pas sur le feu. À plusieurs personnes, ku- devient kanu- : kanukoshi, ne coupez pas. Tu connais déjà kucinyi, n'aie pas peur. Et pour dire « faisons ! », on met tu- devant et -e à la fin : tuipike, préparons !"),
      tableau(['Verbe', 'Ne… pas ! (à une personne)', 'Ne… pas ! (à plusieurs)'], [
        ['kukosa (couper)', 'Kukoshi !', 'Kanukoshi !'],
        ['kuteka (mettre au feu)', 'Kuteki !', 'Kanuteki !'],
        ['kukanga (frire)', 'Kukangi !', 'Kanukangi !'],
        ['kuya (aller)', 'Kuyi !', 'Kanuyi !'],
        ['kucina (avoir peur)', 'Kucinyi !', 'Kanucinyi !']
      ]),
      exemples(
        X('Teka nyingu pa mbabula.', 'Mets la marmite sur le brasero.'),
        X('Kosayi matamata ne nsapola.', 'Coupez les tomates et les oignons.'),
        X('Kukangi mushipa mpindieu.', 'Ne fais pas frire le poisson maintenant.'),
        X('Kuteki nyingu mpindieu.', 'Ne mets pas la marmite sur le feu maintenant.'),
        X('Tuipike bidia !', 'Préparons le bidia !', true)
      ),
      astuce("La défense ressemble beaucoup à l'infinitif : kukosa, couper ; kukoshi, ne coupe pas. Seule la fin change (et le s devient sh devant i). Attention au piège de kudia, manger : la défense se dit kudi, ne mange pas… exactement comme kudi, « il y a ». C'est la situation qui tranche !")
    ]
  }
];

const tshilanda = (pose, regard, bulle = null, tient = null) => Pe('Tshilanda', 'ado', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const tshibola = (pose, regard, bulle = null, tient = null) => Pe('Mamu Tshibola', 'adulte', 'f', 'pagne', 'cacao', 'chignon', pose, regard, tient, bulle);
const mukendi = (pose, regard, bulle = null, tient = null) => Pe('Mukendi', 'enfant', 'm', 'tshirt', 'brun', 'ras', pose, regard, tient, bulle);

export const unite = {
  id: 'u16',
  titre: 'La cuisine',
  objectif: "Nommer les ustensiles de la cuisine, dire ce qu'on prépare, et donner des ordres ou des défenses : coupe, mets sur le feu, ne fais pas frire.",
  grammaire: ['g-imperatif'],
  culture: {
    titre: 'La cuisine de la cour',
    texte:
      "À Mbuji-Mayi comme dans tout le Kasaï, on cuisine souvent dehors, dans la cour : un mbabula au charbon de bois ou trois pierres et du bois de chauffe, une grande marmite, et le mortier pour piler les feuilles de manioc. Les matamba se pilent longtemps avant de cuire ; le bidia, lui, se prépare en versant la farine dans l'eau qui bout et en tournant avec force jusqu'à obtenir une pâte ferme. C'est un geste qui demande du bras, et les filles l'apprennent tôt en regardant leur mère.\n\nDans beaucoup de villages, le repas se prend encore à part : le père mange avec les garçons, la mère avec les filles et les petits. En ville, la famille mange plus souvent ensemble, mais on attend en général que le père soit rentré pour servir le plat principal."
  },
  lecons: [
    {
      id: 'u16-l1', titre: 'Les ustensiles', type: 'vocabulaire',
      lex: [
        L('nyingu', 'nyingu', 'marmite', 'nom', { af: ['casserole', 'pot'], pl: 'nyingu', cl: '9/10 (n-/n-)', ex: ['Nyingu udi pa mbabula.', 'La marmite est sur le brasero.'] }),
        L('mbabula', 'mbabula', 'brasero', 'nom', { af: ['réchaud à charbon'], pl: 'mbabula', cl: '9/10 (n-/n-)', note: 'Le réchaud en métal où l’on brûle du charbon de bois. Le mot est le même dans tout le Congo.', av: true }),
        L('cinu', 'cinu', 'mortier', 'nom', { pl: 'binu', cl: '7/8 (ci-/bi-)', ex: ['Cinu cidi mu cikuku.', 'Le mortier est dans la cuisine.'] }),
        L('nkutu', 'nkutu', 'cuillère', 'nom', { pl: 'nkutu', cl: '9/10 (n-/n-)', av: true }),
        L('muele', 'muele', 'couteau', 'nom', { pl: 'miele', cl: '3/4 (mu-/mi-)', ex: ['Muele udi pa mesa.', 'Le couteau est sur la table.'], av: true }),
        L('makala', 'makala', 'charbon de bois', 'nom', { cl: '6 (ma-)', ex: ['Makala adi mu mbabula.', 'Le charbon est dans le brasero.'], note: 'Un seul morceau : dikala.' }),
        L('cibuikilu', 'cibuikilu', 'couvercle', 'nom', { pl: 'bibuikilu', cl: '7/8 (ci-/bi-)', note: 'De kubuikila, couvrir.', av: true })
      ],
      phrases: [
        P('Nyingu udi pa mbabula.', 'La marmite est sur le brasero.'),
        P('Makala adi mu mbabula.', 'Le charbon de bois est dans le brasero.'),
        P('Cinu cidi mu cikuku.', 'Le mortier est dans la cuisine.'),
        P('Muele udi pa mesa.', 'Le couteau est sur la table.'),
        P('Mpeshaku nkutu.', "Donne-moi une cuillère, s'il te plaît."),
        P('Cibuikilu cia nyingu cidi kuepi ?', 'Où est le couvercle de la marmite ?'),
        P('Mamu udi ne nyingu ibidi.', 'Maman a deux marmites.'),
        P('Mukendi, angataku makala.', "Mukendi, prends le charbon, s'il te plaît."),
        P('Malonga ne nkutu bidi pa mesa.', 'Les assiettes et les cuillères sont sur la table.')
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          tshibola('parle', 'droite', 'Lelu wewe udi ulamba.'),
          tshilanda('rit', 'gauche', 'Nyingu udi kuepi ?'),
          mukendi('porte', 'gauche', null, 'seau')
        ],
        objets: ['mbabula', 'marmite', 'mortier'],
        recit: "Samedi, dix heures, dans la parcelle de la famille, à Mbuji-Mayi. Mamu Tshibola a décidé que Tshilanda, quatorze ans, préparerait le repas de midi : bidia, poisson frit et feuilles de manioc. Elle s'installe sur un petit banc pour surveiller.",
        echange: [
          E('Mamu Tshibola', 'Tshilanda, lelu wewe udi ulamba.', "Tshilanda, aujourd'hui, c'est toi qui cuisines."),
          E('Tshilanda', 'Eyo, mamu ! Nyingu udi kuepi ?', 'Oui, maman ! Où est la marmite ?'),
          E('Mamu Tshibola', 'Nyingu udi mu cikuku.', 'La marmite est dans la cuisine.')
        ]
      },
      situations: [
        S("Ta mère cherche la marmite. Elle est posée sur le brasero.", ['Nyingu udi pa mbabula.', 'Nyingu udi mu musulu.', 'Muele udi pa mesa.'], 0, 'pa mbabula, sur le brasero. Muele, c’est le couteau.'),
        S("Tu veux goûter la sauce mais tu n'as rien pour la prendre. Tu demandes une cuillère à ta sœur.", ['Mpeshaku nkutu.', 'Mpeshaku makala.', 'Mpeshaku cinu.'], 0, 'nkutu, la cuillère. Goûter la sauce avec du charbon ou un mortier, ce serait original !'),
        S("Ton frère demande où est le couteau. Il est sur la table.", ['Muele udi pa mesa.', 'Cinu cidi mu cikuku.', 'Makala adi mu mbabula.'], 0, 'muele, le couteau ; pa mesa, sur la table.'),
        S("Le feu du brasero faiblit. Tu demandes à ton petit frère d'apporter du charbon.", ['Mukendi, angataku makala.', 'Mukendi, angataku nkutu.', 'Mukendi, vula bisabata biebe.'], 0, 'makala, le charbon de bois : c’est lui qui fait vivre le mbabula.')
      ],
      plusLoin: [
        M('dikala', 'un morceau de charbon'),
        M('musau', 'pilon', true),
        M('munyungu', 'tamis', true),
        M('mulondo', 'cruche à eau', true),
        M('luesu', 'petite marmite en terre', true)
      ]
    },
    {
      id: 'u16-l2', titre: 'Préparer le repas', type: 'vocabulaire',
      lex: [
        L('kuipika', 'kuipika', 'cuire', 'verbe', { af: ['faire cuire', 'préparer (un plat)'], ex: ['Mamu udi uipika bidia.', 'Maman prépare le bidia.'] }),
        L('kuteka', 'kuteka', 'mettre sur le feu', 'verbe', { af: ['poser', 'placer'], ex: ['Teka nyingu pa mbabula.', 'Mets la marmite sur le brasero.'], note: 'Kuteka mayi pa mudilu : mettre l’eau à chauffer.' }),
        L('kusaba', 'kusaba', 'bouillir', 'verbe', { ex: ['Mayi adi asaba.', "L'eau bout."] }),
        L('kuboba', 'kuboba', 'être cuit', 'verbe', { af: ['cuire (tout seul)'], ex: ['Nkunde ibobele.', 'Les haricots sont cuits.'], note: 'Tu l’as vu dans le proverbe « Nkunde ya bangi ibobele ne mate ».' }),
        L('kukosa', 'kukosa', 'couper', 'verbe', { af: ['trancher'], ex: ['Ndi nkosa nsapola.', 'Je coupe les oignons.'] }),
        L('kutua', 'kutua', 'piler', 'verbe', { ex: ['Tshilanda udi utua matamba.', 'Tshilanda pile les feuilles de manioc.'] }),
        L('kukanga', 'kukanga', 'frire', 'verbe', { af: ['faire frire', 'griller à la poêle'], ex: ['Ndi nkanga mushipa.', 'Je fais frire le poisson.'] }),
        L('kutemesha', 'kutemesha', 'allumer (le feu)', 'verbe', { ex: ['Temesha mudilu.', 'Allume le feu.'], av: true }),
        L('kuosha', 'kuosha', 'griller', 'verbe', { af: ['rôtir au feu', 'brûler (quelque chose)'], ex: ['Tatu udi wosha munyinyi.', 'Papa grille la viande.'] })
      ],
      phrases: [
        P('Mamu udi uipika bidia.', 'Maman prépare le bidia.'),
        P('Teka nyingu pa mbabula.', 'Mets la marmite sur le brasero.'),
        P('Mayi adi asaba.', "L'eau bout."),
        P('Nkunde ibobele.', 'Les haricots sont cuits.', { av: true }),
        P('Ndi nkosa nsapola ne matamata.', 'Je coupe les oignons et les tomates.'),
        P('Tshilanda udi utua matamba.', 'Tshilanda pile les feuilles de manioc.'),
        P('Ndi nkanga mushipa.', 'Je fais frire le poisson.'),
        P('Temesha mudilu, Mukendi.', 'Allume le feu, Mukendi.'),
        P('Tatu udi wosha munyinyi.', 'Papa grille la viande.')
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          tshilanda('debout', 'droite', 'Mukendi, temesha mudilu !'),
          mukendi('assis', 'gauche', 'Eyo, yaya !'),
          tshibola('parle', 'gauche', 'Teka nyingu pa mbabula.')
        ],
        objets: ['mortier', 'mbabula', 'marmite', 'poisson'],
        recit: "Dix heures et demie. Tshilanda a pilé les feuilles de manioc dans le mortier, et ses bras le sentent. Il est temps de mettre l'eau à chauffer. Mukendi, accroupi devant le mbabula, souffle sur les braises.",
        echange: [
          E('Tshilanda', 'Mukendi, temesha mudilu !', 'Mukendi, allume le feu !'),
          E('Mukendi', 'Eyo, yaya !', 'Oui, grande sœur !'),
          E('Mamu Tshibola', 'Tshilanda, teka nyingu pa mbabula.', 'Tshilanda, mets la marmite sur le brasero.')
        ]
      },
      situations: [
        S("Ta mère demande si l'eau pour le bidia est prête. Elle bout à gros bouillons.", ['Mayi adi asaba.', 'Nkunde ibobele.', 'Teka nyingu pa mbabula.'], 0, 'asaba, elle bout. Nkunde ibobele parle des haricots cuits.'),
        S("Ton père demande ce que tu fais, un couteau à la main, devant les légumes.", ['Ndi nkosa nsapola ne matamata.', 'Ndi nkanga mushipa.', 'Tshilanda udi utua matamba.'], 0, 'nkosa, je coupe. Pour frire le poisson, il te faudrait une poêle, pas un couteau.'),
        S("Le brasero est froid et il faut cuisiner. Tu demandes à ton petit frère d'allumer le feu.", ['Temesha mudilu, Mukendi.', 'Jimayi mudilu !', 'Teka nyingu pa mbabula.'], 0, "temesha, allume. Jimayi, c'est « éteignez » : tout le contraire !"),
        S("Ta grand-mère goûte les haricots et demande s'ils sont prêts. Ils sont cuits.", ['Nkunde ibobele.', 'Mayi adi asaba.', 'Mamu udi uipika bidia.'], 0, 'ibobele, ils sont cuits.', true)
      ],
      plusLoin: [
        M('kusangisha', 'mélanger', true),
        M('kuubula', 'éplucher', true),
        M('bululu', 'amertume (bidi bululu : c’est amer)', true),
        M('kusonsola', 'attiser le feu', true),
        M('kuteka mayi', 'mettre l’eau à chauffer')
      ]
    },
    {
      id: 'u16-l3', titre: "Coupe ! Ne coupe pas ! : l'impératif", type: 'grammaire', fiche: 'g-imperatif',
      lex: [
        L('kuela', 'kuela', 'mettre', 'verbe', { af: ['verser', 'jeter', 'lancer'], ex: ['Ela mukele kakese.', 'Mets un peu de sel.'], note: 'Tu le connais dans kuela mbila, « lancer un cri ».' }),
        L('kubuikila', 'kubuikila', 'couvrir', 'verbe', { af: ['fermer avec un couvercle'], ex: ['Buikila nyingu.', 'Couvre la marmite.'] }),
        L('kupesha', 'kupesha', 'donner (à quelqu’un)', 'verbe', { ex: ['Pesha Mukendi diampa.', 'Donne du pain à Mukendi.'], note: 'Tu connais déjà mpeshaku, donne-moi s’il te plaît.' })
      ],
      phrases: [
        P('Ela mukele kakese.', 'Mets un peu de sel.'),
        P('Buikila nyingu.', 'Couvre la marmite.'),
        P('Kosayi matamata ne nsapola.', 'Coupez les tomates et les oignons.'),
        P('Kukangi mushipa mpindieu.', 'Ne fais pas frire le poisson maintenant.'),
        P('Tekaku nyingu pa mbabula.', "Mets la marmite sur le brasero, s'il te plaît."),
        P('Pesha Mukendi diampa.', 'Donne du pain à Mukendi.'),
        P('Kuteki nyingu mpindieu.', 'Ne mets pas la marmite sur le feu maintenant.'),
        P('Tuipike bidia !', 'Préparons le bidia !', { av: true })
      ],
      exercices: [
        T('___ nyingu pa mbabula !', 'Mets la marmite sur le brasero !', ['Teka', 'Tekayi', 'Kuteki'], 0, "À une seule personne : le verbe tout nu, teka. Tekayi est pour plusieurs ; kuteki veut dire « ne mets pas »."),
        T('___ matamata, bana !', 'Coupez les tomates, les enfants !', ['Kosayi', 'Kosa', 'Kukoshi'], 0, 'À plusieurs : -yi au bout, kosayi.'),
        T('___ mushipa mpindieu !', 'Ne fais pas frire le poisson maintenant !', ['Kukangi', 'Kanga', 'Kangayi'], 0, 'La défense : ku- devant, et le a final devient i : ku-kang-i.'),
        C('Comment demander poliment « Couvre la marmite » ?', ['Buikilaku nyingu.', 'Buikila nyingu !', 'Buikilayi nyingu.'], 0, "-ku adoucit l'ordre : buikilaku. Buikilayi s'adresse à plusieurs personnes."),
        C('Que veut dire « Kanucinyi ! » ?', ["N'ayez pas peur !", "N'aie pas peur !", 'Ayez peur !'], 0, 'kanu- : la défense adressée à plusieurs. Kucinyi, c’est pour une seule personne.'),
        T('___ bidia !', 'Préparons le bidia !', ['Tuipike', 'Ipika', 'Kuipiki'], 0, 'Pour « faisons ! » : tu- devant et -e à la fin, tu-ipik-e. Ipika, c’est « prépare ! » à une personne.', true),
        C('« Kudi » peut vouloir dire…', ['« il y a », mais aussi « ne mange pas ! » (de kudia)', 'seulement « il y a »', '« mange ! »'], 0, 'Kudi, c’est « il y a » ; c’est aussi la défense de kudia : ku-di, ne mange pas. La situation tranche.'),
        T('Ela mukele ___ .', 'Mets un peu de sel.', ['kakese', 'be', 'bungi'], 0, 'kakese, un peu. Avec bungi, beaucoup, la sauce serait immangeable !')
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          tshibola('montre', 'droite', 'Ela mukele kakese.'),
          tshilanda('ecoute', 'gauche', 'Eyo, mamu.', 'cuillere'),
          mukendi('parle', 'gauche', 'Mamu, ndi ne nzala !')
        ],
        objets: ['marmite', 'mbabula', 'sel'],
        recit: "Onze heures et demie. La sauce mijote et l'odeur des feuilles de manioc a déjà attiré Mukendi. Mamu Tshibola donne ses consignes depuis son banc, sans se lever.",
        echange: [
          E('Mamu Tshibola', 'Tshilanda, ela mukele kakese.', 'Tshilanda, mets un peu de sel.'),
          E('Tshilanda', 'Eyo, mamu.', 'Oui, maman.'),
          E('Mukendi', 'Mamu, ndi ne nzala !', "Maman, j'ai faim !"),
          E('Mamu Tshibola', 'Buikila nyingu, Tshilanda.', 'Couvre la marmite, Tshilanda.')
        ]
      },
      situations: [
        S("Ton frère veut mettre le poisson dans l'huile alors qu'elle est encore froide. Tu l'en empêches.", ['Kukangi mushipa mpindieu.', 'Kanga mushipa mpindieu.', 'Ndi nkanga mushipa.'], 0, 'kukangi, ne fais pas frire. Kanga, au contraire, lui dirait de le faire.'),
        S("Tu cuisines avec tes deux cousins. Tu leur demandes de couper les tomates et les oignons.", ['Kosayi matamata ne nsapola.', 'Kosa matamata ne nsapola.', 'Ndi nkosa nsapola ne matamata.'], 0, 'Ils sont deux : kosayi. Kosa ne s’adresse qu’à une personne.'),
        S("La sauce est fade. Tu dis à ta sœur d'ajouter un peu de sel.", ['Ela mukele kakese.', 'Buikila nyingu.', 'Kuteki nyingu mpindieu.'], 0, 'ela, mets ; mukele kakese, un peu de sel.'),
        S("Tes deux petits frères ont peur du gros chien du voisin. Tu les rassures.", ['Kanucinyi !', 'Kucinyi !', 'Mbua udi usuma.'], 0, 'Ils sont deux : kanucinyi, n’ayez pas peur. Leur dire que le chien mord ne les calmera pas !')
      ]
    },
    {
      id: 'u16-l4', titre: 'Il manque du sel', type: 'dialogue',
      lex: [
        L('dijinga', 'dijinga', 'besoin', 'nom', { af: ['envie'], cl: '5 (di-)', ex: ['Ndi dijinga ne mukele.', "J'ai besoin de sel."], note: 'Ndi dijinga ne… : « j’ai besoin de… ».' })
      ],
      dialogue: {
        contexte: "Midi moins le quart. Le bidia est prêt, la sauce de feuilles de manioc aussi. Mamu Tshibola vient goûter le travail de Tshilanda avant l'arrivée du père.",
        personnes: { A: 'Tshilanda', B: 'Mamu Tshibola' },
        repliques: [
          R('B', 'Tshilanda, matamba abobele anyi ?', 'Tshilanda, les feuilles de manioc sont cuites ?', true),
          R('A', 'Eyo, mamu. Tetaku.', 'Oui, maman. Goûte.', true),
          R('B', 'Bimpe. Kadi ela mukele kakese.', 'C’est bon. Mais mets un peu de sel.'),
          R('A', 'Kakuena mukele to ! Ndi dijinga ne mukele.', "Il n'y a plus de sel ! J'ai besoin de sel."),
          R('B', 'Mukendi neaye ku cisalu.', 'Mukendi ira au marché.'),
          R('A', 'Kadi mushipa ? Ndi nkanga mushipa mpindieu ?', 'Et le poisson ? Je le fais frire maintenant ?'),
          R('B', 'To, kukangi mpindieu. Indila tatu.', 'Non, ne le fais pas frire maintenant. Attends papa.'),
          R('A', 'Tatu neafike diba kayi ?', 'Papa arrivera à quelle heure ?'),
          R('B', 'Mu midi. Buikila nyingu.', 'À midi. Couvre la marmite.'),
          R('A', 'Eyo, mamu ! Lelu netudie bimpe !', "Oui, maman ! Aujourd'hui, on va bien manger !")
        ]
      },
      exercices: [
        C('Que manque-t-il dans la sauce ?', ['Du sel', "De l'huile", 'Des oignons'], 0, '« Ela mukele kakese… Kakuena mukele to ! »'),
        C('Qui ira au marché ?', ['Mukendi', 'Tshilanda', 'Le père'], 0, '« Mukendi neaye ku cisalu » : neaye, il ira.'),
        C('Pourquoi Tshilanda ne doit-elle pas encore frire le poisson ?', ['Il faut attendre le père', "Il n'y a plus d'huile", 'Le poisson est déjà cuit'], 0, '« Kukangi mpindieu. Indila tatu. »'),
        C('À quelle heure le père arrivera-t-il ?', ['À midi', 'Le soir', 'Demain'], 0, '« Mu midi. »')
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          tshilanda('parle', 'droite', 'Eyo, mamu. Tetaku.', 'cuillere'),
          tshibola('mange', 'gauche', 'Kadi ela mukele kakese.')
        ],
        objets: ['marmite', 'mbabula', 'poisson', 'assiette'],
        recit: "Midi moins le quart. Les assiettes attendent sur la table de la cour. Tshilanda tend une cuillère de sauce à sa mère et la regarde goûter, sans respirer."
      },
      situations: [
        S("Tu as fini les feuilles de manioc. Tu proposes à ta mère de goûter.", ['Tetaku, mamu.', 'Vula, mamu.', 'Kukangi, mamu.'], 0, 'tetaku, essaie s’il te plaît : ici, goûte.', true),
        S("Il n'y a plus de sel dans la maison et tu en as besoin pour la sauce.", ['Ndi dijinga ne mukele.', 'Ela mukele kakese.', 'Ndi nsumbisha mukele.'], 0, 'ndi dijinga ne…, j’ai besoin de… Nsumbisha voudrait dire que tu en vends !', true),
        S("Ta sœur veut servir le repas, mais votre père n'est pas encore rentré. Tu lui dis d'attendre papa.", ['Indila tatu.', 'Bikila polisi.', 'Lekela tatu.'], 0, 'indila, attends. Lekela tatu voudrait dire « laisse papa ».')
      ]
    }
  ]
};
