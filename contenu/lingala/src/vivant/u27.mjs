// Unité 27, version vivante : Séphora, sa mère, Mama Nsimba, et le petit Moïse, à Kimbanseke (Kinshasa).
// La nuit de fièvre, l'accueil au centre de santé, le traitement expliqué, puis la visite de contrôle.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u27-l1': {
    scene: Sc('chambre', 'nuit', 'aucun', [
      Pe('Séphora', 'ado', 'f', 'tshirt', 'cacao', 'tresses', 'parle', 'droite', null, 'Mama, Moïse asanzi lisusu!'),
      Pe('Mama Nsimba', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'assis', 'gauche', null, 'Azali mpe na molunge makasi.'),
    ], ['moustiquaire', 'lampe', 'seau'],
    "Deux heures du matin, à Kimbanseke. Le petit Moïse, quatre ans, s'est réveillé en pleurant ; il est brûlant et vient de vomir. Séphora, sa grande sœur, court réveiller leur mère.",
    [
      R('Séphora', 'Mama, Moïse asanzi lisusu!', 'Maman, Moïse a encore vomi !'),
      R('Mama Nsimba', 'Azali mpe na molunge makasi.', 'Et il a beaucoup de fièvre.'),
      R('Séphora', 'Ezali palu?', "C'est le paludisme ?"),
      R('Mama Nsimba', 'Toyebi te. Lobi na ntongo, tokokende kotala monganga.', 'On ne sait pas. Demain matin, on ira voir le médecin.'),
    ]),
    situations: [
      Q("Ton camarade tousse sans arrêt depuis le début du cours. La maîtresse te demande ce qu'il a.",
        ['Azali na kosukosu.', 'Azali na pulupulu.', 'Azali na nzala.'],
        "Kosukosu : la toux. Pulupulu, c'est la diarrhée ; nzala, la faim."),
      Q("Ta petite sœur a les yeux rouges qui collent, comme la moitié de sa classe. Ta grand-mère reconnaît la maladie.",
        ['Ezali apolo.', 'Ezali bukabuka.', 'Ezali pulupulu.'],
        "Apolo : la conjonctivite, la maladie des yeux rouges."),
      Q("Le bébé de la voisine a vomi deux fois. Tu le dis à ta mère.",
        ['Mwana asanzi mbala mibale.', 'Mwana alei mbala mibale.', 'Mwana abini mbala mibale.'],
        "Kosanza : vomir. Manger ou danser deux fois ne serait pas inquiétant !"),
    ],
    plusLoin: [
      M('fefele', 'la fièvre'),
      M('mpota', 'la plaie, la blessure'),
      M('mokoni', 'le malade (autre mot)'),
      M('maladi', 'la maladie (du français)'),
    ],
  },

  'u27-l2': {
    scene: Sc('centre-de-sante', 'matin', 'aucun', [
      Pe('Papa Kabeya', 'adulte', 'm', 'blouse', 'cacao', 'courts', 'parle', 'droite', null, 'Tika napima mwana liboso.'),
      Pe('Mama Nsimba', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'porte', 'gauche', 'bebe', 'Ee, azwaki yango.'),
      Pe('Séphora', 'ado', 'f', 'tshirt', 'cacao', 'tresses', 'ecoute', 'gauche', null, null),
    ], ['horloge'],
    "Sept heures du matin, au centre de santé du quartier. Sur le banc d'attente, des mamans avec leurs bébés, deux femmes enceintes, un vieux monsieur qui tousse. Papa Kabeya, l'infirmier, appelle Mama Nsimba.",
    [
      R('Papa Kabeya', 'Tika napima mwana liboso.', "Laisse-moi d'abord peser l'enfant."),
      R('Mama Nsimba', 'Azali na molunge mpe asanzi.', 'Il a de la fièvre et il a vomi.'),
      R('Papa Kabeya', 'Azwaki mangbele ya bukabuka?', 'Il a eu le vaccin contre la rougeole ?'),
      R('Mama Nsimba', 'Ee, azwaki yango.', "Oui, il l'a eu."),
    ]),
    situations: [
      Q("À l'accueil du centre de santé, l'infirmière demande pourquoi tu viens avec ta petite sœur.",
        ['Azali na bokono.', 'Azali na esengo.', 'Azali na likabo.'],
        "Bokono : la maladie. On ne va pas au centre de santé parce qu'on est content ou qu'on a un cadeau."),
      Q("Tu expliques à la dame de l'accueil que ta tante attend un bébé.",
        ['Azali na zemi.', 'Azali na pulupulu.', 'Azali na mbongo.'],
        "Azali na zemi : elle est enceinte."),
      Q("Ta mère demande si ton petit frère a été vacciné à l'école.",
        ['Ee, azwaki mangbele.', 'Ee, azwaki mbano.', 'Ee, azwaki dipolome.'],
        "Mangbele : le vaccin. Le prix et le diplôme, c'est pour d'autres jours !"),
    ],
    plusLoin: [
      M('mopesi mangbele', 'le vaccinateur'),
      M('mokengeli', 'le gardien'),
      M('kalati ya mangbele', 'le carnet de vaccination', { aVerifier: true }),
      M('kozwa ntonga', 'recevoir une piqûre'),
    ],
  },

  'u27-l3': {
    scene: Sc('centre-de-sante', 'midi', 'aucun', [
      Pe('Papa Kabeya', 'adulte', 'm', 'blouse', 'cacao', 'courts', 'montre', 'droite', null, 'Mbala misato na mokolo.'),
      Pe('Mama Nsimba', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'ecoute', 'gauche', null, 'Banda lobi na mpokwa.'),
    ], ['horloge'],
    "Midi. Le test du paludisme est positif. Papa Kabeya pose encore quelques questions, puis explique à Mama Nsimba comment donner le sirop.",
    [
      R('Papa Kabeya', 'Azali na molunge banda ntango nini?', 'Il a de la fièvre depuis quand ?'),
      R('Mama Nsimba', 'Banda lobi na mpokwa.', "Depuis hier soir."),
      R('Papa Kabeya', 'Pesa ye nkisi mbala misato na mokolo.', 'Donne-lui le médicament trois fois par jour.'),
      R('Mama Nsimba', 'Mikolo boni?', 'Pendant combien de jours ?'),
    ]),
    situations: [
      Q("Le médecin demande depuis quand tu tousses. Ça a commencé hier.",
        ['Banda lobi.', 'Tii lobi.', 'Lobi te.'],
        "Banda : depuis. Tii lobi voudrait dire « jusqu'à hier »."),
      Q("Ta grand-mère ne sait plus comment prendre son sirop. Le papier dit : deux fois par jour.",
        ['Mbala mibale na mokolo.', 'Mikolo mibale.', 'Mbala moko na poso.'],
        "Mbala mibale na mokolo : deux fois par jour. Mikolo mibale, c'est pendant deux jours."),
      Q("Tu te sens mieux et tu veux arrêter les comprimés. Ta mère refuse.",
        ['Koba komela nkisi!', 'Tika komela nkisi!', 'Bwaka nkisi!'],
        "Kokoba : continuer. Les deux autres te disent d'arrêter ou de jeter le médicament."),
    ],
  },

  'u27-l4': {
    scene: Sc('centre-de-sante', 'matin', 'aucun', [
      Pe('Séphora', 'ado', 'f', 'tshirt', 'cacao', 'tresses', 'salue', 'droite', null, 'Tozongi mpo na Moïse.'),
      Pe('Papa Kabeya', 'adulte', 'm', 'blouse', 'cacao', 'courts', 'parle', 'gauche', null, 'Nzoto na ye ezali kobika.'),
      Pe('Mama Nsimba', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'porte', 'gauche', 'bebe', null),
    ], ['horloge'],
    "Trois jours plus tard, au même centre de santé. Moïse a encore les yeux fatigués, mais il réclame à manger. Séphora tend à l'infirmier la bouteille de sirop vide."),
    situations: [
      Q("Ton frère a eu de la fièvre cette nuit ; ce matin, il est tout mouillé. Tu l'expliques à l'infirmier.",
        ['Azali kotoka motoki.', 'Azali kotoka mai.', 'Azali kosanza motoki.'],
        "Kotoka motoki : transpirer. Kotoka mai, c'est puiser de l'eau à la source !"),
      Q("Le flacon de sirop est vide. Tu le dis à ta mère.",
        ['Molangi ya nkisi esili.', 'Molangi ya nkisi etondi.', 'Molangi ya nkisi ezali sika.'],
        "Kosila : être fini. Etondi voudrait dire qu'il est plein."),
      Q("L'infirmier te demande si le petit a bien pris son sirop chaque jour.",
        ['Ee, mokolo na mokolo.', 'Ee, mbala moko kaka.', 'Te, banda kala.'],
        "Mokolo na mokolo : chaque jour."),
    ],
  },
};
