// Unité 21 (niveau 3, programme national) : Les fêtes. Le feuilleton : Kanku,
// quinze ans, à Mbuji-Mayi, quartier Bipemba. La dot de sa grande sœur Kalubi,
// le diplôme de son cousin Kalala (avec la farine), les vœux qu'elle écrit, puis
// le jour du mariage, quand elle accueille la voisine.
// Vocabulaire du programme (guides de 3e année et CRS-N2, « Dibaka »,
// « Masanka a mapoloma ») : dibaka, biuma, lupetu, baku, muenampala,
// nsongakaji, nsongalume, cibilu, babikidibua, kalumbandi, dipoloma, diledibua,
// mufikilu, kuja, kuimba, misambu, bisanji, musedibua, lumu.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-souhaits',
    titre: 'Que Dieu te bénisse ! : souhaiter',
    resume: "Pour souhaiter quelque chose à quelqu'un, on prend le futur et on enlève le ne- du début : neaye, il ira ; aye, qu'il aille. Nzambi akubeneshe : que Dieu te bénisse.",
    blocs: [
      texte("Aux fêtes, on souhaite beaucoup : du bonheur aux mariés, une longue vie à celui qui fête son anniversaire, la réussite au nouveau diplômé. En ciluba, un souhait se dit avec une forme que tu connais presque déjà. Souviens-toi du futur : neaye, il ira ; netuye, nous irons. Enlève le ne- du début et tu obtiens le souhait : aye, qu'il aille ; tuye, allons, que nous allions. Le verbe garde son -e final."),
      tableau(['Personne', 'Futur (rappel)', 'Souhait'], [
        ['tu', 'neuye, tu iras', 'uye, que tu ailles'],
        ['il, elle', 'neaye, il ira', 'aye, qu’il aille'],
        ['nous', 'netuye, nous irons', 'tuye, allons'],
        ['vous', 'nenuye, vous irez', 'nuye, que vous alliez'],
        ['ils, elles', 'nebaye, ils iront', 'baye, qu’ils aillent']
      ]),
      texte("Le souhait le plus courant met Dieu, Nzambi, au début de la phrase. Nzambi est « il » : le verbe commence donc par a-. Entre a- et le verbe, on glisse la personne à qui l'on souhaite, comme tu l'as appris pour « me, te, le » : ku pour « te », nu pour « vous ». Nzambi a-ku-benesh-e : que Dieu te bénisse. Nzambi a-nu-pesh-e bana : que Dieu vous donne des enfants."),
      tableau(['Pour…', 'On dit', 'Mot à mot'], [
        ['tout le monde', 'Nzambi akubeneshe !', 'que Dieu te bénisse'],
        ['des mariés', 'Nzambi anupeshe bana !', 'que Dieu vous donne des enfants'],
        ['des mariés', 'Nuikale ne disanka !', 'soyez avec la joie'],
        ['un anniversaire', 'Nzambi akupeshe moyo mule !', 'que Dieu te donne une longue vie'],
        ['un diplômé', 'Kalumbandi ! Uye kumpala !', 'félicitations, va de l’avant']
      ]),
      exemples(
        X('Nzambi akubeneshe, Kalala !', 'Que Dieu te bénisse, Kalala !'),
        X('Nzambi anubeneshe !', 'Que Dieu vous bénisse !'),
        X('Nuikale ne disanka !', 'Soyez heureux !', true),
        X('Nzambi akupeshe moyo mule !', 'Que Dieu te donne une longue vie !'),
        X('Kalumbandi ! Uye kumpala !', 'Félicitations ! Continue sur ta lancée !', true),
        X('Tuye ku cibilu !', 'Allons à la fête !')
      ),
      astuce("Retiens une seule chose : souhait = futur sans ne-. Si tu sais dire netuye, nous irons, tu sais dire tuye, allons ! Et ne confonds pas akubeneshe (que Dieu TE bénisse, à une personne) avec anubeneshe (que Dieu VOUS bénisse, aux deux mariés ou à toute une famille).")
    ]
  }
];

