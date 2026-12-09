// Unité 10, version vivante : Junior et Merveille, en dernière année des humanités, à Matete.
// Le cahier oublié en classe, l'étal de la mère de Merveille au marché, les révisions du soir, puis l'avenir.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u10-l1': {
    scene: Sc('salle-de-classe', 'matin', 'aucun', [
      Pe('Le professeur', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'ecrit', 'face', 'craie', 'Bana, bokoma!'),
      Pe('Junior', 'ado', 'm', 'uniforme', 'ebene', 'ras', 'parle', 'droite', null, 'Merveille, pesa ngai kaye!'),
      Pe('Merveille', 'ado', 'f', 'uniforme', 'brun', 'nattes', 'ecrit', 'gauche', null, 'Kaye na yo ezali wapi?'),
    ], ['tableau-noir', 'cahier', 'cartable', 'livre'],
    "Mardi matin, dans un lycée de Matete. Le professeur écrit au tableau et demande de copier ; Junior fouille son cartable, de plus en plus inquiet.",
    [
      R('Le professeur', 'Bana, bokoma!', 'Les enfants, écrivez !'),
      R('Junior', 'Merveille, pesa ngai kaye!', 'Merveille, passe-moi un cahier !'),
      R('Merveille', 'Kaye na yo ezali wapi?', 'Il est où, ton cahier ?'),
      R('Junior', 'Nayebi te!', 'Je ne sais pas !'),
    ]),
    phrases: [
      P('Nakomi na kelasi.', "Je suis arrivé à l'école.", { vfr: ["Je suis arrivée à l'école."] }),
      P('Molakisi azali kotanga mokanda.', 'Le professeur lit une lettre.', { v: ['Molakisi azotanga mokanda.'] }),
      P('Pesa ngai buku na yo.', 'Donne-moi ton livre.', { vfr: ['Passe-moi ton livre.'] }),
    ],
    situations: [
      Q("Ton petit frère te demande ce que tu fais, penché sur ton cahier.",
        ['Nazali kokoma.', 'Nazali kolala.', 'Nakei na kelasi.'],
        "Kokoma : écrire. « Nazali kokoma » : je suis en train d'écrire."),
      Q("Six heures du matin, ton sac sur le dos. Ta mère te demande où tu vas.",
        ['Nakei na kelasi.', 'Nakomi na kelasi.', 'Nazongi na kelasi.'],
        "« Nakei », je pars, je vais. « Nakomi na kelasi », c'est ce que tu diras une fois arrivé."),
      Q("Ton voisin de banc a oublié son livre. Tu lui proposes de lire dans le tien.",
        ['Tanga buku na ngai.', 'Pesa ngai buku na yo.', 'Koma mokanda.'],
        "« Tanga buku na ngai » : lis mon livre. « Pesa ngai buku na yo » serait lui demander le sien, qu'il n'a pas."),
      Q("Le professeur demande ce que tu apprends à la maison avec ta grand-mère. Tu apprends le lingala.",
        ['Nazali koyekola lingala.', 'Nalobaka lifalanse.', 'Nayebi lingala te.'],
        "Koyekola : apprendre. « Nazali koyekola lingala » : j'apprends le lingala."),
    ],
    plusLoin: [
      M('ekomeli', 'stylo, crayon'),
      M('liteya', 'leçon, cours'),
      M('eteyelo', 'école (mot plus soutenu)'),
      M('mwana kelasi', 'élève, écolier'),
      M('elonga', 'victoire, réussite'),
    ],
  },

  'u10-l2': {
    scene: Sc('marche', 'midi', 'aucun', [
      Pe('Junior', 'ado', 'm', 'uniforme', 'ebene', 'ras', 'salue', 'droite', 'cartable', 'Merveille azali awa?'),
      Pe('Mama Agnès', 'adulte', 'f', 'pagne', 'cacao', 'foulard', 'parle', 'gauche', null, 'Ee, azali kosalisa ngai.'),
      Pe('Merveille', 'ado', 'f', 'uniforme', 'brun', 'nattes', 'porte', 'gauche', 'pagne', 'Moteki asalaka mingi.'),
    ], ['pagne', 'argent'],
    "Mercredi, après les cours, au marché de Matete. Merveille aide sa mère, Mama Agnès, qui vend des pagnes ; Junior passe devant l'étal en rentrant chez lui.",
    [
      R('Junior', 'Mbote, mama! Merveille azali awa?', 'Bonjour, maman ! Merveille est là ?'),
      R('Mama Agnès', 'Ee, azali kosalisa ngai na mosala.', 'Oui, elle m’aide au travail.'),
      R('Junior', 'Mosala ezali makasi?', 'Le travail est dur ?'),
      R('Merveille', 'Ee! Moteki asalaka mingi.', 'Oui ! Une vendeuse travaille beaucoup.'),
    ]),
    phrases: [
      P('Lakisa ngai nzela.', 'Montre-moi le chemin.'),
      P('Mokonzi azali na biro.', 'Le patron est au bureau.', { vfr: ['La patronne est au bureau.'] }),
      P('Basali bazali kozela lifuta.', 'Les ouvriers attendent leur salaire.', { vfr: ['Les travailleurs attendent la paie.'] }),
    ],
    situations: [
      Q("Tu ne connais pas le chemin du stade. Tu demandes à ton ami de te le montrer.",
        ['Lakisa ngai nzela.', 'Pesa nzela.', 'Kende liboso.'],
        "Kolakisa : montrer. « Pesa nzela », c'est « laisse passer » : ton ami s'écarterait sans comprendre."),
      Q("Ton oncle te demande quel métier fait ta mère. Elle vend au marché.",
        ['Azali moteki na zando.', 'Azali mokonzi na biro.', 'Azali molakisi.'],
        "Moteki : vendeur, vendeuse. Mokonzi, c'est un chef, et molakisi un enseignant."),
      Q("Ton camarade ne comprend pas l'exercice. Tu lui conseilles de poser la question au professeur.",
        ['Tuna molakisi.', 'Tanga buku.', 'Lakisa molakisi.'],
        "Kotuna : demander, interroger. « Lakisa molakisi », ce serait montrer quelque chose au professeur."),
    ],
    plusLoin: [
      M('moloni', 'cultivateur, cultivatrice'),
      M('mosoni', 'couturier, couturière'),
      M('motongi', 'maçon, bâtisseur'),
      M('mokengeli', 'gardien, veilleur'),
      M('mokambi', 'dirigeant, directeur'),
      M('mosambisi', 'juge'),
    ],
  },

  'u10-l3': {
    scene: Sc('salon', 'soir', 'aucun', [
      Pe('Papa Matthieu', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'ecrit', 'droite', 'stylo', 'Exetat ekobanda ntango nini?'),
      Pe('Junior', 'ado', 'm', 'tshirt', 'ebene', 'ras', 'assis', 'gauche', null, 'Likambo te!'),
    ], ['cahier', 'livre', 'lampe', 'table'],
    "Le soir, sous l'ampoule du salon. Papa Matthieu, qui enseigne lui-même dans une école primaire, corrige une pile de cahiers ; Junior révise à côté de lui.",
    [
      R('Papa Matthieu', 'Exetat ekobanda ntango nini?', "L'Exetat commence quand ?"),
      R('Junior', 'Ekobanda sanza ekoya.', 'Il commence le mois prochain.'),
      R('Papa Matthieu', 'Okoyekola makasi?', 'Tu vas étudier dur ?'),
      R('Junior', 'Ee, tata. Likambo te!', 'Oui, papa. Pas de problème !'),
    ]),
    phrases: [
      P('Azali na mayele mingi.', 'Elle est très intelligente.', { vfr: ['Il est très intelligent.'] }),
      P('Nakoyekola makasi.', "J'étudierai dur.", { vfr: ["Je vais beaucoup travailler."] }),
    ],
    situations: [
      Q("Ta voisine te remercie de l'avoir aidée à porter son seau.",
        ['Likambo te.', 'Mpo na nini?', 'Nakoyekola makasi.'],
        "« Likambo te » : pas de problème, de rien. « Mpo na nini ? » demanderait pourquoi elle te remercie !"),
      Q("Ton ami annonce qu'il ne viendra pas au match. Tu veux savoir pourquoi.",
        ['Mpo na nini?', 'Likambo te.', 'Okoya ntango nini?'],
        "« Mpo na nini ? » : pourquoi ? À Kinshasa tu entendras souvent « pona nini ? »."),
      Q("Ta tante te demande ce que tu feras demain. Tu iras à l'école.",
        ['Lobi nakokende na kelasi.', 'Lobi nakendeki na kelasi.', 'Lelo nakei na kelasi.'],
        "Demain, le futur : nakokende. Avec nakendeki, lobi voudrait dire hier."),
      Q("Ton petit frère demande ce que tu veux faire plus tard. Tu seras médecin.",
        ['Nakozala monganga.', 'Nazalaki monganga.', 'Nazali monganga.'],
        "Plus tard : nakozala, je serai. « Nazali monganga » ferait de toi un médecin dès aujourd'hui."),
    ],
  },

  'u10-l4': {
    scene: Sc('rue', 'soir', 'aucun', [
      Pe('Junior', 'ado', 'm', 'uniforme', 'ebene', 'ras', 'parle', 'droite', 'cartable', 'Okosala nini?'),
      Pe('Merveille', 'ado', 'f', 'uniforme', 'brun', 'nattes', 'ecoute', 'gauche', 'livre', 'Nalingi kozala monganga.'),
    ], ['route'],
    "Fin d'après-midi, sur l'avenue qui ramène Junior et Merveille vers leur quartier de Matete. Les cartables pèsent lourd, l'Exetat approche, et la conversation glisse vers l'avenir."),
    situations: [
      Q("Ton ami hésite entre deux métiers. Tu lui conseilles de bien réfléchir.",
        ['Kanisa malamu.', 'Nakanisi te.', 'Likambo te.'],
        "Kokanisa : penser, réfléchir. « Kanisa malamu » : réfléchis bien."),
      Q("Tu expliques à ton oncle que tes études sont dures, mais que tu les aimes.",
        ['Ezali makasi, kasi nalingi.', 'Ezali makasi, nalingi te.', 'Ezali kitoko mingi.'],
        "Kasi : mais. « Ezali makasi, kasi nalingi » : c'est dur, mais j'aime ça."),
      Q("Ton cousin parle et marche exactement comme son père. Tu le fais remarquer.",
        ['Azali lokola tata na ye.', 'Azali tata na ye.', 'Azali na tata na ye.'],
        "Lokola : comme. Sans lokola, tu dirais qu'il est son père en personne ; avec na, qu'il est avec son père."),
      Q("Ton ami te demande ce que tu feras après l'Exetat. Tu n'as pas encore décidé.",
        ['Nayebi naino te.', 'Nakotanga na Unikin.', 'Nakoyekola liboso.'],
        "« Nayebi naino te » : je ne sais pas encore. Les deux autres sont des projets déjà décidés."),
    ],
  },
};
