import { P, L, C, T, R } from './h.mjs';

export const u03 = {
  id: 'u03',
  titre: 'La famille',
  objectif: 'Présenter les membres de ta famille, proche et élargie, et dire « mon », « ton », « son ».',
  grammaire: ['g-possessifs'],
  culture: {
    titre: 'Bana betu : tous mes frères et sœurs',
    texte:
      "En ciluba, ton frère ou ta sœur, c'est muanetu, mot à mot « notre enfant » : l'enfant de nos parents. Et au pluriel, bana betu, « nos enfants », désigne toute la fratrie, souvent avec les cousins dedans. Personne au Kasaï ne te demandera de préciser « frère germain » ou « cousin du côté de la mère » : on est bana betu, point.\n\nLa sœur de ta mère, tu l'appelles mamu, comme ta mère ; le grand frère de ton père, tatu mukulu, « le père aîné ». Le frère de ta mère a son propre nom, manseba, et la sœur de ton père s'appelle tatu mukaji, mot à mot « le père femme ». Deux proverbes disent bien cet esprit. « Muana mmuanebe amu pacidiye mu difu » : l'enfant n'est à toi que tant qu'il est dans ton ventre ; une fois né, toute la famille l'élève. Et « Kulela kua muanenu nkuebe kulela » : les enfants de ton frère sont tes enfants. Voilà pourquoi, à Kananga ou à Mbuji-Mayi, une maison peut abriter des neveux, une grand-mère, un cousin venu pour ses études, sans que personne trouve cela étrange."
  },
  lecons: [
    {
      id: 'u03-l1', titre: 'Papa, maman et les enfants', type: 'vocabulaire',
      lex: [
        L('muana', 'muana', 'enfant', 'nom', { af: ['fils', 'fille'], pl: 'bana', cl: '1/2 (mu-/ba-)', note: "Se prononce « mwana »." }),
        L('muntu', 'muntu', 'personne', 'nom', { af: ['homme', 'être humain'], pl: 'bantu', cl: '1/2 (mu-/ba-)' }),
        L('mulume', 'mulume', 'homme', 'nom', { af: ['mari'], pl: 'balume', cl: '1/2 (mu-/ba-)' }),
        L('mukaji', 'mukaji', 'femme', 'nom', { af: ['épouse'], pl: 'bakaji', cl: '1/2 (mu-/ba-)' }),
        L('baledi', 'baledi', 'parents', 'nom', { af: ['le père et la mère'], pl: 'baledi', cl: '2 (ba-)', note: 'Au singulier, muledi : un parent. Vient de kulela, mettre au monde.' }),
        L('muanetu', 'muanetu', 'frère, sœur', 'nom', { af: ['mon frère', 'ma sœur'], pl: 'bana betu', cl: '1/2 (mu-/ba-)', note: "Mot à mot « notre enfant » : l'enfant de nos parents. Au pluriel, bana betu." }),
        L('mukulu', 'mukulu', 'aîné', 'nom', { af: ['aînée', 'grand frère', 'grande sœur'], pl: 'bakulu', cl: '1/2 (mu-/ba-)', note: 'Veut aussi dire « ancien, chef » : le plus âgé, celui qui dirige.' }),
        L('muakunyi', 'muakunyi', 'cadet', 'nom', { af: ['cadette', 'petit frère', 'petite sœur'], pl: 'bakunyi', cl: '1/2 (mu-/ba-)' }),
        L('kaku', 'kaku', 'grand-parent', 'nom', { af: ['grand-mère', 'grand-père'], note: 'Le même mot pour la grand-mère et le grand-père.' })
      ],
      phrases: [
        P('Ndi muana wa Mbuyi.', "Je suis l'enfant de Mbuyi.", { vf: ['Je suis le fils de Mbuyi.', 'Je suis la fille de Mbuyi.'] }),
        P('Kalala udi muanetu.', 'Kalala est mon frère.'),
        P('Ngalula udi mukulu.', "Ngalula est l'aînée."),
        P('Kaku udi mu musoko.', 'Grand-mère est au village.', { vf: ['Grand-père est au village.'] }),
        P('Kabeya ne Mbuyi badi bana ba Kalonji.', 'Kabeya et Mbuyi sont les enfants de Kalonji.'),
        P('Mulume ne mukaji badi baledi.', "L'homme et la femme sont les parents."),
        P('Kalala udi muakunyi.', 'Kalala est le cadet.', { vf: ['Kalala est le petit frère.'] }),
        P('Bantu badi mu musoko.', 'Des gens sont au village.')
      ]
    },
    {
      id: 'u03-l2', titre: 'Oncles, tantes et compagnie', type: 'vocabulaire',
      lex: [
        L('diku', 'diku', 'famille', 'nom', { af: ['foyer'], pl: 'maku', cl: '5/6 (di-/ma-)' }),
        L('manseba', 'manseba', 'oncle maternel', 'nom', { af: ['oncle'], note: 'Le frère de ta mère.' }),
        L('tatu-mukaji', 'tatu mukaji', 'tante paternelle', 'expression', { af: ['tante'], note: "La sœur de ton père : mot à mot « le père femme ».", av: true }),
        L('tatu-mukulu', 'tatu mukulu', 'oncle paternel (aîné)', 'expression', { af: ['oncle'], note: 'Le grand frère de ton père : mot à mot « le père aîné ».' }),
        L('bayende', 'bayende', 'son mari', 'nom', { af: ['le mari de'], note: "Se dit du mari d'une femme dont on parle : bayende wa Mbuyi, le mari de Mbuyi." }),
        L('yaya', 'yaya', 'grande sœur', 'nom', { af: ['aînée', 'grand frère'], note: "D'abord la grande sœur ; beaucoup de familles l'emploient aussi pour tout aîné qu'on respecte.", av: true }),
        L('muana-wa-balume', 'muana wa balume', 'garçon', 'expression', { af: ['fils'], note: 'Mot à mot « enfant des hommes ».' }),
        L('muana-wa-bakaji', 'muana wa bakaji', 'fille', 'expression', { note: 'Mot à mot « enfant des femmes ».' }),
        L('kuikala-ne', 'kuikala ne', 'avoir', 'verbe', { ex: ['Ndi ne yaya.', "J'ai une grande sœur."], note: "Mot à mot « être avec » : ndi ne, j'ai ; udi ne, tu as, il a ; tudi ne, nous avons." })
      ],
      phrases: [
        P('Ndi ne yaya ne muakunyi.', "J'ai une grande sœur et un cadet.", { vf: ["J'ai une grande sœur et un petit frère.", "J'ai une grande sœur et une petite sœur."] }),
        P('Manseba udi mu Kananga.', "L'oncle est à Kananga.", { vf: ['Mon oncle est à Kananga.'] }),
        P('Mbuyi udi muana wa balume.', 'Mbuyi est un garçon.'),
        P('Ngalula udi muana wa bakaji.', 'Ngalula est une fille.'),
        P('Tatu mukaji udi ne bana.', 'Ma tante a des enfants.', { vf: ['La tante a des enfants.'] }),
        P('Bayende udi mulongeshi.', 'Son mari est enseignant.'),
        P('Tatu mukulu udi mu musoko.', 'Le grand frère de papa est au village.', { vf: ['Mon oncle est au village.'] }),
        P('Diku dia Kabeya didi mu Mbujimayi.', 'La famille de Kabeya est à Mbuji-Mayi.')
      ]
    },
    {
      id: 'u03-l3', titre: 'Mon, ton, son', type: 'grammaire', fiche: 'g-possessifs',
      lex: [
        L('wanyi', 'wanyi', 'mon, ma', 'mot-outil', { note: 'Forme pour les noms en mu- (classe 1 et 3) et en n- : tatu wanyi, mon père.' }),
        L('webe', 'webe', 'ton, ta', 'mot-outil', { note: 'mamu webe, ta mère.' }),
        L('wende', 'wende', 'son, sa', 'mot-outil', { note: "muana wende, son enfant (à lui ou à elle)." }),
        L('wetu-poss', 'wetu', 'notre', 'mot-outil', { note: "tatu wetu, notre père. C'est aussi une salutation entre proches." }),
        L('wenu', 'wenu', 'votre', 'mot-outil', { note: 'mulongeshi wenu, votre enseignant.' }),
        L('wabu', 'wabu', 'leur', 'mot-outil', { note: 'muana wabu, leur enfant.' })
      ],
      phrases: [
        P('Tatu wanyi udi mulongeshi.', 'Mon père est enseignant.', { vf: ['Mon papa est enseignant.'] }),
        P('Mamu webe udi penyi ?', 'Où est ta mère ?', { vf: ['Ta maman est où ?'] }),
        P('Bana bende badi mu musoko.', 'Ses enfants sont au village.'),
        P('Diku dietu didi mu Kananga.', 'Notre famille est à Kananga.'),
        P('Mulongeshi wenu udi muena Tshikapa.', 'Votre enseignant est de Tshikapa.')
      ],
      exercices: [
        T('Tatu ___ udi mu Kananga.', 'Mon père est à Kananga.', ['wanyi', 'webe', 'wabu'], 0, "-anyi veut dire « mon ». Tatu prend la forme en w- : tatu wanyi."),
        T('Bana ___ badi bimpe.', 'Mes enfants vont bien.', ['banyi', 'wanyi', 'dianyi'], 0, "bana commence par ba- : le possessif prend aussi un b-, banyi. C'est l'accord : le nom donne sa marque au possessif."),
        T('Dina ___ nganyi ?', 'Quel est ton nom ?', ['diebe', 'webe', 'biebe'], 0, "dina commence par di- : le possessif devient diebe. Tu l'as déjà rencontré dans « Dina diebe nganyi ? »."),
        C('Comment dit-on « notre famille » ?', ['diku dietu', 'diku wetu', 'diku betu'], 0, "diku est un nom en di-, comme dina : notre se dit alors dietu."),
        C('« Mamu wende » veut dire…', ['sa mère', 'ma mère', 'votre mère'], 0, "-ende veut dire « son, sa » : mamu wende, sa mère, la mère de lui ou d'elle."),
        T('Balongi ___ badi bimpe be.', 'Vos élèves vont très bien.', ['benu', 'wenu', 'dienu'], 0, "balongi commence par ba- : votre devient benu."),
        C("Ton amie te dit « tatuanyi udi mu Kananga ». Que veut dire tatuanyi ?", ['mon père', 'ton père', 'notre père'], 0, "Avec les mots de la famille, on colle souvent le possessif au nom : tatu + anyi = tatuanyi, mon père. De même mamuebe, ta mère, et muananyi, mon enfant."),
        T('Muana ___ udi mulongi.', 'Leur enfant est élève.', ['wabu', 'babu', 'diabu'], 0, "muana commence par mu- : leur se dit wabu. Au pluriel, ce serait bana babu.")
      ]
    },
    {
      id: 'u03-l4', titre: 'La photo de famille', type: 'dialogue',
      lex: [
        L('eu', 'eu', 'celui-ci, celle-ci', 'mot-outil', { af: ['ceci'], note: "Pour montrer une personne proche de toi : « Eu nganyi ? », qui est-ce ?" }),
        L('kusela', 'kusela', 'se marier', 'verbe', { af: ['épouser'], ex: ['Yaya udi musela.', 'Ma grande sœur est mariée.'], note: 'udi musela : il ou elle est marié(e).' })
      ],
      dialogue: {
        contexte: "À la récréation, dans la cour d'une école de Kananga, Tshibola montre à son amie Ngalula une photo de famille sur son téléphone.",
        personnes: { A: 'Tshibola', B: 'Ngalula' },
        repliques: [
          R('B', 'Eu nganyi ?', 'Qui est-ce ?'),
          R('A', 'Eu ntatu wanyi. Udi mulongeshi.', "C'est mon papa. Il est enseignant."),
          R('B', 'Kadi eu ?', 'Et celle-ci ?'),
          R('A', 'Eu mmamu wanyi.', "C'est ma maman."),
          R('B', 'Udi ne yaya anyi ?', 'Tu as une grande sœur ?'),
          R('A', 'Eyo, yaya Mbuyi. Udi musela.', 'Oui, ma grande sœur Mbuyi. Elle est mariée.'),
          R('B', 'Bayende nganyi ?', "Son mari, c'est qui ?"),
          R('A', 'Bayende udi Kalala, muena Mwene-Ditu.', "Son mari, c'est Kalala, de Mwene-Ditu."),
          R('B', 'Badi ne muana anyi ?', 'Ils ont un enfant ?'),
          R('A', 'Eyo, muana wa bakaji. Meme ndi mamu wende !', 'Oui, une fille. Et moi, je suis sa « maman » !')
        ]
      },
      exercices: [
        C('Que fait le papa de Tshibola ?', ['Il est enseignant', 'Il est élève', 'Il vit au village'], 0, "« Eu ntatu wanyi. Udi mulongeshi » : mulongeshi, l'enseignant."),
        C('Qui est Kalala ?', ['Le mari de Mbuyi', 'Le frère de Tshibola', 'Le papa de Ngalula'], 0, "« Bayende udi Kalala » : bayende, c'est son mari, le mari de Mbuyi."),
        C('Mbuyi a-t-elle des enfants ?', ['Oui, une fille', 'Oui, un garçon', 'Non'], 0, "« Eyo, muana wa bakaji » : un enfant des femmes, une fille."),
        C('Pourquoi Tshibola dit-elle être la « maman » de la petite fille ?', ["En ciluba, la sœur de la mère s'appelle aussi mamu", "Elle l'a adoptée", "Elle se trompe de mot"], 0, "Tshibola est la sœur de Mbuyi, la mère de la petite. Pour l'enfant, la sœur de sa mère est aussi mamu.")
      ]
    }
  ]
};

