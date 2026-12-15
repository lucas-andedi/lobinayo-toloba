export const entete = {
  langue: 'kiswahili',
  nom: 'Kiswahili',
  autonyme: 'Kiswahili',
  accroche: "La langue de l'Est du Congo, de Lubumbashi à Bunia, et de toute l'Afrique de l'Est jusqu'à l'océan Indien.",
  presentation: "Monte dans un bus à Lubumbashi, descends au port de Kalemie, traverse le marché de Goma ou une rue de Kisangani : partout, c'est le kiswahili qu'on parle. Dans le Haut-Katanga, le Lualaba, le Tanganyika, le Maniema, les deux Kivu et l'Ituri, des millions de Congolais l'emploient chaque jour, que leur langue de famille soit le mashi, le kinande, le kiluba, le kilega ou le kibemba. C'est la langue qui permet à tous ces peuples de se parler.\n\nLe kiswahili ne s'arrête pas à la frontière. On le parle en Tanzanie, où il est la langue de l'État et de l'école, au Kenya, en Ouganda, au Rwanda et au Burundi, jusqu'aux Comores. L'Union africaine l'a adopté parmi ses langues de travail. Quand tu l'apprends, tu peux te faire comprendre de Goma à Dar es Salaam, et lire la presse de Nairobi aussi bien que la Bible de ta grand-mère.\n\nCe cours t'enseigne le kiswahili du programme scolaire congolais : celui des livres de lecture du ministère, avec lesquels les enfants de l'Est apprennent à lire et à écrire. Il s'écrit un peu autrement que celui de Tanzanie : « c » là où Dar es Salaam écrit « ch » (cakula, kicwa), « s » là où elle écrit « th » (hadisi), et des mots bien de chez nous, comme kiisha, feza ou juma. Chaque fois que la forme est-africaine diffère, on te la donne aussi, pour que tu la reconnaisses à la radio ou dans un journal de Nairobi. Et quand la rue de Lubumbashi ou de Bukavu dit encore autrement, on te le signale : tu sauras ce qui s'écrit à l'école et ce qui se dit au marché.",
};

export const prononciation = {
  intro: "Bonne nouvelle : le kiswahili s'écrit comme il se prononce. Chaque lettre garde toujours le même son, il n'y a pas de lettre muette, et une fois les quelques sons ci-dessous appris, tu peux lire à voix haute n'importe quel texte, même sans le comprendre. Toloba écrit le kiswahili comme les livres de l'école au Congo. Les cinq voyelles a, e, i, o, u se disent toujours franchement, jamais avalées : le e de « wewe » se prononce deux fois, comme dans « été ».",
  sons: [
    { graphie: 'a', comme: 'a de « papa »', exemple: 'baba', fr: 'papa' },
    { graphie: 'e', comme: 'é de « été », jamais muet', exemple: 'wewe', fr: 'toi' },
    { graphie: 'i', comme: 'i de « ami »', exemple: 'mimi', fr: 'moi' },
    { graphie: 'o', comme: 'o de « école »', exemple: 'moja', fr: 'un' },
    { graphie: 'u', comme: 'ou de « tout »', exemple: 'kumi', fr: 'dix' },
    { graphie: 'c', comme: 'tch de « tchadien » (en Tanzanie, on l\'écrit ch)', exemple: 'cai', fr: 'thé' },
    { graphie: 'j', comme: 'dj de « djembé »', exemple: 'jina', fr: 'nom' },
    { graphie: 'sh', comme: 'ch de « chat »', exemple: 'shule', fr: 'école' },
    { graphie: 'ny', comme: 'gn de « montagne »', exemple: 'nyumba', fr: 'maison' },
    { graphie: 'ng', comme: 'n suivi d\'un g dur, comme dans « Ngaliema »', exemple: 'ngapi', fr: 'combien ?' },
    { graphie: 'ng (ngombe)', comme: 'dans quelques mots, le g ne s\'entend presque pas, comme dans l\'anglais « sing » (la Tanzanie écrit ng\')', exemple: 'ngombe', fr: 'vache' },
    { graphie: 'mb, nd, nz', comme: 'le m ou le n se dit avec la consonne qui suit, d\'un seul souffle', exemple: 'mbili', fr: 'deux' },
    { graphie: 'm + consonne', comme: 'au début d\'un mot, le m forme souvent une syllabe à lui seul : m-to-to', exemple: 'mtoto', fr: 'enfant' },
    { graphie: 'g', comme: 'toujours dur, comme dans « gare », même devant e et i', exemple: 'gani', fr: 'quel ?' },
    { graphie: 'r', comme: 'r roulé du bout de la langue', exemple: 'rafiki', fr: 'ami' },
    { graphie: 's', comme: 's de « sac », jamais z, même entre deux voyelles', exemple: 'hadisi', fr: 'histoire' },
    { graphie: 'z', comme: 'z de « zéro »', exemple: 'tafazali', fr: "s'il te plaît" },
  ],
  tons: "Le kiswahili n'a pas de tons, contrairement au lingala ou au tshiluba : la hauteur de la voix ne change pas le sens des mots. Ce qui compte, c'est l'accent, et il tombe presque toujours sur l'avant-dernière syllabe : ki-TA-bu, mwa-LI-mu, a-SAN-te. Quand on ajoute un morceau au mot, l'accent se déplace pour rester à l'avant-dernière place : NYUM-ba, mais nyum-BA-ni.\n\nLes mots venus de l'arabe, que la Tanzanie écrit avec th, dh et gh (hadithi, tafadhali, lugha), s'écrivent au Congo avec s, z et g, comme on les prononce chez nous : hadisi, tafazali, luga. C'est l'orthographe des livres de l'école, et celle de ce cours.",
};

