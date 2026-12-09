import { P, L, C, T, R } from './h.mjs';

export const u09 = {
  id: 'u09',
  titre: 'Hier et demain',
  objectif: "Dire le jour, la semaine et l'année, raconter ce que tu as fait hier et ce que tu feras demain.",
  grammaire: ['g-passe', 'g-futur'],
  culture: {
    titre: 'Un seul mot pour hier et demain',
    texte:
      "Voici une particularité qui surprend tous les francophones : en ciluba, makelela veut dire à la fois « hier » et « demain ». Et malaba aussi ! Tu entendras les deux, et tout le monde les comprend. Comment savoir de quel jour on parle ? C'est le verbe qui le dit. « Makelela ngakaya ku cisalu », avec un verbe au passé : hier, je suis allé au marché. « Makelela nenye ku cisalu », avec un verbe au futur : demain, j'irai au marché. Écoute donc toujours la fin de la phrase.\n\nLes jours de la semaine se comptent, tout simplement. Lundi, c'est dimue, le jour un ; mardi, dibidi, le jour deux ; et ainsi de suite jusqu'à samedi, disambombo, le jour six. Dimanche a un nom à part, dialumingu, formé sur lumingu, la semaine. Et le mois, ngondo, c'est aussi la lune."
  },
  lecons: [
    {
      id: 'u09-l1', titre: 'Le jour, la semaine, l’année', type: 'vocabulaire',
      lex: [
        L('dituku', 'dituku', 'jour', 'nom', { af: ['journée'], pl: 'matuku', cl: '5/6 (di-/ma-)' }),
        L('lumingu', 'lumingu', 'semaine', 'nom', { cl: '11 (lu-)', note: 'On entend aussi lubingu.' }),
        L('ngondo', 'ngondo', 'mois', 'nom', { af: ['lune'], pl: 'ngondo', cl: '9/10 (n-/n-)' }),
        L('cidimu', 'cidimu', 'année', 'nom', { af: ['an'], pl: 'bidimu', cl: '7/8 (ci-/bi-)', ex: ['Ndi ne bidimu dikumi ne itanu.', "J'ai quinze ans."] }),
        L('makelela', 'makelela', 'hier', 'adverbe', { af: ['demain'], note: "Veut dire « hier » ou « demain » : c'est le temps du verbe qui décide." }),
        L('malaba', 'malaba', 'demain', 'adverbe', { af: ['hier'], note: "Comme makelela : hier ou demain selon le temps du verbe." }),
        L('diba', 'diba', 'heure', 'nom', { af: ['soleil', 'montre'], pl: 'meba', cl: '5/6 (di-/ma-)', ex: ['Diba kayi ?', 'Quelle heure est-il ?'], note: 'Un seul mot pour le soleil, l’heure et la montre.' }),
        L('kale', 'kale', 'autrefois', 'adverbe', { af: ['il y a longtemps', 'déjà'] })
      ],
      phrases: [
        P('Kale mvua mu Kananga.', "Autrefois, j'étais à Kananga.", { vf: ["Avant, j'habitais à Kananga."], av: true }),
        P('Lelu ndi mu Mbujimayi.', "Aujourd'hui, je suis à Mbuji-Mayi."),
        P('Lumingu ludi ne matuku muanda mutekete.', 'La semaine a sept jours.'),
        P('Cidimu cidi ne ngondo dikumi ne ibidi.', "L'année a douze mois."),
        P('Diba kayi ?', 'Quelle heure est-il ?'),
        P('Udi ne bidimu bungi kayi ?', 'Quel âge as-tu ?', { vf: ["Tu as quel âge ?"], av: true }),
        P('Ndi ne bidimu dikumi ne itanu.', "J'ai quinze ans."),
        P('Makelela ne malaba.', 'Hier et demain.', { vf: ['Demain et hier.'] })
      ]
    },
    {
      id: 'u09-l2', titre: 'Les jours de la semaine', type: 'vocabulaire',
      lex: [
        L('dimue', 'dimue', 'lundi', 'nom', { note: 'Le jour un. « Mu dimue » : lundi, le lundi.' }),
        L('dibidi', 'dibidi', 'mardi', 'nom', { note: 'Le jour deux.' }),
        L('disatu', 'disatu', 'mercredi', 'nom', { note: 'Le jour trois.' }),
        L('dinayi', 'dinayi', 'jeudi', 'nom', { note: 'Le jour quatre.' }),
        L('ditanu', 'ditanu', 'vendredi', 'nom', { note: 'Le jour cinq.' }),
        L('disambombo', 'disambombo', 'samedi', 'nom', { note: 'Le jour six.' }),
        L('dialumingu', 'dialumingu', 'dimanche', 'nom', { note: 'Le jour de la semaine (lumingu). On entend aussi dialubingu.' })
      ],
      phrases: [
        P('Lelu tudi mu dimue.', "Aujourd'hui, c'est lundi.", { vf: ['Nous sommes lundi.'] }),
        P('Mu dialumingu tudi tuya ku ekeleziya.', "Le dimanche, nous allons à l'église."),
        P('Mu disambombo ndi nya ku cisalu.', 'Le samedi, je vais au marché.'),
        P('Lelu ndituku kayi ?', 'Quel jour sommes-nous ?', { vf: ["Quel jour est-ce aujourd'hui ?"] }),
        P('Dibidi, disatu, dinayi.', 'Mardi, mercredi, jeudi.'),
        P('Ditanu, disambombo, dialumingu.', 'Vendredi, samedi, dimanche.')
      ]
    },
    {
      id: 'u09-l3', titre: 'Le passé : ngakaya', type: 'grammaire', fiche: 'g-passe',
      lex: [
        L('kumona', 'kumona', 'voir', 'verbe', { af: ['regarder', 'trouver'] }),
        L('kuamba', 'kuamba', 'dire', 'verbe', { af: ['parler de'], note: 'Au passé : ngakamba, j’ai dit ; wakamba, il a dit.' }),
        L('kupeta', 'kupeta', 'obtenir', 'verbe', { af: ['recevoir', 'trouver', 'gagner'] })
      ],
      phrases: [
        P('Makelela ngakaya ku cisalu.', 'Hier, je suis allé au marché.', { vf: ['Hier, je suis allée au marché.'] }),
        P('Wakadia cinyi ?', "Qu'est-ce que tu as mangé ?"),
        P('Tuakamona Kalala ku ekeleziya.', "Nous avons vu Kalala à l'église."),
        P('Kabeya wakafika makelela.', 'Kabeya est arrivé hier.'),
        P('Ciakaya ku cisalu to.', 'Je ne suis pas allé au marché.', { vf: ['Je ne suis pas allée au marché.'] }),
        P('Wakamba cinyi ?', "Qu'est-ce qu'il a dit ?", { vf: ["Qu'est-ce que tu as dit ?"] }),
        P('Ngakapeta makuta.', "J'ai reçu de l'argent.")
      ],
      exercices: [
        T('Makelela ___ ku Kananga.', 'Hier, je suis allé à Kananga.', ['ngakaya', 'nenye', 'ndi nya'], 0, "Le passé se forme avec -aka- : nga-ka-ya, je suis allé. nenye, c'est le futur ; ndi nya, le présent."),
        T('Yeye ___ bidia.', 'Il a mangé du bidia.', ['wakadia', 'ngakadia', 'bakadia'], 0, "Pour « il, elle », le passé commence par wa- : wa-ka-dia."),
        C('Que veut dire « bakamona » ?', ['ils ont vu', 'nous avons vu', 'ils verront'], 0, "ba- pour « ils », -ka- pour le passé, mona pour voir : ba-ka-mona, ils ont vu."),
        C('« Makelela » veut dire…', ['hier ou demain, selon le temps du verbe', 'seulement hier', "aujourd'hui"], 0, "makelela et malaba servent pour les deux. Avec un passé (ngakaya), c'est hier ; avec un futur (nenye), c'est demain."),
        T('Tuetu ___ ku ekeleziya.', "Nous sommes allés à l'église.", ['tuakaya', 'bakaya', 'nuakaya'], 0, "tu- + aka- se fondent en tuaka- : tuakaya, nous sommes allés."),
        C('Comment dit-on « je ne suis pas allé » ?', ['ciakaya to', 'ngakaya to', 'ciena nya to'], 0, "Au passé négatif, « je » se dit cia- : ciakaya to. Ciena nya to, c'est le présent : je ne vais pas."),
        T('Kalala ___ ku Mbujimayi to.', "Kalala n'est pas allé à Mbuji-Mayi.", ['kakaya', 'ciakaya', 'wakaya'], 0, "Pour « il » au passé négatif : ka-ka-ya… to. Le premier ka- dit « ne… pas », le second « passé »."),
        C('Avec kuenza (faire), « j’ai fait » se dit…', ['ngakenza', 'ngakaenza', 'nakenza'], 0, "Le a de -aka- et le e de enza se fondent : ngakenza. On le lit dans la Bible en ciluba : « ngakenza malu », j'ai fait des choses.")
      ]
    },
    {
      id: 'u09-l4', titre: 'Le week-end de Kalala', type: 'dialogue',
      lex: [
        L('luendu', 'luendu', 'voyage', 'nom', { af: ['route'], cl: '11 (lu-)', ex: ['Ndi nya ku luendu.', 'Je pars en voyage.'] })
      ],
      dialogue: {
        contexte: "Lundi matin, devant l'école à Mbuji-Mayi. Mbuyi demande à son ami Kalala comment s'est passé son dimanche.",
        personnes: { A: 'Mbuyi', B: 'Kalala' },
        repliques: [
          R('A', 'Kalala, makelela wakaya kuepi ?', 'Kalala, hier, tu es allé où ?'),
          R('B', 'Ngakaya ku ekeleziya ne mamu.', "Je suis allé à l'église avec maman."),
          R('A', 'Pashishe wakenza cinyi ?', "Et ensuite, qu'est-ce que tu as fait ?", true),
          R('B', 'Mu midi, tuakadia bidia ne nzolo kudi kaku.', 'À midi, nous avons mangé du bidia avec du poulet chez grand-mère.'),
          R('A', 'Bimpe be ! Kadi malaba neuye kuepi ?', 'Super ! Et demain, tu vas où ?'),
          R('B', 'Malaba nenye ku luendu ku Kananga.', 'Demain, je pars en voyage à Kananga.'),
          R('A', 'Ku Kananga ! Neupingane dituku kayi ?', 'À Kananga ! Tu reviens quel jour ?', true),
          R('B', 'Nempingane mu disambombo.', 'Je reviendrai samedi.'),
          R('A', 'Waya bimpe ! Netumonangane.', 'Bon voyage ! À bientôt.', true),
          R('B', 'Eyo, shala bimpe, Mbuyi !', 'Oui, au revoir, Mbuyi !')
        ]
      },
      exercices: [
        C('Où Kalala est-il allé hier ?', ["À l'église avec sa mère", 'Au marché', 'À Kananga'], 0, "« Ngakaya ku ekeleziya ne mamu » : à l'église, avec maman."),
        C("Qu'ont-ils mangé chez la grand-mère ?", ['Du bidia avec du poulet', 'Du riz avec du poisson', 'Du pain'], 0, "« Tuakadia bidia ne nzolo kudi kaku »."),
        C('Que fera Kalala demain ?', ['Il partira en voyage à Kananga', "Il ira à l'église", 'Il restera à la maison'], 0, "« Malaba nenye ku luendu ku Kananga » : nenye est un futur, donc malaba veut dire demain."),
        C('Quand reviendra-t-il ?', ['Samedi', 'Dimanche', 'Mardi'], 0, "« Nempingane mu disambombo » : disambombo, le jour six, samedi.")
      ]
    }
  ]
};

