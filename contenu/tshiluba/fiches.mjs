import { X } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const fiches = [
  {
    id: 'g-salutations',
    titre: 'Saluer, remercier, prendre congé',
    resume: "Les formules de tous les jours, qui dit quoi à qui, et la petite syllabe -ku qui rend une demande polie.",
    blocs: [
      texte("Au Kasaï, on ne passe pas devant quelqu'un sans le saluer, et une salutation ne s'arrête jamais au premier mot. On dit « Moyo ! », puis on demande les nouvelles, « Malu kayi ? », et l'autre répond avant de te renvoyer la question. Si tu coupes la conversation après le premier « Moyo », on te trouvera pressé, presque impoli. Prends donc l'habitude de la petite séquence complète : salut, nouvelles, et retour de la question."),
      tableau(['Situation', 'Tu dis', 'On te répond'], [
        ['À toute heure, à une personne', 'Moyo ! / Moyo webe !', 'Eyo, moyo !'],
        ['À plusieurs personnes', 'Moyo wenu !', 'Eyo, moyo !'],
        ['Le matin', 'Mulala bishi ?', 'Bimpe, kadi wewe ?'],
        ['Pour demander les nouvelles', 'Malu kayi ?', 'Malu mimpe. / Ndi bimpe.'],
        ['Pour remercier', 'Tuasakidila !', 'Tuasanka ! (nous sommes contents)'],
        ['Tu pars, l’autre reste', 'Shala bimpe !', 'Waya bimpe !'],
        ['Pour se revoir bientôt', 'Netumonangane !', 'Eyo, netumonangane !']
      ]),
      texte("Le couple shala / waya mérite qu'on s'y arrête. Shala bimpe, « reste bien », se dit à celui qui reste ; waya bimpe, « va bien », à celui qui s'en va. En partant de chez ta tante, tu lui dis « Shala bimpe » ; elle, sur le pas de la porte, te répond « Waya bimpe ». Si vous êtes plusieurs à rester, on vous dit « Shalayi bimpe »."),
      exemples(
        X('Moyo webe, mamu ! Malu kayi ?', 'Bonjour, maman ! Quelles nouvelles ?'),
        X('Malu mimpe, kadi wewe ?', 'Ça va bien, et toi ?'),
        X('Buelaku, sombaku.', 'Entre donc, assieds-toi donc.')
      ),
      astuce("Pour demander quelque chose poliment, colle -ku à la fin du verbe : somba devient sombaku, buela devient buelaku, mpesha (donne-moi) devient mpeshaku. Sans -ku, ta phrase sonne comme un ordre. Et devant un adulte, ajoute toujours tatu, mamu ou mukalenge : « Mpeshaku mayi, mamu », donne-moi de l'eau, s'il te plaît, maman.")
    ]
  },
  {
    id: 'g-pronoms',
    titre: 'Je, tu, il… et le verbe être',
    resume: "Les six pronoms, le verbe être au présent, et les préfixes qui disent qui fait l'action.",
    blocs: [
      texte("En français, tu ne peux pas dire « suis élève » : il faut « je ». En ciluba, c'est le verbe lui-même qui porte la personne, grâce à un petit préfixe : n- pour « je », u- pour « tu » et « il, elle », tu- pour « nous », nu- pour « vous », ba- pour « ils, elles ». Les pronoms meme, wewe, yeye… existent, mais on les ajoute surtout pour insister, comme quand tu dis en français « moi, je »."),
      tableau(['Pronom', 'Français', 'Être', 'Préfixe du verbe'], [
        ['meme', 'moi, je', 'ndi', 'n-'],
        ['wewe', 'toi, tu', 'udi', 'u-'],
        ['yeye', 'lui, elle', 'udi', 'u- (parfois a-)'],
        ['tuetu', 'nous', 'tudi', 'tu-'],
        ['nuenu', 'vous', 'nudi', 'nu-'],
        ['bobu', 'eux, elles', 'badi', 'ba-']
      ]),
      texte("Tu as remarqué : « tu es » et « il est » se disent tous les deux udi. Ce n'est pas gênant dans la vie réelle, parce qu'on voit à qui on parle. Si tu veux être clair, ajoute le pronom : « Wewe udi mulongi », toi, tu es élève ; « Yeye udi mulongi », lui, il est élève. Le même préfixe se retrouve devant le verbe au présent : ndi n-dia, je mange ; tudi tu-dia, nous mangeons."),
      exemples(
        X('Meme ndi muena Mbujimayi.', 'Moi, je suis de Mbuji-Mayi.'),
        X('Yeye udi mulongeshi.', 'Il est enseignant.'),
        X('Tuetu tudi bena Kananga.', 'Nous, nous sommes de Kananga.'),
        X('Badi bakula Ciluba ne Mfualanse.', 'Ils parlent ciluba et français.')
      ),
      astuce("Pour retenir les préfixes, regarde les pronoms : tuetu commence par tu-, nuenu par nu-, et bobu par b-. Le préfixe du verbe, c'est presque toujours le début du pronom. Pour répondre « c'est moi ! » quand on frappe à la porte, on dit « Mmeme ! », avec un m long.")
    ]
  },
  {
    id: 'g-questions',
    titre: 'Poser une question',
    resume: "anyi pour les questions en oui ou non, et les mots qui demandent qui, quoi, où, comment, combien.",
    blocs: [
      texte("Pour une question à laquelle on répond par oui ou non, rien de plus simple : tu prends la phrase normale et tu ajoutes anyi à la fin, avec une voix qui monte. « Udi mulongi », tu es élève, devient « Udi mulongi anyi ? », tu es élève ? Pour les autres questions, le mot interrogatif se place le plus souvent à la fin de la phrase, là où se trouverait la réponse : « Udi uya kuepi ? », tu vas où ? « Ndi nya ku cisalu », je vais au marché."),
      tableau(['Ciluba', 'Français', 'Exemple'], [
        ['anyi ?', 'est-ce que… ?', 'Udi ne nzala anyi ?'],
        ['nganyi ?', 'qui ?', 'Dina diebe nganyi ?'],
        ['cinyi ?', 'quoi ?', 'Udi wenza cinyi ?'],
        ['kuepi ? / penyi ?', 'où ?', 'Udi musombele penyi ?'],
        ['bishi ? / munyi ?', 'comment ?', 'Mulala bishi ?'],
        ['bungi kayi ?', 'combien ?', 'Bungi kayi, mamu ?'],
        ['kayi ?', 'quel, quelle ?', 'Udi wenza mudimu kayi ?'],
        ['bua cinyi ?', 'pourquoi ?', 'Bua cinyi udi usama ?'],
        ['diba kayi ?', 'quelle heure ? quand ?', 'Udi uya ku kalasa diba kayi ?']
      ]),
      exemples(
        X('Udi wakula Mfualanse anyi ?', 'Tu parles français ?'),
        X('Malu kayi ?', 'Quelles nouvelles ?'),
        X('Lelu ndituku kayi ?', 'Quel jour sommes-nous ?')
      ),
      astuce("anyi a un deuxième sens : entre deux mots, il veut dire « ou ». « Udi udia diampa anyi losa ? », tu manges du pain ou du riz ? Et quand tu veux demander « c'est qui ? » tout court, tu entendras souvent « Nnganyi ? », avec un n long au début : c'est la petite marque qui veut dire « c'est ».")
    ]
  },
  {
    id: 'g-possessifs',
    titre: 'Mon, ton, son : les possessifs',
    resume: "Le possessif se place après le nom et prend la marque de la famille du nom : tatu wanyi, bana banyi, dina dianyi.",
    blocs: [
      texte("En ciluba, on dit « père mon » : tatu wanyi. Le possessif vient après le nom. Il est formé de deux morceaux : une marque qui dépend du nom possédé, et une finale qui dit à qui il appartient : -anyi (mon), -ebe (ton), -ende (son), -etu (notre), -enu (votre), -abu (leur). Avec tatu, la marque est w- : tatu wanyi, tatu webe. Avec bana, les enfants, elle devient b- : bana banyi, bana bebe. Avec dina, le nom, elle devient di- : dina dianyi, dina diebe. Tu commences à voir le principe : le nom impose sa marque à tout ce qui l'accompagne."),
      tableau(['Nom', 'mon', 'ton', 'son', 'notre', 'votre', 'leur'], [
        ['tatu, muana, mukanda, nzubu', 'wanyi', 'webe', 'wende', 'wetu', 'wenu', 'wabu'],
        ['bana, bantu', 'banyi', 'bebe', 'bende', 'betu', 'benu', 'babu'],
        ['mikanda, nzubu (plur.)', 'yanyi', 'yebe', 'yende', 'yetu', 'yenu', 'yabu'],
        ['dina, diku', 'dianyi', 'diebe', 'diende', 'dietu', 'dienu', 'diabu'],
        ['malonga, maboko, mayi', 'anyi', 'ebe', 'ende', 'etu', 'enu', 'abu'],
        ['cisalu, cibote', 'cianyi', 'ciebe', 'ciende', 'cietu', 'cienu', 'ciabu'],
        ['bisalu, bilamba', 'bianyi', 'biebe', 'biende', 'bietu', 'bienu', 'biabu']
      ]),
      exemples(
        X('Tatu wanyi udi mulongeshi.', 'Mon père est enseignant.'),
        X('Bana bende badi mu musoko.', 'Ses enfants sont au village.'),
        X('Diku dietu didi mu Kananga.', 'Notre famille est à Kananga.'),
        X('Mutu wanyi ne maboko anyi.', 'Ma tête et mes bras.')
      ),
      astuce("Avec les mots de la famille, on colle souvent le possessif au nom : tatuanyi (mon père), mamuebe (ta mère), tatuende (son père), muananyi (mon enfant). Tu entendras aussi muanetu, « notre enfant », pour dire mon frère ou ma sœur. Et ne confonds pas wetu, « notre », avec la salutation « Wetu ! » : c'est le même mot, qui sert aussi à dire « cher ami » en tête d'une lettre.")
    ]
  },
  {
    id: 'g-nombres',
    titre: 'Compter et accorder les nombres',
    resume: "De 1 à 1000 ; les nombres de 1 à 6 s'accordent avec le nom, ceux de 7 à 9 restent fixes.",
    blocs: [
      texte("Pour compter à voix haute, sur tes doigts ou en dictant un numéro, tu dis umue, ibidi, isatu, inayi, itanu, isambombo, muanda mutekete, muanda mukulu, citema, dikumi. Mais dès qu'un nombre accompagne un nom, de un à six, il change de début pour prendre la marque du nom, exactement comme le possessif : bana babidi, deux enfants ; bibote bisatu, trois bananes ; malonga abidi, deux assiettes. Sept, huit et neuf, eux, ne bougent pas : bantu muanda mutekete, sept personnes."),
      tableau(['Nom', 'un', 'deux', 'trois', 'cinq'], [
        ['muntu / bantu', 'muntu umue', 'bantu babidi', 'bantu basatu', 'bantu batanu'],
        ['mukanda / mikanda', 'mukanda umue', 'mikanda ibidi', 'mikanda isatu', 'mikanda itanu'],
        ['dilonga / malonga', 'dilonga dimue', 'malonga abidi', 'malonga asatu', 'malonga atanu'],
        ['cibote / bibote', 'cibote cimue', 'bibote bibidi', 'bibote bisatu', 'bibote bitanu'],
        ['nzubu / nzubu', 'nzubu umue', 'nzubu ibidi', 'nzubu isatu', 'nzubu itanu']
      ]),
      texte("Pour les grands nombres, on additionne avec ne, « et ». Les dizaines se disent makumi (le pluriel de dikumi), les centaines nkama (le pluriel de lukama), et mille se dit cinunu. Ainsi : 12 = dikumi ne ibidi ; 25 = makumi abidi ne itanu ; 150 = lukama ne makumi atanu ; 500 = nkama itanu ; 1 500 = cinunu ne nkama itanu. Au marché, comme les prix se comptent en centaines de francs, tu entendras surtout nkama ibidi, nkama itanu, cinunu."),
      exemples(
        X('Ndi ne bana babidi.', "J'ai deux enfants."),
        X('Lumingu ludi ne matuku muanda mutekete.', 'La semaine a sept jours.'),
        X('Ndi ne bidimu dikumi ne itanu.', "J'ai quinze ans.")
      ),
      astuce("Pour ne pas confondre 7 et 8 : muanda mutekete et muanda mukulu se ressemblent, mais mukulu, c'est l'aîné, le plus grand. Muanda mukulu est donc le plus grand des deux : huit.")
    ]
  },
  {
    id: 'g-classes',
    titre: 'Les familles de noms (classes nominales)',
    resume: "Chaque nom appartient à une famille, reconnaissable à son début ; cette famille décide de son pluriel et de tous ses accords.",
    blocs: [
      texte("Voici le cœur du ciluba, et de toutes les langues bantoues. Chaque nom appartient à une famille, qu'on appelle une classe. Tu la reconnais à son début : mu-, di-, ci-, ka-, lu-, bu-… Cette famille décide deux choses. D'abord le pluriel : muntu devient bantu, mais mukanda devient mikanda, dilonga devient malonga, cisalu devient bisalu. Ensuite les accords : le verbe, l'adjectif, le possessif et le nombre copient la marque du nom. C'est comme un uniforme d'équipe : tous les mots qui jouent avec le nom portent ses couleurs."),
      tableau(['Singulier', 'Pluriel', 'Il / elle est…', 'Ils / elles sont…', 'Exemples'], [
        ['mu- (personnes)', 'ba-', 'udi', 'badi', 'muntu / bantu, mulongi / balongi'],
        ['mu- (choses)', 'mi-', 'udi', 'idi', 'mukanda / mikanda, mushipa / mishipa'],
        ['di-', 'ma-', 'didi', 'adi', 'dilonga / malonga, dikasa / makasa'],
        ['ci-', 'bi-', 'cidi', 'bidi', 'cisalu / bisalu, cibote / bibote'],
        ['n-', 'n-', 'udi', 'idi', 'nzubu / nzubu, nzolo / nzolo'],
        ['ka-', 'tu-', 'kadi', 'tudi', 'kalasa / tulasa, kambele / tumbele'],
        ['lu-', 'n-', 'ludi', 'idi', 'lukama / nkama, lukunde / nkunde'],
        ['bu-', 'ma-', 'budi', 'adi', 'bulalu / malalu, budimi / madimi']
      ]),
      exemples(
        X('Mukanda udi pa mesa. Mikanda idi pa mesa.', 'Le livre est sur la table. Les livres sont sur la table.'),
        X('Cibote cidi ku cisalu.', 'La banane est au marché.'),
        X('Mampa adi ku cisalu.', 'Les pains sont au marché.'),
        X('Bana badi ne nzala.', 'Les enfants ont faim.')
      ),
      astuce("Le piège classique : il y a deux familles qui commencent par mu-. Pour les personnes, le pluriel est ba- (muntu, bantu) ; pour les choses, les arbres, les parties du corps, c'est mi- (mukanda, mikanda ; mutu, mitu). Demande-toi simplement : est-ce une personne ? Et certains noms n'existent qu'au pluriel, comme mayi (l'eau), makuta (l'argent) ou mafuta (l'huile) : on dit mayi adi…, l'eau est…")
    ]
  },
  {
    id: 'g-present',
    titre: 'Le présent : ndi ndia, je mange',
    resume: "Le présent se forme avec le verbe être suivi du verbe, qui reprend la marque de la personne ; avec « je », le n- change la première consonne.",
    blocs: [
      texte("Pour dire ce que tu fais en ce moment ou d'habitude, le ciluba emploie deux morceaux : le verbe être (ndi, udi, tudi…) puis le verbe, sans son ku- de l'infinitif mais avec la marque de la personne. Kudia, manger, donne ndi ndia, je mange ; udi udia, tu manges ; tudi tudia, nous mangeons. La personne est donc dite deux fois, et c'est normal."),
      tableau(['Personne', 'kudia (manger)', 'kuya (aller)', 'kuenza (faire)'], [
        ['je', 'ndi ndia', 'ndi nya', 'ndi ngenza'],
        ['tu', 'udi udia', 'udi uya', 'udi wenza'],
        ['il, elle', 'udi udia', 'udi uya', 'udi wenza'],
        ['nous', 'tudi tudia', 'tudi tuya', 'tudi tuenza'],
        ['vous', 'nudi nudia', 'nudi nuya', 'nudi nuenza'],
        ['ils, elles', 'badi badia', 'badi baya', 'badi benza']
      ]),
      texte("Avec « je », le n- se colle au verbe et le transforme un peu. Ce sont toujours les mêmes règles, et ta bouche les trouvera vite toute seule, parce qu'elles rendent le mot plus facile à prononcer."),
      tableau(['Le verbe commence par…', 'Avec « je »', 'Exemple'], [
        ['l', 'nd', 'kulala → ndi ndala ; kulonga → ndi ndonga'],
        ['b, p, f, v', 'mb, mp, mf, mv', 'kubika → ndi mbika ; kufuta → ndi mfuta'],
        ['m', 'mm', 'kumona → ndi mmona'],
        ['une voyelle', 'ng', 'kuenza → ndi ngenza ; kuakula → ndi ngakula ; kuowa → ndi ngowa'],
        ['d, k, s, t, n', 'nd, nk, ns, nt, nn', 'kudia → ndi ndia ; kukomba → ndi nkomba ; kunua → ndi nnua']
      ]),
      exemples(
        X('Ndi ngakula Ciluba.', 'Je parle ciluba.'),
        X('Mamu udi ulamba biakudia.', 'Maman prépare à manger.'),
        X('Badi benza mudimu.', 'Ils travaillent.')
      ),
      astuce("Devant une voyelle, u- devient w- (udi wenza, udi wakula) et ba- se fond avec elle (badi bakula, badi benza). Pour parler d'une habitude, tu entendras aussi ntu, utu, tutu, batu : « ntu nya ku kalasa », d'habitude je vais à l'école.")
    ]
  },
  {
    id: 'g-negation',
    titre: 'La négation : ciena… to',
    resume: "Au présent, ndi devient ciena, udi devient kuena ou kena, et la phrase se ferme souvent par to.",
    blocs: [
      texte("Pour dire non, le ciluba change le verbe être et ferme la phrase avec le petit mot to. « Ndi mulongi », je suis élève, devient « Ciena mulongi to », je ne suis pas élève. Le reste de la phrase ne bouge pas : « Ndi ndia munyinyi », je mange de la viande, devient « Ciena ndia munyinyi to ». Retiens surtout les six formes du tableau."),
      tableau(['Affirmatif', 'Négatif', 'Exemple'], [
        ['ndi (je suis)', 'ciena', 'Ciena mumanye to. Je ne sais pas.'],
        ['udi (tu es)', 'kuena', 'Kuena mubedi to. Tu n’es pas malade.'],
        ['udi (il est)', 'kena', 'Kena mu nzubu to. Il n’est pas à la maison.'],
        ['tudi', 'katuena', 'Katuena ne makuta to. Nous n’avons pas d’argent.'],
        ['nudi', 'kanuena', 'Kanuena bena Kananga to. Vous n’êtes pas de Kananga.'],
        ['badi', 'kabena', 'Kabena badia to. Ils ne mangent pas.']
      ]),
      texte("Bonne nouvelle : ici, « tu » et « il » se séparent. Au positif, les deux disent udi ; au négatif, kuena est pour toi, kena pour lui ou elle. Pour dire « il n'y a pas », on emploie kakuena (le contraire de kudi) : « Kakuena munyinyi to », il n'y a pas de viande. Et pour dire « ce n'est pas », on met ki devant le nom : « Eu ki nKalala to », ce n'est pas Kalala."),
      exemples(
        X('Ciena ndia munyinyi to.', 'Je ne mange pas de viande.'),
        X('Katuena ne buanga to.', "Nous n'avons pas de médicament."),
        X('Kakuena munganga to.', "Il n'y a pas de médecin.")
      ),
      astuce("Le ka- du début est la marque du négatif : ka-tu-ena, ka-nu-ena, ka-ba-ena (qui devient kabena). Seuls « je » (ciena) et « tu » (kuena) ont une forme à part. Quant à to, garde-le : il est parfois omis, mais une négation avec to est toujours juste.")
    ]
  },
  {
    id: 'g-locatifs',
    titre: 'Mu, ku, pa : dire où',
    resume: "Trois petits mots pour situer : mu (dedans), ku (vers, du côté de), pa (sur, à un point précis), qui donnent aussi « il y a ».",
    blocs: [
      texte("Le ciluba situe les choses avec trois mots. Mu, c'est l'intérieur : mu nzubu, dans la maison ; mu cikuku, dans la cuisine. Ku, c'est la direction, le côté, un lieu vu de loin : ku cisalu, au marché ; ku Kananga, à Kananga. Pa, c'est la surface ou un point précis : pa mesa, sur la table ; panshi, par terre. Devant une personne, « chez » se dit kudi : ndi nya kudi kaku, je vais chez grand-mère."),
      tableau(['Mot', 'Sens', 'Il y a…', 'Il n’y a pas…'], [
        ['mu', 'dans, à l’intérieur', 'mudi', 'kamuena… to'],
        ['ku', 'à, vers, du côté de', 'kudi', 'kakuena… to'],
        ['pa', 'sur, à (point précis)', 'padi', 'kapena… to']
      ]),
      texte("Regarde la colonne « il y a » : le mot de lieu donne sa propre marque au verbe. Mu nzubu mudi bantu, il y a des gens dans la maison. Pa mesa padi diampa, il y a du pain sur la table. Ku cisalu kudi bantu ba bungi, il y a beaucoup de monde au marché. C'est le même principe d'accord que pour les noms, appliqué aux lieux."),
      exemples(
        X('Mamu udi mu cikuku.', 'Maman est dans la cuisine.'),
        X('Ndi nya ku cisalu.', 'Je vais au marché.'),
        X('Muendu udi pa mesa.', 'La lampe est sur la table.'),
        X('Mu cisalu kamuena losa to.', "Il n'y a pas de riz au marché.")
      ),
      astuce("Pour choisir entre mu et ku, pose-toi la question : suis-je dedans, ou est-ce que je vais vers ? Ndi mu nzubu, je suis dans la maison ; ndi nya ku nzubu, je rentre à la maison.")
    ]
  },
  {
    id: 'g-passe',
    titre: 'Le passé : ngakaya, je suis allé',
    resume: "Le passé le plus courant se forme avec -aka- glissé entre la personne et le verbe ; au négatif, la personne change.",
    blocs: [
      texte("Pour raconter ce qui s'est passé, hier ou il y a longtemps, le ciluba glisse la syllabe -aka- entre la marque de la personne et le verbe. Kuya, aller, devient nga-ka-ya, je suis allé ; wa-ka-ya, tu es allé ou il est allé ; tua-ka-ya, nous sommes allés. Ce temps sert pour raconter : c'est celui que tu liras partout dans la Bible en ciluba, « Nzambi wakamba », Dieu dit."),
      tableau(['Personne', 'kuya (aller)', 'kudia (manger)', 'Négatif (kuya)'], [
        ['je', 'ngakaya', 'ngakadia', 'ciakaya… to'],
        ['tu', 'wakaya', 'wakadia', 'kuakaya… to'],
        ['il, elle', 'wakaya', 'wakadia', 'kakaya… to'],
        ['nous', 'tuakaya', 'tuakadia', 'katuakaya… to'],
        ['vous', 'nuakaya', 'nuakadia', 'kanuakaya… to'],
        ['ils, elles', 'bakaya', 'bakadia', 'kabakaya… to']
      ]),
      texte("Quand le verbe commence par une voyelle, le a de -aka- se fond avec elle : kuenza donne ngakenza, j'ai fait ; kuamba donne ngakamba, j'ai dit. Tu entendras aussi une autre manière de parler au passé, avec mvua : « mvua muye ku cisalu », j'étais allé au marché. Elle insiste sur le fait que c'est terminé. Commence par -aka-, c'est la plus fréquente."),
      exemples(
        X('Makelela ngakaya ku cisalu.', 'Hier, je suis allé au marché.'),
        X('Tuakamona Kalala ku ekeleziya.', "Nous avons vu Kalala à l'église."),
        X('Kalala kakaya ku Mbujimayi to.', "Kalala n'est pas allé à Mbuji-Mayi.")
      ),
      astuce("Un repère sonore : le passé « claque » avec son ka au milieu du mot (nga-KA-ya, ba-KA-dia). Au négatif, il y a deux ka : ka-ka-ya, il n'est pas allé ; le premier dit « non », le second dit « passé ».")
    ]
  },
  {
    id: 'g-futur',
    titre: 'Le futur : nenye, j’irai',
    resume: "Le futur se forme avec ne- devant la personne, et le verbe finit en -e : nendie, je mangerai.",
    blocs: [
      texte("Pour parler de demain, place ne- devant la marque de la personne, et termine le verbe par -e au lieu de -a. Kudia, manger, donne ne-n-die, je mangerai ; ne-tu-die, nous mangerons ; ne-ba-die, ils mangeront. Pour « il, elle », la marque devient a- : neadie, il mangera ; neaye, il ira. C'est un temps régulier : une fois la recette comprise, elle marche pour presque tous les verbes."),
      tableau(['Personne', 'kuya (aller)', 'kudia (manger)', 'Négatif (kuya)'], [
        ['je', 'nenye', 'nendie', 'ciakuya… to'],
        ['tu', 'neuye', 'neudie', 'kuakuya… to'],
        ['il, elle', 'neaye', 'neadie', 'kakuya… to'],
        ['nous', 'netuye', 'netudie', 'katuakuya… to'],
        ['vous', 'nenuye', 'nenudie', 'kanuakuya… to'],
        ['ils, elles', 'nebaye', 'nebadie', 'kabakuya… to']
      ]),
      texte("Le n- de « je » applique ici les mêmes règles qu'au présent : kupingana, revenir, donne nempingane, je reviendrai ; kuenza, faire, donne nengenze, je ferai. Avec makelela ou malaba, le futur suffit à dire que tu parles de demain."),
      exemples(
        X('Malaba nenye ku Kananga.', "Demain, j'irai à Kananga."),
        X('Nempingane mu disambombo.', 'Je reviendrai samedi.'),
        X('Netudie bidia ne mushipa.', 'Nous mangerons du bidia avec du poisson.'),
        X('Ciakuya to.', "Je n'irai pas.")
      ),
      astuce("Pour le négatif, le ne- disparaît et l'on dit ka-…-ku- : ciakuya to, je n'irai pas ; kabakuya to, ils n'iront pas. Retiens ce petit ku au milieu : il annonce un « ne… pas » tourné vers l'avenir.")
    ]
  },
  {
    id: 'g-adjectifs',
    titre: "L'adjectif s'accorde",
    resume: "L'adjectif se place après le nom et prend sa marque de famille : mukanda munene, mikanda minene.",
    blocs: [
      texte("En ciluba, l'adjectif vient après le nom, comme souvent en français (« un livre rouge »), et il porte la même marque que lui. La racine ne change pas, seul le début change. Prends -nene, grand : muntu munene, une grande personne ; bantu banene, de grandes personnes ; cisalu cinene, un grand marché ; kalasa kanene, une grande classe. Avec le verbe être, l'accord se fait deux fois : cisalu cidi cinene, le marché est grand."),
      tableau(['Singulier', 'grand', 'Pluriel', 'grands'], [
        ['muntu', 'munene', 'bantu', 'banene'],
        ['mukanda', 'munene', 'mikanda', 'minene'],
        ['dilonga', 'dinene', 'malonga', 'manene'],
        ['cisalu', 'cinene', 'bisalu', 'binene'],
        ['nzubu', 'munene', 'nzubu', 'minene'],
        ['kalasa', 'kanene', 'tulasa', 'tunene']
      ]),
      texte("Avec -impe, bon, la voyelle i se fond avec celle du préfixe, et cela donne des formes à apprendre par l'oreille : mukanda muimpe, mikanda mimpe ; cintu cimpe, bintu bimpe ; kalasa kimpe ; et avec un nom en ma-, malu mimpe, de bonnes nouvelles. C'est d'ailleurs de là que vient la réponse « Malu mimpe » que tu connais depuis la première unité."),
      exemples(
        X('Kalasa kadi kanene.', 'La classe est grande.'),
        X('Mikanda idi mimpe.', 'Les livres sont bons.'),
        X('Muana mukese udi mu nzubu.', 'Le petit enfant est dans la maison.')
      ),
      astuce("Ne confonds pas l'adjectif et l'adverbe. Bimpe tout seul veut dire « bien » (ndi bimpe, je vais bien) ; kakese tout seul veut dire « un peu ». Accrochés à un nom, ils redeviennent des adjectifs qui s'accordent : muana mukese, un petit enfant ; bintu bimpe, de bonnes choses.")
    ]
  }
];
