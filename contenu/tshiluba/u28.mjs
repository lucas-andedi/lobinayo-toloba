// Unité 28 (niveau 4, la vie de tous les jours) : Les émotions. Le feuilleton :
// à Kananga, quartier Nganza, Ilunga, quinze ans, sa petite sœur Kabedi, leur
// mère, Mamu Ngalula, et Mukendi, l'ami d'Ilunga. Le départ de Kaku Mbelu pour
// le village, le soir où Kabedi tarde à rentrer, le lendemain à l'école, puis
// Mukendi, triste parce que sa mère est à l'hôpital.
// Mots relevés dans le corpus de textes traduits (contrat §13) : kumvua,
// muoyo, kusanka, kusankisha, mubungame, miadi, mpala, kusamisha mutu,
// kupampakana, kushala talala, kukanda ciji, kusamba, busambi, kudiumvua,
// kuditacisha, kudikanda, nkaya.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-reflechi',
    titre: 'Je me sens bien : le réfléchi di-',
    resume: "Quand on fait l'action sur soi-même, le ciluba glisse di- juste avant la racine du verbe : kumvua, ressentir ; kudiumvua, se sentir. Ce di- ne change jamais : ndi ndiumvua, tudi tudiumvua.",
    blocs: [
      texte("En français, on dit « je me sens », « tu t'inquiètes », « il se retient » : le petit me, te, se montre que l'action revient sur celui qui la fait. Le ciluba fait la même chose avec une seule syllabe, di-, collée juste avant la racine du verbe. Kumvua, c'est ressentir ou entendre ; kudiumvua, c'est se sentir. Kukanda, retenir ; kudikanda, se retenir, se maîtriser. Tu as déjà rencontré ce di- au centre de santé, dans kudikuba, se protéger."),
      tableau(['Verbe', 'Avec di-', 'Sens'], [
        ['kumvua (ressentir)', 'kudiumvua', 'se sentir'],
        ['kukanda (retenir)', 'kudikanda', 'se maîtriser'],
        ['kukuba (protéger)', 'kudikuba', 'se protéger'],
        ['kutacisha (ennuyer)', 'kuditacisha', "s'inquiéter, se donner du mal"],
        ['kulama (garder)', 'kudilama', 'prendre soin de soi'],
        ['kuambila (dire à)', 'kudiambila', 'se dire']
      ]),
      texte("Bonne nouvelle : di- ne bouge pas avec la personne. Seul le début change, comme au présent que tu connais. Avec « je », le n- se colle simplement à di- : ndi ndiumvua, je me sens."),
      tableau(['Personne', 'kudiumvua', 'kuditacisha'], [
        ['je', 'ndi ndiumvua', 'ndi nditacisha'],
        ['tu', 'udi udiumvua', 'udi uditacisha'],
        ['il, elle', 'udi udiumvua', 'udi uditacisha'],
        ['nous', 'tudi tudiumvua', 'tudi tuditacisha'],
        ['vous', 'nudi nudiumvua', 'nudi nuditacisha'],
        ['ils, elles', 'badi badiumvua', 'badi baditacisha']
      ]),
      texte("À l'impératif, di- reste à sa place : dikanda !, retiens-toi ; dilama !, prends soin de toi. Pour défendre, on prend la forme ku-…-i que tu as vue pour la cuisine : kuditacishi to, ne t'inquiète pas. À plusieurs : kanuditacishi to, ne vous inquiétez pas."),
      exemples(
        X('Ndi ndiumvua bimpe lelu.', "Je me sens bien aujourd'hui."),
        X('Udi udiumvua bishi ?', 'Comment te sens-tu ?'),
        X('Kuditacishi to.', "Ne t'inquiète pas."),
        X('Kanuditacishi to.', 'Ne vous inquiétez pas.'),
        X('Tudi tuditacisha bua Kabedi.', 'Nous nous inquiétons pour Kabedi.'),
        X('Ikala udikanda.', 'Sois maître de toi.'),
        X('Dilama bimpe.', 'Prends bien soin de toi.', true)
      ),
      astuce("Ne confonds pas kumvua et kudiumvua. Ndi ngumvua mutoyi : j'entends du bruit. Ndi ndiumvua bimpe : je me sens bien. Le petit di- retourne l'action vers toi. Et kuditacisha a un deuxième sens très courant : se donner de la peine. Ditacisha bua kulonga, c'est « fais des efforts pour étudier », pas « inquiète-toi pour étudier » !")
    ]
  }
];

