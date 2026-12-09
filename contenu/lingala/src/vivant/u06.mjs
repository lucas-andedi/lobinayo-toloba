// Unité 6, version vivante : la parcelle de Maman Josée, à Kintambo.
// Gloria, la cousine de Kikwit, découvre la parcelle ; le retour de l'école ; le soir dans la cour ; la coupure de courant du matin.
import { P, R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u06-l1': {
    scene: Sc('parcelle', 'midi', 'fleuve', [
      Pe('Nathalie', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'montre', 'droite', null, 'Tala lopango na biso.'),
      Pe('Gloria', 'ado', 'f', 'robe', 'noisette', 'nattes', 'debout', 'gauche', null, 'Ezali monene!'),
    ], ['maison', 'porte', 'fenetre', 'chaise'],
    "Samedi midi à Kintambo. Gloria, la cousine venue de Kikwit pour quelques semaines, pose son sac ; Nathalie lui fait visiter la parcelle : trois petites maisons, une cour commune, et le fleuve qu'on aperçoit au bout de la rue.",
    [
      R('Nathalie', 'Tala lopango na biso.', 'Voici notre parcelle.'),
      R('Gloria', 'Ezali monene! Suku na yo ezali wapi?', 'Elle est grande ! Ta chambre est où ?'),
      R('Nathalie', 'Suku ezali kuna. Tala mbeto na yo!', 'La chambre est là-bas. Regarde, voilà ton lit !'),
    ]),
    phrases: [
      P('Suku na ngai ezali moke.', 'Ma chambre est petite.'),
      P('Kiti ezali na kuku.', 'La chaise est à la cuisine.'),
      P('Ekuke ezali wapi?', 'Où est la porte ?', { vfr: ['La porte est où ?'] }),
    ],
    situations: [
      Q("Une visiteuse attend debout dans ton salon. Tu l'invites à s'asseoir.",
        ['Fanda na kiti, mama.', 'Kende malamu, mama.', 'Mesa oyo ezali kitoko.'],
        "« Fanda na kiti » : assieds-toi sur la chaise. « Kende malamu » la mettrait à la porte !"),
      Q("Ta mère t'appelle depuis la cour. Tu es dans ta chambre.",
        ['Nazali na suku!', 'Nazali na kuku!', 'Nafandi na Kintambo!'],
        "Suku, la chambre ; kuku, la cuisine. Ta mère sait déjà que vous habitez à Kintambo."),
      Q("Ton petit frère demande où est maman. Elle prépare à manger, dehors, à la cuisine.",
        ['Mama azali na kuku.', 'Mama azali na suku.', 'Mama afandi na Kikwit.'],
        "La cuisine : kuku. À Kinshasa, c'est souvent un coin de la cour avec le mbabula."),
    ],
    plusLoin: [
      M('efelo', 'mur'),
      M('linzanza', 'tôle, toit en tôle'),
      M('fungola', 'clé'),
      M('talatala', 'miroir'),
      M('likombo', 'balai'),
      M('katini', 'seau'),
    ],
  },

  'u06-l2': {
    scene: Sc('parcelle', 'soir', 'fleuve', [
      Pe('Nathalie', 'ado', 'f', 'uniforme', 'brun', 'tresses', 'salue', 'droite', 'cartable', 'Mama, nazongi!'),
      Pe('Maman Josée', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'gauche', null, 'Lata elamba mosusu.'),
      Pe('Gloria', 'ado', 'f', 'pagne', 'noisette', 'nattes', 'porte', 'gauche', 'bassine'),
    ], ['assiette', 'savon'],
    "Lundi, cinq heures du soir. Nathalie passe le portail en uniforme ; dans la cour, Gloria est déjà penchée sur la bassine de vaisselle.",
    [
      R('Nathalie', 'Mama, nazongi!', 'Maman, je suis rentrée !'),
      R('Maman Josée', 'Malamu. Lata elamba mosusu.', 'Bien. Mets un autre habit.'),
      R('Nathalie', 'Gloria azali wapi?', 'Où est Gloria ?'),
      R('Maman Josée', 'Azali kosukola basani.', 'Elle fait la vaisselle.'),
    ]),
    phrases: [
      P('Nazali kokomba suku.', 'Je balaie la chambre.', { v: ['Nazokomba suku.'] }),
      P('Mama azali kosukola bilamba.', 'Maman lave le linge.', { v: ['Mama azosukola bilamba.'], vfr: ['Maman lave les habits.'] }),
      P('Bilamba ezali na mbeto.', 'Les habits sont sur le lit.'),
    ],
    situations: [
      Q("Tu passes le portail en rentrant de l'école et tu annonces ton arrivée à ta mère.",
        ['Mama, nazongi!', 'Mama, nabimi!', 'Mama, nalali!'],
        "« Nazongi » : je suis rentré. « Nabimi » dirait que tu es sorti, et « nalali » que tu es couché."),
      Q("Ton petit frère traîne au lit alors qu'il est l'heure de partir à l'école. Tu passes la tête par la porte.",
        ['Ozali kosala nini?', 'Lala malamu.', 'Nazongi!'],
        "« Ozali kosala nini ? » : qu'est-ce que tu fabriques ? « Lala malamu », dors bien, l'encouragerait à rester couché."),
      Q("Ta tante demande où est ton père. Il vient de partir.",
        ['Tata abimi.', 'Tata azongi.', 'Tata alali.'],
        "« Abimi » : il est sorti. « Azongi » voudrait dire qu'il vient de rentrer."),
      Q("C'est la fête du quartier. Tu dis à ton petit frère de mettre son habit neuf.",
        ['Lata elamba ya sika.', 'Sukola basani.', 'Komba lopango.'],
        "Kolata, s'habiller : lata elamba ya sika, mets ton habit neuf. Les deux autres sont des corvées."),
    ],
    plusLoin: [
      M('kofungola', 'ouvrir'),
      M('kokanga', 'fermer, attraper'),
      M('kobwaka', 'jeter'),
      M('kopangusa', 'essuyer'),
      M('kolamusa', "réveiller quelqu'un"),
      M('saboni', 'savon'),
      M('makala', 'charbon de bois'),
    ],
  },

  'u06-l3': {
    scene: Sc('cuisine-cour', 'soir', 'fleuve', [
      Pe('Maman Josée', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'droite', null, 'Ozali kosala nini sikawa?'),
      Pe('Nathalie', 'ado', 'f', 'pagne', 'brun', 'tresses', 'assis', 'gauche', null, 'Nazali kozela tata.'),
    ], ['mbabula', 'marmite', 'chaise', 'lampe'],
    "Vers sept heures du soir, la cour se vide. Maman Josée remue la sauce sur le mbabula ; Nathalie, assise près du portail, guette la rue.",
    [
      R('Maman Josée', 'Ozali kosala nini sikawa?', "Qu'est-ce que tu fais, là ?"),
      R('Nathalie', 'Nazali kozela tata.', "J'attends papa."),
      R('Maman Josée', 'Tata azongaka na butu.', 'Papa rentre tard, la nuit.'),
    ]),
    phrases: [
      P('Zela ngai!', 'Attends-moi !'),
      P('Na mpokwa tolyaka fufu.', 'Le soir, nous mangeons du fufu.'),
      P('Biloko na ngai ezali wapi?', 'Où sont mes affaires ?'),
    ],
    situations: [
      Q("Ton ami part déjà vers l'arrêt ; toi, tu dois encore fermer la maison. Tu lui demandes de patienter.",
        ['Zela ngai!', 'Kende malamu!', 'Nazali kozela yo.'],
        "« Zela ngai » : attends-moi. « Nazali kozela yo », je t'attends, mettrait les choses à l'envers."),
      Q("Ta mère te demande ce que tu fais. Tu as la bouche pleine : tu es en train de manger.",
        ['Nazali kolya.', 'Nalyaka.', 'Nakolya.'],
        "Pour ce qui se passe en ce moment : nazali kolya. « Nalyaka », c'est l'habitude, et « nakolya », plus tard."),
      Q("Un voisin te demande ce que tu manges d'habitude le matin. Du pain.",
        ['Na ntongo nalyaka lipa.', 'Na butu nalyaka lipa.', 'Nazali kolya lipa sikawa.'],
        "Le matin : na ntongo. Et pour l'habitude, la finale -aka : nalyaka."),
      Q("Ta mère veut savoir ce qu'il y a dans ton sac. Il est vide.",
        ['Eloko te.', 'Biloko mingi.', 'Eloko moko.'],
        "« Eloko te » : rien. « Biloko mingi », beaucoup de choses, serait faux."),
    ],
  },

  'u06-l4': {
    scene: Sc('chambre', 'matin', 'aucun', [
      Pe('Maman Josée', 'adulte', 'f', 'pagne', 'ebene', 'foulard', 'parle', 'droite', 'lampe', 'Nathalie! Lamuka noki!'),
      Pe('Nathalie', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'allonge', 'gauche', null, 'Mwinda ezali te?'),
    ], ['lit', 'moustiquaire'],
    "Six heures du matin à Kintambo. Le courant a sauté pendant la nuit ; Maman Josée entre dans la chambre une petite lampe à la main."),
    situations: [
      Q("Ta petite sœur traîne et vous allez rater le taxi-bus.",
        ['Noki noki!', 'Malembe malembe.', 'Zela ngai.'],
        "« Noki noki » : vite, dépêche-toi. « Malembe malembe », tout doucement, l'inviterait à ralentir encore."),
      Q("Ta grand-mère rentre du marché avec une bassine trop lourde. Tu veux l'aider.",
        ['Nasalisa yo, koko?', 'Salisa ngai, koko!', 'Zela ngai, koko!'],
        "« Nasalisa yo ? » : je t'aide ? « Salisa ngai », c'est demander de l'aide pour toi."),
      Q("Le soir, la lumière s'éteint d'un coup dans toute la rue.",
        ['Mwinda ezali te!', 'Mai ezali te!', 'Lipa ezali te!'],
        "Mwinda : la lumière, le courant. Beaucoup de Kinois crient aussi « courant ekei ! »."),
      Q("Ton grand frère part au travail. Tu voudrais qu'il ne rentre pas trop tard.",
        ['Zonga noki!', 'Lamuka noki!', 'Bima noki!'],
        "« Zonga noki » : reviens vite. Il est déjà réveillé, et il sort de toute façon."),
    ],
  },
};