export const u04 = {
  id: 'u04',
  titre: 'Compter et acheter',
  objectif: 'Compter de 1 à 1000, demander un prix, discuter et payer au marché.',
  grammaire: ['g-nombres'],
  culture: {
    titre: "L'assiette, le verre et le petit plus",
    texte:
      "Au marché, au Kasaï, on n'achète pas toujours au kilo. Les haricots, la farine ou les arachides se vendent souvent à la mesure : le dilonga, l'assiette, le verre, ou de petits tas posés sur une bâche. Un manuel de ciluba écrit en 1986 décrivait déjà les mamans de Mwene-Ditu qui vendaient le riz au verre et les haricots à l'assiette.\n\nLe prix se discute. Quand il te paraît trop haut, tu dis « Mmushinga mukole ! », c'est cher, puis « Puekesha », baisse. Et quand l'affaire est conclue, demande ton nsakidilu : le petit supplément que la vendeuse ajoute pour te remercier d'être venu chez elle, ce qu'on appelle matabisi à Kinshasa. Pour les grands nombres, garde en tête que les prix se disent en centaines : nkama itanu, cinq cents francs ; cinunu, mille."
  },
  lecons: [
    {
      id: 'u04-l1', titre: 'Un, deux, trois…', type: 'vocabulaire',
      lex: [
        L('umue', 'umue', 'un', 'nombre', { note: "Pour compter. Avec un nom, il s'accorde : muntu umue, cibote cimue." }),
        L('ibidi', 'ibidi', 'deux', 'nombre', { note: 'Avec un nom : bana babidi, bibote bibidi.' }),
        L('isatu', 'isatu', 'trois', 'nombre', { note: 'Avec un nom : bantu basatu.' }),
        L('inayi', 'inayi', 'quatre', 'nombre'),
        L('itanu', 'itanu', 'cinq', 'nombre'),
        L('isambombo', 'isambombo', 'six', 'nombre'),
        L('muanda-mutekete', 'muanda mutekete', 'sept', 'nombre', { note: "Ne s'accorde pas : bantu muanda mutekete, sept personnes." }),
        L('muanda-mukulu', 'muanda mukulu', 'huit', 'nombre', { note: "Ne s'accorde pas. Astuce : mukulu, c'est l'aîné, le plus grand des deux." })
      ],
      phrases: [
        P('Umue, ibidi, isatu.', 'Un, deux, trois.'),
        P('Inayi ne itanu.', 'Quatre et cinq.'),
        P('Ndi ne bana babidi.', "J'ai deux enfants."),
        P('Bantu basatu badi mu musoko.', 'Trois personnes sont au village.'),
        P('Tudi bantu batanu.', 'Nous sommes cinq.', { vf: ['Nous sommes cinq personnes.'] }),
        P('Isambombo, muanda mutekete, muanda mukulu.', 'Six, sept, huit.')
      ]
    },
    {
      id: 'u04-l2', titre: "L'argent et les prix", type: 'vocabulaire',
      lex: [
        L('citema', 'citema', 'neuf', 'nombre', { note: "Ne s'accorde pas." }),
        L('dikumi', 'dikumi', 'dix', 'nombre', { pl: 'makumi', cl: '5/6 (di-/ma-)', note: 'Les dizaines se disent makumi : makumi abidi, vingt ; makumi asatu, trente.' }),
        L('lukama', 'lukama', 'cent', 'nombre', { pl: 'nkama', cl: '11/10 (lu-/n-)', note: 'Les centaines : nkama ibidi, deux cents ; nkama itanu, cinq cents.' }),
        L('cinunu', 'cinunu', 'mille', 'nombre', { pl: 'binunu', cl: '7/8 (ci-/bi-)' }),
        L('makuta', 'makuta', 'argent', 'nom', { af: ['sous'], cl: '6 (ma-)', note: "Toujours au pluriel, comme « les sous » en français." }),
        L('mushinga', 'mushinga', 'prix', 'nom', { af: ['valeur'], pl: 'mishinga', cl: '3/4 (mu-/mi-)' }),
        L('bungi-kayi', 'bungi kayi ?', 'combien ?', 'expression', { af: ["c'est combien ?"], note: "bungi, c'est la quantité ; kayi, laquelle. On dit aussi « bungi munyi ? »." }),
        L('cisalu', 'cisalu', 'marché', 'nom', { pl: 'bisalu', cl: '7/8 (ci-/bi-)' })
      ],
      phrases: [
        P('Dikumi ne ibidi.', 'Douze.'),
        P('Makumi abidi ne itanu.', 'Vingt-cinq.'),
        P('Bungi kayi, mamu ?', "C'est combien, maman ?", { vf: ["Combien, madame ?"] }),
        P('Nkama itanu.', 'Cinq cents.', { vf: ['Cinq cents francs.'] }),
        P('Ndi ne makuta kakese.', "J'ai un peu d'argent."),
        P('Mamu udi ku cisalu.', 'Maman est au marché.'),
        P('Lukama ne makumi abidi.', 'Cent vingt.'),
        P('Muanda mukulu, citema, dikumi.', 'Huit, neuf, dix.'),
        P('Mushinga kayi ?', 'Quel prix ?', { vf: ["C'est quel prix ?"] }),
        P('Cinunu ne nkama itanu.', 'Mille cinq cents.')
      ]
    },
    {
      id: 'u04-l3', titre: 'Les nombres qui s’accordent', type: 'grammaire', fiche: 'g-nombres',
      lex: [
        L('kusumba', 'kusumba', 'acheter', 'verbe', { ex: ['Ndi nsumba bibote.', "J'achète des bananes."] }),
        L('kupana', 'kupana', 'vendre', 'verbe', { note: 'On dit aussi kusumbisha, faire acheter, vendre.' }),
        L('kufuta', 'kufuta', 'payer', 'verbe'),
        L('cibote', 'cibote', 'banane', 'nom', { pl: 'bibote', cl: '7/8 (ci-/bi-)' }),
        L('mushinga-mukole', 'mushinga mukole', 'cher', 'expression', { af: ['prix élevé'], note: "Mot à mot « prix dur ». « Mmushinga mukole ! » : c'est cher !" }),
        L('mushinga-mutekete', 'mushinga mutekete', 'bon marché', 'expression', { af: ['pas cher'], note: 'Mot à mot « prix tendre ».' })
      ],
      phrases: [
        P('Ndi nsumba bibote bisatu.', "J'achète trois bananes."),
        P('Mamu udi upana bibote.', 'Maman vend des bananes.', { vf: ['La maman vend des bananes.'] }),
        P('Mmushinga mukole be !', "C'est vraiment cher !", { vf: ["C'est très cher !"] }),
        P('Ndi mfuta nkama ibidi.', 'Je paie deux cents francs.', { vf: ['Je paie deux cents.'] })
      ],
      exercices: [
        T('Ndi ne bana ___.', "J'ai deux enfants.", ['babidi', 'bibidi', 'ibidi'], 0, "bana commence par ba- : le nombre prend la même marque, ba-bidi. ibidi tout seul sert à compter."),
        T('Ndi nsumba bibote ___.', "J'achète trois bananes.", ['bisatu', 'basatu', 'isatu'], 0, "bibote commence par bi- : bi-satu. Le nombre copie la marque du nom."),
        C('Comment dit-on 20 ?', ['makumi abidi', 'dikumi ibidi', 'ibidi dikumi'], 0, "On compte les dizaines : makumi abidi, deux dizaines. makumi est le pluriel de dikumi, et abidi s'accorde avec lui."),
        C('« Lukama ne makumi atanu », c’est…', ['150', '105', '50'], 0, "lukama, cent ; ne, et ; makumi atanu, cinq dizaines. 100 + 50 = 150."),
        T('Tudi bantu ___.', 'Nous sommes cinq.', ['batanu', 'bitanu', 'itanu'], 0, "bantu, en ba- : ba-tanu."),
        C('Pour compter sur tes doigts, quelle série est juste ?', ['umue, ibidi, isatu', 'mue, bidi, satu', 'dimue, dibidi, disatu'], 0, "Pour compter, on dit umue, ibidi, isatu. dimue, dibidi, disatu existent aussi, mais ce sont les jours de la semaine : tu les verras dans l'unité 9."),
        C('Que vaut « muanda mukulu » ?', ['8', '7', '9'], 0, "muanda mutekete, 7 ; muanda mukulu, 8 ; citema, 9. Pour t'en souvenir : mukulu, c'est l'aîné, le plus grand des deux."),
        T('Cinunu ne nkama ___.', 'Mille cinq cents.', ['itanu', 'atanu', 'batanu'], 0, "nkama, les centaines, prend la forme i- : nkama itanu, cinq cents. On le voit dans la Bible en ciluba : nkama isambombo, six cents.")
      ]
    },
    {
      id: 'u04-l4', titre: "L'assiette de haricots", type: 'dialogue',
      lex: [
        L('nkunde', 'nkunde', 'haricots', 'nom', { pl: 'nkunde', cl: 'lu- au singulier, n- au pluriel', note: 'Un seul haricot, une seule fève : lukunde.' }),
        L('dilonga', 'dilonga', 'assiette', 'nom', { pl: 'malonga', cl: '5/6 (di-/ma-)', note: "Au marché, c'est aussi une mesure : dilonga dia nkunde, une assiette de haricots." }),
        L('puekesha', 'puekesha', 'baisse (le prix)', 'expression', { af: ['diminue'], note: 'Du verbe kupuekesha, faire descendre. « Puekesha mushinga » : baisse le prix.' }),
        L('nsakidilu', 'nsakidilu', 'petit supplément', 'nom', { af: ['cadeau du vendeur', 'bonus'], note: "Ce que la vendeuse ajoute en plus, pour te remercier. Le « matabisi » de Kinshasa." }),
        L('angataku', 'angataku', 'prends (donc)', 'expression', { af: ['tiens'], note: 'Du verbe kuangata, prendre, avec la finale polie -ku.' }),
        L('mpeshaku', 'mpeshaku', "donne-moi (s'il te plaît)", 'expression', { note: 'Du verbe kupesha, donner. Le m- du début veut dire « me ».' }),
        L('muananyi', 'muananyi', 'mon enfant', 'expression', { af: ['mon petit'], note: "muana + anyi, collés. Les adultes appellent ainsi les jeunes, même s'ils ne sont pas les leurs." })
      ],
      dialogue: {
        contexte: "Samedi matin, au marché de Mbuji-Mayi. Mbuyi, 15 ans, doit acheter des haricots pour sa mère. Il s'arrête devant l'étal de Mamu Kapinga.",
        personnes: { A: 'Mbuyi', B: 'Mamu Kapinga' },
        repliques: [
          R('A', 'Moyo, mamu ! Dilonga dia nkunde bungi kayi ?', "Bonjour, maman ! L'assiette de haricots, c'est combien ?"),
          R('B', 'Moyo, muananyi ! Cinunu.', 'Bonjour, mon enfant ! Mille francs.'),
          R('A', 'Mmushinga mukole be ! Puekesha, mamu.', "C'est trop cher ! Baisse un peu, maman."),
          R('B', 'Udi ne makuta bungi kayi ?', "Tu as combien d'argent ?"),
          R('A', 'Ndi ne nkama muanda mukulu.', "J'ai huit cents francs."),
          R('B', 'Bimpe, nkama muanda mukulu. Angataku.', "D'accord, huit cents. Prends."),
          R('A', 'Tuasakidila. Mpeshaku nsakidilu, mamu !', 'Merci. Donne-moi un petit supplément, maman !'),
          R('B', 'Ah, wewe ! Angataku cibote cimue.', 'Ah, toi alors ! Tiens, prends une banane.'),
          R('A', 'Tuasakidila be, mamu !', 'Merci beaucoup, maman !'),
          R('B', 'Waya bimpe, muananyi.', 'Au revoir, mon enfant.', true)
        ]
      },
      exercices: [
        C("Combien coûte l'assiette de haricots au départ ?", ['Mille francs', 'Huit cents francs', 'Cinq cents francs'], 0, "Mamu Kapinga dit « Cinunu » : mille."),
        C('Combien Mbuyi paie-t-il finalement ?', ['Huit cents francs', 'Mille francs', 'Cent francs'], 0, "Il n'a que nkama muanda mukulu, huit cents, et la vendeuse accepte : « Bimpe, nkama muanda mukulu »."),
        C('Que reçoit Mbuyi en plus ?', ['Une banane', 'Une deuxième assiette', 'Rien du tout'], 0, "Il demande son nsakidilu, le petit supplément, et reçoit « cibote cimue », une banane."),
        C('Que veut dire « Puekesha » ?', ['Baisse (le prix)', 'Prends', 'Donne-moi'], 0, "Puekesha vient de kupuekesha, faire descendre : on demande de baisser le prix.")
      ]
    }
  ]
};
