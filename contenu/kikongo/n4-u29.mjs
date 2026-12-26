import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U29, Matadi : Mbadu, Mazola et Tutu, un secret trahi et une réconciliation ──
const MBADU = P('Mbadu', 'ado', 'm', 'uniforme', 'cacao', 'courts');
const MBADU_T = P('Mbadu', 'ado', 'm', 'tshirt', 'cacao', 'courts');
const MAZOLA = P('Mazola', 'ado', 'f', 'uniforme', 'noisette', 'tresses');
const MAZOLA_R = P('Mazola', 'ado', 'f', 'robe', 'noisette', 'tresses');
const TUTU = P('Tutu', 'ado', 'm', 'tshirt', 'ebene', 'casquette');

export const u29 = unite({
  id: 'u29',
  titre: "L'amitié",
  objectif: "Parler d'un vrai ami et de la confiance, garder un secret, se disputer puis se réconcilier, pardonner, et dire non à un copain qui pousse à mal faire.",
  grammaire: ['g-ensemble'],
  culture: {
    titre: 'À Matadi, les amis du quartier et ceux du banc',
    texte:
      "À Matadi, ville de collines où l'on monte et descend toute la journée, les amitiés se font souvent sur le chemin de l'école : on attend l'autre au même coin de rue, on partage un beignet et une bouteille d'eau, on se raconte la soirée de la veille. L'ami du banc, celui avec qui on s'assoit en classe, devient presque un frère. On dit d'ailleurs couramment « mpangi na mono » d'un ami très proche, même sans lien de sang.\n\n" +
      "Une dispute entre amis ne se règle pas toujours seule. Il arrive qu'un troisième camarade, ou une grande sœur, joue les médiateurs : il va voir l'un, puis l'autre, et organise la rencontre. Le pardon se dit sans grands discours, mais il compte. Et la pression du groupe existe ici comme partout : la cigarette derrière le marché, la bière achetée en cachette, les cours séchés pour aller au port regarder les bateaux. Savoir dire non sans perdre ses amis, c'est aussi une affaire de mots."
  }
}, [
  // ═══════════ L1 : un vrai ami ═══════════
  lv('u29-l1', 'Un vrai ami', 'vocabulaire', [
    m('nkundi', 'nkundi', 'ami', 'nom', { autres: ['amie', 'camarade', 'copain'], pl: 'bankundi', cl: '1a/2 (Ø/ba-)', note: "Même sens que nduku. Nkundi ya kisalu : un collègue." }),
    m('kutula-ntima', 'kutula ntima', 'faire confiance', 'expression', { autres: ['avoir confiance', 'compter sur'], note: "Mot à mot « poser le cœur ». Mono ke tula ntima na nge : j'ai confiance en toi." }),
    m('kinsweki', 'kinsweki', 'secret', 'nom', { note: "Diambu ya kinsweki : un secret. Na kinsweki : en cachette." }),
    m('kusweka', 'kusweka', 'cacher', 'verbe', { autres: ['garder secret', 'dissimuler'], note: "Sweka yo : cache-le, garde-le pour toi." }),
    m('nguizani', 'nguizani', 'relation', 'nom', { autres: ['lien', 'amitié', 'entente'], note: "Nguizani ya mbote : une bonne entente entre deux personnes." }),
    m('kukwikama', 'kukwikama', 'être fidèle', 'verbe', { autres: ['être loyal', 'être digne de confiance'], note: "Nkundi ya kukwikama : un ami fidèle, sur qui on peut compter." })
  ], {
    phrases: [
      p('Mbadu kele nkundi na mono ya kieleka.', 'Mbadu est mon vrai ami.'),
      p('Mono ke tula ntima na yandi.', "J'ai confiance en lui."),
      p('Nkundi ya kukwikama ke kukwikama ntangu yonso.', 'Un ami fidèle est fidèle tout le temps.', { av: true }),
      p('Mono ke zola kutuba nge kinsweki.', 'Je veux te dire un secret.', { av: true }),
      p('Sweka yo, tuba yo na muntu ve.', 'Garde-le pour toi, ne le dis à personne.'),
      p('Nguizani na beto kele ya mbote.', 'Nous nous entendons bien.', { vf: ['Notre relation est bonne.'] }),
      p('Bankundi na mono ke zinga na Matadi.', 'Mes amis habitent à Matadi.'),
      p('Mazola ke sweka ata kima ve.', 'Mazola ne cache rien.', { av: true }),
      p('Nkundi ya kieleka ke sadisa nge.', "Un vrai ami t'aide."),
      p('Nge lenda tula ntima na mono.', 'Tu peux compter sur moi.')
    ],
    scene: sc('rue', 'matin', 'fleuve',
      [MAZOLA('parle', 'droite', null, 'Mono ke tula ntima na nge.'), MBADU('ecoute', 'gauche', null, 'Mono ta sweka yo.')],
      ['cartable'],
      "Sept heures moins le quart, dans une rue en pente du quartier Soyo, à Matadi. Comme chaque matin, Mazola attend Mbadu au coin de la boutique. Aujourd'hui, elle a quelque chose à lui confier avant d'arriver à l'école.",
      [
        r('Mazola', 'Mbadu, mono kele ti diambu ya kinsweki.', "Mbadu, j'ai un secret.", { av: true }),
        r('Mbadu', 'Tuba. Nge lenda tula ntima na mono.', 'Dis-le. Tu peux compter sur moi.'),
        r('Mazola', 'Mono ke tula ntima na nge. Sweka yo!', "J'ai confiance en toi. Garde-le pour toi !"),
        r('Mbadu', 'Mono ta sweka yo.', 'Je le garderai pour moi.')
      ]),
    situations: [
      si("Ton amie vient de te confier qu'elle veut changer d'école. Tu la rassures : tu ne diras rien.", ['Mono ta sweka yo, kukitungisa ve.', 'Mono ta tuba yo na bantu yonso.', 'Sweka mono!'], 0, "Kusweka : cacher, garder pour soi. La deuxième phrase dirait le contraire, et la troisième lui demande de TE cacher !"),
      si("Ta mère demande qui est le garçon qui t'aide toujours en mathématiques.", ['Yandi kele nkundi na mono, Mbadu.', 'Yandi kele nzitu na mono.', 'Yandi kele longi na mono.'], 0, "Nkundi : l'ami, le camarade, comme nduku."),
      si("Ton grand frère te prête sa moto. Il te demande si tu feras attention. Tu lui dis qu'il peut compter sur toi.", ['Nge lenda tula ntima na mono.', 'Mono ke tula ntima na nge ve.', 'Mono ke sweka nge.'], 0, "Kutula ntima : faire confiance. La deuxième phrase dirait que TOI tu n'as pas confiance en lui."),
      si("Ton cousin demande comment ça va avec ton nouveau voisin de banc. Vous vous entendez très bien.", ['Nguizani na beto kele ya mbote.', 'Nguizani na beto kele mbi.', 'Beto ke wakana ve.'], 0, "Nguizani ya mbote : une bonne entente. Mbi, c'est mauvais.")
    ],
    plusLoin: [
      pl('mpangi na mono', 'mon frère, ma sœur ; se dit aussi d’un ami très proche'),
      pl('nkundi ya kisalu', 'un collègue de travail'),
      pl('na kinsweki', 'en cachette, en secret'),
      pl('kutuba kieleka', 'dire la vérité'),
      pl('kuzimbisa ntima', 'décevoir, trahir la confiance', { av: true })
    ]
  }),

  // ═══════════ L2 : la dispute ═══════════
  lv('u29-l2', 'La dispute', 'vocabulaire', [
    m('diambu', 'diambu', 'affaire', 'nom', { autres: ['problème', 'histoire', 'chose'], pl: 'mambu', cl: '5/6 (di-/ma-)', note: "Un mot qu'on entend partout. Diambu ve : pas de problème. Mambu mingi : beaucoup d'histoires." }),
    m('kuzonza', 'kuzonza', 'se disputer', 'verbe', { autres: ['discuter', 'se quereller'], note: "Beto zonzaka mazono : on s'est disputés hier." }),
    m('kufinga', 'kufinga', 'insulter', 'verbe', { autres: ['injurier'], note: "Finga muntu ve : n'insulte personne." }),
    m('kuvweza', 'kuvweza', 'se moquer de', 'verbe', { autres: ['mépriser', 'ridiculiser'], note: "Bo ke vweza yandi : ils se moquent de lui." }),
    m('kulemvukila', 'kulemvukila', 'pardonner', 'verbe', { autres: ['excuser'], note: "Lemvukila mono : pardonne-moi. Le mot du pardon dans le kikongo ya leta écrit d'aujourd'hui ; kulolula s'entend aussi." }),
    m('kutula-kiyenge', 'kutula kiyenge', 'se réconcilier', 'expression', { autres: ['faire la paix'], note: "Kiyenge : la paix entre les gens. Beto tula kiyenge : faisons la paix." })
  ], {
    phrases: [
      p('Mbadu ti Mazola me zonza.', 'Mbadu et Mazola se sont disputés.'),
      p('Diambu ya inki?', 'Quelle histoire ?', { vf: ['Quel est le problème ?'] }),
      p('Mbadu tubaka kinsweki na Tutu.', 'Mbadu a raconté le secret à Tutu.'),
      p('Tutu ke vweza Mazola na kalasi.', 'Tutu se moque de Mazola en classe.'),
      p('Mazola me finga Mbadu.', 'Mazola a insulté Mbadu.'),
      p('Finga nkundi na nge ve.', "N'insulte pas ton ami."),
      p('Lemvukila mono, Mazola.', 'Pardonne-moi, Mazola.'),
      p('Mono me lemvukila nge.', 'Je te pardonne.'),
      p('Beto tula kiyenge.', 'Faisons la paix.'),
      p('Diambu ve, beto kele diaka bankundi.', 'Pas de problème, on est de nouveau amis.')
    ],
    scene: sc('cour-ecole', 'midi', 'fleuve',
      [MAZOLA('parle', 'droite', null, 'Nge tubaka kinsweki na mono!'), MBADU('ecoute', 'gauche'), TUTU('rit', 'gauche')],
      ['ecole'],
      "Midi, récréation. Toute la classe sait déjà ce que Mazola n'avait confié qu'à Mbadu. Tutu rit fort, adossé au mât du drapeau. Mazola traverse la cour, les yeux brillants de colère.",
      [
        r('Mazola', 'Mbadu! Nge tubaka kinsweki na mono na Tutu!', 'Mbadu ! Tu as raconté mon secret à Tutu !'),
        r('Mbadu', 'Mazola, mono zolaka ve…', "Mazola, je ne voulais pas…"),
        r('Mazola', 'Tutu ke vweza mono! Mono ke tula ntima na nge diaka ve.', "Tutu se moque de moi ! Je n'ai plus confiance en toi.")
      ]),
    situations: [
      si("Tes deux petits frères se crient dessus pour une télécommande. Ta mère demande ce qui se passe.", ['Bo ke zonza sambu na kima mosi.', 'Bo ke tula kiyenge.', 'Bo ke lemvukila mosi na mosi.'], 0, "Kuzonza : se disputer. Les deux autres phrases décrivent la fin de la dispute, pas le début.", { av: true }),
      si("Un camarade rit de la vieille chemise de ton voisin de banc. Tu interviens.", ['Vweza yandi ve!', 'Lemvukila yandi!', 'Tula ntima na yandi!'], 0, "Kuvweza : se moquer. Vweza yandi ve : ne te moque pas de lui."),
      si("Ton amie a dit du mal de toi, puis elle s'excuse sincèrement. Tu acceptes.", ['Mono me lemvukila nge.', 'Mono me finga nge.', 'Mono ke vweza nge.'], 0, "Kulemvukila : pardonner. Insulter ou se moquer, ce serait recommencer la dispute."),
      si("Après une semaine sans se parler, tu proposes à ton ami de vous réconcilier.", ['Beto tula kiyenge.', 'Beto zonza diaka.', 'Beto sweka diambu yai.'], 0, "Kutula kiyenge : faire la paix. Beto + verbe : proposer de faire ensemble.")
    ],
    plusLoin: [
      pl('kutulana ntembe', 'se disputer, se contredire'),
      pl('kuwelana', 'rivaliser, se chamailler'),
      pl('kuseka muntu', 'rire de quelqu’un'),
      pl('kulolula', 'pardonner (déjà vu, autre mot)'),
      pl('mambu mingi', 'beaucoup d’histoires, des complications')
    ]
  }),

  // ═══════════ L3 : grammaire, l'un l'autre ═══════════
  lv('u29-l3', "L'un l'autre", 'grammaire', [
    m('bo-na-bo', 'bo na bo', 'entre eux', 'expression', { autres: ['les uns aux autres', "l'un à l'autre"], note: "Beto na beto : entre nous. Bo tubaka bo na bo : ils se sont dit entre eux.", f: ['zitisana'] }),
    m('kumonasana', 'kumonasana', 'se montrer l’un à l’autre', 'verbe', { note: "De kumonisa (montrer) avec -ana. Kumonasana luzolo : se témoigner de l'affection.", av: true })
  ], {
    fiche: 'g-ensemble',
    phrases: [
      p('Mbadu ti Mazola ke zolana mingi.', 'Mbadu et Mazola s’aiment beaucoup.', { vf: ['Mbadu et Mazola sont très attachés l’un à l’autre.'] }),
      p('Bankundi fwete wakana.', "Les amis doivent s'entendre."),
      p('Bo tubaka bo na bo.', 'Ils se sont parlé entre eux.'),
      p('Beto na beto, diambu ve.', 'Entre nous, pas de problème.'),
      p('Bo ke monasana luzolo.', 'Ils se témoignent de l’affection.', { av: true }),
      p('Mono mosi me sala mbi.', "C'est moi seul qui ai mal agi."),
      p('Nge kele nge mosi ve.', "Tu n'es pas seul."),
      p('Beno zitisana!', 'Respectez-vous les uns les autres !', { av: true })
    ],
    exercices: [
      tr('Mbadu ti Mazola ke ___ mingi.', "Mbadu et Mazola s'aiment beaucoup.", ['zolana', 'zola', 'zolela'], 0, "-ana : l'un l'autre. Kuzola, aimer ; kuzolana, s'aimer mutuellement."),
      ch("Quelle terminaison veut dire « l'un l'autre » ?", ['-ana', '-isa', '-ila'], 0, "-ana : réciproque (kuwakana, s'entendre). -isa fait faire, -ila fait pour quelqu'un."),
      tr('Bo tubaka bo ___ bo.', 'Ils se sont parlé entre eux.', ['na', 'ya', 'ti'], 0, "Bo na bo : entre eux. Beto na beto : entre nous."),
      ch('« Nge kele nge mosi ve » veut dire…', ["Tu n'es pas seul.", "Tu n'es pas toi-même.", "Tu n'es pas le premier."], 0, "Pronom + mosi : seul, soi-même. Nge mosi : toi seul."),
      ch("Comment dis-tu « c'est moi seul qui ai mal agi » ?", ['Mono mosi me sala mbi.', 'Mono ti mono me sala mbi.', 'Mono na mono me sala mbi.'], 0, "Mono mosi : moi seul, moi-même. Na entre deux pronoms veut dire « entre » : beto na beto."),
      tr('Bankundi fwete ___.', "Les amis doivent s'entendre.", ['wakana', 'zonza', 'finga'], 0, "Kuwakana : s'entendre, être d'accord (un verbe en -ana)."),
      ch('Pour dire « respectez-vous les uns les autres », tu dis…', ['Beno zitisana!', 'Beno zitisa!', 'Beno zitisa mono!'], 0, "Kuzitisa (respecter) + -ana : kuzitisana. Beno devant : l'ordre s'adresse à plusieurs.", { av: true })
    ],
    scene: sc('rue', 'soir', 'fleuve',
      [P('Yaya Nsevo', 'adulte', 'f', 'pagne', 'cannelle', 'chignon')('parle', 'droite', null, 'Bankundi fwete wakana.'), MBADU_T('ecoute', 'gauche')],
      ['boutique'],
      "Le soir, devant la boutique de sa mère, Yaya Nsevo, la grande sœur de Mazola, attend Mbadu. Elle a tout entendu, et elle n'aime pas voir sa petite sœur pleurer pour un ami qu'elle connaît depuis l'école primaire.",
      [
        r('Yaya Nsevo', 'Mbadu, beno zolanaka mingi. Inki me sala?', "Mbadu, vous vous aimiez tant. Qu'est-ce qui s'est passé ?"),
        r('Mbadu', 'Mono mosi me sala mbi, yaya.', "C'est moi seul qui ai mal agi, grande sœur."),
        r('Yaya Nsevo', 'Beno tuba beno na beno. Bankundi fwete wakana.', "Parlez-vous entre vous. Les amis doivent s'entendre.", { av: true })
      ]),
    situations: [
      si("Tes deux cousins ne se parlent plus. Ta grand-mère veut qu'ils règlent ça entre eux.", ['Beno solula beno na beno.', 'Beno solula ti mono.', 'Beno zonza mingi.'], 0, "Beno na beno : entre vous. C'est à eux deux de parler."),
      si("Ton ami a peur d'aller seul à l'hôpital. Tu le rassures.", ['Nge kele nge mosi ve, mono ke kwisa.', 'Kwenda nge mosi.', 'Mono mosi ta kwenda ve.'], 0, "Nge mosi : toi seul. Nge kele nge mosi ve : tu n'es pas seul."),
      si("Le directeur parle à deux élèves qui se sont battus.", ['Beno zitisana mpi beno wakana!', 'Beno nwana diaka!', 'Beno vweza bo!'], 0, "-ana : l'un l'autre. Il leur demande de se respecter et de s'entendre.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, dire non à Tutu ═══════════
  lv('u29-l4', 'Dire non à Tutu', 'dialogue', [
    m('kumanga', 'kumanga', 'refuser', 'verbe', { note: "Mono me manga : j'ai refusé. Kumanga kunwa : refuser de boire. Ne pas confondre avec manga, la mangue." }),
    m('kundima', 'kundima', 'accepter', 'verbe', { autres: ['être d’accord', 'admettre'], note: "Mono ke ndima : j'accepte, je suis d'accord." })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Samedi après-midi, au bord du fleuve, près du port. Mbadu et Mazola se sont réconciliés. Tutu arrive avec une bouteille cachée dans un sac.",
      personnes: { A: 'Tutu', B: 'Mbadu' },
      repliques: [
        r('A', 'Bankundi! Tala, mono me nata malafu.', "Les amis ! Regardez, j'ai apporté de l'alcool."),
        r('B', 'Malafu? Beto kele bana ya nzo-nkanda!', "De l'alcool ? On est des élèves !"),
        r('A', 'Nwa fioti kaka. Bantu yonso ke nwa na kinsweki.', 'Bois juste un peu. Tout le monde boit en cachette.'),
        r('B', 'Ve. Mono ke manga.', 'Non. Je refuse.'),
        r('A', 'Nge kele ti wonga? Mono ta vweza nge!', 'Tu as peur ? Je vais me moquer de toi !'),
        r('B', 'Vweza mono. Mono ta nwa ve.', 'Moque-toi de moi. Je ne boirai pas.'),
        r('A', 'Mazola, nge mpi ke manga?', 'Mazola, toi aussi tu refuses ?'),
        r('B', 'Yandi mpi. Nkundi ya kieleka ke pusa nge na mbi ve.', "Elle aussi. Un vrai ami ne te pousse pas à mal faire.", { av: true }),
        r('A', 'Mbote… Mono ke ndima. Beto sakana bale.', "Bon… D'accord. Jouons au ballon."),
        r('B', 'Ee! Yo kele mbote mingi.', "Oui ! Ça, c'est beaucoup mieux.")
      ]
    },
    exercices: [
      ch("Qu'est-ce que Tutu a apporté ?", ["De l'alcool", 'Un ballon', 'Des beignets'], 0, "« Mono me nata malafu. »"),
      ch('Que répond Mbadu ?', ['Il refuse.', 'Il boit un peu.', 'Il part en courant.'], 0, "« Mono ke manga » : je refuse."),
      ch('Comment Tutu essaie-t-il de le convaincre ?', ['Il menace de se moquer de lui.', "Il lui donne de l'argent.", 'Il appelle ses parents.'], 0, "« Mono ta vweza nge! »"),
      ch('Comment finit la scène ?', ['Ils jouent au ballon.', 'Ils boivent ensemble.', 'Ils se battent.'], 0, "« Mono ke ndima. Beto sakana bale. »")
    ],
    scene: sc('fleuve', 'midi', 'fleuve',
      [TUTU('montre', 'droite', null, 'Mono me nata malafu.'), MBADU_T('parle', 'gauche', null, 'Ve. Mono ke manga.'), MAZOLA_R('ecoute', 'gauche')],
      ['bateau', 'ballon'],
      "Trois heures, sur la rive, d'où l'on voit les grands bateaux du port de Matadi. Mbadu et Mazola, réconciliés, se passent un ballon. Tutu descend le sentier, un sac en plastique à la main et un sourire en coin."),
    situations: [
      si("Un camarade te propose une cigarette derrière le marché.", ['Ve, matondo. Mono ke manga.', 'Ee, mono ke ndima.', 'Mono ke tula ntima na nge.'], 0, "Kumanga : refuser. Matondo rend le refus poli."),
      si("Ta mère propose d'aller voir ta tante demain. C'est d'accord pour toi.", ['Mono ke ndima, mama.', 'Mono ke manga, mama.', 'Mono me finga, mama.'], 0, "Kundima : accepter, être d'accord."),
      si("Un copain dit que tu es lâche parce que tu ne veux pas sécher les cours. Tu ne te laisses pas faire.", ['Vweza mono, mono ta kwenda na kalasi.', 'Mono ke ndima, beto kwenda!', 'Lemvukila mono, mono ta landa nge.'], 0, "Tu acceptes qu'il se moque, mais tu gardes ta décision. Les deux autres réponses cèdent à la pression.")
    ]
  })
], {
  images: {},
  noms: ['mbadu', 'mazola', 'tutu', 'nsevo', 'soyo'],
  fiche: {
    id: 'g-ensemble',
    titre: "L'un l'autre, entre nous, moi seul : -ana, na et mosi",
    resume: "-ana au bout du verbe dit que l'action va de l'un à l'autre (kuzolana, s'aimer) ; pronom + na + pronom dit « entre » (beto na beto) ; pronom + mosi dit « seul, soi-même » (mono mosi).",
    blocs: [
      T("L'amitié, c'est souvent une affaire à deux : on s'aime, on s'entend, on se dispute, on se pardonne. Le français met « se » devant le verbe. Le kikongo ya leta change plutôt la fin du verbe : -a devient -ana. Kuzola (aimer) donne kuzolana (s'aimer l'un l'autre) ; kuwa (entendre) donne kuwakana (s'entendre, être d'accord)."),
      TAB(['Verbe', 'Avec -ana', 'Exemple'], [
        ['kuzola (aimer)', 'kuzolana (s’aimer)', 'Bo ke zolana. (Ils s’aiment.)'],
        ['kuzitisa (respecter)', 'kuzitisana (se respecter)', 'Beno zitisana! (Respectez-vous !)'],
        ['kumonisa (montrer)', 'kumonasana (se montrer)', 'Bo ke monasana luzolo. (Ils se témoignent de l’affection.)'],
        ['kuwa (entendre)', 'kuwakana (s’entendre)', 'Beto ke wakana. (Nous nous entendons.)']
      ]),
      T("Pour dire « entre nous », « entre eux », on répète le pronom avec na au milieu : beto na beto (entre nous), beno na beno (entre vous), bo na bo (entre eux, les uns aux autres). Bo tubaka bo na bo : ils se sont parlé entre eux."),
      T("Et pour dire « seul » ou « moi-même », on met mosi (un) après le pronom : mono mosi (moi seul, moi-même), nge mosi (toi seul), yandi mosi (lui seul). Nge kele nge mosi ve : tu n'es pas seul. Mono mosi me sala mbi : c'est moi seul qui ai mal agi."),
      EX(
        ['Mbadu ti Mazola ke zolana mingi.', 'Mbadu et Mazola s’aiment beaucoup.'],
        ['Bankundi fwete wakana.', "Les amis doivent s'entendre."],
        ['Bo tubaka bo na bo.', 'Ils se sont parlé entre eux.'],
        ['Nge kele nge mosi ve.', "Tu n'es pas seul."]
      ),
      A("Ne confonds pas mono mosi (moi seul) et mosi na mosi (un par un). Et retiens le trio de la réconciliation : kuzonza (se disputer), kulemvukila (pardonner), kutula kiyenge (faire la paix).")
    ]
  }
});
