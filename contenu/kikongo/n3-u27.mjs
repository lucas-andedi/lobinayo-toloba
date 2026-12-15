import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U27, Kimpese : la fièvre de la petite Wawa, le centre de santé et le vaccin ──
const WAWA = P('Wawa', 'enfant', 'f', 'robe', 'miel', 'nattes');
const ZIKU = P('Ziku', 'ado', 'm', 'tshirt', 'brun', 'courts');
const KINTOKI = P('Mama Kintoki', 'adulte', 'f', 'pagne', 'cacao', 'foulard');
const NDOFULA = P('Tata Ndofula', 'adulte', 'm', 'blouse', 'ebene', 'ras');

export const u27 = unite({
  id: 'u27',
  titre: 'Au centre de santé',
  objectif: "Nommer les maladies fréquentes (paludisme, toux, diarrhée), parler à l'infirmier, comprendre une prescription (combien de fois par jour) et parler des vaccins.",
  grammaire: ['g-frequence'],
  culture: {
    titre: 'Kimpese, une ville connue pour son hôpital',
    texte:
      "Sur la route de Matadi, Kimpese est connue dans tout le Kongo-Central pour son grand hôpital, où l'on vient de loin se faire opérer. Mais pour la plupart des familles, la porte d'entrée des soins, c'est le centre de santé du quartier ou du village. On y trouve surtout des infirmiers et des infirmières : ils font le test rapide du paludisme avec une goutte de sang, soignent la toux et la diarrhée, pèsent les bébés, suivent les femmes enceintes et n'envoient à l'hôpital que les cas graves.\n\n" +
      "Le paludisme reste la première cause de visite pour les enfants. C'est pourquoi on distribue des moustiquaires imprégnées, à installer chaque soir au-dessus du lit, et qu'on répète de vider les eaux qui stagnent autour de la parcelle. Les jours de campagne de vaccination, des équipes passent de maison en maison ; chaque enfant a son carnet, qu'il faut garder précieusement et apporter à chaque visite."
  }
}, [
  // ═══════════ L1 : les maladies fréquentes ═══════════
  lv('u27-l1', 'La fièvre de Wawa', 'vocabulaire', [
    m('malaria', 'malaria', 'paludisme', 'nom', { autres: ['malaria', 'palu'], note: "Le mot qu'on entend partout au Congo. Quand le corps est brûlant, on dit nitu ke pia, « le corps brûle »." }),
    m('mbembele', 'mbembele', 'moustique', 'nom', { pl: 'bambembele', cl: '1a/2 (Ø/ba-)', note: "C'est lui qui transmet le paludisme, la nuit.", av: true }),
    m('mustikere', 'mustikere', 'moustiquaire', 'nom', { pl: 'bamustikere', cl: '1a/2 (Ø/ba-)', note: "Du français ; l'orthographe varie. Lala na nsi ya mustikere : dors sous la moustiquaire.", av: true }),
    m('kukosola', 'kukosola', 'tousser', 'verbe', { note: "Mwana ke kosola : l'enfant tousse.", av: true }),
    m('pulupulu', 'pulupulu', 'diarrhée', 'nom', { note: "On l'entend aussi en lingala. Kele na pulupulu : avoir la diarrhée.", av: true }),
    m('kuluka', 'kuluka', 'vomir', 'verbe', { note: "Yandi me luka : il a vomi.", av: true })
  ], {
    phrases: [
      p('Wawa kele na malaria.', 'Wawa a le paludisme.'),
      p('Mbembele ke nata malaria.', 'Les moustiques donnent le paludisme.', { av: true }),
      p('Lala na nsi ya mustikere.', 'Dors sous la moustiquaire.', { av: true }),
      p('Nitu na yandi ke pia.', 'Elle a de la fièvre.', { vf: ['Son corps est brûlant.'], av: true }),
      p('Mwana ke kosola mingi.', "L'enfant tousse beaucoup.", { av: true }),
      p('Yandi kele na pulupulu.', 'Il a la diarrhée.', { av: true }),
      p('Wawa me luka madia yonso.', 'Wawa a vomi tout son repas.', { av: true }),
      p('Nwa masa ya mbote mingi.', "Bois beaucoup d'eau propre."),
      p('Mbembele kele mingi na mpimpa.', 'Il y a beaucoup de moustiques la nuit.', { av: true }),
      p('Malaria kele maladi ya mbi.', 'Le paludisme est une maladie grave.')
    ],
    scene: sc('chambre', 'nuit', 'savane',
      [KINTOKI('parle', 'droite', null, 'Nitu ya Wawa ke pia.'), WAWA('allonge', 'face'), ZIKU('ecoute', 'gauche', null, 'Yandi me luka.')],
      ['moustiquaire', 'lampe'],
      "Onze heures du soir, à Kimpese. Wawa, six ans, gémit dans son lit. Sa mère, Mama Kintoki, pose la main sur son front ; son grand frère Ziku tient la lampe.",
      [
        r('Mama Kintoki', 'Ziku, tala! Nitu ya Wawa ke pia.', 'Ziku, regarde ! Wawa a de la fièvre.', { av: true }),
        r('Ziku', 'Yandi me luka mpi madia.', 'Elle a aussi vomi son repas.', { av: true }),
        r('Mama Kintoki', 'Yo lenda vanda malaria. Mbasi na suka, beto ta kwenda na lupitalu.', "C'est peut-être le paludisme. Demain matin, on ira à l'hôpital.", { av: true })
      ]),
    situations: [
      si("C'est l'heure de dormir. Ton petit frère se couche sans baisser la moustiquaire.", ['Lala na nsi ya mustikere!', 'Lala na zulu ya mesa!', 'Telama nswalu!'], 0, "Na nsi ya mustikere : sous la moustiquaire, pour se protéger des moustiques.", { av: true }),
      si("Ta mère touche le front de ta sœur : il est brûlant.", ['Nitu na yandi ke pia.', 'Yandi me lala.', 'Yandi ke seka.'], 0, "Nitu ke pia : le corps brûle, c'est la fièvre.", { av: true }),
      si("Le voisin tousse depuis une semaine. Tu le signales à ta mère.", ['Tata ke kosola mingi.', 'Tata ke yimba mingi.', 'Tata ke seka mingi.'], 0, "Kukosola : tousser. Chanter et rire ne sont pas des maladies !", { av: true }),
      si("Ton ami demande comment on attrape le paludisme.", ['Mbembele ke nata yo.', 'Mbwa ke nata yo.', 'Madia ke nata yo.'], 0, "Le moustique, mbembele, transmet le paludisme.", { av: true })
    ],
    plusLoin: [
      pl('kinini', 'la quinine, le comprimé contre le paludisme', { av: true }),
      pl('nitu ke pia', 'avoir de la fièvre (le corps brûle)', { av: true }),
      pl('kolera', 'le choléra', { av: true }),
      pl('mpasi ya ntu', 'le mal de tête')
    ]
  }),

  // ═══════════ L2 : au centre de santé ═══════════
  lv('u27-l2', "Chez l'infirmier", 'vocabulaire', [
    m('dispanseri', 'dispanseri', 'centre de santé', 'nom', { autres: ['dispensaire'], pl: 'badispanseri', cl: '1a/2 (Ø/ba-)', note: "Du français « dispensaire ». Plus petit que lupitalu, l'hôpital.", av: true }),
    m('infimie', 'infimie', 'infirmier', 'nom', { autres: ['infirmière'], pl: 'bainfimie', cl: '1a/2 (Ø/ba-)', note: "Du français ; l'orthographe varie.", av: true }),
    m('mbefo', 'mbefo', 'malade', 'nom', { autres: ['patient'], pl: 'bambefo', cl: '1a/2 (Ø/ba-)', note: "La personne malade. Vient de la même famille que kubela, être malade.", av: true }),
    m('piki', 'piki', 'piqûre', 'nom', { autres: ['injection'], pl: 'bapiki', cl: '1a/2 (Ø/ba-)', note: "Kubaka piki : recevoir une piqûre.", av: true }),
    m('vaksen', 'vaksen', 'vaccin', 'nom', { pl: 'bavaksen', cl: '1a/2 (Ø/ba-)', note: "Du français. Kubaka vaksen : se faire vacciner.", av: true }),
    m('nzo-ya-nkisi', 'nzo ya nkisi', 'pharmacie', 'expression', { note: "Mot à mot « maison des médicaments ».", av: true })
  ], {
    phrases: [
      p('Beto ke kwenda na dispanseri.', 'Nous allons au centre de santé.', { av: true }),
      p('Infimie ke tala mwana.', "L'infirmier examine l'enfant.", { av: true }),
      p('Bambefo mingi ke vingila.', 'Beaucoup de malades attendent.', { av: true }),
      p('Yandi ta baka piki.', 'Il va recevoir une piqûre.', { av: true }),
      p('Bana yonso fwete baka vaksen.', 'Tous les enfants doivent être vaccinés.', { av: true }),
      p('Sumba nkisi na nzo ya nkisi.', 'Achète le médicament à la pharmacie.', { av: true }),
      p('Piki ke pesa mpasi fioti.', 'La piqûre fait un peu mal.', { av: true }),
      p('Infimie ke sonika zina na mukanda.', "L'infirmier écrit le nom dans le cahier.", { av: true }),
      p('Mbefo fwete pema mingi.', 'Le malade doit beaucoup se reposer.', { av: true }),
      p('Dispanseri kele pene-pene ya nzo-nkanda.', "Le centre de santé est près de l'école.", { av: true })
    ],
    scene: sc('centre-de-sante', 'matin', 'savane',
      [NDOFULA('parle', 'droite', null, 'Mbefo kele nani?'), KINTOKI('parle', 'gauche', null, 'Nitu na yandi ke pia.'), WAWA('assis', 'gauche')],
      ['chaise'],
      "Sept heures du matin, au centre de santé du quartier. Une dizaine de mamans attendent déjà sur le banc, des bébés au dos. Tata Ndofula, l'infirmier, appelle les malades un par un.",
      [
        r('Tata Ndofula', 'Mbote, mama. Mbefo kele nani?', 'Bonjour, madame. Qui est le malade ?', { av: true }),
        r('Mama Kintoki', 'Mwana na mono, Wawa. Nitu na yandi ke pia.', 'Ma fille, Wawa. Elle a de la fièvre.', { av: true }),
        r('Tata Ndofula', 'Vanda awa. Mono ta tala yandi.', "Asseyez-vous ici. Je vais l'examiner.")
      ]),
    situations: [
      si("L'infirmière demande qui est malade. C'est ton petit frère.", ['Mbefo kele leke na mono.', 'Infimie kele leke na mono.', 'Leke na mono kele mbote.'], 0, "Mbefo : le malade. Ton petit frère n'est pas l'infirmier !", { av: true }),
      si("Ta petite sœur a peur de la piqûre. Tu la rassures.", ['Banga ve, piki ke pesa mpasi fioti kaka.', 'Dila mingi!', 'Seka mingi!'], 0, "Banga ve : n'aie pas peur. Fioti kaka : juste un peu.", { av: true }),
      si("L'infirmier t'a donné une ordonnance. Tu demandes où acheter les médicaments.", ['Nzo ya nkisi kele wapi?', 'Dispanseri kele wapi?', 'Nzo-nkanda kele wapi?'], 0, "Les médicaments s'achètent à la pharmacie, nzo ya nkisi. Tu es déjà au centre de santé.", { av: true }),
      si("Le centre de santé annonce une journée de vaccination. Tu l'expliques à ta tante.", ['Bana yonso fwete baka vaksen.', 'Bana yonso fwete baka mbongo.', 'Bana yonso fwete kwenda na zandu.'], 0, "Kubaka vaksen : se faire vacciner.", { av: true })
    ],
    plusLoin: [
      pl('dokotolo', 'le docteur', { av: true }),
      pl('bandeje', 'le pansement', { av: true }),
      pl('lupitalu ya nene', "l'hôpital général"),
      pl('tiya ya nitu', 'la température du corps', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, trois fois par jour ═══════════
  lv('u27-l3', 'Trois fois par jour', 'grammaire', [
    m('kumina', 'kumina', 'avaler', 'verbe', { note: "Mina nkisi ti masa : avale le médicament avec de l'eau.", av: true }),
    m('ntangu-yonso', 'ntangu yonso', 'toujours', 'expression', { autres: ['tout le temps', 'à chaque fois'], note: "Mot à mot « tout le temps »." }),
    m('mbala-mingi', 'mbala mingi', 'souvent', 'expression', { autres: ['plusieurs fois', 'beaucoup de fois'], note: "Mot à mot « beaucoup de fois »." })
  ], {
    fiche: 'g-frequence',
    phrases: [
      p('Nwa nkisi yai mbala tatu na kilumbu.', 'Prends ce médicament trois fois par jour.', { av: true }),
      p('Mina nkisi ti masa.', "Avale le médicament avec de l'eau.", { av: true }),
      p('Konso suka mpi konso nkokila.', 'Chaque matin et chaque soir.'),
      p('Sukula maboko ntangu yonso.', 'Lave-toi toujours les mains.', { av: true }),
      p('Mbala mingi, bana ke bela na mvula.', 'Souvent, les enfants tombent malades à la saison des pluies.', { av: true }),
      p('Yandi bakaka vaksen ata mbala mosi ve.', "Il n'a jamais été vacciné, pas une seule fois.", { av: true }),
      p('Lala na nsi ya mustikere konso mpimpa.', 'Dors sous la moustiquaire chaque nuit.', { av: true }),
      p('Kwisa diaka na nima ya bilumbu tatu.', 'Reviens dans trois jours.', { av: true })
    ],
    exercices: [
      tr('Nwa nkisi mbala ___ na kilumbu.', 'Prends le médicament trois fois par jour.', ['tatu', 'tanu', 'kumi'], 0, "Mbala + le nombre : mbala tatu, trois fois. Na kilumbu : par jour.", { av: true }),
      ch('Comment dis-tu « toujours » ?', ['ntangu yonso', 'mbala mingi', 'ata mbala mosi ve'], 0, "Ntangu yonso : tout le temps, toujours. Mbala mingi, c'est souvent, et ata mbala mosi ve, jamais."),
      ch('« Mbala mingi » veut dire…', ['souvent', 'jamais', 'une seule fois'], 0, "Mot à mot « beaucoup de fois »."),
      tr('Lala na nsi ya mustikere ___ mpimpa.', 'Dors sous la moustiquaire chaque nuit.', ['konso', 'yonso', 'mingi'], 0, "Konso, chaque, se met devant le nom : konso mpimpa, chaque nuit.", { av: true }),
      ch('« Yandi bakaka vaksen ata mbala mosi ve » veut dire…', ["Il n'a jamais été vacciné.", 'Il a été vacciné une fois.', 'Il sera vacciné demain.'], 0, "Ata mbala mosi ve : pas même une fois, jamais.", { av: true }),
      tr('___ nkisi ti masa.', "Avale le médicament avec de l'eau.", ['Mina', 'Kosola', 'Luka'], 0, "Kumina : avaler. Kukosola, c'est tousser, et kuluka, vomir !", { av: true }),
      ch('Pour dire « deux fois par jour », tu dis…', ['mbala zole na kilumbu', 'kilumbu zole na mbala', 'mbala na kilumbu zole'], 0, "D'abord mbala et le nombre, puis na kilumbu : mbala zole na kilumbu.", { av: true })
    ],
    scene: sc('centre-de-sante', 'matin', 'savane',
      [NDOFULA('montre', 'droite', null, 'Mbala tatu na kilumbu.'), KINTOKI('ecoute', 'gauche'), ZIKU('parle', 'gauche', null, 'Mono ta yibuka yo.')],
      ['chaise'],
      "Le test de Wawa est positif : c'est bien le paludisme. Tata Ndofula pose une boîte de comprimés sur la table et explique la prise, en montrant ses doigts.",
      [
        r('Tata Ndofula', 'Pesa yandi nkisi yai mbala tatu na kilumbu.', 'Donnez-lui ce médicament trois fois par jour.', { av: true }),
        r('Mama Kintoki', 'Konso suka, midi mpi nkokila?', 'Chaque matin, à midi et le soir ?'),
        r('Tata Ndofula', 'Ee. Mpi yandi fwete lala na nsi ya mustikere konso mpimpa.', 'Oui. Et elle doit dormir sous la moustiquaire chaque nuit.', { av: true }),
        r('Ziku', 'Mono ta yibuka yo, tata.', "Je m'en souviendrai, monsieur.")
      ]),
    situations: [
      si("L'infirmier demande combien de fois par jour tu prends ton sirop. Deux fois.", ['Mbala zole na kilumbu.', 'Bilumbu zole.', 'Mbala mosi na mposo.'], 0, "Mbala zole na kilumbu : deux fois par jour. Bilumbu zole, c'est deux jours.", { av: true }),
      si("Ta grand-mère demande si tu te laves les mains avant de manger. Oui, toujours.", ['Ee, ntangu yonso.', 'Ve, ata mbala mosi ve.', 'Mbala mosi na mposo.'], 0, "Ntangu yonso : toujours. Les deux autres réponses l'inquiéteraient beaucoup !"),
      si("Le docteur demande si ton frère tousse souvent. Oui, surtout la nuit.", ['Ee, yandi ke kosola mbala mingi na mpimpa.', 'Ve, yandi ke kosola ve.', 'Yandi kosolaka mbala mosi kaka.'], 0, "Mbala mingi : souvent. Mbala mosi kaka : une seule fois.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, la visite de contrôle ═══════════
  lv('u27-l4', 'Le carnet de vaccination', 'dialogue', [
    m('ntulu', 'ntulu', 'poitrine', 'nom', { autres: ['thorax'], note: "Ntulu ke wa mpasi : la poitrine fait mal.", av: true }),
    m('kukangula', 'kukangula', 'ouvrir', 'verbe', { note: "Kangula munoko ! : ouvre la bouche ! Le contraire de kukanga, fermer, attacher.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Trois jours plus tard, Ziku ramène Wawa au centre de santé pour le contrôle. Leur mère est au marché.",
      personnes: { A: 'Tata Ndofula', B: 'Ziku' },
      repliques: [
        r('A', 'Mbote, Ziku. Wawa kele mbote bubu?', "Bonjour, Ziku. Wawa va bien aujourd'hui ?"),
        r('B', 'Ee, tata. Nitu na yandi ke pia diaka ve.', "Oui, monsieur. Elle n'a plus de fièvre.", { av: true }),
        r('A', 'Mbote. Wawa, kangula munoko. Mono ta wa ntulu na nge mpi.', 'Bien. Wawa, ouvre la bouche. Je vais aussi écouter ta poitrine.', { av: true }),
        r('B', 'Yandi nwaka nkisi mbala tatu na kilumbu, ntangu yonso.', 'Elle a pris le médicament trois fois par jour, sans oublier.', { av: true }),
        r('A', 'Yandi me beluka. Kansi yandi me baka vaksen yonso?', 'Elle est guérie. Mais elle a reçu tous ses vaccins ?', { av: true }),
        r('B', 'Mono ke zaba ve. Mama vilaka mukanda na nzo.', 'Je ne sais pas. Maman a oublié le carnet à la maison.'),
        r('A', 'Mbasi, nata mukanda. Bana fwete baka vaksen yonso.', 'Demain, apporte le carnet. Les enfants doivent recevoir tous leurs vaccins.', { av: true }),
        r('B', 'Mbote, tata. Piki ta pesa yandi mpasi?', "D'accord. La piqûre va lui faire mal ?", { av: true }),
        r('A', 'Fioti kaka. Mpi yo ta lunda yandi na maladi mingi.', 'Juste un peu. Et elle la protégera de beaucoup de maladies.', { av: true }),
        r('B', 'Matondo mingi, tata. Beto ta kwisa mbasi na suka.', 'Merci beaucoup, monsieur. Nous viendrons demain matin.')
      ]
    },
    exercices: [
      ch('Comment va Wawa ?', ["Elle est guérie, elle n'a plus de fièvre.", 'Elle a encore de la fièvre.', "Elle est restée à l'hôpital."], 0, "« Nitu na yandi ke pia diaka ve » ; « Yandi me beluka »."),
      ch('Combien de fois par jour a-t-elle pris son médicament ?', ['Trois fois', 'Une fois', 'Cinq fois'], 0, "« Mbala tatu na kilumbu »."),
      ch('Pourquoi doivent-ils revenir demain ?', ['Pour apporter le carnet et faire les vaccins', 'Pour payer la consultation', 'Pour une autre piqûre contre la fièvre'], 0, "« Mbasi, nata mukanda. Bana fwete baka vaksen yonso. »"),
      ch("À quoi sert le vaccin, selon l'infirmier ?", ['À protéger de beaucoup de maladies', 'À guérir la toux', 'À faire grandir'], 0, "« Yo ta lunda yandi na maladi mingi. »")
    ],
    scene: sc('centre-de-sante', 'matin', 'savane',
      [NDOFULA('parle', 'droite', null, 'Kangula munoko.'), WAWA('rit', 'gauche'), ZIKU('ecoute', 'gauche', null, 'Piki ta pesa yandi mpasi?')],
      ['chaise'],
      "Trois jours plus tard, huit heures. Wawa a retrouvé ses couleurs et sautille sur le banc d'attente. Ziku, lui, cherche dans son sac un carnet qui n'y est pas."),
    situations: [
      si("Le docteur parle français et demande à ta petite sœur d'ouvrir la bouche. Elle ne comprend pas. Tu traduis.", ['Kangula munoko!', 'Kanga munoko!', 'Kangula disu!'], 0, "Kukangula : ouvrir. Kukanga, c'est fermer, et disu, l'œil.", { av: true }),
      si("Ta mère demande si ton frère est guéri. Oui : il n'a plus de fièvre.", ['Ee, nitu na yandi ke pia diaka ve.', 'Ee, nitu na yandi ke pia mingi.', 'Ve, yandi kele na maladi.'], 0, "Diaka ve : ne… plus. Les deux autres réponses diraient qu'il est encore malade.", { av: true }),
      si("Tu as oublié le carnet de santé. L'infirmier te demande de l'apporter demain. Tu promets.", ['Mbasi, mono ta nata mukanda.', 'Mazono, mono nataka mukanda.', 'Mono ta vila mukanda.'], 0, "Mbasi… ta nata : demain, j'apporterai. Mazono parle d'hier, et vila veut dire oublier.")
    ]
  })
], {
  images: { mbembele: 'moustique', mustikere: 'moustiquaire' },
  noms: ['wawa', 'ziku', 'ndofula'],
  fiche: {
    id: 'g-frequence',
    titre: 'Trois fois par jour : mbala, konso et la fréquence',
    resume: "Mbala + nombre (mbala tatu, trois fois) ; na kilumbu, par jour ; konso devant le nom (konso suka, chaque matin) ; ntangu yonso (toujours), mbala mingi (souvent), ata mbala mosi ve (jamais).",
    blocs: [
      T("Au centre de santé, l'infirmier te dira combien de fois prendre ton médicament. Il te faut donc le mot mbala, « la fois », suivi du nombre : mbala mosi, une fois ; mbala zole, deux fois ; mbala tatu, trois fois. Pour « par jour », ajoute na kilumbu : mbala tatu na kilumbu, trois fois par jour. Par semaine : na mposo."),
      TAB(['Kikongo ya leta', 'Français'], [
        ['mbala mosi na kilumbu', 'une fois par jour'],
        ['mbala zole na kilumbu', 'deux fois par jour'],
        ['mbala tatu na kilumbu', 'trois fois par jour'],
        ['konso suka mpi konso nkokila', 'chaque matin et chaque soir'],
        ['ntangu yonso', 'toujours, tout le temps'],
        ['mbala mingi', 'souvent'],
        ['ata mbala mosi ve', 'jamais, pas une seule fois']
      ]),
      T("Konso, « chaque », se met toujours DEVANT le nom, contrairement aux autres précisions : konso kilumbu, chaque jour ; konso mpimpa, chaque nuit. Yonso, « tout », se met après : bilumbu yonso, tous les jours ; ntangu yonso, tout le temps."),
      T("Pour « jamais », on renforce la négation : ata mbala mosi ve, « pas même une fois ». Yandi bakaka vaksen ata mbala mosi ve : il n'a jamais été vacciné. Et pour un rendez-vous, na nima ya, « après » : kwisa diaka na nima ya bilumbu tatu, reviens dans trois jours."),
      EX(
        ['Nwa nkisi yai mbala tatu na kilumbu.', 'Prends ce médicament trois fois par jour.', true],
        ['Lala na nsi ya mustikere konso mpimpa.', 'Dors sous la moustiquaire chaque nuit.', true],
        ['Sukula maboko ntangu yonso.', 'Lave-toi toujours les mains.', true],
        ['Kwisa diaka na nima ya bilumbu tatu.', 'Reviens dans trois jours.', true]
      ),
      A("Une prescription mal comprise peut rendre malade. Répète toujours à l'infirmier ce que tu as compris, avec les moments de la journée : konso suka, midi mpi nkokila ? Il te dira si c'est juste.")
    ]
  }
});
