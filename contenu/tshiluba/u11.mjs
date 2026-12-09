// Unité 11 (niveau 2) : Les urgences. Le feuilleton : Kapinga et son cousin
// Mbaya, à Mbuji-Mayi, quartier Dibindi. Le feu dans la cuisine de la voisine,
// le téléphone volé au marché, la chute à vélo au centre de santé, puis la
// petite Beya, venue de Kinshasa, perdue dans la foule du marché.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = { mudilu: 'feu', telefone: 'telephone', polisi: 'policier' };

export const fiches = [
  {
    id: 'g-objets',
    titre: 'Aide-moi, appelle-le : la personne dans le verbe',
    resume: "Pour dire « me, te, le, nous, vous, les », le ciluba glisse une petite syllabe dans le verbe, juste avant sa racine : ndi nkubikila, je t'appelle.",
    blocs: [
      texte("En français, tu dis « je t'appelle » : le petit « t' » se met devant le verbe. Le ciluba fait presque pareil, sauf qu'il colle cette syllabe à l'intérieur du verbe, juste avant la racine, et qu'on écrit le tout en un seul mot. Kubikila, appeler : ndi n-ku-bikila, je t'appelle ; udi u-mu-bikila, tu l'appelles ; badi ba-tu-bikila, ils nous appellent."),
      tableau(['Français', 'Dans le verbe', 'Exemple', 'Traduction'], [
        ['me', 'n- (m- devant b ou p, ng- devant une voyelle)', 'Udi umbikila.', 'Tu m’appelles.'],
        ['te', '-ku-', 'Ndi nkubikila.', 'Je t’appelle.'],
        ['le, la (une personne)', '-mu-', 'Ndi mmumona.', 'Je le vois.'],
        ['nous', '-tu-', 'Udi utubikila.', 'Il nous appelle.'],
        ['vous', '-nu-', 'Ndi nnubikila.', 'Je vous appelle.'],
        ['les (des personnes)', '-ba-', 'Ndi mbabikila.', 'Je les appelle.']
      ]),
      texte("La syllabe se place de la même façon à tous les temps. Au passé : polisi wakamukuata, le policier l'a attrapé ; ngakamumona, je l'ai vu. Au futur : netumukebe, nous le chercherons. Et dans un appel au secours : ngambuluisha, aide-moi, que tu adoucis avec -ku (ngambuluishaku) ou que tu lances à plusieurs avec -yi (ngambuluishayi)."),
      exemples(
        X('Polisi wakamukuata.', 'Le policier l’a attrapé.'),
        X('Ngakamumona mu cisalu.', 'Je l’ai vu au marché.'),
        X('Ngambuluishaku, mamu !', 'Aide-moi, maman, s’il te plaît !', true),
        X('Ngambuluishayi !', 'Aidez-moi !', true),
        X('Kucinyi, tudi tukuambuluisha.', 'N’aie pas peur, nous t’aidons.')
      ),
      astuce("Tu connais déjà ce mécanisme sans le savoir : mpeshaku, donne-moi s'il te plaît, c'est le n- de « moi » collé à pesha, donner à quelqu'un. Attention au piège : ngambuluisha tout seul veut dire « aide-moi », mais ndi ngambuluisha veut dire « j'aide ». Le petit ndi devant change tout.")
    ]
  }
];

const kapinga = (pose, regard, bulle = null, tient = null, tenue = 'robe') => Pe('Kapinga', 'ado', 'f', tenue, 'cacao', 'tresses', pose, regard, tient, bulle);
const mbaya = (pose, regard, bulle = null, tient = null) => Pe('Mbaya', 'ado', 'm', 'tshirt', 'brun', 'ras', pose, regard, tient, bulle);

