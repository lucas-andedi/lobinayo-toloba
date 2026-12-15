// Unité 26, version vivante : Mireille et son frère Ezéchiel, à Bandal (Kinshasa).
// Le nzango de la récréation, l'entraînement de Tata Bamba, la bagarre évitée, puis la finale du quartier.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u26-l1': {
    scene: Sc('cour-ecole', 'midi', 'immeubles', [
      Pe('Grâce', 'ado', 'f', 'uniforme', 'cacao', 'nattes', 'parle', 'droite', null, 'Tosana nzango!'),
      Pe('Mireille', 'ado', 'f', 'uniforme', 'brun', 'tresses', 'court', 'gauche', null, 'Ee! Tobeta maboko!'),
    ], ['ecole'],
    "Dix heures et demie, la cloche de la récréation sonne dans une école de Bandal. En une minute, la cour se remplit : les garçons courent vers le ballon, les filles forment deux camps face à face pour le nzango.",
    [
      R('Grâce', 'Tosana nzango!', 'Jouons au nzango !'),
      R('Mireille', 'Ee! Tobeta maboko!', 'Oui ! On frappe dans les mains !'),
      R('Grâce', 'Mireille, ozali molongi lisusu!', 'Mireille, tu gagnes encore !'),
    ]),
    situations: [
      Q("La cloche de la récréation sonne. Tu proposes à tes amies de jouer au nzango.",
        ['Tosana nzango!', 'Totanga buku!', 'Tolala!'],
        "Tosana : jouons. Lire ou dormir à la récréation, ce n'est pas ce qu'on attend !"),
      Q("Ta camarade a gagné toutes les parties. Tu le racontes à la maîtresse.",
        ['Alongi baninga nyonso.', 'Abungi baninga nyonso.', 'Alei baninga nyonso.'],
        "Kolonga : gagner, battre. « Alei baninga nyonso », ce serait qu'elle les a mangées !"),
      Q("Ton cousin te défie de courir plus vite que lui jusqu'au portail.",
        ['Topota mbangu!', 'Tofanda malembe!', 'Tolala noki!'],
        "Kopota mbangu : faire la course."),
    ],
    plusLoin: [
      M('momekano', 'la compétition, le concours, le championnat'),
      M('kukule', 'un jeu de cour cité dans le livre de 3e année', { aVerifier: true }),
      M('libanda', 'la lutte (même écriture que libanda, dehors)', { aVerifier: true }),
      M('kopumbwa silikoti', 'sauter à la corde'),
    ],
  },

  'u26-l2': {
    scene: Sc('terrain-foot', 'soir', 'immeubles', [
      Pe('Tata Bamba', 'adulte', 'm', 'sport', 'ebene', 'casquette', 'montre', 'droite', null, 'Pesa ndembo, Ezéchiel!'),
      Pe('Ezéchiel', 'ado', 'm', 'sport', 'brun', 'ras', 'court', 'droite', 'ballon', 'Tobunda tii na nsuka!'),
      Pe('Mireille', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'salue', 'gauche', null, 'Tolendisa ekipi na biso!'),
    ], ['ballon'],
    "Samedi, cinq heures du soir, sur le terrain de terre de Bandal. L'équipe du quartier s'entraîne avant la finale de dimanche. Tata Bamba, l'entraîneur, crie ses consignes ; au bord du terrain, Mireille et ses amies chantent pour les joueurs.",
    [
      R('Tata Bamba', 'Pesa ndembo, Ezéchiel!', 'Passe le ballon, Ezéchiel !'),
      R('Mireille', 'Tolendisa ekipi na biso!', 'Encourageons notre équipe !'),
      R('Ezéchiel', 'Tobunda tii na nsuka!', "Battons-nous jusqu'au bout !"),
    ]),
    situations: [
      Q("Tu es seul devant le but, ton coéquipier a le ballon. Tu le lui réclames.",
        ['Pesa ngai ndembo!', 'Bomba ndembo!', 'Kende malamu!'],
        "Pesa ngai : donne-moi. « Bomba ndembo », c'est le garder pour lui."),
      Q("Ton équipe perd à la mi-temps. Tu cries depuis le bord du terrain pour la soutenir.",
        ['Bobunda tii na nsuka!', 'Bolala malamu!', 'Bokima noki!'],
        "Kobunda : lutter. Dormir ou s'enfuir, ce n'est pas un encouragement !"),
      Q("Ton père demande le résultat. Votre équipe a perdu.",
        ['Babeti biso.', 'Tobeti bango.', 'Tolongi.'],
        "Babeti biso : ils nous ont battus. Les deux autres disent que vous avez gagné."),
    ],
    plusLoin: [
      M('momekisi', "l'arbitre"),
      M('mokumisi', 'le supporter'),
      M('ekipi ya ekolo', "l'équipe nationale"),
      M('kobeta ndembo', 'jouer au football'),
    ],
  },

  'u26-l3': {
    scene: Sc('terrain-foot', 'soir', 'immeubles', [
      Pe('Tata Bamba', 'adulte', 'm', 'sport', 'ebene', 'casquette', 'parle', 'droite', null, 'Kobetana te! Bosalisana!'),
      Pe('Ezéchiel', 'ado', 'm', 'sport', 'brun', 'ras', 'ecoute', 'gauche', null, 'Limbisa ngai, tata.'),
    ], ['ballon'],
    "Six heures, fin de l'entraînement. Deux joueurs se sont disputé le ballon et commencent à se pousser. Tata Bamba siffle et se met entre eux.",
    [
      R('Tata Bamba', 'Kobetana te! Bosalisana!', 'Ne vous battez pas ! Entraidez-vous !'),
      R('Ezéchiel', 'Limbisa ngai, tata.', 'Pardon, coach.'),
      R('Tata Bamba', 'Soki toyokani, tokolonga.', 'Si on s’entend, on gagnera.'),
    ]),
    situations: [
      Q("Deux camarades se poussent et lèvent les poings. Tu t'interposes.",
        ['Kobetana te!', 'Bobetana!', 'Bosakana!'],
        "Kobetana te : ne vous battez pas. « Bobetana ! » les y encouragerait."),
      Q("Tu donnes rendez-vous à ton ami pour le match de demain.",
        ['Tokomonana lobi na lisano.', 'Tokutanaki lobi na lisano.', 'Tobetani lobi na lisano.'],
        "Tokomonana : nous nous verrons. Tokutanaki raconte une rencontre d'hier, tobetani une bagarre."),
      Q("Tu racontes à ta mère que tu as croisé ton instituteur au marché.",
        ['Nakutani na molakisi na zando.', 'Nabetani na molakisi na zando.', 'Nalingani na molakisi na zando.'],
        "Kokutana : se rencontrer. Kobetana serait se battre avec lui !"),
    ],
  },

  'u26-l4': {
    scene: Sc('rue', 'soir', 'immeubles', [
      Pe('Mireille', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'salue', 'droite', null, 'Bolongi lisano?'),
      Pe('Ezéchiel', 'ado', 'm', 'sport', 'brun', 'ras', 'porte', 'gauche', 'ballon', 'Elonga ezali ya biso!'),
    ], ['ballon', 'lampe'],
    "Dimanche, sept heures du soir, devant la parcelle. Les klaxons et les chants montent du bout de la rue : Ezéchiel arrive en courant, le ballon de la finale serré contre lui."),
    situations: [
      Q("Ton équipe vient de gagner la coupe du quartier. Tu cries ta joie.",
        ['Elonga ezali ya biso!', 'Mobulu ezali ya biso!', 'Mawa ezali ya biso!'],
        "Elonga : la victoire. Mobulu, c'est le désordre ; mawa, la tristesse."),
      Q("Au bord du terrain, des supporters commencent à se battre. Tu leur demandes d'arrêter.",
        ['Bosala mobulu te!', 'Bosala mobulu!', 'Bobina malamu!'],
        "Bosala mobulu te : ne semez pas le désordre."),
      Q("Ton ami demande pourquoi votre équipe gagne toujours.",
        ['Toyokanaka.', 'Tobetanaka.', 'Tolalaka.'],
        "Toyokanaka : nous nous entendons toujours. Se battre ou dormir ne fait pas gagner."),
    ],
  },
};