const ilunga = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Ilunga', 'ado', 'm', tenue, 'brun', 'courts', pose, regard, tient, bulle);
const kabedi = (pose, regard, bulle = null, tient = null) => Pe('Kabedi', 'enfant', 'f', 'robe', 'cacao', 'tresses', pose, regard, tient, bulle);
const ngalula = (pose, regard, bulle = null, tient = null) => Pe('Mamu Ngalula', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const mukendi = (pose, regard, bulle = null, tenue = 'uniforme') => Pe('Mukendi', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, null, bulle);

export const unite = {
  id: 'u28',
  titre: 'Les émotions',
  objectif: 'Dire ce que l’on ressent (joie, tristesse, colère, peur), parler de ce qui nous inquiète, calmer, rassurer et consoler quelqu’un.',
  grammaire: ['g-reflechi'],
  culture: {
    titre: 'Muoyo et mutu : le cœur et la tête',
    texte:
      "En ciluba, les sentiments ont leur place dans le corps. La joie et la peine habitent le muoyo, le cœur, et c'est le même mot que la vie : quand tu salues avec « Moyo ! », tu souhaites la vie à l'autre. Les soucis, eux, montent à la tête. Pour dire qu'une affaire t'inquiète, on dit qu'elle « rend la tête malade » : bualu ebu budi bunsamisha mutu. Et la colère, ciji, est quelque chose qu'on retient avec force, comme un animal : kukanda ciji, c'est la tenir en laisse.\n\nÀ Kananga comme à Mbuji-Mayi, consoler, kusamba, se fait rarement avec de longs discours. Quand une famille traverse un malheur, les voisins viennent s'asseoir dans la parcelle, apportent un peu de nourriture, restent là, parfois en silence. La présence compte plus que les mots. La phrase qu'on entend alors est simple : kuena nkayebe to, tu n'es pas seul."
  },
  lecons: [
    {
      id: 'u28-l1', titre: 'Joie et tristesse', type: 'vocabulaire',
      lex: [
        L('kumvua', 'kumvua', 'ressentir', 'verbe', { af: ['sentir', 'entendre'], ex: ['Ndi ngumvua disanka.', 'Je ressens de la joie.'], note: 'Kumvua veut aussi dire entendre et comprendre : ndi ngumvua mutoyi, j’entends du bruit.' }),
        L('muoyo', 'muoyo', 'cœur', 'nom', { af: ['vie'], pl: 'mioyo', cl: '3/4 (mu-/mi-)', ex: ['Muoyo wanyi udi usanka.', 'Mon cœur se réjouit.'], note: 'C’est aussi la vie : la salutation moyo vient de là.' }),
        L('kusanka', 'kusanka', 'se réjouir', 'verbe', { af: ['être content'], ex: ['Bana badi basanka.', 'Les enfants sont contents.'], note: 'Tu connais déjà tuasanka, « nous sommes contents », la réponse à tuasakidila.' }),
        L('kusankisha', 'kusankisha', 'rendre heureux', 'verbe', { af: ['faire plaisir', 'réjouir'], ex: ['Kaku udi utusankisha.', 'Grand-mère nous rend heureux.'] }),
        L('kubungama', 'kubungama', 'être triste', 'verbe', { af: ["s'affliger"], ex: ['Kabedi udi mubungame.', 'Kabedi est triste.'], note: 'On dit surtout ndi mubungame, je suis triste. La tristesse : dibungama.' }),
        L('muadi', 'muadi', 'larme', 'nom', { pl: 'miadi', cl: '3/4 (mu-/mi-)', ex: ['Miadi idi ku mpala wende.', 'Elle a des larmes sur le visage.'], note: 'On l’emploie surtout au pluriel, miadi.' }),
        L('mpala', 'mpala', 'visage', 'nom', { cl: '9/10 (n-)', ex: ['Mpala wa Kaku udi ne disanka.', 'Le visage de grand-mère est joyeux.'] })
      ],
      phrases: [
        P('Ndi ngumvua disanka dia bungi.', 'Je ressens une grande joie.', { vf: ['Je suis très content.'] }),
        P('Kabedi udi mubungame.', 'Kabedi est triste.'),
        P('Miadi idi ku mpala wende.', 'Elle a des larmes sur le visage.', { vf: ['Il a des larmes sur le visage.'] }),
        P('Muoyo wanyi udi usanka.', 'Mon cœur se réjouit.'),
        P('Kaku udi utusankisha.', 'Grand-mère nous rend heureux.'),
        P('Bana badi basanka.', 'Les enfants sont contents.'),
        P('Mpala wa Kaku udi ne disanka.', 'Le visage de grand-mère est joyeux.', { av: true }),
        P('Ndi mubungame be.', 'Je suis très triste.'),
        P('Kabedi udi udila.', 'Kabedi pleure.')
      ],
      scene: {
        decor: 'parcelle', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          kabedi('debout', 'droite'),
          Pe('Kaku Mbelu', 'aine', 'f', 'pagne', 'brun', 'gris', 'parle', 'gauche', null, 'Nempingane, muananyi.'),
          ilunga('parle', 'gauche', 'Kabedi udi mubungame.')
        ],
        objets: ['bassine'],
        recit: "Sept heures, dans la parcelle de la famille, à Nganza. Kaku Mbelu repart pour son village après trois semaines de vacances à Kananga. Kabedi, neuf ans, s'accroche à son pagne et ne dit plus rien ; Ilunga a déjà posé la bassine de provisions près du portail.",
        echange: [
          E('Ilunga', 'Kabedi udi mubungame, kaku.', 'Kabedi est triste, grand-mère.'),
          E('Kaku Mbelu', 'Nempingane, muananyi.', 'Je reviendrai, mon enfant.'),
          E('Kabedi', 'Kaku udi utusankisha !', 'Grand-mère, tu nous rends si heureux !')
        ]
      },
      situations: [
        S("Ta petite sœur pleure parce que sa meilleure amie déménage. Ta mère te demande ce qu'elle a.", ['Udi mubungame.', 'Udi ne disanka.', 'Udi ne nzala.'], 0, 'mubungame : triste. Elle n’a ni faim ni de la joie.'),
        S("Ton oncle vient de t'offrir un ballon neuf. Tu lui dis ce que tu ressens.", ['Ndi ngumvua disanka dia bungi.', 'Ndi mubungame be.', 'Ndi ne buowa.'], 0, 'ndi ngumvua disanka : je ressens de la joie.'),
        S("Ta grand-mère fait rire toute la famille avec ses histoires. Tu le racontes à ton cousin.", ['Kaku udi utusankisha.', 'Kaku udi udila.', 'Kaku udi mubungame.'], 0, 'kusankisha : rendre heureux.'),
        S("Ta mère voit que ta petite sœur a pleuré et te demande comment tu le sais.", ['Miadi idi ku mpala wende.', 'Bana badi basanka.', 'Muoyo wanyi udi usanka.'], 0, 'miadi : les larmes ; mpala : le visage.')
      ],
      plusLoin: [
        M('dibungama', 'la tristesse, le chagrin'),
        M('kunyingalala', 'être triste, s’attrister'),
        M('tunyinganyinga', 'les soucis, les chagrins'),
        M('mucima', 'le cœur (l’organe), le foie'),
        M('disanka dia bungi', 'une grande joie'),
        M('tunkunduluilu', 'les youyous, les cris de joie', true)
      ]
    },
    {
      id: 'u28-l2', titre: 'Inquiet, puis calme', type: 'vocabulaire',
      lex: [
        L('kusamisha-mutu', 'kusamisha mutu', 'inquiéter', 'expression', { af: ['tracasser', 'stresser'], ex: ['Bualu ebu budi bunsamisha mutu.', 'Cette affaire me tracasse.'], note: 'Mot à mot « rendre la tête malade ». Malu adi atusamisha mutu : les choses qui nous inquiètent.' }),
        L('kupampakana', 'kupampakana', "s'affoler", 'verbe', { af: ['paniquer', 'être angoissé'], ex: ['Kupampakanyi to.', "Ne t'affole pas."] }),
        L('kushala-talala', 'kushala talala', 'rester calme', 'expression', { af: ['garder son calme'], ex: ['Shala talala.', 'Reste calme.'], note: 'talala : calme, tranquille. À plusieurs : shalayi talala.' }),
        L('kukanda-ciji', 'kukanda ciji', 'maîtriser sa colère', 'expression', { af: ['contenir sa colère'], ex: ['Kanda ciji ciebe.', 'Maîtrise ta colère.'], note: 'Kukanda, c’est retenir, comme on retient un animal.' }),
        L('kusamba', 'kusamba', 'consoler', 'verbe', { af: ['réconforter'], ex: ['Mamu udi umusamba.', 'Maman la console.'] }),
        L('busambi', 'busambi', 'réconfort', 'nom', { af: ['consolation'], cl: '14 (bu-)', ex: ['Mamu udi wamba meyi a busambi.', 'Maman dit des paroles de réconfort.'] })
      ],
      phrases: [
        P('Bualu ebu budi bunsamisha mutu.', 'Cette affaire me tracasse.', { vf: ['Ça m’inquiète.'] }),
        P('Kupampakanyi to, Ilunga.', "Ne t'affole pas, Ilunga."),
        P('Shala talala, muananyi.', 'Reste calme, mon enfant.'),
        P('Kanda ciji ciebe.', 'Maîtrise ta colère.'),
        P('Mamu udi umusamba.', 'Maman la console.', { vf: ['Maman le console.'] }),
        P('Mamu udi wamba meyi a busambi.', 'Maman dit des paroles de réconfort.'),
        P('Kabedi kena mu nzubu to.', "Kabedi n'est pas à la maison."),
        P('Ilunga udi ne ciji.', 'Ilunga est en colère.'),
        P('Kabedi udi ne kanyinganyinga.', 'Kabedi a du chagrin.')
      ],
      scene: {
        decor: 'rue', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          ilunga('parle', 'droite', 'Kabedi kena mu nzubu to !'),
          ngalula('parle', 'gauche', 'Shala talala.')
        ],
        objets: ['lampe'],
        recit: "Dix-neuf heures à Nganza. Il fait déjà nuit et Kabedi n'est toujours pas rentrée de l'école. Ilunga tourne en rond devant le portail ; Mamu Ngalula, une lampe à la main, garde son calme.",
        echange: [
          E('Ilunga', 'Mamu, bualu ebu budi bunsamisha mutu !', 'Maman, ça m’inquiète !'),
          E('Mamu Ngalula', 'Kupampakanyi to. Shala talala.', 'Ne t’affole pas. Reste calme.'),
          E('Ilunga', 'Kabedi kena mu nzubu to !', "Kabedi n'est pas à la maison !")
        ]
      },
      situations: [
        S("Ton petit frère panique : il croit avoir perdu la clé de la maison. Tu le rassures.", ['Kupampakanyi to.', 'Kanda ciji ciebe.', 'Bana badi basanka.'], 0, 'kupampakanyi to : ne t’affole pas. Il ne s’agit pas de colère.'),
        S("Ton ami veut frapper le garçon qui s'est moqué de lui.", ['Kanda ciji ciebe.', 'Kupampakanyi to.', 'Kaku udi utusankisha.'], 0, 'kanda ciji ciebe : maîtrise ta colère.'),
        S("Ta tante te trouve soucieux et te demande ce qui ne va pas. Une affaire te tracasse.", ['Bualu ebu budi bunsamisha mutu.', 'Muoyo wanyi udi usanka.', 'Mamu udi umusamba.'], 0, 'kusamisha mutu : inquiéter, tracasser.'),
        S("Ta petite sœur pleure ; ta mère la prend dans ses bras. Ton père demande ce qui se passe.", ['Mamu udi umusamba.', 'Mamu udi ne ciji.', 'Kabedi kena mu nzubu to.'], 0, 'kusamba : consoler.')
      ],
      plusLoin: [
        M('talala', 'calme, tranquille'),
        M('ditalala', 'la paix, le calme'),
        M('ditekeshibua mu maboko', 'le découragement', true),
        M('kukankamija', 'encourager', true),
        M('ciji cikole', 'une grande colère'),
        M('kunyingalaja', 'attrister, faire de la peine', true)
      ]
    },
    {
      id: 'u28-l3', titre: 'Je me sens…', type: 'grammaire', fiche: 'g-reflechi',
      lex: [
        L('kudiumvua', 'kudiumvua', 'se sentir', 'verbe', { ex: ['Ndi ndiumvua bimpe.', 'Je me sens bien.'], note: 'De kumvua, ressentir, avec di- : « se ressentir soi-même ».' }),
        L('kuditacisha', 'kuditacisha', "s'inquiéter", 'verbe', { af: ['se faire du souci', 'se donner de la peine'], ex: ['Kuditacishi to.', "Ne t'inquiète pas."], note: 'Aussi : faire des efforts. Ditacisha bua kulonga : fais des efforts pour étudier.' }),
        L('kudikanda', 'kudikanda', 'se maîtriser', 'verbe', { af: ['se retenir'], ex: ['Ikala udikanda.', 'Sois maître de toi.'] })
      ],
      phrases: [
        P('Ndi ndiumvua bimpe lelu.', "Je me sens bien aujourd'hui."),
        P('Udi udiumvua bishi ?', 'Comment te sens-tu ?'),
        P('Kuditacishi to.', "Ne t'inquiète pas."),
        P('Tudi tuditacisha bua Kabedi.', 'Nous nous inquiétons pour Kabedi.'),
        P('Ikala udikanda.', 'Sois maître de toi.'),
        P('Badi badiumvua bimpe.', 'Ils se sentent bien.'),
        P('Kanuditacishi to.', 'Ne vous inquiétez pas.')
      ],
      exercices: [
        T('Ndi ___ bimpe lelu.', "Je me sens bien aujourd'hui.", ['ndiumvua', 'ngumvua', 'udiumvua'], 0, '« Je me sens » : ndi ndiumvua, avec di-. Ngumvua veut dire « je ressens, j’entends ».'),
        T('Udi ___ bishi ?', 'Comment te sens-tu ?', ['udiumvua', 'ndiumvua', 'badiumvua'], 0, 'tu : u-di-umvua.'),
        C("Comment dit-on « Ne t'inquiète pas » à une seule personne ?", ['Kuditacishi to.', 'Kanuditacishi to.', 'Ndi nditacisha.'], 0, 'Kanuditacishi to, c’est pour plusieurs personnes.'),
        C('Que veut dire « ndi ngumvua mutoyi » ?', ["J'entends du bruit", 'Je me sens bruyant', 'Je fais du bruit'], 0, 'Sans di-, kumvua veut dire entendre ou ressentir.'),
        T('Badi ___ bimpe.', 'Ils se sentent bien.', ['badiumvua', 'tudiumvua', 'udiumvua'], 0, 'ils : ba-di-umvua.'),
        C('Ton ami va se mettre en colère. Que lui dis-tu ?', ['Ikala udikanda.', 'Dilama bimpe.', 'Udi udiumvua bishi ?'], 0, 'kudikanda : se maîtriser, se retenir.'),
        T('Tudi ___ bua Kabedi.', 'Nous nous inquiétons pour Kabedi.', ['tuditacisha', 'nditacisha', 'baditacisha'], 0, 'nous : tu-di-tacisha.'),
        C('Quel verbe veut dire « se protéger » ?', ['kudikuba', 'kukuba', 'kudikanda'], 0, 'kukuba, protéger ; avec di- : kudikuba, se protéger.')
      ],
      scene: {
        decor: 'cour-ecole', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          mukendi('parle', 'droite', 'Udi udiumvua bishi ?'),
          ilunga('parle', 'gauche', 'Ndi ndiumvua bimpe.', 'uniforme')
        ],
        objets: ['cartable'],
        recit: "Le lendemain, sept heures et demie, dans la cour de l'école. Mukendi trouve Ilunga les yeux cernés. Ilunga raconte : Kabedi s'était attardée chez une camarade, et une voisine l'a ramenée à vingt heures.",
        echange: [
          E('Mukendi', 'Udi udiumvua bishi, Ilunga ?', 'Comment te sens-tu, Ilunga ?'),
          E('Ilunga', 'Lelu ndi ndiumvua bimpe.', "Aujourd'hui, je me sens bien."),
          E('Mukendi', 'Kuditacishi to, mulunda wanyi.', "Ne t'inquiète pas, mon ami.")
        ]
      },
      situations: [
        S("Ta grand-mère t'appelle du village et demande comment tu te sens après ta fièvre.", ['Ndi ndiumvua bimpe.', 'Ndi ngumvua mutoyi.', 'Kuditacishi to.'], 0, 'ndi ndiumvua bimpe : je me sens bien. Ngumvua mutoyi, c’est « j’entends du bruit ».'),
        S("Ton petit cousin a peur d'arriver en retard à l'école. Tu le rassures.", ['Kuditacishi to.', 'Kanuditacishi to.', 'Ikala udikanda.'], 0, 'Il est seul : kuditacishi to.'),
        S("Tes deux petites sœurs s'affolent avant leur premier jour d'école.", ['Kanuditacishi to.', 'Kuditacishi to.', 'Ndi nditacisha.'], 0, 'Elles sont deux : kanuditacishi to, ne vous inquiétez pas.'),
        S("Ton ami veut répondre par une insulte à un garçon qui le provoque.", ['Ikala udikanda.', 'Dilama bimpe.', 'Ndi ndiumvua bimpe.'], 0, 'ikala udikanda : sois maître de toi.')
      ]
    },
    {
      id: 'u28-l4', titre: "Tu n'es pas seul", type: 'dialogue',
      lex: [
        L('nkaya', 'nkaya', 'seul', 'adverbe', { af: ['tout seul'], ex: ['Kuena nkayebe to.', "Tu n'es pas seul."], note: 'Il prend la marque de la personne : nkayanyi (moi seul), nkayebe (toi seul), nkayende (lui seul).' })
      ],
      dialogue: {
        contexte: "Une semaine plus tard. Mukendi ne parle plus à personne en classe : sa mère est à l'hôpital depuis trois jours. À la sortie de l'école, Ilunga le rattrape sur la route de Nganza.",
        personnes: { A: 'Ilunga', B: 'Mukendi' },
        repliques: [
          R('A', 'Mukendi, udi udiumvua bishi ?', 'Mukendi, comment tu te sens ?'),
          R('B', 'Ndi mubungame be. Mamu udi mu lupitadi.', "Je suis très triste. Maman est à l'hôpital."),
          R('A', 'Udi ne buowa anyi ?', 'Tu as peur ?'),
          R('B', 'Eyo. Bualu ebu budi bunsamisha mutu.', 'Oui. Ça me tracasse beaucoup.'),
          R('A', 'Kuena nkayebe to. Ndi nebe.', "Tu n'es pas seul. Je suis avec toi."),
          R('B', 'Tuasakidila, mulunda wanyi.', 'Merci, mon ami.'),
          R('A', 'Malaba netuye pamue ku lupitadi.', "Demain, nous irons ensemble à l'hôpital."),
          R('B', 'Eyo. Mpindieu ndi ndiumvua bimpe.', 'Oui. Maintenant, je me sens mieux.')
        ]
      },
      exercices: [
        C('Pourquoi Mukendi est-il triste ?', ["Sa mère est à l'hôpital", 'Il a perdu son ballon', 'Il a raté un examen'], 0, '« Mamu udi mu lupitadi. »'),
        C('Que lui dit Ilunga pour le réconforter ?', ["Qu'il n'est pas seul", "Qu'il doit se taire", "Qu'il doit rentrer chez lui"], 0, '« Kuena nkayebe to. Ndi nebe. »'),
        C('Que vont-ils faire demain ?', ["Aller ensemble à l'hôpital", 'Jouer au football', 'Aller au marché'], 0, '« Malaba netuye pamue ku lupitadi. »'),
        C('Comment se sent Mukendi à la fin ?', ['Mieux', 'Plus triste encore', 'En colère'], 0, '« Mpindieu ndi ndiumvua bimpe. »')
      ],
      scene: {
        decor: 'rue', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ilunga('parle', 'droite', 'Kuena nkayebe to.', 'uniforme'),
          mukendi('ecoute', 'gauche', 'Ndi mubungame be.')
        ],
        objets: ['cartable'],
        recit: "Midi et demi, sur la route de terre qui descend vers Nganza. Mukendi marche seul, les yeux baissés, son cartable au bout du bras. Ilunga court le rejoindre et pose la main sur son épaule."
      },
      situations: [
        S("Un nouvel élève, arrivé de Tshikapa, mange seul à la récréation. Tu t'assois à côté de lui.", ['Kuena nkayebe to.', 'Ndi mubungame be.', 'Kanda ciji ciebe.'], 0, 'kuena nkayebe to : tu n’es pas seul.'),
        S("Ton ami te demande pourquoi tu as l'air si triste : ton père est malade.", ['Ndi mubungame. Tatu udi usama.', 'Ndi ndiumvua bimpe.', 'Ndi ngumvua disanka dia bungi.'], 0, 'ndi mubungame : je suis triste.'),
        S("Après une semaine difficile, ta tante te demande comment tu vas. Tu te sens mieux.", ['Mpindieu ndi ndiumvua bimpe.', 'Ndi mubungame be.', 'Bualu ebu budi bunsamisha mutu.'], 0, 'mpindieu ndi ndiumvua bimpe : maintenant, je me sens bien.')
      ]
    }
  ]
};
