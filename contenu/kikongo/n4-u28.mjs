import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U28, Kikwit : Nzeba part pour Kinshasa, la radio cassée de Tata Kumbu ──
const BUNZI = P('Bunzi', 'ado', 'f', 'tshirt', 'brun', 'tresses');
const NZEBA = P('Nzeba', 'ado', 'f', 'robe', 'miel', 'nattes');
const KIDIATA = P('Kidiata', 'enfant', 'm', 'tshirt', 'cacao', 'ras');
const NSUAMI = P('Mama Nsuami', 'adulte', 'f', 'pagne', 'cannelle', 'foulard');
const KUMBU = P('Tata Kumbu', 'adulte', 'm', 'chemise', 'ebene', 'courts');

export const u28 = unite({
  id: 'u28',
  titre: 'Les émotions',
  objectif: "Dire ce qu'on ressent (joie, tristesse, peur, colère, inquiétude), consoler quelqu'un, calmer une dispute et demander à quelqu'un comment il se sent.",
  grammaire: ['g-sentiments'],
  culture: {
    titre: 'À Kikwit, on ne pleure pas seul',
    texte:
      "Dans une parcelle de Kikwit, une nouvelle ne reste jamais longtemps dans une seule maison. Si un enfant pleure, la voisine passe la tête par-dessus la clôture ; si quelqu'un est malade ou en deuil, les femmes du quartier arrivent avec des chaises, de l'eau et de quoi cuisiner. Consoler, ici, c'est d'abord être là : s'asseoir à côté, se taire un moment, puis dire « kiadi » ou « mpasi na ntima », pour montrer qu'on partage la peine.\n\n" +
      "La colère, elle, se règle souvent devant témoins. Quand deux personnes se fâchent, un aîné les fait asseoir, écoute l'un puis l'autre et demande à chacun de baisser la voix. Les enfants apprennent tôt qu'on ne crie pas sur un plus âgé, même quand on a raison. Et la joie se montre sans gêne : on crie, on rit fort, on danse dans la cour quand une bonne nouvelle arrive, qu'il s'agisse d'un bébé, d'un diplôme ou d'un parent revenu de Kinshasa."
  }
}, [
  // ═══════════ L1 : joie et tristesse ═══════════
  lv('u28-l1', 'Le cœur gros', 'vocabulaire', [
    m('mpasi-na-ntima', 'mpasi na ntima', 'chagrin', 'expression', { autres: ['peine', 'cœur gros'], note: "Mot à mot « douleur au cœur ». Kele ti mpasi na ntima : avoir de la peine." }),
    m('mansanga', 'mansanga', 'larmes', 'nom', { autres: ['les larmes'], note: "Toujours au pluriel. Kubimisa mansanga : verser des larmes." }),
    m('kupangusa', 'kupangusa', 'essuyer', 'verbe', { note: "Pangusa mansanga na nge : essuie tes larmes. Sert aussi pour la table ou les pieds." }),
    m('kubomba', 'kubomba', 'consoler', 'verbe', { autres: ['réconforter'], note: "Ne pas confondre avec boma, la peur. Bomba yandi : console-le." }),
    m('kuyangalala', 'kuyangalala', 'se réjouir', 'verbe', { autres: ['être joyeux', 'être ravi'], note: "Plus fort que kusepela : la joie qui se voit. Mono ke yangalala : je suis ravi." }),
    m('kuyituka', 'kuyituka', "s'étonner", 'verbe', { autres: ['être surpris'], note: "Mono me yituka ! : je suis surpris !", av: true })
  ], {
    phrases: [
      p('Nzeba ta kwenda na Kinshasa.', 'Nzeba va partir à Kinshasa.'),
      p('Bunzi kele ti mpasi na ntima.', 'Bunzi a le cœur gros.', { vf: ['Bunzi a de la peine.'] }),
      p('Yandi ke dila mingi.', 'Elle pleure beaucoup.'),
      p('Pangusa mansanga na nge.', 'Essuie tes larmes.'),
      p('Nzeba ke bomba nduku na yandi.', 'Nzeba console son amie.'),
      p('Dila ve, beto ta solula na telefone.', 'Ne pleure pas, on se parlera au téléphone.'),
      p('Mono ke yangalala sambu nge ta vutuka.', 'Je suis ravie parce que tu reviendras.'),
      p('Mono me yituka!', 'Je suis surprise !', { av: true }),
      p('Mpasi na ntima ta luta.', 'Le chagrin passera.'),
      p('Bantu yonso ke yangalala na feti.', 'Tout le monde se réjouit à la fête.')
    ],
    scene: sc('parcelle', 'matin', 'savane',
      [BUNZI('assis', 'droite', null, 'Nge ta kwenda?'), NZEBA('parle', 'gauche', null, 'Dila ve, Bunzi.')],
      ['telephone'],
      "Samedi, neuf heures, dans une parcelle de Kikwit. Nzeba est venue en courant annoncer la nouvelle : son père a trouvé du travail à Kinshasa, toute la famille part dans deux semaines. Bunzi, assise sur le petit banc, ne dit plus rien.",
      [
        r('Bunzi', 'Nge ta kwenda? Mono kele ti mpasi na ntima.', 'Tu vas partir ? J’ai le cœur gros.'),
        r('Nzeba', 'Dila ve, Bunzi. Pangusa mansanga na nge.', 'Ne pleure pas, Bunzi. Essuie tes larmes.'),
        r('Nzeba', 'Beto ta solula na telefone konso kilumbu.', 'On se parlera au téléphone tous les jours.')
      ]),
    situations: [
      si("Ta petite sœur pleure parce que son chat s'est perdu. Tu t'approches d'elle.", ['Pangusa mansanga na nge, beto ta sosa yandi.', 'Mono ke yangalala sambu pusi me zimbala.', 'Dila mingi!'], 0, "Kupangusa : essuyer. On la console et on lui promet de chercher le chat ; les deux autres phrases tombent à côté."),
      si("Ton cousin t'annonce qu'il a réussi son examen. Tu es ravi pour lui.", ['Mono ke yangalala mingi!', 'Mono kele ti mpasi na ntima.', 'Dila ve!'], 0, "Kuyangalala : se réjouir. Mpasi na ntima, c'est la peine, et dila ve se dit à quelqu'un qui pleure."),
      si("Une amie de ta mère a perdu son travail. Ta mère va la voir pour la réconforter. Tu expliques à ton frère où elle va.", ['Mama ke kwenda kubomba nduku na yandi.', 'Mama ke kwenda kukina ti nduku na yandi.', 'Mama ke kwenda kusumba nduku na yandi.'], 0, "Kubomba : consoler. Danser ou « acheter » une amie, ce ne serait pas le moment !"),
      si("Ta meilleure amie part vivre loin. Tu dis ce que tu ressens.", ['Mono kele ti mpasi na ntima.', 'Mono ke yangalala mingi.', 'Mono me dia mingi.'], 0, "Mpasi na ntima : le chagrin. La deuxième phrase dirait que tu es ravie de son départ.")
    ],
    plusLoin: [
      pl('kubimisa mansanga', 'verser des larmes'),
      pl('kiese mingi', 'une grande joie'),
      pl('kukuma na kiese', 'devenir tout joyeux'),
      pl('kunyokwama', 'souffrir, être tourmenté', { av: true }),
      pl('ntima kiadi', 'la compassion, la pitié', { av: true })
    ]
  }),

  // ═══════════ L2 : peur et colère ═══════════
  lv('u28-l2', 'La radio de Papa', 'vocabulaire', [
    m('radio', 'radio', 'radio', 'nom', { pl: 'baradio', cl: '1a/2 (Ø/ba-)', note: "Du français, comme partout au Congo." }),
    m('wonga', 'wonga', 'peur', 'nom', { autres: ['crainte'], note: "Même sens que boma. Kele na wonga : avoir peur. Les deux mots s'entendent." }),
    m('nganzi', 'nganzi', 'colère', 'nom', { autres: ['fureur'], note: "Kele ti nganzi : être en colère. Nganzi ya ngolo : une grosse colère." }),
    m('kufwema', 'kufwema', 'se fâcher', 'verbe', { autres: ['se mettre en colère'], note: "Tata me fwema : Papa s'est fâché. Fwema ve ! : ne te fâche pas !" }),
    m('kuganga', 'kuganga', 'crier', 'verbe', { autres: ['hurler', 'pousser un cri'], note: "Kuganga na ndinga ya ngolo : crier fort." }),
    m('kukitungisa', 'kukitungisa', "s'inquiéter", 'verbe', { autres: ['se tourmenter', 'se faire du souci', 'être stressé'], note: "Un verbe qui se dit sur soi-même (ki-) : il garde ku- même après ke. Mono ke kukitungisa : je m'inquiète. Kukitungisa ve ! : ne t'inquiète pas !" })
  ], {
    phrases: [
      p('Kidiata me bebisa radio ya tata.', 'Kidiata a abîmé la radio de Papa.'),
      p('Radio ke tuba diaka ve.', 'La radio ne parle plus.'),
      p('Kidiata kele na wonga mingi.', 'Kidiata a très peur.'),
      p('Tata me fwema.', 'Papa s’est fâché.'),
      p('Tata kele ti nganzi ya ngolo.', 'Papa est très en colère.'),
      p('Ganga ve, mwana kele fioti.', 'Ne crie pas, l’enfant est petit.'),
      p('Mama ke kukitungisa sambu na Kidiata.', 'Maman s’inquiète pour Kidiata.'),
      p('Kukitungisa ve, mama.', 'Ne t’inquiète pas, maman.'),
      p('Bunzi ke kukitungisa sambu na kalasi.', 'Bunzi est stressée à cause de l’école.'),
      p('Nganzi ke sadisa ve.', 'La colère n’arrange rien.')
    ],
    scene: sc('salon', 'soir', 'savane',
      [KUMBU('montre', 'droite', 'radio', 'Nani bebisaka radio?'), KIDIATA('ecoute', 'gauche'), NSUAMI('parle', 'gauche', null, 'Ganga ve!')],
      ['radio', 'lampe'],
      "Six heures du soir, l'heure des nouvelles. Tata Kumbu allume sa vieille radio : rien, pas un grésillement. Dans un coin du salon, Kidiata, huit ans, regarde ses pieds.",
      [
        r('Tata Kumbu', 'Nani bebisaka radio na mono?', 'Qui a abîmé ma radio ?'),
        r('Kidiata', 'Mono, tata. Mono kele na wonga…', "C'est moi, papa. J'ai peur…"),
        r('Mama Nsuami', 'Ganga ve! Mwana kele fioti.', "Ne crie pas ! L'enfant est petit.")
      ]),
    situations: [
      si("Ton grand frère hurle parce que quelqu'un a pris son ballon. Tu veux qu'il baisse la voix.", ['Ganga ve, yaya!', 'Yangalala, yaya!', 'Dila mingi, yaya!'], 0, "Kuganga : crier. Ganga ve : ne crie pas."),
      si("Ta mère tourne en rond : ton petit frère n'est pas rentré de l'école. Tu la rassures, il est chez le voisin.", ['Kukitungisa ve, mama. Yandi kele na nzo ya Tata Mbinda.', 'Fwema, mama!', 'Bomba yandi, mama.'], 0, "Kukitungisa ve : ne t'inquiète pas. Remarque : ce verbe garde ku- même à l'impératif."),
      si("Ton ami demande pourquoi le petit Kidiata se cache derrière le fauteuil.", ['Yandi kele na wonga.', 'Yandi kele ti kiese.', 'Yandi ke yangalala.'], 0, "Wonga, comme boma : la peur. Un enfant joyeux ne se cache pas derrière un fauteuil !"),
      si("Ton père est très en colère. Ta tante te demande comment il va.", ['Yandi kele ti nganzi ya ngolo.', 'Yandi kele ti mpasi na ntima.', 'Yandi me yituka.'], 0, "Nganzi : la colère. Mpasi na ntima serait le chagrin, et kuyituka la surprise.")
    ],
    plusLoin: [
      pl('boma', 'la peur (déjà vu) : même sens que wonga'),
      pl('ntima ke bula ngolo', 'le cœur bat fort', { av: true }),
      pl('kukanga ntima', 'se retenir, prendre patience'),
      pl('makelele', 'le bruit, le vacarme (déjà vu)'),
      pl('nganzi ya ngolo', 'une grosse colère')
    ]
  }),

  // ═══════════ L3 : grammaire, dire ce qu'on ressent ═══════════
  lv('u28-l3', 'Je me sens bien', 'grammaire', [
    m('kukimona', 'kukimona', 'se sentir', 'verbe', { autres: ['ressentir'], note: "Mot à mot « se voir soi-même ». Il garde ku- après ke : nge ke kukimona mbote ? (tu te sens bien ?)." }),
    m('kukiyuvusa', 'kukiyuvusa', 'se demander', 'verbe', { note: "Mono ke kukiyuvusa : je me demande. Comme kukimona, il garde ku-." })
  ], {
    fiche: 'g-sentiments',
    phrases: [
      p('Nge ke kukimona mbote?', 'Tu te sens bien ?'),
      p('Mono ke wa boma ya mpimpa.', "J'ai peur de la nuit."),
      p('Kidiata kele ti nsoni.', 'Kidiata a honte.'),
      p('Tata kumaka na nganzi.', 'Papa s’est mis en colère.'),
      p('Nsangu yai ke pesa mono kiese.', 'Cette nouvelle me rend heureuse.'),
      p('Mono ke kukiyuvusa sambu na inki.', 'Je me demande pourquoi.'),
      p('Bunzi ke kukimona yandi mosi.', 'Bunzi se sent seule.', { av: true }),
      p('Mono kumaka na kiese mingi.', 'Je suis devenue toute joyeuse.')
    ],
    exercices: [
      tr('Nge ke ___ mbote?', 'Tu te sens bien ?', ['kukimona', 'kimona', 'mona'], 0, "Kukimona se dit sur soi-même : il garde ku- même après ke. Ke mona voudrait dire « tu vois bien ? »."),
      ch('Comment dis-tu « j’ai peur » ?', ['Mono ke wa boma.', 'Mono ke pesa boma.', 'Boma ke wa mono.'], 0, "Kuwa + le sentiment : ressentir. Mono ke wa boma, mono ke wa nsoni."),
      tr('Tata kele ti ___.', 'Papa est en colère.', ['nganzi', 'kiese', 'mansanga'], 0, "Kele ti + le nom du sentiment : kele ti nganzi, être en colère."),
      ch('« Nsangu yai ke pesa mono kiese » veut dire…', ['Cette nouvelle me rend heureuse.', 'Je donne de la joie à cette nouvelle.', 'Cette nouvelle me rend triste.'], 0, "Kupesa + personne + sentiment : la chose « donne » le sentiment à quelqu’un. Ici, la joie."),
      ch('Pour dire « il s’est mis en colère », tu dis…', ['Yandi kumaka na nganzi.', 'Yandi kele nganzi.', 'Yandi pesaka nganzi.'], 0, "Kukuma na + sentiment : devenir, se mettre à ressentir. Au passé : kumaka na."),
      tr('Kukitungisa ___, mama.', 'Ne t’inquiète pas, maman.', ['ve', 'mingi', 'kaka'], 0, "Pour défendre, ve à la fin. Et ce verbe garde son ku- : kukitungisa ve."),
      ch('Quelle phrase dit « je me demande » ?', ['Mono ke kukiyuvusa.', 'Mono ke yuvusa nge.', 'Mono ke kukimona.'], 0, "Kukiyuvusa : se demander (ki- : sur soi-même). Kukimona, c'est se sentir.")
    ],
    scene: sc('cuisine-cour', 'soir', 'savane',
      [NSUAMI('parle', 'droite', null, 'Nge ke kukimona mbote?'), BUNZI('assis', 'gauche', null, 'Ve, mama.')],
      ['mbabula', 'marmite'],
      "Plus tard, autour du brasero. Mama Nsuami remue le pondu et regarde sa fille, qui n'a presque pas touché à son assiette depuis la nouvelle du matin.",
      [
        r('Mama Nsuami', 'Bunzi, nge ke kukimona mbote?', 'Bunzi, tu te sens bien ?'),
        r('Bunzi', 'Ve, mama. Mono ke wa kiadi.', 'Non, maman. Je suis triste.'),
        r('Mama Nsuami', 'Mono ke zaba. Kansi nduku ya kieleka ke vila ve.', 'Je sais. Mais une vraie amie n’oublie pas.')
      ]),
    situations: [
      si("Ton ami a l'air pâle à la récréation. Tu lui demandes comment il se sent.", ['Nge ke kukimona mbote?', 'Nge ke mona mbote?', 'Nge ke pesa mbote?'], 0, "Kukimona : se sentir. Ke mona mbote demanderait s'il voit bien !"),
      si("Ton professeur demande pourquoi tu restes à l'écart : tu as honte de ta note.", ['Mono kele ti nsoni.', 'Mono kele ti nganzi.', 'Mono kele ti kiese.'], 0, "Nsoni : la honte. Kele ti + sentiment."),
      si("Ta tante t'annonce que ton cousin vient passer les vacances chez vous. Tu es content.", ['Nsangu yai ke pesa mono kiese!', 'Nsangu yai ke pesa mono boma!', 'Mono ke wa nsoni!'], 0, "Ke pesa mono kiese : ça me rend content. Boma, c'est la peur, nsoni la honte."),
      si("Ta petite sœur ne veut pas dormir seule dans le noir.", ['Yandi ke wa boma ya mpimpa.', 'Yandi ke wa kiese ya mpimpa.', 'Yandi kele ti nganzi ya mpimpa.'], 0, "Kuwa boma ya… : avoir peur de…")
    ]
  }),

  // ═══════════ L4 : dialogue, Papa se calme ═══════════
  lv('u28-l4', 'Papa se calme', 'dialogue', [
    m('ndinga-ya-ngolo', 'ndinga ya ngolo', 'voix forte', 'expression', { autres: ['à voix haute', 'fort'], note: "Ndinga, c'est la langue, mais aussi la voix. Kutuba na ndinga ya ngolo : parler fort." }),
    m('kulomba-nlemvo', 'kulomba nlemvo', 'demander pardon', 'expression', { autres: ["s'excuser"], note: "Nlemvo : le pardon. On dit aussi « mono ke lomba nge pardo »." })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Le lendemain matin, dans la parcelle. Kidiata a passé la nuit à se tourmenter. Il va voir son père, qui boit son thé sous le manguier.",
      personnes: { A: 'Kidiata', B: 'Tata Kumbu' },
      repliques: [
        r('A', 'Tata… mono ke lomba nge nlemvo.', 'Papa… je te demande pardon.'),
        r('B', 'Sambu na inki, mwana na mono?', 'Pourquoi, mon fils ?'),
        r('A', 'Sambu na radio. Mono vandaka kusakana ti yo.', "À cause de la radio. Je jouais avec."),
        r('B', 'Mazono, mono tubaka na ndinga ya ngolo. Nge waka wonga?', "Hier, j'ai parlé très fort. Tu as eu peur ?"),
        r('A', 'Ee, tata. Mono dilaka na mpimpa.', "Oui, papa. J'ai pleuré pendant la nuit."),
        r('B', 'Pangusa mansanga. Nganzi na mono me mana.', 'Essuie tes larmes. Ma colère est passée.'),
        r('A', 'Kieleka? Nge ke kukimona mbote?', 'C’est vrai ? Tu te sens bien ?'),
        r('B', 'Ee. Mpi Tata Mbinda lenda bongisa radio.', 'Oui. Et Tata Mbinda peut réparer la radio.'),
        r('A', 'Mono ke yangalala mingi! Matondo, tata!', 'Je suis tellement content ! Merci, papa !'),
        r('B', 'Kansi kana nge ke bebisa kima, tuba yo nswalu.', "Mais si tu abîmes quelque chose, dis-le tout de suite.")
      ]
    },
    exercices: [
      ch('Que fait Kidiata en arrivant ?', ['Il demande pardon.', 'Il crie sur son père.', 'Il répare la radio.'], 0, "« Mono ke lomba nge nlemvo » : je te demande pardon."),
      ch("Qu'est-ce que Kidiata a fait pendant la nuit ?", ['Il a pleuré.', 'Il a dansé.', 'Il a écouté la radio.'], 0, "« Mono dilaka na mpimpa. »"),
      ch('Le père est-il encore fâché ?', ['Non, sa colère est passée.', 'Oui, il est furieux.', 'Il ne le dit pas.'], 0, "« Nganzi na mono me mana » : ma colère est finie."),
      ch('Qui va réparer la radio ?', ['Tata Mbinda', 'Kidiata', 'Mama Nsuami'], 0, "« Tata Mbinda lenda bongisa radio. »")
    ],
    scene: sc('parcelle', 'matin', 'savane',
      [KIDIATA('parle', 'droite', null, 'Mono ke lomba nge nlemvo.'), KUMBU('assis', 'gauche', null, 'Pangusa mansanga.')],
      ['verre', 'radio'],
      "Sept heures, sous le manguier. Tata Kumbu a posé la radio muette sur la table, à côté de son verre de thé. Kidiata s'avance à petits pas, les mains derrière le dos."),
    situations: [
      si("Tu as cassé le verre préféré de ta grand-mère. Tu vas la voir.", ['Nkaka, mono ke lomba nge nlemvo.', 'Nkaka, mono ke yangalala mingi.', 'Nkaka, ganga ve!'], 0, "Kulomba nlemvo : demander pardon. Te réjouir, ce serait mal pris !"),
      si("Ton ami parle si fort dans le taxi-bus que tout le monde se retourne.", ['Tuba malembe, ndinga na nge kele ya ngolo.', 'Tuba na ndinga ya ngolo!', 'Ganga mingi!'], 0, "Ndinga ya ngolo : la voix forte. Tu lui demandes de parler doucement, malembe."),
      si("Ton père t'a grondé hier. Ce matin il te sourit. Tu veux savoir s'il est encore fâché.", ['Tata, nganzi na nge me mana?', 'Tata, nge me yituka?', 'Tata, radio me mana?'], 0, "Nganzi me mana : la colère est passée. Les autres questions parlent de surprise et de la radio.")
    ]
  })
], {
  images: { radio: 'radio' },
  noms: ['bunzi', 'nzeba', 'kidiata', 'nsuami', 'kumbu', 'mbinda'],
  fiche: {
    id: 'g-sentiments',
    titre: "J'ai peur, je suis content : dire ce qu'on ressent",
    resume: "Le kikongo dit un sentiment avec un nom : kele ti nganzi (être en colère), kuwa boma (avoir peur), kukuma na kiese (devenir joyeux), yo ke pesa mono kiese (ça me rend heureux). Les verbes en ki- (kukimona, kukitungisa) gardent ku- après ke.",
    blocs: [
      T("En français, on est « content », « triste », « fâché » : ce sont des adjectifs. En kikongo ya leta, la plupart des sentiments sont des noms : kiese (la joie), kiadi (la tristesse), boma ou wonga (la peur), nganzi (la colère), nsoni (la honte). Pour les dire, on les accroche à un petit verbe. Il y en a quatre à connaître."),
      TAB(['Construction', 'Ce qu’elle dit', 'Exemple'], [
        ['kele ti + sentiment', 'on l’a en ce moment', 'Tata kele ti nganzi. (Papa est en colère.)'],
        ['kuwa + sentiment', 'on le ressent', 'Mono ke wa boma. (J’ai peur.)'],
        ['kukuma na + sentiment', 'il arrive, on se met à le ressentir', 'Yandi kumaka na kiese. (Il est devenu tout joyeux.)'],
        ['… ke pesa + personne + sentiment', 'une chose le provoque', 'Nsangu yai ke pesa mono kiese. (Cette nouvelle me rend heureuse.)']
      ]),
      T("Pour dire de quoi on a peur ou honte, on ajoute ya et la chose : mono ke wa boma ya mpimpa, j'ai peur de la nuit. Pour dire pour qui on s'inquiète, sambu na : mama ke kukitungisa sambu na Kidiata."),
      T("Certains verbes de sentiment parlent de soi-même. Ils portent ki- juste après ku- : kukimona (se sentir, mot à mot « se voir »), kukitungisa (s'inquiéter), kukiyuvusa (se demander). Ces verbes gardent leur ku- même après ke et à l'impératif : nge ke kukimona mbote ?, tu te sens bien ? ; kukitungisa ve !, ne t'inquiète pas ! Quelques verbes de joie et de colère sont des verbes ordinaires : kuyangalala (se réjouir), kufwema (se fâcher) : tata me fwema, papa s'est fâché."),
      EX(
        ['Nge ke kukimona mbote?', 'Tu te sens bien ?'],
        ['Mono ke wa boma ya mpimpa.', "J'ai peur de la nuit."],
        ['Tata kumaka na nganzi.', 'Papa s’est mis en colère.'],
        ['Kukitungisa ve, mama.', 'Ne t’inquiète pas, maman.']
      ),
      A("Le piège : ne dis pas « mono kele kiese » (je suis la joie !). Le sentiment ne se met pas directement après kele : il faut ti. Mono kele ti kiese, j'ai de la joie, je suis content.")
    ]
  }
});
