import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U33, Matadi : Ndongala, son téléphone et l'appel manqué de Nkaka Mazinga ──
const NDONGALA = P('Ndongala', 'ado', 'm', 'tshirt', 'noisette', 'afro');
const MBAMBA = P('Mbamba', 'ado', 'f', 'robe', 'brun', 'nattes');
const MAZINGA = P('Nkaka Mazinga', 'aine', 'f', 'pagne', 'cacao', 'gris');

export const u33 = unite({
  id: 'u33',
  titre: 'Téléphone et écrans',
  objectif: "Appeler, envoyer un message, parler de la batterie et du crédit, d'internet, des photos et des vidéos ; dire ce qu'on est en train de faire ; parler du temps passé devant l'écran.",
  grammaire: ['g-en-train'],
  culture: {
    titre: 'À Matadi, le kiosque de crédit au coin de chaque rue',
    texte:
      "Dans les rues de Matadi comme dans tout le pays, on trouve à chaque carrefour un petit kiosque peint aux couleurs d'un opérateur, où l'on achète du crédit à l'unité, parfois pour quelques centaines de francs. Beaucoup de gens ont deux puces, une par réseau, pour appeler moins cher. Et quand le courant est coupé, on fait la queue chez celui qui a un groupe électrogène ou un panneau solaire pour recharger sa batterie, contre une petite pièce.\n\n" +
      "Le téléphone relie surtout les familles dispersées : le grand-père resté au village, le cousin parti à Kinshasa, la tante en Angola. On s'envoie des messages vocaux plutôt qu'écrits, des photos de mariage, des vidéos de bébés. Mais les parents s'inquiètent aussi des nuits passées sur l'écran, des notes qui baissent et des vidéos qu'on regarde au lieu de dormir."
  }
}, [
  // ═══════════ L1 : appeler et écrire ═══════════
  lv('u33-l1', "L'appel manqué", 'vocabulaire', [
    m('mesaje', 'mesaje', 'message', 'nom', { autres: ['texto', 'SMS'], pl: 'bamesaje', cl: '1a/2 (Ø/ba-)', note: "Du français. Kutinda mesaje : envoyer un message." }),
    m('kutinda', 'kutinda', 'envoyer', 'verbe', { autres: ['expédier'], note: "Tinda mono mesaje : envoie-moi un message." }),
    m('kutindana', 'kutindana', "s'envoyer", 'verbe', { autres: ["s'écrire"], note: "Kutinda avec -ana : l'un à l'autre. Beto ke tindana bamesaje : on s'écrit.", av: true }),
    m('batri', 'batri', 'batterie', 'nom', { pl: 'babatri', cl: '1a/2 (Ø/ba-)', note: "Du français. Batri me mana : la batterie est vide.", av: true }),
    m('kredi', 'kredi', 'crédit', 'nom', { autres: ['unités'], note: "Le crédit du téléphone, acheté au kiosque. Kusumba kredi : acheter du crédit.", av: true })
  ], {
    phrases: [
      p('Nkaka bingaka Ndongala na telefone.', 'Grand-mère a appelé Ndongala au téléphone.'),
      p('Ndongala waka ve.', "Ndongala n'a pas entendu."),
      p('Batri ya telefone me mana.', 'La batterie du téléphone est vide.', { av: true }),
      p('Tinda mono mesaje.', 'Envoie-moi un message.'),
      p('Mono me tinda nkaka mesaje.', "J'ai envoyé un message à grand-mère."),
      p('Beto ke tindana bamesaje konso kilumbu.', 'On s’écrit tous les jours.', { av: true }),
      p('Mono kele ti kredi ve.', "Je n'ai plus de crédit.", { av: true }),
      p('Sumba kredi na magazini.', 'Achète du crédit à la boutique.', { av: true }),
      p('Binga mono mbasi na suka.', 'Appelle-moi demain matin.'),
      p('Mesaje na nge me kuma.', 'Ton message est arrivé.')
    ],
    scene: sc('rue', 'matin', 'fleuve',
      [NDONGALA('montre', 'droite', 'telephone', 'Batri me mana!'), MBAMBA('parle', 'gauche', null, 'Nkaka bingaka nge.')],
      ['telephone', 'boutique'],
      "Dimanche, huit heures, devant le kiosque de crédit du quartier Mvuzi, à Matadi. Ndongala secoue son téléphone éteint. Sa sœur Mbamba arrive en courant : Nkaka Mazinga, depuis Boma, a appelé quatre fois pendant la nuit.",
      [
        r('Mbamba', 'Ndongala! Nkaka bingaka nge mbala iya!', 'Ndongala ! Grand-mère t’a appelé quatre fois !'),
        r('Ndongala', 'Mono waka ve. Batri me mana!', "Je n'ai rien entendu. La batterie est vide !", { av: true }),
        r('Mbamba', 'Tinda yandi mesaje nswalu.', 'Envoie-lui vite un message.')
      ]),
    situations: [
      si("Tu veux appeler ton cousin, mais le téléphone dit que ton crédit est épuisé.", ['Mono kele ti kredi ve.', 'Mono kele ti batri ve.', 'Mono me tinda mesaje.'], 0, "Kredi : le crédit, les unités. Ce n'est pas la batterie qui manque.", { av: true }),
      si("Ton ami part en voyage. Tu lui demandes de te prévenir quand il arrive.", ['Tinda mono mesaje kana nge me kuma.', 'Sumba kredi na magazini.', 'Batri me mana.'], 0, "Kutinda mesaje : envoyer un message."),
      si("Ton téléphone s'est éteint en pleine conversation. Ton interlocuteur te demande ce qui s'est passé.", ['Batri ya telefone manaka.', 'Mono tindaka mesaje.', 'Kredi me kuma.'], 0, "Batri : la batterie. Manaka : elle s'est vidée (passé).", { av: true }),
      si("Ta sœur et sa copine d'Angola restent en contact par écrit.", ['Bo ke tindana bamesaje.', 'Bo ke zonza na telefone.', 'Bo ke sumba kredi.'], 0, "Kutindana : s'envoyer l'un à l'autre.", { av: true })
    ],
    plusLoin: [
      pl('kiosike', 'le kiosque de crédit', { av: true }),
      pl('puse', 'la puce, la carte SIM', { av: true }),
      pl('kubinga na telefone', 'appeler au téléphone'),
      pl('mesaje ya ndinga', 'un message vocal', { av: true }),
      pl('nimero ya telefone', 'le numéro de téléphone')
    ]
  }),

  // ═══════════ L2 : photos et internet ═══════════
  lv('u33-l2', 'Photos et vidéos', 'vocabulaire', [
    m('internet', 'internet', 'internet', 'nom', { note: "Comme en français. Na internet : sur internet." }),
    m('foto', 'foto', 'photo', 'nom', { pl: 'bafoto', cl: '1a/2 (Ø/ba-)', note: "Kubaka foto : prendre une photo." }),
    m('video', 'video', 'vidéo', 'nom', { pl: 'bavideo', cl: '1a/2 (Ø/ba-)', note: "Kutala video : regarder une vidéo." }),
    m('ordinatere', 'ordinatere', 'ordinateur', 'nom', { pl: 'baordinatere', cl: '1a/2 (Ø/ba-)', note: "Du français." }),
    m('ekra', 'ekra', 'écran', 'nom', { pl: 'baekra', cl: '1a/2 (Ø/ba-)', note: "Du français « écran ».", av: true })
  ], {
    phrases: [
      p('Ndongala ke tala bavideo na internet.', 'Ndongala regarde des vidéos sur internet.'),
      p('Baka foto ya beto yonso!', 'Prends une photo de nous tous !'),
      p('Tinda nkaka bafoto ya feti.', 'Envoie à grand-mère les photos de la fête.'),
      p('Video yai kele ya kuseka mingi.', 'Cette vidéo est très drôle.', { av: true }),
      p('Ekra ya telefone me pasuka.', "L'écran du téléphone est fêlé.", { av: true }),
      p('Longi ke sadila ordinatere na kalasi.', "Le professeur utilise un ordinateur en classe."),
      p('Internet kele ve na bwala.', "Il n'y a pas internet au village."),
      p('Nge ke tala ekra ntangu mingi.', "Tu regardes l'écran trop longtemps.", { av: true }),
      p('Foto yai kele kitoko mingi.', 'Cette photo est très belle.'),
      p('Mono ke longuka mambu mingi na internet.', "J'apprends beaucoup de choses sur internet.")
    ],
    scene: sc('salon', 'midi', 'fleuve',
      [MBAMBA('montre', 'droite', 'telephone', 'Tala foto yai!'), NDONGALA('rit', 'gauche')],
      ['telephone', 'chaise'],
      "Dimanche midi. Le courant est revenu, le téléphone se recharge sur la table du salon. Mbamba fait défiler les photos du mariage de leur cousin à Boma, que Nkaka Mazinga a envoyées pendant la nuit.",
      [
        r('Mbamba', 'Tala foto yai! Nkaka kele kitoko!', 'Regarde cette photo ! Grand-mère est belle !'),
        r('Ndongala', 'Mpi yandi tindaka video. Yandi ke kina!', 'Et elle a envoyé une vidéo. Elle danse !'),
        r('Mbamba', 'Nkaka ke zaba internet kuluta beto!', "Grand-mère connaît internet mieux que nous !", { av: true })
      ]),
    situations: [
      si("Toute la famille est réunie pour le Nouvel An. Tu veux un souvenir.", ['Baka foto ya beto yonso!', 'Zima telefone!', 'Tala ekra ve!'], 0, "Kubaka foto : prendre une photo."),
      si("Ton petit frère est tombé avec ton téléphone. Tu constates les dégâts.", ['Ekra me pasuka!', 'Internet me pasuka!', 'Foto me pasuka!'], 0, "Ekra : l'écran. C'est lui qui se fêle en tombant.", { av: true }),
      si("Ton grand-père demande comment tu fais tes recherches pour l'exposé.", ['Mono ke sosa na internet.', 'Mono ke sosa na radio.', 'Mono ke sosa na zandu.'], 0, "Na internet : sur internet."),
      si("Ton ami te montre un chat qui danse sur son téléphone. Tu ris.", ['Video yai kele ya kuseka mingi!', 'Ordinatere yai kele ya ntalu!', 'Batri me mana!'], 0, "Video : la vidéo. Ya kuseka : drôle, qui fait rire.", { av: true })
    ],
    plusLoin: [
      pl('kubaka foto', 'prendre une photo'),
      pl('kutala video', 'regarder une vidéo'),
      pl('site ya internet', 'un site internet'),
      pl('telefone ya ekra', 'le smartphone (téléphone à écran)', { av: true }),
      pl('kusepedisa', 'faire plaisir, intéresser', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, je suis en train de… ═══════════
  lv('u33-l3', 'Je suis en train d’écrire', 'grammaire', [
    m('ntangu-yai', 'ntangu yai', 'maintenant', 'expression', { autres: ['en ce moment', 'à présent'], note: "Mot à mot « ce temps-ci ». Ntangu yai, mono ke na kudia : là, je suis en train de manger." })
  ], {
    fiche: 'g-en-train',
    phrases: [
      p('Mono ke na kusonika mesaje.', 'Je suis en train d’écrire un message.'),
      p('Nkaka ke na kubinga nge ntangu yai.', 'Grand-mère est en train de t’appeler, là.'),
      p('Beto ke na kudia, binga mbasi.', 'On est en train de manger, appelle demain.', { av: true }),
      p('Ndongala ke na kutala video.', 'Ndongala est en train de regarder une vidéo.'),
      p('Ntangu yai, mono ke na kisalu.', 'En ce moment, je suis au travail.', { av: true }),
      p('Batri ke na kumana.', 'La batterie est en train de se vider.', { av: true }),
      p('Nge ke na kusala inki?', 'Qu’est-ce que tu es en train de faire ?'),
      p('Mono vandaka kulala ntangu nge bingaka.', 'Je dormais quand tu as appelé.')
    ],
    exercices: [
      tr('Mono ke na ___ mesaje.', 'Je suis en train d’écrire un message.', ['kusonika', 'sonika', 'sonikaka'], 0, "Ke na + verbe en ku- : être en train de. Le verbe garde ku-."),
      ch('Quelle phrase dit « je suis en train de manger » ?', ['Mono ke na kudia.', 'Mono ke dia.', 'Mono me dia.'], 0, "Ke na kudia : en train de manger, maintenant. Ke dia peut aussi vouloir dire « je mange » en général, me dia : j'ai mangé."),
      tr('Nge ke na kusala ___?', "Qu'est-ce que tu es en train de faire ?", ['inki', 'nani', 'wapi'], 0, "Inki : quoi. Le mot interrogatif prend la place de la réponse."),
      ch('« Mono vandaka kulala ntangu nge bingaka » veut dire…', ['Je dormais quand tu as appelé.', 'Je dormirai quand tu appelleras.', "Je dors parce que tu m'as appelé."], 0, "Vandaka + ku- : j'étais en train de (au passé). Ntangu : quand."),
      tr('Ntangu ___, mono ke na kisalu.', 'En ce moment, je suis au travail.', ['yai', 'yonso', 'mingi'], 0, "Ntangu yai : maintenant. Ntangu yonso, c'est toujours."),
      ch('Pour dire « grand-mère est en train de t’appeler », tu dis…', ['Nkaka ke na kubinga nge.', 'Nkaka ke na binga nge.', 'Nkaka na kubinga ke nge.'], 0, "Ke na, puis le verbe en ku-, puis le complément : ke na kubinga nge."),
      ch('Au passé, « il était en train de regarder une vidéo » se dit…', ['Yandi vandaka kutala video.', 'Yandi ke na kutala video.', 'Yandi talaka video.'], 0, "Vandaka + ku- pour le passé. Talaka dit seulement qu'il l'a regardée.")
    ],
    scene: sc('salon', 'soir', 'fleuve',
      [NDONGALA('assis', 'droite', 'telephone', 'Mono ke na kusonika.'), MBAMBA('parle', 'gauche', null, 'Nge ke na kusala inki?')],
      ['telephone', 'lampe'],
      "Dimanche soir. Ndongala est assis depuis une heure, le pouce sur l'écran. Mbamba, qui l'appelle pour mettre la table, finit par se planter devant lui.",
      [
        r('Mbamba', 'Ndongala! Nge ke na kusala inki?', "Ndongala ! Qu'est-ce que tu es en train de faire ?"),
        r('Ndongala', 'Mono ke na kusonika nkaka mesaje.', "Je suis en train d'écrire un message à grand-mère."),
        r('Mbamba', 'Ntangu yai? Beto ke na kuvingila nge sambu na kudia!', "Maintenant ? On est en train de t'attendre pour manger !")
      ]),
    situations: [
      si("Ta mère t'appelle pendant que tu fais tes devoirs. Tu lui réponds de la chambre.", ['Mono ke na kusonika, mama!', 'Mono sonikaka, mama!', 'Mono ta sonika mbasi, mama!'], 0, "Ke na kusonika : je suis en train d'écrire, maintenant."),
      si("Ton ami t'appelle et entend du bruit de casseroles. Tu lui dis que vous êtes à table.", ['Beto ke na kudia ntangu yai.', 'Beto diaka mazono.', 'Beto ta dia mbasi.'], 0, "Ke na kudia ntangu yai : on est en train de manger, là.", { av: true }),
      si("Ton oncle te reproche de ne pas avoir répondu hier soir. Tu dormais.", ['Mono vandaka kulala.', 'Mono ke na kulala.', 'Mono ta lala.'], 0, "Vandaka + ku- : j'étais en train de… au passé.")
    ]
  }),

  // ═══════════ L4 : dialogue, trop d'écran ═══════════
  lv('u33-l4', "Trop d'écran", 'dialogue', [
    m('kuyindula', 'kuyindula', 'penser à', 'verbe', { autres: ['imaginer', 'réfléchir'], note: "Yindula ! : imagine ! Mono ke yindula nge : je pense à toi." })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Lundi soir, Nkaka Mazinga rappelle de Boma, en appel vidéo cette fois. Ndongala répond, l'écran tout près du visage.",
      personnes: { A: 'Nkaka Mazinga', B: 'Ndongala' },
      repliques: [
        r('A', 'Ndongala! Nge ke mona mono?', 'Ndongala ! Tu me vois ?'),
        r('B', 'Ee, nkaka! Mono ke mona nge mbote.', 'Oui, grand-mère ! Je te vois bien.'),
        r('A', 'Mazono, mono bingaka nge mbala iya na mpimpa.', "Hier, je t'ai appelé quatre fois dans la nuit."),
        r('B', 'Lemvukila mono. Batri vandaka kumana.', 'Pardonne-moi. La batterie était en train de se vider.', { av: true }),
        r('A', 'Na mpimpa, nge ke na kusala inki ti telefone?', 'La nuit, tu fais quoi avec ce téléphone ?'),
        r('B', 'Mono ke tala bavideo…', 'Je regarde des vidéos…'),
        r('A', 'Yindula meso na nge! Nge ke lutisa ntangu mingi na ekra.', "Pense à tes yeux ! Tu passes trop de temps sur l'écran.", { av: true }),
        r('B', 'Kieleka, nkaka. Na kalasi, mono ke wa mpongi.', "C'est vrai, grand-mère. En classe, j'ai sommeil."),
        r('A', 'Zima telefone tekila kulala. Mpi binga mono konso lumingu.', 'Éteins le téléphone avant de dormir. Et appelle-moi chaque dimanche.'),
        r('B', 'Mono ke ndima, nkaka. Mono ke yindula nge mingi.', 'D’accord, grand-mère. Je pense beaucoup à toi.')
      ]
    },
    exercices: [
      ch('Combien de fois Nkaka a-t-elle appelé la nuit dernière ?', ['Quatre fois', 'Deux fois', 'Une fois'], 0, "« Mbala iya » : quatre fois."),
      ch('Que fait Ndongala la nuit avec son téléphone ?', ['Il regarde des vidéos.', 'Il fait ses devoirs.', 'Il écoute la radio.'], 0, "« Mono ke tala bavideo… »"),
      ch('Quel problème a-t-il en classe ?', ['Il a sommeil.', 'Il a faim.', 'Il a perdu son cahier.'], 0, "« Na kalasi, mono ke wa mpongi. »"),
      ch('Que lui demande sa grand-mère ?', ["D'éteindre le téléphone avant de dormir et d'appeler chaque dimanche", "D'acheter un nouveau téléphone", 'De venir à Boma demain'], 0, "« Zima telefone tekila kulala. Mpi binga mono konso lumingu. »")
    ],
    scene: sc('chambre', 'soir', 'fleuve',
      [NDONGALA('parle', 'face', 'telephone', 'Mono ke mona nge mbote.')],
      ['telephone', 'lit'],
      "Lundi, sept heures du soir. Assis sur son lit, Ndongala tient le téléphone à bout de bras. Sur l'écran, le visage de Nkaka Mazinga apparaît, un peu flou, avec derrière elle le manguier de sa parcelle de Boma."),
    situations: [
      si("Ta tante est partie vivre loin. Tu lui écris que tu penses à elle.", ['Mono ke yindula nge mingi.', 'Mono ke vila nge mingi.', 'Mono ke tala nge na ekra.'], 0, "Kuyindula : penser à. Kuvila, c'est oublier !"),
      si("Ton ami veut passer la nuit sur un jeu vidéo avant l'examen. Tu lui demandes d'imaginer le lendemain.", ['Yindula mbasi! Nge ta wa mpongi na kalasi.', 'Tala video yonso!', 'Batri ta mana ve.'], 0, "Yindula : imagine, pense à. Tu lui fais voir la conséquence."),
      si("Ton père dit que tu passes trop de temps sur ton téléphone. Tu le reconnais.", ['Kieleka, mono ke lutisa ntangu mingi na ekra.', 'Ve, mono ke tala ekra ata fioti ve.', 'Mono ke na kudia.'], 0, "Kulutisa ntangu na ekra : passer du temps sur l'écran.", { av: true })
    ]
  })
], {
  images: {},
  noms: ['ndongala', 'mbamba', 'mazinga', 'mvuzi', 'angola'],
  fiche: {
    id: 'g-en-train',
    titre: "Je suis en train d'écrire : ke na + ku-",
    resume: "Ke na + verbe en ku- : être en train de, maintenant (mono ke na kusonika) ; au passé, vandaka + ku- (mono vandaka kulala) ; ntangu yai : maintenant.",
    blocs: [
      T("Au téléphone, la première question est souvent : « tu fais quoi, là ? ». Pour répondre, le kikongo ya leta a une forme qui dit l'action en cours : ke na, puis le verbe avec son ku-. Mono ke na kusonika : je suis en train d'écrire. Dans les textes écrits, on la voit souvent collée : kena kusonika."),
      TAB(['Forme', 'Ce qu’elle dit', 'Exemple'], [
        ['ke + verbe', 'je fais (en général ou maintenant)', 'Mono ke sonika.'],
        ['ke na + ku-', 'je suis en train de, en ce moment', 'Mono ke na kusonika.'],
        ['me + verbe', "c'est fait", 'Mono me sonika.'],
        ['vandaka + ku-', "j'étais en train de (passé)", 'Mono vandaka kusonika.']
      ]),
      T("La question se forme comme d'habitude, avec le mot interrogatif à la place de la réponse : nge ke na kusala inki ?, qu'est-ce que tu es en train de faire ? Le complément vient après le verbe : nkaka ke na kubinga nge, grand-mère est en train de t'appeler."),
      T("Pour raconter ce qu'on était en train de faire quand quelque chose est arrivé, on prend vandaka + ku-, et ntangu pour « quand » : mono vandaka kulala ntangu nge bingaka, je dormais quand tu as appelé. Et pour insister sur le moment présent, ajoute ntangu yai : ntangu yai, mono ke na kisalu."),
      EX(
        ['Mono ke na kusonika mesaje.', 'Je suis en train d’écrire un message.'],
        ['Nge ke na kusala inki?', "Qu'est-ce que tu es en train de faire ?"],
        ['Mono vandaka kulala ntangu nge bingaka.', 'Je dormais quand tu as appelé.']
      ),
      A("Le verbe garde toujours son ku- après ke na : ke na kudia, ke na kutala. Sans ku- (ke na dia), la phrase est fausse.")
    ]
  }
});