export const unite = {
  id: 'u11',
  titre: 'Les urgences',
  objectif: "Appeler à l'aide, crier au feu ou au voleur, dire qu'on est blessé ou perdu, et rassurer quelqu'un qui a peur.",
  grammaire: ['g-objets'],
  culture: {
    titre: 'Mudilu ! Muivi ! Les cris que tout le quartier comprend',
    texte:
      "Dans les parcelles de Mbuji-Mayi, on cuisine souvent dehors, sur le mbabula ou sur un feu de bois. Le jour où le feu s'échappe, on ne fait pas de longue phrase : on crie « Mudilu ! », le feu !, deux ou trois fois, et les voisins arrivent avec des seaux. Du côté de Kananga, tu entendras aussi kapia pour le feu. Au marché, le cri d'alarme est « Muivi ! », au voleur !\n\nPour calmer quelqu'un, retiens « Kucinyi ! », n'aie pas peur. C'est ce que dit la maman au petit qui vient de tomber, et l'infirmière avant la piqûre. Et quand tout est fini, on souffle : « Kakuena bualu », il n'y a pas de problème, ce n'est rien."
  },
  lecons: [
    {
      id: 'u11-l1', titre: 'Au feu !', type: 'vocabulaire',
      lex: [
        L('mudilu', 'mudilu', 'feu', 'nom', { cl: '3 (mu-)', ex: ['Mudilu ! Mudilu !', 'Au feu ! Au feu !'], note: "C'est aussi le cri d'alarme quand quelque chose brûle. Du côté de Kananga, on dit souvent kapia.", av: true }),
        L('kupia', 'kupia', 'brûler', 'verbe', { af: ['prendre feu'], ex: ['Cikuku cidi cipia !', 'La cuisine brûle !'], note: "Pour ce qui brûle tout seul. Brûler quelque chose, griller, se dit kuosha." }),
        L('kunyema', 'kunyema', 'courir', 'verbe', { ex: ['Bana badi banyema.', 'Les enfants courent.'] }),
        L('lukasa', 'lukasa', 'vite', 'adverbe', { af: ['rapidement'], note: 'Lukasa lukasa : très vite, dépêche-toi !' }),
        L('kubikila', 'kubikila', 'appeler', 'verbe', { ex: ['Bikila munganga lukasa !', 'Appelle vite le médecin !'] }),
        L('kuela-mbila', 'kuela mbila', 'crier', 'expression', { af: ['appeler au secours', 'pousser un cri'], ex: ['Bantu badi bela mbila.', 'Les gens crient.'], note: "Mot à mot « lancer un cri » : kuela, lancer, et mbila, le cri, l'appel." }),
        L('kujima', 'kujima', 'éteindre', 'verbe', { ex: ['Jimayi mudilu !', 'Éteignez le feu !'], note: 'Jima : éteins (à une personne) ; jimayi : éteignez (à plusieurs).' }),
        L('bualu', 'bualu', 'affaire', 'nom', { af: ['problème', 'chose qui arrive'], pl: 'malu', cl: '14/6 (bu-/ma-)', ex: ['Bualu kayi ?', "Qu'est-ce qui se passe ?"], note: "Tu connais déjà son pluriel : malu, les nouvelles. Kakuena bualu : il n'y a pas de problème." })
      ],
      phrases: [
        P('Mudilu ! Mudilu !', 'Au feu ! Au feu !'),
        P('Cikuku cia mamu Ntumba cidi cipia.', 'La cuisine de maman Ntumba brûle.'),
        P('Mudilu udi mu cikuku.', 'Le feu est dans la cuisine.'),
        P('Bana badi banyema lukasa.', 'Les enfants courent vite.'),
        P('Bikila tatu lukasa !', 'Appelle vite papa !'),
        P('Bantu ba bungi badi bela mbila.', 'Beaucoup de gens crient.'),
        P('Jimayi mudilu ne mayi !', "Éteignez le feu avec de l'eau !"),
        P('Bualu kayi ?', "Qu'est-ce qui se passe ?", { vf: ["Qu'y a-t-il ?"] }),
        P('Kakuena bualu to.', "Il n'y a pas de problème.", { vf: ["Ce n'est rien."] })
      ],
      scene: {
        decor: 'cuisine-cour', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kapinga('porte', 'droite', 'Mudilu ! Mudilu !', 'seau'),
          Pe('Mamu Ntumba', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'montre', 'gauche', null, 'Bikila Mbaya lukasa !'),
          mbaya('court', 'gauche', 'Jimayi mudilu ne mayi !')
        ],
        objets: ['mbabula', 'feu', 'marmite'],
        recit: "Sept heures du soir, dans une parcelle du quartier Dibindi, à Mbuji-Mayi. Des braises tombées du mbabula ont pris dans le bois de chauffe entassé contre la cuisine de Mamu Ntumba, la voisine. Kapinga attrape le seau d'eau et crie.",
        echange: [
          E('Kapinga', 'Mudilu ! Mudilu !', 'Au feu ! Au feu !'),
          E('Mamu Ntumba', 'Bikila Mbaya lukasa !', 'Appelle vite Mbaya !'),
          E('Mbaya', 'Jimayi mudilu ne mayi !', "Éteignez le feu avec de l'eau !")
        ]
      },
      situations: [
        S("Tu vois des flammes sortir de la cuisine de ton voisin. Tu cries pour prévenir tout le monde.", ['Mudilu ! Mudilu !', 'Moyo wenu !', 'Netumonangane !'], 0, "Mudilu, le feu : c'est le cri d'alarme. On ne salue pas quand la cuisine brûle !"),
        S("Ton voisin passe en courant avec un seau. Tu lui demandes ce qui se passe.", ['Bualu kayi ?', 'Kakuena bualu to.', 'Malu mimpe.'], 0, "Bualu kayi ?, qu'est-ce qui se passe ? « Kakuena bualu », c'est la réponse quand tout va bien."),
        S("Le feu est encore petit et les voisins ont des seaux pleins. Tu leur dis de l'éteindre.", ['Jimayi mudilu ne mayi !', 'Bana badi banyema lukasa.', 'Mudilu udi mu cikuku.'], 0, "jimayi, éteignez (à plusieurs), ne mayi, avec de l'eau. Les deux autres phrases décrivent, elles ne demandent rien."),
        S("Le feu est éteint. Ta tante arrive, inquiète, et demande si tout va bien. Personne n'est blessé.", ['Kakuena bualu to.', 'Bualu kayi ?', 'Mudilu ! Mudilu !'], 0, "Kakuena bualu, il n'y a pas de problème. « Bualu kayi ? » serait sa question à elle.")
      ],
      plusLoin: [
        M('kapia', 'feu (mot entendu surtout vers Kananga)', true),
        M('kuosha', 'brûler quelque chose, griller'),
        M('lubilu', 'la course, la vitesse'),
        M('kusungila', 'sauver, secourir'),
        M('muishi', 'fumée', true)
      ]
    },
    {
      id: 'u11-l2', titre: 'Au voleur !', type: 'vocabulaire',
      lex: [
        L('muivi', 'muivi', 'voleur', 'nom', { af: ['voleuse'], cl: '1 (mu-)', ex: ['Muivi ! Muivi !', 'Au voleur ! Au voleur !'], note: "On dit aussi muibi. C'est le cri qu'on lance pour alerter les passants.", av: true }),
        L('kuiba', 'kuiba', 'voler', 'verbe', { af: ['dérober'], ex: ['Muivi wakiba telefone wanyi.', 'Le voleur a volé mon téléphone.'], note: 'Au passé, wa-ka-iba se fond en wakiba, comme wa-ka-enza donne wakenza.' }),
        L('telefone', 'telefone', 'téléphone', 'nom', { cl: '9/10 (n-)', note: 'Emprunté au français. On l’entend aussi prononcé telefoni.', av: true }),
        L('polisi', 'polisi', 'policier', 'nom', { af: ['police'], pl: 'bapolisi', cl: '1/2', note: 'Emprunté au français « police » : un policier, polisi ; des policiers, bapolisi.', av: true }),
        L('kukuata', 'kukuata', 'attraper', 'verbe', { af: ['saisir', 'tenir'], ex: ['Polisi wakakuata muivi.', 'Le policier a attrapé le voleur.'] }),
        L('kulekela', 'kulekela', 'laisser', 'verbe', { af: ['lâcher', 'arrêter de'], ex: ['Lekela telefone wanyi !', 'Lâche mon téléphone !'] }),
        L('kusokoma', 'kusokoma', 'se cacher', 'verbe', { ex: ['Muivi wakasokoma mu nzubu.', "Le voleur s'est caché dans la maison."] }),
        L('kuindila', 'kuindila', 'attendre', 'verbe', { ex: ['Tudi tuindila polisi.', 'Nous attendons le policier.'], note: "À quelqu'un : indilaku, attends s'il te plaît." })
      ],
      phrases: [
        P('Muivi ! Muivi !', 'Au voleur ! Au voleur !'),
        P('Muivi wakiba telefone wa Mbaya.', 'Le voleur a volé le téléphone de Mbaya.'),
        P('Bikila polisi lukasa !', 'Appelle vite la police !', { vf: ['Appelle vite un policier !'] }),
        P('Bapolisi badi bakeba muivi.', 'Les policiers cherchent le voleur.'),
        P('Polisi wakakuata muivi mu cisalu.', 'Le policier a attrapé le voleur au marché.'),
        P('Lekela telefone wanyi !', 'Lâche mon téléphone !'),
        P('Muivi wakasokoma mu nzubu.', "Le voleur s'est caché dans la maison."),
        P('Tudi tuindila polisi.', 'Nous attendons la police.', { vf: ['Nous attendons le policier.'] }),
        P('Ndi nkeba telefone wanyi.', 'Je cherche mon téléphone.'),
        P('Telefone wanyi udi kudi polisi.', 'Mon téléphone est chez le policier.')
      ],
      scene: {
        decor: 'marche', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          mbaya('montre', 'droite', 'Muivi ! Muivi !'),
          Pe('Tatu Kazadi', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'court', 'gauche', null, 'Bualu kayi ?'),
          kapinga('parle', 'gauche')
        ],
        objets: ['telephone', 'arachide'],
        recit: "Samedi, midi, au marché de Mbuji-Mayi. Un jeune homme vient d'arracher le téléphone de Mbaya et file entre les étals. Tatu Kazadi, un policier, arrive en courant.",
        echange: [
          E('Mbaya', 'Muivi ! Muivi !', 'Au voleur ! Au voleur !'),
          E('Tatu Kazadi', 'Bualu kayi ?', "Qu'est-ce qui se passe ?"),
          E('Mbaya', 'Muivi wakiba telefone wanyi !', 'Le voleur a volé mon téléphone !')
        ]
      },
      situations: [
        S("Au marché, un garçon arrache le sac d'une dame et s'enfuit. Tu alertes les gens autour.", ['Muivi ! Muivi !', 'Mudilu ! Mudilu !', 'Kakuena bualu to.'], 0, "Muivi, le voleur : c'est le cri pour le vol. Mudilu, c'est pour le feu."),
        S("Un inconnu tient ton téléphone et ne veut pas le rendre. Tu lui dis de le lâcher.", ['Lekela telefone wanyi !', 'Ndi nkeba telefone wanyi.', 'Muivi wakasokoma mu nzubu.'], 0, "lekela, lâche, laisse. « Ndi nkeba », je cherche : mais tu sais très bien où il est !"),
        S("Le voleur s'est enfui et ton ami est parti chercher un policier. Une dame demande pourquoi vous restez plantés là.", ['Tudi tuindila polisi.', 'Muivi udi mu nzubu.', 'Bikila polisi lukasa !'], 0, "tudi tuindila, nous attendons, polisi, le policier. Ton ami l'a déjà appelé.", true),
        S("Le soir, ta mère demande comment l'histoire s'est terminée. Le policier a attrapé le voleur.", ['Polisi wakakuata muivi.', 'Muivi wakasokoma mu nzubu.', 'Muivi wakiba telefone wa Mbaya.'], 0, "wakakuata, il a attrapé. La deuxième phrase dit que le voleur s'est caché : l'histoire ne serait pas finie.")
      ],
      plusLoin: [
        M('buivi', 'le vol (le fait de voler)', true),
        M('kusokoka', 'cacher quelque chose'),
        M('kuluangana', 'se battre', true),
        M('mvita', 'la guerre, la bagarre'),
        M('bapolisi', 'les policiers', true)
      ]
    },
    {
      id: 'u11-l3', titre: 'Aide-moi ! La personne dans le verbe', type: 'grammaire', fiche: 'g-objets',
      lex: [
        L('mputa', 'mputa', 'blessure', 'nom', { af: ['plaie'], pl: 'mputa', cl: '9/10 (n-/n-)', ex: ['Udi ne mputa ku dikasa.', 'Il a une blessure au pied.'] }),
        L('kupona', 'kupona', 'tomber', 'verbe', { ex: ['Mbaya wakapona panshi.', 'Mbaya est tombé par terre.'] }),
        L('mashi', 'mashi', 'sang', 'nom', { cl: '6 (ma-)', note: 'Toujours au pluriel, comme mayi : mashi adi…, le sang est…' }),
        L('kudila', 'kudila', 'pleurer', 'verbe', { ex: ['Muana udi udila.', "L'enfant pleure."] }),
        L('kucina', 'kucina', 'avoir peur', 'verbe', { af: ['craindre'], ex: ['Kucinyi !', "N'aie pas peur !"], note: "Kucinyi, « n'aie pas peur », est la phrase qui rassure. Tu verras cette forme d'ordre négatif avec la cuisine (unité 16)." })
      ],
      phrases: [
        P('Mbaya wakapona panshi.', 'Mbaya est tombé par terre.'),
        P('Udi ne mputa ku dikasa.', 'Il a une blessure au pied.'),
        P('Mashi adi panshi.', 'Il y a du sang par terre.', { vf: ['Le sang est par terre.'] }),
        P('Muana udi udila.', "L'enfant pleure."),
        P('Ndi nkubikila, Kapinga !', "Je t'appelle, Kapinga !"),
        P('Polisi wakamukuata.', "Le policier l'a attrapé."),
        P('Kucinyi, tudi tukuambuluisha.', "N'aie pas peur, nous t'aidons."),
        P('Ngambuluishaku, mamu !', "Aide-moi, maman, s'il te plaît !", { av: true })
      ],
      exercices: [
        T('Ndi ___ .', "Je t'appelle.", ['nkubikila', 'mmubikila', 'mbabikila'], 0, "-ku- veut dire « te » : n-ku-bikila. Mmubikila, ce serait « je l'appelle » ; mbabikila, « je les appelle »."),
        T('Polisi ___ .', "Le policier l'a attrapé.", ['wakamukuata', 'wakabakuata', 'wakakuata'], 0, "-mu- pour « le, la » (une personne) : wa-ka-mu-kuata. Avec -ba-, il en aurait attrapé plusieurs."),
        C('Que veut dire « udi umbikila » ?', ["tu m'appelles", "je t'appelle", 'il les appelle'], 0, "u- : tu ; m- : moi (le n- devient m- devant b). U-m-bikila : tu m'appelles."),
        T('Tatu udi ___ .', 'Papa nous appelle.', ['utubikila', 'unubikila', 'umubikila'], 0, '-tu- : nous. -nu- voudrait dire « vous », -mu- « le, la ».'),
        T('___ mu cisalu.', "Je l'ai vu au marché.", ['Ngakamumona', 'Ngakakumona', 'Wakamumona'], 0, "nga- : je, au passé ; -mu- : le. Ngakakumona voudrait dire « je t'ai vu », wakamumona « il l'a vu »."),
        C('Comment crie-t-on « Aidez-moi ! » à plusieurs personnes ?', ['Ngambuluishayi !', 'Ndi ngambuluisha.', 'Netumukebe.'], 0, "ng- (moi) + ambuluisha + -yi (à plusieurs). « Ndi ngambuluisha » veut dire « j'aide ».", true),
        C('« Kucinyi ! » se dit…', ["pour rassurer : n'aie pas peur", 'pour appeler au secours', 'pour dire au revoir'], 0, "ku-…-i, c'est un ordre au négatif. Kucina, avoir peur ; kucinyi, n'aie pas peur."),
        T('Mbaya ___ panshi.', 'Mbaya est tombé par terre.', ['wakapona', 'neapone', 'ngakapona'], 0, "Pour raconter ce qui est arrivé, le passé en -aka- : wa-ka-pona. Neapone est un futur, ngakapona parle de toi."),
        C('Dans « Kucinyi, tudi tukuambuluisha », qui aide qui ?', ['nous t’aidons', 'tu nous aides', 'ils nous aident'], 0, 'tu- au début : nous (le sujet) ; -ku- au milieu : te (l’objet). Tu-ku-ambuluisha : nous t’aidons.')
      ],
      scene: {
        decor: 'centre-de-sante', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mbaya('assis', 'droite'),
          kapinga('parle', 'droite', 'Ngambuluishaku, mamu !'),
          Pe('Mamu Kanku', 'adulte', 'f', 'blouse', 'noisette', 'chignon', 'parle', 'gauche', null, 'Kucinyi, tudi tukuambuluisha.')
        ],
        objets: ['velo'],
        recit: "Lundi matin, au centre de santé du quartier. Mbaya est tombé de vélo dans une descente et son pied saigne. Kapinga l'a accompagné et appelle l'infirmière, Mamu Kanku.",
        echange: [
          E('Kapinga', 'Ngambuluishaku, mamu !', "Aide-moi, maman, s'il te plaît !", true),
          E('Mamu Kanku', 'Bualu kayi ?', "Qu'est-ce qui se passe ?"),
          E('Kapinga', 'Mbaya wakapona. Udi ne mputa ku dikasa.', 'Mbaya est tombé. Il a une blessure au pied.'),
          E('Mamu Kanku', 'Kucinyi, tudi tukuambuluisha.', "N'aie pas peur, nous allons t'aider.")
        ]
      },
      situations: [
        S("Ton petit frère est tombé dans la cour et pleure. Ta mère, dans la maison, demande ce qui se passe.", ['Muana wakapona panshi.', 'Muana udi ulala.', 'Kakuena bualu to.'], 0, "wakapona, il est tombé. « Udi ulala », il dort : ce n'est pas ce qui se passe !"),
        S("Ta camarade s'est coupée et a peur en voyant le sang. Tu la rassures.", ['Kucinyi, tudi tukuambuluisha.', 'Mashi adi panshi.', 'Bikila polisi lukasa !'], 0, "Kucinyi, n'aie pas peur. Lui faire remarquer le sang par terre ne la calmera pas."),
        S("Tu portes un sac de farine trop lourd devant le portail. Tu demandes à ton voisin de t'aider.", ['Ngambuluishaku, tatu !', 'Ndi ngambuluisha tatu.', 'Ndi nkubikila, tatu.'], 0, "ngambuluishaku : aide-moi, s'il te plaît. « Ndi ngambuluisha tatu » voudrait dire « j'aide papa ».", true),
        S("L'infirmière demande où ton frère est blessé. Il a une plaie au pied.", ['Udi ne mputa ku dikasa.', 'Udi ne mputa ku mutu.', 'Udi ne disama dia luya.'], 0, "dikasa, le pied. Mutu, c'est la tête ; disama dia luya, la fièvre.")
      ]
    },
    {
      id: 'u11-l4', titre: 'Perdue au marché', type: 'dialogue',
      lex: [
        L('kujimina', 'kujimina', 'se perdre', 'verbe', { af: ['être perdu', 'disparaître'], ex: ['Ngakajimina mu cisalu.', 'Je me suis perdu au marché.'], note: 'Perdre quelque chose se dit kujimija.' }),
        L('buowa', 'buowa', 'peur', 'nom', { cl: '14 (bu-)', ex: ['Udi ne buowa.', 'Il a peur.'], note: 'Avoir peur : kuikala ne buowa, « être avec la peur », comme kuikala ne disanka, être content.' }),
        L('muenyi', 'muenyi', 'visiteur', 'nom', { af: ['invité', 'hôte de passage'], pl: 'benyi', cl: '1/2 (mu-/ba-)' }),
        L('kuno', 'kuno', 'ici', 'adverbe', { ex: ['Indilaku kuno.', "Attends ici, s'il te plaît."] })
      ],
      dialogue: {
        contexte: "Samedi après-midi, dans la foule du marché, à Mbuji-Mayi. Beya, la petite cousine de Kapinga venue de Kinshasa pour les vacances, a lâché sa main. Kapinga court vers Tatu Kazadi, le policier.",
        personnes: { A: 'Kapinga', B: 'Tatu Kazadi' },
        repliques: [
          R('A', 'Tatu, ngambuluishaku ! Muana wa manseba wanyi wakajimina.', "Papa, aide-moi, s'il te plaît ! La fille de mon oncle s'est perdue."),
          R('B', 'Kucinyi, muananyi. Dina diende nganyi ?', "N'aie pas peur, mon enfant. Comment s'appelle-t-elle ?"),
          R('A', 'Beya. Udi ne bidimu bitanu.', 'Beya. Elle a cinq ans.'),
          R('B', 'Udi muena Mbujimayi anyi ?', 'Elle est de Mbuji-Mayi ?'),
          R('A', 'To, udi muenyi. Udi mufume ku Kinshasa.', 'Non, elle est en visite. Elle vient de Kinshasa.'),
          R('B', 'Indilaku kuno. Netumukebe.', "Attends ici, s'il te plaît. Nous allons la chercher."),
          R('A', 'Eyo, tatu. Tuasakidila !', 'Oui, papa. Merci !'),
          R('B', 'Muana eu nganyi ? Udi ne buowa, udi udila.', 'Qui est cette enfant ? Elle a peur, elle pleure.'),
          R('A', 'Beya ! Mmeme, Kapinga !', "Beya ! C'est moi, Kapinga !"),
          R('B', 'Bikila manseba webe lukasa.', 'Appelle vite ton oncle.')
        ]
      },
      exercices: [
        C('Qui s’est perdu au marché ?', ['Beya, la petite cousine de Kapinga', 'Kapinga', 'Le fils du policier'], 0, '« Muana wa manseba wanyi wakajimina » : l’enfant de mon oncle s’est perdu.'),
        C("D'où vient Beya ?", ['De Kinshasa', 'De Mbuji-Mayi', 'De Kananga'], 0, '« Udi muenyi. Udi mufume ku Kinshasa » : elle est en visite, elle vient de Kinshasa.'),
        C('Quel âge a Beya ?', ['Cinq ans', 'Dix ans', 'Trois ans'], 0, '« Udi ne bidimu bitanu » : bitanu, cinq.'),
        C('Que demande le policier à Kapinga, à la fin ?', ["D'appeler vite son oncle", "D'aller à l'église", "D'attendre jusqu'à demain"], 0, '« Bikila manseba webe lukasa » : appelle vite ton oncle.')
      ],
      scene: {
        decor: 'marche', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kapinga('parle', 'droite', 'Tatu, ngambuluishaku !'),
          Pe('Tatu Kazadi', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'ecoute', 'gauche', null, 'Kucinyi, muananyi.'),
          Pe('Beya', 'enfant', 'f', 'robe', 'cacao', 'nattes', 'debout', 'gauche')
        ],
        objets: ['bassine', 'banane'],
        recit: "Fin d'après-midi au marché. Les vendeuses replient leurs parasols et la foule se presse vers la sortie. Kapinga a perdu de vue la petite Beya ; Tatu Kazadi l'écoute, et derrière lui, près d'une bassine de bananes, une petite fille pleure."
      },
      situations: [
        S("Tu ne retrouves plus ton petit frère au marché. Tu demandes de l'aide à un policier.", ['Tatu, ngambuluishaku !', 'Kakuena bualu to.', 'Shala bimpe, tatu !'], 0, "ngambuluishaku, aide-moi s'il te plaît. Dire au revoir maintenant, ce serait abandonner ton frère !"),
        S("Un petit enfant que tu ne connais pas pleure près d'un étal. Tu veux le rassurer.", ['Kucinyi, muananyi.', 'Muivi ! Muivi !', 'Lekela telefone wanyi !'], 0, "Kucinyi, n'aie pas peur ; muananyi, mon enfant. Crier au voleur lui ferait encore plus peur."),
        S("Ta voisine demande qui est la petite fille chez vous. C'est une cousine en visite, venue de Kinshasa.", ['Udi muenyi. Udi mufume ku Kinshasa.', 'Udi muena Mbujimayi.', 'Ndi nkeba telefone wanyi.'], 0, "muenyi, le visiteur, l'invité ; udi mufume ku Kinshasa, elle vient de Kinshasa."),
        S("Le policier te dit de ne pas bouger pendant qu'il cherche. Il te montre l'endroit.", ['Indilaku kuno.', 'Lekela telefone wanyi !', 'Bikila polisi lukasa !'], 0, "C'est la phrase du policier : indilaku, attends s'il te plaît, kuno, ici.")
      ]
    }
  ]
};