export const proverbes = [
  { texte: 'Haraka haraka haina baraka.', fr: "Vite, vite n'a pas de bénédiction.", sens: "Ce qu'on fait dans la précipitation tourne mal. Prends le temps de bien faire." },
  { texte: 'Pole pole ndio mwendo.', fr: "Doucement, doucement, c'est ça la marche.", sens: "C'est en avançant pas à pas qu'on arrive loin. On le dit à celui qui veut tout, tout de suite." },
  { texte: 'Haba na haba hujaza kibaba.', fr: 'Peu à peu remplit la mesure.', sens: "Les petites économies et les petits efforts, mis bout à bout, finissent par faire beaucoup." },
  { texte: 'Asiyesikia la mkuu huvunjika guu.', fr: "Celui qui n'écoute pas l'aîné se casse la jambe.", sens: "Qui refuse les conseils des anciens finit par se faire du mal." },
  { texte: 'Kidole kimoja hakivunji cawa.', fr: 'Un seul doigt ne tue pas un pou.', sens: "Seul, on ne peut pas grand-chose ; il faut s'unir pour réussir." },
  { texte: 'Mgeni njoo, mwenyeji apone.', fr: "Visiteur, viens, que l'hôte se porte bien.", sens: "L'arrivée d'un invité est une bénédiction pour la maison qui le reçoit." },
  { texte: 'Usipoziba ufa utajenga ukuta.', fr: 'Si tu ne bouches pas la fissure, tu reconstruiras le mur.', sens: "Règle un petit problème tout de suite, sinon il deviendra grand." },
  { texte: 'Akili ni nywele, kila mtu ana zake.', fr: "L'intelligence, c'est comme les cheveux : chacun a les siens.", sens: "Chacun a sa façon de penser ; il ne faut mépriser l'avis de personne." },
  { texte: 'Penye nia pana njia.', fr: 'Là où il y a la volonté, il y a un chemin.', sens: "Quand on veut vraiment quelque chose, on trouve le moyen d'y arriver." },
  { texte: 'Maji yakimwagika hayazoleki.', fr: "L'eau renversée ne se ramasse pas.", sens: "Ce qui est fait est fait ; une parole ou une faute ne se rattrape pas toujours." },
  { texte: 'Mtoto umleavyo ndivyo akuavyo.', fr: "Comme tu élèves l'enfant, ainsi il grandit.", sens: "L'enfant devient ce que son éducation fait de lui." },
];
