import { m, p, ch, tr, r, sc, si, pl, lv, unite, P, T, A, TAB, EX } from './n2-aides.mjs';

// ── U26, Matadi : Mavuela au nzango, Ndandu au football, et la finale entre écoles ──
const MAVUELA = P('Mavuela', 'ado', 'f', 'sport', 'cannelle', 'nattes');
const MAKIESE = P('Makiese', 'ado', 'f', 'robe', 'cacao', 'tresses');
const NDANDU = P('Ndandu', 'ado', 'm', 'sport', 'ebene', 'ras');
const LUKOKI = P('Tata Lukoki', 'adulte', 'm', 'sport', 'brun', 'casquette');

export const u26 = unite({
  id: 'u26',
  titre: 'Jeux et sports',
  objectif: "Parler des jeux traditionnels (nzango, dames, corde à sauter) et du football ; gagner, perdre, l'équipe ; dire ce qu'on sait faire et ce qu'on peut faire ; encourager.",
  grammaire: ['g-savoir'],
  culture: {
    titre: 'À Matadi, du nzango au stade',
    texte:
      "Le soir, dans les parcelles et les cours d'école, on entend le rythme du nzango : des filles face à face sautent, tapent des mains en cadence et lancent un pied en avant, le droit ou le gauche. Selon que les pieds tendus tombent du même côté ou non, le point va à l'une ou à l'autre équipe. Le jeu demande du souffle, de la vitesse et beaucoup de ruse, et l'on en fait aujourd'hui des tournois entre écoles. Les plus petits sautent à la corde ; les hommes, eux, s'installent sous un arbre devant un damier, et une partie de dames peut durer tout l'après-midi.\n\n" +
      "Le football reste le roi. Le moindre terrain vague devient un stade, avec des buts faits de deux pierres et un ballon parfois fabriqué en sachets serrés. Les jours de match entre écoles, les supporters chantent et dansent sur le bord du terrain, et la victoire se fête dans le quartier jusqu'à la nuit."
  }
}, [
  // ═══════════ L1 : les jeux traditionnels ═══════════
  lv('u26-l1', 'Le nzango', 'vocabulaire', [
    m('kusakana', 'kusakana', 'jouer', 'verbe', { autres: ["s'amuser"], note: "Kusakana nzango : jouer au nzango. Bana ke sakana : les enfants jouent." }),
    m('lusakanu', 'lusakanu', 'jeu', 'nom', { autres: ['match', 'partie'], note: "Vient de kusakana, jouer.", av: true }),
    m('nzango', 'nzango', 'nzango', 'nom', { autres: ['jeu du nzango'], note: "Le jeu des filles : on saute, on tape des mains en cadence et l'on lance un pied en avant." }),
    m('dama', 'dama', 'jeu de dames', 'nom', { autres: ['dames'], note: "Kusakana dama : jouer aux dames.", av: true }),
    m('kunwana', 'kunwana', 'se battre', 'verbe', { autres: ['lutter', 'combattre'], note: "Bana ke nwana : les enfants se battent." })
  ], {
    phrases: [
      p('Bana ke sakana na lupangu.', 'Les enfants jouent dans la parcelle.'),
      p('Bana ya bankento ke sakana nzango.', 'Les filles jouent au nzango.'),
      p('Nzango kele lusakanu ya bana ya bankento.', 'Le nzango est un jeu de filles.', { av: true }),
      p('Dumuka, bula maboko, monisa dikulu!', 'Saute, tape des mains, montre ton pied !', { av: true }),
      p('Tata ke sakana dama ti nduku na yandi.', 'Papa joue aux dames avec son ami.', { av: true }),
      p('Bana ke nwana ve, bo ke sakana!', 'Les enfants ne se battent pas, ils jouent !'),
      p('Lusakanu yai kele ya ntama.', 'Ce jeu est très ancien.', { av: true }),
      p('Nani ke zaba kusakana dama?', 'Qui sait jouer aux dames ?', { av: true }),
      p('Kudumuka nsinga kele lusakanu ya kitoko.', 'Sauter à la corde, c’est un beau jeu.', { av: true }),
      p('Mavuela ke sakana nzango mbote mingi.', 'Mavuela joue très bien au nzango.')
    ],
    scene: sc('parcelle', 'soir', 'fleuve',
      [MAVUELA('rit', 'droite', null, 'Kwisa kusakana nzango!'), MAKIESE('court', 'gauche', null, 'Monisa dikulu!'), NDANDU('debout', 'gauche', 'ballon')],
      ['arbre'],
      "Cinq heures du soir, à Matadi. La chaleur tombe enfin. Dans la cour de la parcelle, Mavuela, la championne de nzango du quartier, appelle sa voisine Makiese. Ndandu, son frère, revient de l'entraînement avec son ballon sous le bras.",
      [
        r('Mavuela', 'Makiese, kwisa kusakana nzango!', 'Makiese, viens jouer au nzango !'),
        r('Makiese', 'Mbote! Dumuka, bula maboko, monisa dikulu!', 'Bon ! Saute, tape des mains, montre ton pied !', { av: true }),
        r('Ndandu', 'Beno ke sakana mbote mingi!', 'Vous jouez vraiment bien !')
      ]),
    situations: [
      si("Ta copine s'ennuie dans la cour. Tu lui proposes de jouer au nzango.", ['Kwisa kusakana nzango!', 'Kwisa kusala salongo!', 'Kwisa kudia!'], 0, "Kusakana : jouer. Salongo, c'est le travail du quartier, pas un jeu !"),
      si("Deux petits garçons roulent dans l'herbe en riant. Leur mère croit qu'ils se battent. Tu la rassures.", ['Bo ke nwana ve, bo ke sakana!', 'Bo ke sakana ve, bo ke nwana!', 'Bo ke lala.'], 0, "Kunwana : se battre ; kusakana : jouer. La deuxième phrase dit exactement le contraire."),
      si("Ton grand-père cherche quelqu'un pour une partie de dames. Tu sais y jouer.", ['Mono ke zaba kusakana dama, nkaka!', 'Mono ke zaba kusakana nzango, nkaka!', 'Mono ke zaba kutunga, nkaka!'], 0, "Dama : le jeu de dames. Le nzango, ce n'est pas sur un damier !", { av: true }),
      si("Pendant le nzango, ta camarade oublie de lancer son pied en avant.", ['Monisa dikulu!', 'Monisa diboko!', 'Simba dikulu!'], 0, "Dikulu : la jambe, le pied. Au nzango, on montre le pied, pas la main.")
    ],
    plusLoin: [
      pl('kudumuka nsinga', 'sauter à la corde'),
      pl('kisakanu', 'le jouet', { av: true }),
      pl('mbeni', "l'adversaire, l'ennemi", { av: true }),
      pl('nsinga ya kudumuka', 'la corde à sauter', { av: true })
    ]
  }),

  // ═══════════ L2 : le football ═══════════
  lv('u26-l2', 'Le match', 'vocabulaire', [
    m('bale', 'bale', 'ballon', 'nom', { autres: ['balle'], pl: 'babale', cl: '1a/2 (Ø/ba-)', note: "Du français « balle ». Kubula bale : jouer au football.", av: true }),
    m('ekipe', 'ekipe', 'équipe', 'nom', { pl: 'baekipe', cl: '1a/2 (Ø/ba-)', note: 'Du français, comme en lingala.', av: true }),
    m('kukotisa', 'kukotisa', 'marquer', 'verbe', { autres: ['faire entrer', 'marquer un but'], note: "De kukota, entrer, avec -isa : faire entrer. Kukotisa bale : marquer un but.", av: true }),
    m('kununguka', 'kununguka', 'perdre', 'verbe', { autres: ['être battu', 'être vaincu'], note: "Le contraire de kununga, gagner.", av: true }),
    m('sitade', 'sitade', 'stade', 'nom', { pl: 'basitade', cl: '1a/2 (Ø/ba-)', note: 'Du français.', av: true })
  ], {
    phrases: [
      p('Ndandu ke bula bale ti banduku.', 'Ndandu joue au foot avec ses amis.', { av: true }),
      p('Ekipe na beto kele ngolo.', 'Notre équipe est forte.'),
      p('Yandi me kotisa bale!', 'Il a marqué !', { av: true }),
      p('Beto nungaka mazono.', 'Nous avons gagné hier.'),
      p('Ekipe ya nkaka nungukaka.', "L'autre équipe a perdu.", { av: true }),
      p('Lumingu, beto ta sakana na sitade.', 'Dimanche, nous jouerons au stade.', { av: true }),
      p('Pesa mono bale!', 'Passe-moi le ballon !'),
      p('Zaula nswalu, Ndandu!', 'Cours vite, Ndandu !'),
      p('Bantu mingi kele na sitade.', 'Il y a beaucoup de monde au stade.', { av: true }),
      p('Na kintwadi, beto ta nunga.', 'Unis, nous gagnerons.', { av: true })
    ],
    scene: sc('terrain-foot', 'soir', 'fleuve',
      [LUKOKI('parle', 'droite', null, 'Zaula nswalu!'), NDANDU('court', 'gauche', 'ballon', 'Mono me kotisa bale!')],
      ['ballon'],
      "Mercredi, à l'entraînement, sur le terrain de terre de l'école. Tata Lukoki, l'entraîneur, siffle et crie. Dans dix jours, c'est la finale du tournoi des écoles de Matadi.",
      [
        r('Tata Lukoki', 'Ndandu, zaula nswalu! Pesa bale!', 'Ndandu, cours vite ! Passe le ballon !'),
        r('Ndandu', 'Tala! Mono me kotisa bale!', "Regardez ! J'ai marqué !", { av: true }),
        r('Tata Lukoki', 'Mbote kibeni! Na kintwadi, beto ta nunga.', 'Bravo ! Unis, nous gagnerons.', { av: true })
      ]),
    situations: [
      si("Tu es seul devant le but et ton coéquipier a le ballon.", ['Pesa mono bale!', 'Pesa mono madia!', 'Losa bale na nzadi!'], 0, "Pesa mono bale : passe-moi le ballon."),
      si("Ton cousin demande le résultat du match d'hier. Vous avez gagné.", ['Beto nungaka!', 'Beto nungukaka.', 'Beto ta nunga mbasi.'], 0, "Nungaka : avons gagné. Nungukaka voudrait dire que vous avez perdu.", { av: true }),
      si("Ton ami demande où se jouera le match de dimanche. Au stade.", ['Na sitade.', 'Na dibundu.', 'Na lupitalu.'], 0, "Sitade : le stade.", { av: true }),
      si("Ton équipe joue mal : chacun garde le ballon pour lui. Tu rappelles qu'il faut jouer ensemble.", ['Na kintwadi, beto ta nunga!', 'Mosi-mosi, beto ta nunga!', 'Beto ta nunguka!'], 0, "Na kintwadi : ensemble, unis. Mosi-mosi, un par un, c'est justement le problème !", { av: true })
    ],
    plusLoin: [
      pl('golo', 'le but (les poteaux et le filet)', { av: true }),
      pl('kopo', 'la coupe, le trophée', { av: true }),
      pl('mbangi', "l'arbitre (mot à mot « le témoin »)", { av: true }),
      pl('basketi', 'le basket-ball', { av: true })
    ]
  }),

  // ═══════════ L3 : grammaire, savoir et pouvoir ═══════════
  lv('u26-l3', 'Je sais jouer, je peux gagner', 'grammaire', [
    m('kubula-bale', 'kubula bale', 'jouer au football', 'expression', { autres: ['jouer au foot'], note: "Mot à mot « frapper la balle ».", av: true })
  ], {
    fiche: 'g-savoir',
    phrases: [
      p('Mono ke zaba kubula bale.', 'Je sais jouer au foot.', { av: true }),
      p('Nge ke zaba kusakana nzango?', 'Tu sais jouer au nzango ?', { av: true }),
      p('Mono ke zaba kunwana ve.', 'Je ne sais pas me battre.', { av: true }),
      p('Nge lenda kwisa na sitade lumingu?', 'Tu peux venir au stade dimanche ?', { av: true }),
      p('Mono lenda kwisa ve, mono kele na maladi.', 'Je ne peux pas venir, je suis malade.'),
      p('Beto lenda nunga!', 'Nous pouvons gagner !'),
      p('Mavuela ke zaba kudumuka mbote mingi.', 'Mavuela sait très bien sauter.', { av: true }),
      p('Nani lenda sadisa ekipe na beto?', 'Qui peut aider notre équipe ?')
    ],
    exercices: [
      tr('Mono ke zaba ___ bale.', 'Je sais jouer au foot.', ['kubula', 'bula', 'bulaka'], 0, "Après zaba (savoir), le verbe garde son ku- : ke zaba kubula bale.", { av: true }),
      tr('Nge lenda ___ na sitade?', 'Tu peux venir au stade ?', ['kwisa', 'kukwisa', 'kwisaka'], 0, "Après lenda (pouvoir), le verbe perd son ku-, comme après ke : nge lenda kwisa."),
      ch('« Mono ke zaba kunwana ve » veut dire…', ['Je ne sais pas me battre.', "Je ne peux pas me battre aujourd'hui.", 'Je ne veux pas me battre.'], 0, "Zaba : savoir (on l'a appris). Lenda dirait qu'on peut, et zola qu'on veut.", { av: true }),
      ch('Ton ami veut savoir si tu as APPRIS à jouer aux dames. Il demande…', ['Nge ke zaba kusakana dama?', 'Nge lenda sakana dama bubu?', 'Nge ke sakana dama?'], 0, "Savoir faire, c'est zaba + ku-. La deuxième question demande si tu es libre aujourd'hui.", { av: true }),
      ch('Ton ami veut savoir si tu es LIBRE pour jouer cet après-midi. Il demande…', ['Nge lenda sakana ti beto bubu?', 'Nge ke zaba kusakana?', 'Nge sakanaka mazono?'], 0, "Lenda : pouvoir, avoir la possibilité. Sakanaka mazono parle d'hier."),
      tr('Mono lenda kwisa ___, mono kele na maladi.', 'Je ne peux pas venir, je suis malade.', ['ve', 'mpi', 'kaka'], 0, "La négation ve ferme la première partie de la phrase."),
      ch('Avec zaba ou lenda, où se place ve ?', ['À la fin de la phrase (ou de sa partie)', 'Juste après zaba ou lenda', 'Devant le sujet'], 0, "Comme partout : mono ke zaba kunwana ve ; mono lenda kwisa ve.")
    ],
    scene: sc('terrain-foot', 'midi', 'fleuve',
      [NDANDU('parle', 'droite', 'ballon', 'Mono ke zaba ve.'), MAVUELA('rit', 'gauche', null, 'Kwisa, mono ta longa nge!')],
      ['ballon'],
      "Samedi midi, sur le terrain vide. Ndandu s'entraîne seul aux tirs. Sa sœur Mavuela vient le chercher pour manger, et le défie.",
      [
        r('Ndandu', 'Mavuela, nge ke zaba kubula bale?', 'Mavuela, tu sais jouer au foot ?', { av: true }),
        r('Mavuela', 'Ee! Mpi nge, nge ke zaba kusakana nzango?', 'Oui ! Et toi, tu sais jouer au nzango ?', { av: true }),
        r('Ndandu', 'Ve. Mono ke zaba ve.', 'Non. Je ne sais pas.'),
        r('Mavuela', 'Kwisa, mono ta longa nge!', "Viens, je vais t'apprendre !")
      ]),
    situations: [
      si("L'entraîneur demande si tu sais jouer au foot. Oui.", ['Ee, mono ke zaba kubula bale.', 'Ee, mono lenda kwisa.', 'Ve, mono ke zaba ve.'], 0, "Zaba + ku- : savoir faire. Mono lenda kwisa répondrait à une autre question.", { av: true }),
      si("Ton ami t'invite au match, mais tu dois aider ta mère au marché.", ['Mono lenda kwisa ve.', 'Mono ke zaba kukwisa ve.', 'Mono ta kwisa nswalu.'], 0, "Lenda… ve : je ne peux pas. On ne dit pas qu'on ne « sait » pas venir !"),
      si("Avant la finale, ton équipe a peur. Tu dis que vous pouvez gagner.", ['Beto lenda nunga!', 'Beto ta nunguka!', 'Beto ke zaba kunwana!'], 0, "Lenda : pouvoir. Ta nunguka annoncerait la défaite.", { av: true })
    ]
  }),

  // ═══════════ L4 : dialogue, la finale ═══════════
  lv('u26-l4', 'La finale', 'dialogue', [
    m('kusiamisa', 'kusiamisa', 'encourager', 'verbe', { autres: ['donner du courage', 'fortifier'], note: "Bo ke siamisa beto : ils nous encouragent.", av: true })
  ], {
    phrases: [],
    dialogue: {
      contexte: "Dimanche, finale du tournoi des écoles de Matadi. À la mi-temps, l'équipe de Ndandu perd un à zéro. Tata Lukoki réunit ses joueurs au bord du terrain.",
      personnes: { A: 'Tata Lukoki', B: 'Ndandu' },
      repliques: [
        r('A', 'Bana, bo me kotisa bale mosi. Kansi beto lenda nunga!', 'Les gars, ils ont marqué un but. Mais on peut gagner !', { av: true }),
        r('B', 'Tata, beto me lemba. Ekipe na bo kele ngolo mingi.', 'Coach, on est fatigués. Leur équipe est très forte.'),
        r('A', 'Beno pema fioti, beno nwa masa. Ebuna beno zaula nswalu!', "Reposez-vous un peu, buvez de l'eau. Ensuite, courez vite !"),
        r('B', 'Tala! Mavuela ti bana ya kalasi ke yimba sambu na beto!', 'Regardez ! Mavuela et les élèves chantent pour nous !'),
        r('A', 'Ee, bo ke siamisa beno. Beno ke wa?', 'Oui, ils vous encouragent. Vous entendez ?', { av: true }),
        r('B', 'Mono ke wa! Bo ke tuba: Ndandu, ngolo!', 'J’entends ! Ils crient : Ndandu, courage !'),
        r('A', 'Mbote. Na kintwadi! Pesa bale, mpi kotisa yo!', 'Bien. Tous ensemble ! Faites des passes, et marquez !', { av: true }),
        r('B', 'Tata! Beto me nunga zole na mosi!', 'Coach ! On a gagné deux à un !', { av: true }),
        r('A', 'Mbote kibeni, bana! Kintwadi me nunga!', "Bravo, les gars ! C'est l'union qui a gagné !", { av: true })
      ]
    },
    exercices: [
      ch('Quel est le score à la mi-temps ?', ["L'autre équipe mène un à zéro.", 'Égalité', 'Ndandu a marqué deux buts.'], 0, "« Bo me kotisa bale mosi » : ils ont marqué un but."),
      ch("Que demande l'entraîneur pendant la pause ?", ["De se reposer et de boire de l'eau", 'De rentrer à la maison', 'De changer de maillot'], 0, "« Beno pema fioti, beno nwa masa. »"),
      ch("Qui encourage l'équipe ?", ['Mavuela et les élèves', 'Le chef de quartier', 'Personne'], 0, "« Mavuela ti bana ya kalasi ke yimba sambu na beto! »"),
      ch('Comment finit le match ?', ['Ils gagnent deux à un.', 'Ils perdent.', 'Match nul.'], 0, "« Beto me nunga zole na mosi! »")
    ],
    scene: sc('terrain-foot', 'soir', 'fleuve',
      [LUKOKI('parle', 'droite', null, 'Beto lenda nunga!'), NDANDU('ecoute', 'gauche'), MAVUELA('rit', 'gauche')],
      ['ballon'],
      "Dimanche, quatre heures, sur le terrain de l'école, à Matadi. Tout le quartier est venu. À la mi-temps, les joueurs de Tata Lukoki s'assoient dans l'herbe, en sueur, un à zéro au tableau."),
    situations: [
      si("Ton équipe perd et ton capitaine baisse la tête. Tu l'encourages.", ['Ngolo! Beto lenda nunga!', 'Beto me nunguka, beto kwenda!', 'Mono me lemba, mono ke kwenda.'], 0, "Ngolo ! : courage, force ! Les deux autres phrases abandonnent la partie.", { av: true }),
      si("Ton équipe vient de gagner deux à un. Ta mère demande le résultat.", ['Beto me nunga zole na mosi!', 'Beto me nunguka zole na mosi.', 'Beto ta sakana mbasi.'], 0, "Me nunga : avons gagné. Me nunguka : avons perdu.", { av: true }),
      si("Pendant la pause, l'entraîneur vous demande de vous reposer.", ['Beno pema fioti!', 'Beno zaula nswalu!', 'Beno kwenda na nzo!'], 0, "Kupema : se reposer. Courir, ce sera pour la deuxième mi-temps.")
    ]
  })
], {
  images: { bale: 'ballon' },
  noms: ['mavuela', 'ndandu', 'lukoki'],
  fiche: {
    id: 'g-savoir',
    titre: 'Je sais jouer, je peux gagner : zaba et lenda',
    resume: "Ke zaba + verbe en ku- : savoir faire (mono ke zaba kubula bale) ; lenda + verbe sans ku- : pouvoir (beto lenda nunga) ; la négation ve se met à la fin.",
    blocs: [
      T("Au sport comme ailleurs, il y a ce qu'on SAIT faire, parce qu'on l'a appris, et ce qu'on PEUT faire, parce qu'on en a la force, le temps ou la permission. Le kikongo ya leta les distingue comme le français, avec deux verbes : kuzaba, savoir, et lenda, pouvoir."),
      TAB(['Pour dire…', 'Forme', 'Exemple', 'Français'], [
        ['savoir faire', 'ke zaba + ku-verbe', 'Mono ke zaba kubula bale.', 'Je sais jouer au foot.'],
        ['ne pas savoir', 'ke zaba + ku-verbe … ve', 'Mono ke zaba kunwana ve.', 'Je ne sais pas me battre.'],
        ['pouvoir', 'lenda + verbe', 'Beto lenda nunga !', 'Nous pouvons gagner !'],
        ['ne pas pouvoir', 'lenda + verbe … ve', 'Mono lenda kwisa ve.', 'Je ne peux pas venir.'],
        ['demander', 'nge lenda… ?', 'Nge lenda kwisa lumingu ?', 'Tu peux venir dimanche ?']
      ]),
      T("Regarde le second verbe. Après zaba, il garde son ku-, comme un nom : mono ke zaba kubula bale, mot à mot « je connais le fait de jouer au ballon ». C'est la même forme que mono ke zaba Kikongo, je connais le kikongo. Après lenda, au contraire, le verbe perd son ku-, comme après ke ou ta : beto lenda nunga, nous pouvons gagner. Et lenda se met directement après le sujet, sans ke."),
      T("Pour demander un service avec politesse, lenda est parfait : nge lenda pesa mono bale ?, tu peux me passer le ballon ? C'est plus doux qu'un ordre sec."),
      EX(
        ['Mono ke zaba kubula bale.', 'Je sais jouer au foot.', true],
        ['Nge ke zaba kusakana nzango?', 'Tu sais jouer au nzango ?', true],
        ['Mono lenda kwisa ve, mono kele na maladi.', 'Je ne peux pas venir, je suis malade.'],
        ['Beto lenda nunga!', 'Nous pouvons gagner !']
      ),
      A("Le piège : « je ne peux pas nager » peut vouloir dire « je ne sais pas » ou « je n'ai pas le droit ». Avant de traduire, demande-toi si la personne a appris (zaba) ou si quelque chose l'en empêche (lenda).")
    ]
  }
});