const kanku = (pose, regard, bulle = null, tenue = 'pagne', tient = null) => Pe('Kanku', 'ado', 'f', tenue, 'brun', 'tresses', pose, regard, tient, bulle);
const kalala = (pose, regard, bulle = null) => Pe('Kalala', 'ado', 'm', 'chemise', 'cacao', 'courts', pose, regard, null, bulle);

export const unite = {
  id: 'u21',
  titre: 'Les fêtes',
  objectif: "Parler d'un mariage, de la dot et des familles, d'un anniversaire et d'une remise de diplôme, féliciter et faire des vœux.",
  grammaire: ['g-souhaits'],
  culture: {
    titre: 'Biuma : la dot et les fêtes au Kasaï',
    texte:
      "Au Kasaï, un mariage ne se fait pas entre deux personnes mais entre deux familles. Le jour de la dot, la famille du jeune homme arrive chez celle de la jeune fille avec les biuma : l'argent, lupetu, souvent des chèvres, des pagnes pour la mère, un costume ou une couverture pour le père. Personne ne parle au hasard. Chaque famille a son porte-parole, le muenampala, qui discute, plaisante, fait monter ou descendre les exigences, pendant que les aînés écoutent assis. Quand l'accord est trouvé, la famille de la fille sert à manger à ses nouveaux alliés, les baku, et la musique commence.\n\nLes autres fêtes ont leurs habitudes aussi. Quand les résultats de l'examen d'État tombent, dans tout le Congo, les amis du nouveau diplômé lui jettent de la farine sur la tête, et on danse dans la parcelle jusqu'à la nuit. Le guide du programme de ciluba le raconte lui-même : « Badi bamuela bukula », on lui jette de la farine. Les anniversaires, eux, se fêtent surtout en ville, avec un gâteau, des amis et des cadeaux."
  },
  lecons: [
    {
      id: 'u21-l1', titre: 'Le jour de la dot', type: 'vocabulaire',
      lex: [
        L('dibaka', 'dibaka', 'mariage', 'nom', { af: ['union'], pl: 'mabaka', cl: '5/6 (di-/ma-)', ex: ['Lelu ndituku dia dibaka.', "Aujourd'hui, c'est le jour du mariage."], note: "C'est le mot du programme scolaire pour le mariage et sa fête. Tu as déjà vu diselu, de kusela, se marier." }),
        L('biuma', 'biuma', 'dot', 'nom', { af: ['biens de la dot'], cl: '8 (bi-)', ex: ['Baku badi balua ne biuma.', 'La belle-famille arrive avec la dot.'], note: 'Kufila biuma : verser la dot.' }),
        L('lupetu', 'lupetu', 'argent de la dot', 'nom', { cl: '11 (lu-)', ex: ['Tatu udi ubala lupetu.', "Papa compte l'argent de la dot."] }),
        L('baku', 'baku', 'belle-famille', 'nom', { af: ['beaux-parents', 'alliés'], cl: '2 (ba-)', ex: ['Baku badi bafika.', 'La belle-famille arrive.'], note: 'Le singulier muku désigne le beau-père ou la belle-mère.' }),
        L('muenampala', 'muenampala', 'porte-parole', 'nom', { af: ['négociateur de la dot'], cl: '1 (mu-)', ex: ['Muenampala udi wakula.', 'Le porte-parole parle.'], note: "Celui qui parle au nom d'une famille pendant la dot.", av: true }),
        L('nsongakaji', 'nsongakaji', 'jeune fille', 'nom', { af: ['fiancée', 'mariée'], pl: 'bansongakaji', cl: '1/2 (n-/ban-)', ex: ['Nsongakaji udi ne cilamba cipia.', 'La fiancée a un pagne neuf.'] }),
        L('nsongalume', 'nsongalume', 'jeune homme', 'nom', { af: ['fiancé', 'marié'], pl: 'bansongalume', cl: '1/2 (n-/ban-)', ex: ['Nsongalume udi musue kusela.', 'Le jeune homme veut se marier.'] }),
        L('cibilu', 'cibilu', 'fête', 'nom', { af: ['cérémonie'], pl: 'bibilu', cl: '7/8 (ci-/bi-)', ex: ['Cibilu cia dibaka cidi cinene.', 'La fête du mariage est grande.'] })
      ],
      phrases: [
        P('Lelu ndituku dia dibaka.', "Aujourd'hui, c'est le jour du mariage."),
        P('Baku badi bafika.', 'La belle-famille arrive.'),
        P('Baku badi balua ne biuma.', 'La belle-famille arrive avec la dot.'),
        P('Muenampala udi wakula.', 'Le porte-parole parle.'),
        P('Tatu udi ubala lupetu.', "Papa compte l'argent de la dot."),
        P('Nsongalume udi musue kusela.', 'Le jeune homme veut se marier.'),
        P('Nsongakaji udi ne cilamba cipia.', 'La fiancée a un pagne neuf.', { vf: ['La mariée a un pagne neuf.'] }),
        P('Nsongalume ne nsongakaji badi ne disanka.', 'Les fiancés sont heureux.'),
        P('Cibilu cia dibaka cidi cinene.', 'La fête du mariage est grande.')
      ],
      scene: {
        decor: 'parcelle', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          Pe('Tatu Kabeya', 'aine', 'm', 'costume', 'ebene', 'gris', 'parle', 'droite', null, 'Baku badi balua ne biuma.'),
          Pe('Tatu Mulumba', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'ecoute', 'gauche'),
          kanku('debout', 'gauche', null, 'pagne', null)
        ],
        objets: ['chaise', 'chevre', 'pagne'],
        recit: "Samedi, midi, à Bipemba, chez Tatu Mulumba. La famille du fiancé de Kalubi est arrivée avec la dot. Leur porte-parole, le vieux Tatu Kabeya, se lève. Kanku, la petite sœur de la fiancée, regarde depuis la porte de la cuisine.",
        echange: [
          E('Tatu Kabeya', 'Lelu ndituku dia dibaka.', "Aujourd'hui, c'est le jour du mariage."),
          E('Tatu Kabeya', 'Baku badi balua ne biuma.', 'Votre belle-famille arrive avec la dot.'),
          E('Tatu Mulumba', 'Moyo wenu ! Sombayi.', 'Soyez les bienvenus ! Asseyez-vous.', true)
        ]
      },
      situations: [
        S("Des gens en costume entrent dans la parcelle avec deux chèvres. Ta grand-mère demande qui arrive.", ['Baku badi bafika.', 'Bana badi baseka.', 'Muenampala udi wakula.'], 0, 'baku, la belle-famille. Les chèvres annoncent la dot !'),
        S("Ton camarade de classe demande pourquoi il y a tant de chaises dans votre cour ce samedi.", ['Lelu ndituku dia dibaka.', 'Lelu ndi ne nzala.', 'Tatu udi ubala lupetu.'], 0, 'ndituku dia dibaka : c’est le jour du mariage.'),
        S("Pendant la dot, un invité demande qui est l'homme debout qui parle au nom de la famille du fiancé.", ['Udi muenampala.', 'Udi nsongalume.', 'Udi mukaji.'], 0, 'muenampala, le porte-parole. Le nsongalume, c’est le fiancé lui-même.'),
        S("Ta petite cousine demande ce que fait ton père, assis à la table avec une enveloppe.", ['Tatu udi ubala lupetu.', 'Tatu udi ulala.', 'Tatu udi ukomba.'], 0, 'kubala, compter ; lupetu, l’argent de la dot.')
      ],
      plusLoin: [
        M('musedibua', 'la femme mariée', true),
        M('kusedibua', 'être mariée (pour une femme)'),
        M('muku', 'le beau-père, la belle-mère', true),
        M('kufila biuma', 'verser la dot'),
        M('bakulumpe', 'les anciens, les aînés de la famille'),
        M('kuselangana', 'se marier (l’un avec l’autre)')
      ]
    },
    {
      id: 'u21-l2', titre: 'Diplôme et anniversaire', type: 'vocabulaire',
      lex: [
        L('dipoloma', 'dipoloma', 'diplôme', 'nom', { pl: 'mapoloma', cl: '5/6 (di-/ma-)', ex: ['Kalala udi ne dipoloma.', 'Kalala a son diplôme.'] }),
        L('kalumbandi', 'kalumbandi', 'félicitations', 'nom', { af: ['bravo'], cl: '12 (ka-)', ex: ['Tudi tukuela kalumbandi !', 'Nous te félicitons !'], note: 'Kuela kalumbandi : féliciter. On le dit aussi seul : Kalumbandi !' }),
        L('diledibua', 'diledibua', 'naissance', 'nom', { cl: '5 (di-)', ex: ['Lelu mmufikilu wa diledibua dianyi.', "Aujourd'hui, c'est mon anniversaire."], note: "Mufikilu wa diledibua, « le retour de la naissance » : l'anniversaire." }),
        L('kuja', 'kuja', 'danser', 'verbe', { ex: ['Bantu badi baja.', 'Les gens dansent.'], note: 'La danse se dit maja.' }),
        L('kuimba', 'kuimba', 'chanter', 'verbe', { ex: ['Bana badi bimba misambu.', 'Les enfants chantent des chansons.'], note: 'ba- + imba donne bimba : ils chantent.' }),
        L('musambu', 'musambu', 'chanson', 'nom', { af: ['chant', 'cantique'], pl: 'misambu', cl: '3/4 (mu-/mi-)' }),
        L('cisanji', 'cisanji', 'instrument de musique', 'nom', { af: ['sanza'], pl: 'bisanji', cl: '7/8 (ci-/bi-)', ex: ['Bisanji bidi bimba.', 'La musique joue.'], note: "D'abord la sanza, le petit piano à lames ; aujourd'hui tout instrument." }),
        L('mubikidibua', 'mubikidibua', 'invité', 'nom', { af: ['invitée'], pl: 'babikidibua', cl: '1/2 (mu-/ba-)', ex: ['Babikidibua badi bafika.', 'Les invités arrivent.'], note: 'De kubikila, appeler : « celui qui a été appelé ».' })
      ],
      phrases: [
        P('Kalala udi ne dipoloma.', 'Kalala a son diplôme.'),
        P('Tudi tukuela kalumbandi !', 'Nous te félicitons !', { vf: ['Félicitations !'] }),
        P('Bantu badi baja.', 'Les gens dansent.'),
        P('Bana badi bimba misambu.', 'Les enfants chantent des chansons.'),
        P('Bisanji bidi bimba.', 'La musique joue.'),
        P('Babikidibua badi bafika.', 'Les invités arrivent.'),
        P('Lelu mmufikilu wa diledibua dianyi.', "Aujourd'hui, c'est mon anniversaire."),
        P('Baku badi baja ne disanka.', 'La belle-famille danse de joie.'),
        P('Cibilu cia dipoloma cidi cinene.', 'La fête du diplôme est grande.')
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kanku('salue', 'droite', 'Tudi tukuela kalumbandi !', 'robe'),
          kalala('rit', 'gauche', 'Tuasakidila !'),
          Pe('Mamu Ngalula', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'parle', 'gauche', null, 'Bantu bonso, jayi !')
        ],
        objets: ['radio', 'table', 'chaise'],
        recit: "Le samedi suivant, le soir, toujours à Bipemba. Les résultats de l'examen d'État sont tombés : Kalala, le cousin de Kanku, a réussi. Ses amis lui ont jeté de la farine sur la tête, la radio joue fort, et sa mère, Mamu Ngalula, fait danser tout le monde.",
        echange: [
          E('Kanku', 'Kalala, tudi tukuela kalumbandi !', 'Kalala, félicitations !'),
          E('Kalala', 'Tuasakidila ! Ndi ne disanka.', 'Merci ! Je suis content.'),
          E('Mamu Ngalula', 'Bantu bonso, jayi !', 'Tout le monde, dansez !', true)
        ]
      },
      situations: [
        S("Ton cousin te montre, tout fier, le papier de ses résultats : il a son diplôme.", ['Tudi tukuela kalumbandi !', 'Nfuilaku luse.', 'Shala bimpe.'], 0, 'kuela kalumbandi, féliciter. Nfuilaku luse serait une demande de pardon.'),
        S("Ta grand-mère, restée au salon, demande pourquoi on entend la musique et des pas dans la cour.", ['Bantu badi baja.', 'Bantu badi badila.', 'Bantu badi balala.'], 0, 'kuja, danser : badi baja, ils dansent. Badila, ce serait des pleurs.'),
        S("Un ami s'étonne de te voir avec un gâteau et des cadeaux un mardi.", ['Lelu mmufikilu wa diledibua dianyi.', 'Lelu ndituku dia dibaka.', 'Kalala udi ne dipoloma.'], 0, 'mufikilu wa diledibua, l’anniversaire.'),
        S("Tu es au portail. Les premières personnes de la liste arrivent ; tu préviens ta mère.", ['Babikidibua badi bafika.', 'Bisanji bidi bimba.', 'Baku badi baja ne disanka.'], 0, 'babikidibua, les invités. Ils arrivent : badi bafika.')
      ],
      plusLoin: [
        M('mapoloma', 'les diplômes'),
        M('maja', 'la danse'),
        M('mukanda wa njikijilu', 'le certificat de fin d’études'),
        M('kuela bukula', 'jeter de la farine (sur le nouveau diplômé)', true),
        M('difesto', 'la fête'),
        M('kucionkomoka', 'faire la fête, trinquer', true)
      ]
    },
    {
      id: 'u21-l3', titre: 'Que Dieu te bénisse !', type: 'grammaire', fiche: 'g-souhaits',
      lex: [
        L('nzambi', 'Nzambi', 'Dieu', 'nom', { cl: '1a', ex: ['Nzambi akubeneshe !', 'Que Dieu te bénisse !'] }),
        L('kubenesha', 'kubenesha', 'bénir', 'verbe', { ex: ['Nzambi anubeneshe !', 'Que Dieu vous bénisse !'] }),
        L('moyo-mule', 'moyo mule', 'longue vie', 'expression', { ex: ['Nzambi akupeshe moyo mule !', 'Que Dieu te donne une longue vie !'], note: "Moyo, c'est la vie : le même mot qui sert à saluer." })
      ],
      phrases: [
        P('Nzambi akubeneshe !', 'Que Dieu te bénisse !'),
        P('Nzambi anubeneshe !', 'Que Dieu vous bénisse !'),
        P('Nuikale ne disanka !', 'Soyez heureux !', { av: true }),
        P('Nzambi anupeshe bana !', 'Que Dieu vous donne des enfants !'),
        P('Nzambi akupeshe moyo mule !', 'Que Dieu te donne une longue vie !'),
        P('Kalumbandi ! Uye kumpala !', 'Félicitations ! Continue sur ta lancée !', { av: true }),
        P('Tuye ku cibilu !', 'Allons à la fête !')
      ],
      exercices: [
        T('Nzambi ___ !', 'Que Dieu te bénisse !', ['akubeneshe', 'anubeneshe', 'neakubeneshe'], 0, '-ku- : « te », à une seule personne. Neakubeneshe, avec ne-, serait un futur.'),
        T('Nzambi ___ bana !', 'Que Dieu vous donne des enfants !', ['anupeshe', 'akupeshe', 'netupeshe'], 0, 'Aux deux mariés : -nu-, « vous ».'),
        C('Quel est le souhait qui correspond au futur netuye, « nous irons » ?', ['tuye', 'tuya', 'netuya'], 0, 'On enlève ne- et on garde le -e : tuye, allons.'),
        T('___ ku cibilu !', 'Allons à la fête !', ['Tuye', 'Netuye', 'Tudi'], 0, 'Tuye : allons. Netuye serait « nous irons ».'),
        C("Ta tante fête ses cinquante ans. Que lui souhaites-tu ?", ['Nzambi akupeshe moyo mule !', 'Nzambi anupeshe bana !', 'Uye kumpala !'], 0, 'moyo mule, une longue vie : le vœu des anniversaires.'),
        C('Dans « Nzambi akubeneshe », que veut dire -ku- ?', ['te', 'nous', 'lui'], 0, 'a- : il (Dieu) ; -ku- : te ; -beneshe : bénisse.'),
        T('Nuikale ne ___ !', 'Soyez heureux !', ['disanka', 'ciji', 'nzala'], 0, 'disanka, la joie. On ne souhaite pas la colère (ciji) ni la faim (nzala) !'),
        C('Ton cousin vient de recevoir son diplôme. Que lui dis-tu ?', ['Kalumbandi ! Uye kumpala !', 'Nfuilaku luse !', 'Nuikale ne disanka !'], 0, 'Kalumbandi, félicitations ; uye kumpala, va de l’avant.', true)
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kanku('ecrit', 'droite', 'Nzambi anubeneshe !', 'robe'),
          Pe('Yaya Kalubi', 'adulte', 'f', 'robe', 'brun', 'chignon', 'rit', 'gauche', null, 'Tuasakidila, Kanku !')
        ],
        objets: ['cahier', 'stylo', 'lampe'],
        recit: "La veille du mariage, au salon. Kanku écrit une carte pour sa grande sœur Kalubi et son fiancé. Elle hésite sur les mots, alors elle lit ses vœux à voix haute.",
        echange: [
          E('Kanku', 'Yaya, Nzambi anubeneshe !', 'Grande sœur, que Dieu vous bénisse !'),
          E('Kanku', 'Nuikale ne disanka !', 'Soyez heureux !', true),
          E('Yaya Kalubi', 'Tuasakidila, Kanku !', 'Merci, Kanku !')
        ]
      },
      situations: [
        S("Ta voisine se marie samedi. Tu lui souhaites, à elle et à son mari, d'avoir des enfants.", ['Nzambi anupeshe bana !', 'Nzambi akupeshe moyo mule !', 'Tuye ku cibilu !'], 0, '-nu- : vous deux. Moyo mule, c’est pour un anniversaire.'),
        S("Ton grand-père fête ses quatre-vingts ans. Tu lui souhaites une longue vie.", ['Nzambi akupeshe moyo mule !', 'Nzambi anupeshe bana !', 'Kalumbandi ! Uye kumpala !'], 0, 'moyo mule : une longue vie.'),
        S("Tes amies traînent à la maison alors que la musique a commencé chez le voisin. Tu les entraînes.", ['Tuye ku cibilu !', 'Nuikale ne disanka !', 'Nzambi akubeneshe !'], 0, 'tuye : allons.'),
        S("Ta mère part en voyage. Tu lui dis au revoir avec une bénédiction.", ['Nzambi akubeneshe !', 'Nzambi anupeshe bana !', 'Tuye ku cibilu !'], 0, 'Nzambi akubeneshe convient à tout le monde, à tout moment.')
      ]
    },
    {
      id: 'u21-l4', titre: 'Le jour du mariage', type: 'dialogue',
      lex: [
        L('musedibua', 'musedibua', 'mariée', 'nom', { af: ['femme mariée'], pl: 'basedibua', cl: '1/2 (mu-/ba-)', note: 'De kusedibua, être mariée : Kalubi udi musedibua, Kalubi est mariée, se marie.', av: true }),
        L('lumu', 'lumu', 'honneur', 'nom', { af: ['renommée', 'fierté'], cl: '11 (lu-)', note: 'Le programme dit : se marier, c’est une joie pour la famille et un honneur pour les parents.', av: true })
      ],
      dialogue: {
        contexte: "Le samedi du mariage, à Bipemba. Toute la parcelle est décorée. Kanku accueille au portail Mamu Ngoyi, la voisine, qui revient de voyage et n'a pas tout suivi.",
        personnes: { A: 'Kanku', B: 'Mamu Ngoyi' },
        repliques: [
          R('A', 'Moyo, mamu ! Buelaku.', 'Bonjour, madame ! Entrez.'),
          R('B', 'Moyo, Kanku. Lelu ndituku dia dibaka anyi ?', "Bonjour, Kanku. C'est aujourd'hui, le mariage ?"),
          R('A', 'Eyo, mamu. Yaya Kalubi udi musedibua lelu.', "Oui, madame. Ma grande sœur Kalubi se marie aujourd'hui.", true),
          R('B', 'Kalumbandi ! Bakafila biuma anyi ?', 'Félicitations ! Ils ont versé la dot ?'),
          R('A', 'Eyo, makelela. Mbuji inayi ne lupetu.', "Oui, hier. Quatre chèvres et l'argent."),
          R('B', 'Bimpe be ! Dibaka didi lumu bua baledi.', "Très bien ! Un mariage, c'est l'honneur des parents.", true),
          R('A', 'Bulelela. Tatu udi ne disanka be.', "C'est vrai. Papa est très content."),
          R('B', 'Nzambi anupeshe disanka ne bana !', 'Que Dieu vous donne la joie et des enfants !'),
          R('A', 'Tuasakidila, mamu. Sombaku, bantu badi baja.', 'Merci, madame. Asseyez-vous, les gens dansent.'),
          R('B', 'Sombaku ? Ndi musue kuja kabidi !', "M'asseoir ? Moi aussi, je veux danser !")
        ]
      },
      exercices: [
        C("Qui se marie aujourd'hui ?", ['Kalubi, la grande sœur de Kanku', 'Mamu Ngoyi', 'Kanku'], 0, '« Yaya Kalubi udi musedibua lelu. »'),
        C('Quand la dot a-t-elle été versée ?', ['Hier', "Aujourd'hui", 'Demain'], 0, '« Eyo, makelela » : oui, hier.'),
        C('Que contenait la dot ?', ["Quatre chèvres et de l'argent", 'Un vélo', 'Des diplômes'], 0, '« Mbuji inayi ne lupetu. »'),
        C('Que veut faire Mamu Ngoyi à la fin ?', ['Danser', 'Dormir', 'Repartir'], 0, '« Ndi musue kuja kabidi ! »')
      ],
      scene: {
        decor: 'parcelle', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kanku('salue', 'droite', 'Moyo, mamu ! Buelaku.'),
          Pe('Mamu Ngoyi', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'rit', 'gauche', null, 'Kalumbandi !')
        ],
        objets: ['chaise', 'table', 'radio'],
        recit: "Samedi, midi. Des pagnes tendus au-dessus de la cour font de l'ombre, les chaises sont alignées, la musique joue déjà. Kanku, en pagne neuf, ouvre le portail à la voisine."
      },
      situations: [
        S("Une voisine arrive au portail le jour de la fête. Tu l'invites à entrer.", ['Moyo, mamu ! Buelaku.', 'Shala bimpe, mamu.', 'Nfuilaku luse, mamu.'], 0, 'buelaku : entre, s’il te plaît. Shala bimpe, c’est pour partir.'),
        S("Une invitée demande si la belle-famille a déjà versé la dot. C'est fait depuis hier.", ['Eyo, bakafila biuma makelela.', 'To, kabakuya to.', 'Baku badi balua malaba.'], 0, 'bakafila, ils ont versé : le passé en -aka-.', true),
        S("Tu viens saluer les nouveaux mariés à leur table.", ['Nzambi anupeshe disanka ne bana !', 'Nzambi akupeshe moyo mule !', 'Kalumbandi ! Uye kumpala !'], 0, 'Aux mariés, on souhaite la joie et des enfants.')
      ]
    }
  ]
};
