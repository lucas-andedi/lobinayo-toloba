export const base = {
  langue: 'tshiluba',
  nom: 'Tshiluba',
  autonyme: 'Ciluba',
  accroche: "La langue de Mbuji-Mayi, de Kananga et de Mwene-Ditu, celle qu'on entend au marché comme dans les cours de famille du Kasaï.",
  presentation:
    "Le tshiluba, que ses locuteurs écrivent ciluba, est la grande langue des deux Kasaï. On le parle à Mbuji-Mayi et à Kananga, à Mwene-Ditu dans le Lomami, à Tshikapa, et jusque dans une partie du Sankuru. Plus de six millions de personnes l'ont appris sur les genoux de leur mère, et bien d'autres le parlent pour commercer, prier ou se faire comprendre d'un bout à l'autre du Kasaï. C'est l'une des quatre langues nationales de la RD Congo, avec le lingala, le kiswahili et le kikongo : on l'enseigne dans les premières années de l'école primaire, on prêche en ciluba dans les églises, et beaucoup d'émissions des radios de Mbuji-Mayi et de Kananga se font en ciluba.\n\nTu entendras deux grandes façons de le parler. Celle des Baluba, autour de Mbuji-Mayi, et celle des Bena Lulua, autour de Kananga. Elles se comprennent sans peine ; elles diffèrent surtout par la mélodie des mots et par quelques termes du quotidien. Dans ce cours, quand deux mots courants existent pour la même chose, on te donne les deux, comme makelela et malaba pour « hier » et « demain ».\n\nPourquoi l'apprendre ? Parce que si tu vas un jour au Kasaï, pour la famille, les études ou les affaires, trois mots de ciluba t'ouvrent les portes plus vite qu'un long discours en français. Essaie de dire « Moyo, mamu ! » à une vendeuse du marché : tu verras son visage changer. Et parce que la langue elle-même est belle : elle range tous les mots en familles, qui s'accordent entre eux comme les instruments d'un orchestre. Quand tu auras compris ce mécanisme, tu verras que le ciluba est très logique.",
  prononciation: {
    intro:
      "Bonne nouvelle : le ciluba se lit presque comme il s'écrit. Chaque lettre garde toujours le même son, et toutes les lettres se prononcent, même à la fin du mot. Les voyelles sont celles du français, sauf que u se dit toujours « ou » et e toujours « é ». Retiens surtout les quelques lettres ci-dessous, qui trompent les francophones les premiers jours.",
    sons: [
      { graphie: 'c', comme: '« tch » dans « Tchad »', exemple: 'cisalu', fr: 'marché' },
      { graphie: 'sh', comme: '« ch » dans « chat »', exemple: 'mushipa', fr: 'poisson' },
      { graphie: 'j', comme: '« j » dans « jour »', exemple: 'mukaji', fr: 'femme' },
      { graphie: 'ny', comme: '« gn » dans « montagne »', exemple: 'nyota', fr: 'soif' },
      { graphie: 'u', comme: '« ou » dans « loup »', exemple: 'muntu', fr: 'personne' },
      { graphie: 'e', comme: '« é » dans « été »', exemple: 'meme', fr: 'moi' },
      { graphie: 'ua, ue, ui', comme: 'le u glisse vers « w » : « wa », « wé », « wi »', exemple: 'muana', fr: 'enfant (dis « mwana »)' },
      { graphie: 'ia, ie', comme: 'le i glisse vers « y » : « ya », « yé »', exemple: 'diampa', fr: 'pain (dis « dyampa »)' },
      { graphie: 'mb, nd, nk, ns, nz', comme: 'le m ou le n se colle à la consonne suivante, sans faire « an » ni « on » comme en français', exemple: 'nzubu', fr: 'maison' },
      { graphie: 'ng', comme: 'n et g ensemble, le g bien prononcé comme dans « gare »', exemple: 'ngondo', fr: 'mois, lune' },
      { graphie: 'di', comme: 'souvent un peu chuinté, presque « dji »', exemple: 'kudia', fr: 'manger' },
      { graphie: 'nn, mm', comme: 'une consonne longue : on tient le son un instant', exemple: 'nnganyi', fr: "c'est qui ?" }
    ],
    tons:
      "Le ciluba est une langue à tons. Chaque syllabe se dit sur une note haute ou basse, et cette mélodie fait partie du mot, comme les lettres. Deux mots qui s'écrivent pareil peuvent ainsi vouloir dire des choses différentes : diyi, c'est l'œuf, mais dîyi, la voix, la parole ; diulu, c'est le ciel, mais avec une autre mélodie, c'est le nez. L'orthographe de tous les jours ne note pas les tons : les journaux, les affiches et les messages que tu liras à Mbuji-Mayi n'en mettent pas, et ce cours fait pareil. Certains livres, comme la Bible en ciluba, mettent un accent circonflexe sur quelques voyelles longues (dîna, mâyi) pour aider le lecteur. Comment faire alors ? Apprends chaque mot en l'écoutant dans une phrase, répète-le avec la voix de l'application, et le jour où tu parles avec quelqu'un de Kananga ou de Mbuji-Mayi, écoute la musique de sa phrase plus que les mots. Les gens te comprendront même si ta mélodie n'est pas parfaite au début : le contexte fait beaucoup."
  },
  proverbes: [
    { texte: 'Padi bantu mpadi njila.', fr: 'Là où il y a des gens, il y a un chemin.', sens: "Tant que tu es entouré, tu trouves toujours une issue : quelqu'un t'indiquera la route, quelqu'un t'aidera.", aVerifier: true },
    { texte: 'Mudi tatu mmudi muana.', fr: "Comme est le père, ainsi est l'enfant.", sens: "Tel père, tel fils : l'enfant ressemble à celui qui l'a élevé, en bien comme en mal." },
    { texte: 'Mayi matalale ngadiadia bantu.', fr: "C'est l'eau calme qui avale les gens.", sens: "Méfie-toi de ce qui paraît tranquille : le danger se cache souvent là où on ne l'attend pas." },
    { texte: 'Nkunde ya bangi ibobele ne mate.', fr: 'Les haricots de beaucoup ont cuit avec de la salive.', sens: "Quand on travaille à plusieurs, en causant, le travail avance sans qu'on le sente : à plusieurs, tout devient plus facile." },
    { texte: 'Muana mmuanebe amu pacidiye mu difu.', fr: "L'enfant n'est à toi que tant qu'il est dans ton ventre.", sens: "Une fois né, l'enfant appartient à toute la famille et à toute la communauté, qui l'élèvent ensemble." },
    { texte: 'Ciadima umue, ciadia bangi.', fr: "Ce qu'un seul a cultivé, beaucoup le mangent.", sens: "Le travail d'une seule personne nourrit beaucoup de monde ; celui qui travaille porte souvent toute une famille.", aVerifier: true },
    { texte: 'Diyi dia mukana ndipite kupa.', fr: 'La parole de la bouche dépasse le don.', sens: "Une parole bienveillante vaut plus qu'un cadeau : la manière dont tu parles aux gens compte plus que ce que tu leur donnes.", aVerifier: true },
    { texte: 'Mfumu wa bantu, bantu wa mfumu.', fr: 'Le chef des gens, les gens du chef.', sens: "Il n'y a pas de chef sans peuple ni de peuple sans chef : chacun a besoin de l'autre." },
    { texte: 'Nzala wa kavuambu, diukuta wa muyuki.', fr: 'La faim rend muet, le ventre plein rend bavard.', sens: "Quand on a faim, on se tait et on boude ; quand on a bien mangé, on rit et on cause.", aVerifier: true },
    { texte: 'Mukulu ngudi ne kantu ku bianza.', fr: "L'aîné, c'est celui qui a quelque chose dans les mains.", sens: "Le vrai aîné se reconnaît à ce qu'il partage : l'âge ne suffit pas, il faut pouvoir aider les plus jeunes.", aVerifier: true },
    { texte: 'Kulela kua muanenu nkuebe kulela.', fr: "L'enfantement de ton frère est ton propre enfantement.", sens: "Les enfants de ton frère sont tes enfants : dans la famille élargie, on ne fait pas de différence.", aVerifier: true }
  ]
};