export const u10 = {
  id: 'u10',
  titre: "L'école et le travail",
  objectif: "Parler de l'école et des métiers, dire ce que tu veux faire plus tard et décrire les choses avec des adjectifs.",
  grammaire: ['g-adjectifs'],
  culture: {
    titre: "Apprendre et faire apprendre",
    texte:
      "Regarde ces quatre mots : kulonga, apprendre ; mulongi, l'élève ; kulongesha, enseigner ; mulongeshi, l'enseignant. Ils sortent tous de la même racine, -long-. La petite syllabe -esh- veut dire « faire faire » : enseigner, en ciluba, c'est littéralement « faire apprendre ». Le même mécanisme donne kudisha, faire manger, nourrir, à partir de kudia, ou kunuisha, faire boire, à partir de kunua. Quand tu connais un verbe, tu en devines souvent trois ou quatre autres.\n\nCôté travail, chaque région du Kasaï a ses métiers. Mbuji-Mayi a grandi autour des diamants ; autour des villes, les familles cultivent le manioc et le maïs dans leurs champs, budimi. Les anciens ont deux proverbes sur le travail. « Ciadima umue, ciadia bangi » : ce qu'un seul a cultivé, beaucoup le mangent. Et « Nkunde ya bangi ibobele ne mate » : les haricots de beaucoup ont cuit avec de la salive ; à plusieurs, en bavardant, le travail avance sans qu'on le sente."
  },
  lecons: [
    {
      id: 'u10-l1', titre: "À l'école", type: 'vocabulaire',
      lex: [
        L('kalasa', 'kalasa', 'classe', 'nom', { af: ['école'], pl: 'tulasa', cl: '12/13 (ka-/tu-)', note: 'Emprunté au français « classe ». Ndi nya ku kalasa : je vais à l’école.' }),
        L('mukanda', 'mukanda', 'livre', 'nom', { af: ['lettre', 'document'], pl: 'mikanda', cl: '3/4 (mu-/mi-)' }),
        L('kaye', 'kaye', 'cahier', 'nom', { cl: '12 (ka-)', note: 'Emprunté au français « cahier ».' }),
        L('kufunda', 'kufunda', 'écrire', 'verbe', { ex: ['Ndi mfunda mu kaye.', "J'écris dans le cahier."] }),
        L('kubala', 'kubala', 'lire', 'verbe', { af: ['compter'] }),
        L('kulongesha', 'kulongesha', 'enseigner', 'verbe', { af: ['apprendre à quelqu’un'], note: 'Mot à mot « faire apprendre », de kulonga.' }),
        L('kujikija', 'kujikija', 'finir', 'verbe', { af: ['terminer', 'achever'] }),
        L('cibasa', 'cibasa', 'tableau (noir)', 'nom', { cl: '7 (ci-)', note: 'ku cibasa : au tableau.', av: true }),
        L('cilongelu', 'cilongelu', 'école', 'nom', { af: ['institut'], pl: 'bilongelu', cl: '7/8 (ci-/bi-)', note: "Le mot ciluba pour l'établissement scolaire ; dans la conversation, on dit très souvent kalasa.", av: true })
      ],
      phrases: [
        P('Ndi nya ku kalasa.', "Je vais à l'école.", { vf: ['Je vais en classe.'] }),
        P('Mulongeshi udi ulongesha Ciluba.', "L'enseignant enseigne le ciluba."),
        P('Ndi mfunda mu kaye.', "J'écris dans le cahier."),
        P('Balongi badi babala mikanda.', 'Les élèves lisent des livres.'),
        P('Mulongeshi udi ufunda ku cibasa.', "L'enseignant écrit au tableau.", { av: true }),
        P('Ndi musue kujikija cilongelu.', "Je veux terminer l'école.", { av: true })
      ]
    },
    {
      id: 'u10-l2', titre: 'Les métiers', type: 'vocabulaire',
      lex: [
        L('mudimu', 'mudimu', 'travail', 'nom', { af: ['métier', 'emploi'], pl: 'midimu', cl: '3/4 (mu-/mi-)' }),
        L('kuenza-mudimu', 'kuenza mudimu', 'travailler', 'expression', { ex: ['Udi wenza mudimu kayi ?', 'Quel travail fais-tu ?'] }),
        L('budimi', 'budimi', 'champ', 'nom', { af: ['plantation'], pl: 'madimi', cl: '14/6 (bu-/ma-)', note: 'De kudima, cultiver.' }),
        L('kudima', 'kudima', 'cultiver', 'verbe', { af: ['labourer'] }),
        L('ngenda-mushinga', 'ngenda mushinga', 'commerçant', 'nom', { af: ['commerçante', 'homme d’affaires'], pl: 'bangenda mushinga', note: 'Mot à mot « celui qui marche avec le prix ».' }),
        L('lusoka', 'lusoka', 'diamant', 'nom', { af: ['caillou'], pl: 'nsoka', cl: '11/10 (lu-/n-)', av: true }),
        L('kuambuluisha', 'kuambuluisha', 'aider', 'verbe', { ex: ['Ndi ngambuluisha tatu.', "J'aide papa."] })
      ],
      phrases: [
        P('Udi wenza mudimu kayi ?', 'Quel travail fais-tu ?', { vf: ["Qu'est-ce que tu fais comme travail ?"] }),
        P('Tatu udi udima budimi.', 'Papa cultive le champ.', { vf: ['Papa cultive son champ.'] }),
        P('Mamu udi ngenda mushinga.', 'Maman est commerçante.'),
        P('Ndi ngambuluisha tatu mu budimi.', "J'aide papa au champ."),
        P('Udi upeta makuta anyi ?', "Tu gagnes de l'argent ?"),
        P('Bangenda mushinga badi ku cisalu.', 'Les commerçants sont au marché.'),
        P('Badi bakeba lusoka.', 'Ils cherchent des diamants.', { av: true })
      ]
    },
    {
      id: 'u10-l3', titre: 'Grand, petit, bon : les adjectifs', type: 'grammaire', fiche: 'g-adjectifs',
      lex: [
        L('muimpe', 'muimpe', 'bon', 'adjectif', { af: ['beau', 'gentil'], note: "S'accorde : mukanda muimpe, mikanda mimpe, cintu cimpe." }),
        L('mubi', 'mubi', 'mauvais', 'adjectif', { af: ['méchant', 'laid'] }),
        L('munene', 'munene', 'grand', 'adjectif', { af: ['gros', 'important'] }),
        L('mukese', 'mukese', 'petit', 'adjectif'),
        L('mule', 'mule', 'long', 'adjectif', { af: ['grand (de taille)', 'haut'] })
      ],
      phrases: [
        P('Mulongeshi wetu udi muimpe.', 'Notre enseignant est gentil.', { vf: ['Notre enseignant est bon.'] }),
        P('Kalasa kadi kanene.', 'La classe est grande.'),
        P('Mikanda idi mimpe.', 'Les livres sont bons.'),
        P('Muana mukese udi mu nzubu.', 'Le petit enfant est dans la maison.'),
        P('Cisalu cinene cidi mu cimenga.', 'Le grand marché est en ville.'),
        P('Disama dibi.', 'Une mauvaise maladie.')
      ],
      exercices: [
        T('Nzubu wetu udi ___.', 'Notre maison est grande.', ['munene', 'cinene', 'dinene'], 0, "nzubu (classe en n-) s'accorde au singulier comme les noms en mu- : udi munene."),
        T('Mikanda idi ___.', 'Les livres sont bons.', ['mimpe', 'bimpe', 'muimpe'], 0, "mikanda est en mi- : l'adjectif prend mi-, mimpe. Au singulier : mukanda udi muimpe."),
        T('Cisalu cidi ___.', 'Le marché est grand.', ['cinene', 'munene', 'banene'], 0, "cisalu est en ci- : ci-di ci-nene. Le nom donne sa marque au verbe et à l'adjectif."),
        C('Comment dit-on « un petit enfant » ?', ['muana mukese', 'mukese muana', 'muana kakese'], 0, "L'adjectif se place après le nom et prend sa marque : muana mukese. Attention, kakese veut dire « un peu »."),
        T('Bana ___ badi mu kalasa.', 'Les petits enfants sont en classe.', ['bakese', 'mikese', 'bikese'], 0, "bana est en ba- : l'adjectif devient bakese."),
        C('Pourquoi dit-on « Ndi bimpe » mais « Mulongeshi udi muimpe » ?', ["bimpe veut dire « bien » ; muimpe est l'adjectif « bon », accordé avec mulongeshi", 'Les deux se disent indifféremment', 'muimpe est le pluriel de bimpe'], 0, "Ndi bimpe : je vais bien (comment ça va). Mulongeshi udi muimpe : l'enseignant est bon, gentil. L'adjectif, lui, s'accorde avec le nom."),
        T('Dilonga didi ___.', "L'assiette est petite.", ['dikese', 'mukese', 'cikese'], 0, "dilonga est en di- : di-di di-kese."),
        C('Dans « malu mimpe », pourquoi mimpe ?', ['Parce que malu est en ma-, et ma- + impe se contracte en mimpe', 'Parce que mimpe est un verbe', "C'est une faute de frappe"], 0, "malu est un nom en ma-. Devant -impe, la voyelle se fond : on dit malu mimpe, de bonnes nouvelles, comme mayi mimpe, de la bonne eau. Avec -nene, on garde ma- : malu manene.", true)
      ]
    },
    {
      id: 'u10-l4', titre: 'Plus tard, je serai…', type: 'dialogue',
      lex: [
        L('kuikala', 'kuikala', 'être', 'verbe', { af: ['devenir', 'rester'], ex: ['Ndi musue kuikala munganga.', 'Je veux être médecin.'], note: "L'infinitif du verbe être. Au présent, tu le connais déjà : ndi, udi, tudi…" }),
        L('disanka', 'disanka', 'joie', 'nom', { af: ['bonheur'], cl: '5 (di-)', ex: ['Udi ne disanka.', 'Il est content.'], note: "Être content : kuikala ne disanka, « être avec la joie »." }),
        L('wonso', 'wonso', 'tout, chaque', 'mot-outil', { note: "S'accorde avec le nom : mudimu wonso, tout travail ; bantu bonso, tout le monde ; malu onso, toutes les choses." })
      ],
      dialogue: {
        contexte: "Un dimanche à Kananga, manseba Mutombo, l'oncle maternel de Ngalula, passe à la maison et lui demande ce qu'elle veut faire après ses études.",
        personnes: { A: 'Manseba Mutombo', B: 'Ngalula' },
        repliques: [
          R('A', 'Ngalula, udi ulonga bimpe ku kalasa anyi ?', "Ngalula, tu travailles bien à l'école ?"),
          R('B', 'Eyo, manseba. Ndi ndonga bimpe be.', "Oui, tonton. J'apprends très bien."),
          R('A', 'Udi musue kuenza mudimu kayi ?', 'Quel travail veux-tu faire ?'),
          R('B', 'Ndi musue kuikala munganga.', 'Je veux être médecin.'),
          R('A', 'Munganga ! Bimpe be. Tatu webe udi mumanye anyi ?', 'Médecin ! Très bien. Ton papa est au courant ?'),
          R('B', 'Eyo, udi ne disanka.', 'Oui, il est content.'),
          R('A', 'Kadi Kalala, muanetu webe, udi wenza cinyi ?', 'Et Kalala, ton frère, que fait-il ?'),
          R('B', 'Kalala udi ngenda mushinga ku cisalu. Udi upeta makuta.', "Kalala est commerçant au marché. Il gagne de l'argent."),
          R('A', 'Mudimu wonso udi muimpe.', 'Tout travail est bon.', true),
          R('B', 'Eyo, manseba. Tuasakidila !', 'Oui, tonton. Merci !')
        ]
      },
      exercices: [
        C("Ngalula travaille-t-elle bien à l'école ?", ['Oui, très bien', 'Non', 'Un peu seulement'], 0, "« Ndi ndonga bimpe be » : j'apprends très bien."),
        C('Quel métier Ngalula veut-elle faire ?', ['Médecin', 'Enseignante', 'Commerçante'], 0, "« Ndi musue kuikala munganga » : je veux être médecin."),
        C('Que fait Kalala ?', ['Il est commerçant au marché', 'Il est médecin', 'Il est encore élève'], 0, "« Kalala udi ngenda mushinga ku cisalu » : commerçant au marché."),
        C('Comment le papa de Ngalula réagit-il à son projet ?', ['Il est content', 'Il est fâché', "Il n'est pas au courant"], 0, "« Eyo, udi ne disanka » : il est « avec la joie », il est content.")
      ]
    }
  ]
};
