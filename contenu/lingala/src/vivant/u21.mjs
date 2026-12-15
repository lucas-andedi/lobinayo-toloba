// Unité 21, version vivante : Divine et sa famille, à Lingwala et Barumbu (Kinshasa).
// La dot chez les parents de Nancy, la fête du soir et l'anniversaire de Divine, les vœux devant l'église, puis le diplôme de Junior.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u21-l1': {
    scene: Sc('parcelle', 'midi', 'fleuve', [
      Pe('Papa Ngoy', 'aine', 'm', 'boubou', 'ebene', 'gris', 'salue', 'droite', null, 'Boyei malamu! Bofanda.'),
      Pe('Papa Mbala', 'adulte', 'm', 'costume', 'cacao', 'courts', 'serre-main', 'gauche', null, 'Tomemi biloko ya libala.'),
      Pe('Divine', 'ado', 'f', 'robe', 'brun', 'tresses', 'porte', 'gauche', 'argent', null),
    ], ['chevre', 'velo', 'chaise'],
    "Samedi, une heure de l'après-midi, à Barumbu. Dans la parcelle des parents de Nancy, les chaises sont alignées sous une bâche. La famille de Trésor arrive en cortège : deux chèvres, un vélo, des pagnes, une enveloppe que Divine serre contre elle.",
    [
      R('Papa Ngoy', 'Boyei malamu! Bofanda.', 'Soyez les bienvenus ! Asseyez-vous.'),
      R('Papa Mbala', 'Matondi. Tomemi biloko ya libala.', 'Merci. Nous avons apporté la dot.'),
      R('Papa Ngoy', 'Toyambi bino na esengo.', 'Nous vous recevons avec joie.'),
    ]),
    situations: [
      Q("La famille du garçon entre dans la parcelle avec la dot. Ton père, qui reçoit, l'accueille.",
        ['Boyei malamu! Bofanda.', 'Bokende malamu!', 'Botikala malamu!'],
        "« Bokende malamu » se dit à ceux qui partent, « botikala malamu » à ceux qui restent quand toi tu pars."),
      Q("Ta tante te demande qui est Nancy pour ton grand frère Trésor.",
        ['Azali molongani na ye.', 'Azali leki na ye.', 'Azali mama na ye.'],
        "Molongani : l'époux ou l'épouse. Nancy n'est ni sa petite sœur ni sa mère !"),
      Q("Un vieil oncle arrivé en retard demande ce que la famille du garçon a fait avec la dot.",
        ['Bamemi biloko ya libala.', 'Bayibi biloko ya libala.', 'Bateki biloko ya libala.'],
        "La dot, on l'apporte (komema). Koyiba, c'est voler ; koteka, vendre : ce serait un scandale !"),
      Q("Les grands-parents commencent à se partager de petits fruits rouges et amers. Ton cousin de la ville demande ce que c'est.",
        ['Ezali makasu.', 'Ezali nguba.', 'Ezali manga.'],
        "Makasu : la noix de cola. Nguba, ce sont les arachides ; manga, les mangues."),
    ],
    plusLoin: [
      M('semeki', 'beau-frère, belle-sœur'),
      M('mbongo ya libala', "l'argent de la dot"),
      M('libala ya leta', 'le mariage civil, à la commune', { aVerifier: true }),
      M('libala ya ndako ya Nzambe', 'le mariage religieux'),
      M('bolongani', 'le mariage, la vie de couple'),
    ],
  },

  'u21-l2': {
    scene: Sc('parcelle', 'soir', 'fleuve', [
      Pe('Koko Lusamba', 'aine', 'f', 'pagne', 'cacao', 'gris', 'parle', 'droite', null, 'Tokumisi yo!'),
      Pe('Divine', 'ado', 'f', 'robe', 'brun', 'tresses', 'rit', 'gauche', null, 'Ee, koko!'),
      Pe('Trésor', 'adulte', 'm', 'costume', 'cacao', 'courts', 'debout', 'gauche', null, null),
    ], ['lampe', 'table', 'jus'],
    "Le même soir, la fête bat son plein dans la parcelle. Les jeunes du quartier frappent les tam-tams, les invités dansent. Entre deux morceaux, la grand-mère Koko Lusamba prend Divine par la main : aujourd'hui, c'est aussi son anniversaire.",
    [
      R('Koko Lusamba', 'Divine, lelo ezali mbotama na yo?', "Divine, c'est ton anniversaire aujourd'hui ?"),
      R('Divine', 'Ee, koko! Nakokisi mibu zomi na mitano.', "Oui, grand-mère ! J'ai quinze ans."),
      R('Koko Lusamba', 'Tokumisi yo! Likabo na yo oyo.', 'Félicitations ! Voici ton cadeau.'),
    ]),
    situations: [
      Q("C'est l'anniversaire de ta meilleure amie. Tu lui tends un petit paquet.",
        ['Likabo na yo oyo!', 'Mbongo na ngai oyo!', 'Bilei na yo oyo!'],
        "Likabo : le cadeau. Les deux autres parlent d'argent (et c'est le tien !) ou de nourriture."),
      Q("Ton cousin vient d'apprendre qu'il a réussi l'Exetat. Tu le félicites.",
        ['Nakumisi yo!', 'Limbisa ngai!', 'Kobanga te!'],
        "Kokumisa : féliciter. « Limbisa ngai » demande pardon, « kobanga te » rassure."),
      Q("Pendant la fête, ton oncle demande d'où vient ce bruit de musique dehors.",
        ['Bilenge bazali kobeta mbonda.', 'Bilenge bazali kolya makasu.', 'Bilenge bazali kotanga buku.'],
        "Kobeta mbonda : jouer du tam-tam. On ne lit pas en musique à une fête de mariage !"),
      Q("Tu racontes à ton ami ce que ton grand frère a reçu à la cérémonie de fin d'études.",
        ['Azwi dipolome na ye.', 'Abungisi dipolome na ye.', 'Ateki dipolome na ye.'],
        "Kozwa : recevoir. Kobungisa, c'est perdre ; koteka, vendre."),
    ],
    plusLoin: [
      M('bonana', "le jour de l'An"),
      M('batisimo', 'le baptême'),
      M('nzembo', 'le chant, le cantique'),
      M('lokumu', "l'honneur, la renommée"),
    ],
  },

  'u21-l3': {
    scene: Sc('eglise', 'matin', 'immeubles', [
      Pe('Koko Lusamba', 'aine', 'f', 'pagne', 'cacao', 'gris', 'parle', 'droite', null, 'Nzambe apambola bino!'),
      Pe('Trésor', 'adulte', 'm', 'costume', 'cacao', 'courts', 'serre-main', 'droite', null, null),
      Pe('Nancy', 'adulte', 'f', 'robe', 'noisette', 'chignon', 'rit', 'gauche', null, null),
      Pe('Divine', 'ado', 'f', 'robe', 'brun', 'tresses', 'salue', 'gauche', null, 'Bozala na esengo libela!'),
    ], ['fleur'],
    "Le samedi suivant, dix heures, sur les marches de l'église de Lingwala. Trésor et Nancy sortent mariés sous les applaudissements. Chacun s'approche pour leur dire un mot ; la grand-mère, la première, pose la main sur leurs têtes.",
    [
      R('Koko Lusamba', 'Nzambe apambola bino!', 'Que Dieu vous bénisse !'),
      R('Trésor', 'Matondi mingi, koko!', 'Merci beaucoup, grand-mère !'),
      R('Divine', 'Bozala na esengo libela!', 'Soyez heureux pour toujours !'),
      R('Papa Mbala', 'Bobota bana ebele!', "Ayez beaucoup d'enfants !"),
    ]),
    situations: [
      Q("Ton instituteur part à la retraite après trente ans d'école. Tu lui souhaites une longue vie.",
        ['Ozala na bomoi molai!', 'Ozalaki na bomoi molai.', 'Okozala na bomoi mokuse.'],
        "Le souhait : le subjonctif, ozala. Les deux autres disent « tu avais une longue vie » et « tu auras une vie courte » !"),
      Q("La musique commence. Tu invites ton cousin à danser avec toi.",
        ['Tobina elongo!', 'Tobinaki elongo.', 'Tokobina lobi.'],
        "Pour inviter : to- + bina. Tobinaki raconte le passé, tokobina lobi remet à demain."),
      Q("Ta petite cousine tremble avant de réciter son poème devant tous les invités. Tu la rassures.",
        ['Obanga te!', 'Obangaki te?', 'Kende malamu!'],
        "Obanga te : n'aie pas peur. « Obangaki te ? » lui demanderait si elle n'a pas eu peur."),
      Q("Ta voisine vient d'avoir un bébé. Tu lui souhaites la bénédiction de Dieu.",
        ['Nzambe apambola yo!', 'Tika ngai!', 'Kende malamu!'],
        "Nzambe apambola yo : que Dieu te bénisse. « Tika ngai ! » veut dire « laisse-moi tranquille ! »."),
    ],
  },

  'u21-l4': {
    scene: Sc('cour-ecole', 'midi', 'immeubles', [
      Pe('Divine', 'ado', 'f', 'robe', 'brun', 'tresses', 'salue', 'droite', null, 'Nkembo! Nakumisi yo mingi.'),
      Pe('Junior', 'ado', 'm', 'costume', 'ebene', 'ras', 'porte', 'gauche', 'livre', 'Nazwi dipolome lelo.'),
    ], ['ecole'],
    "Samedi midi, dans la cour d'un lycée de Lingwala. La cérémonie de remise des diplômes vient de finir ; les familles prennent des photos devant le mât du drapeau. Junior sort en costume, son diplôme roulé à la main."),
    situations: [
      Q("Ta grande sœur sort de la salle avec le premier prix de sa classe. Tu cries ta joie.",
        ['Nkembo!', 'Mawa!', 'Limbisa ngai!'],
        "Nkembo ! : gloire à Dieu ! Mawa dit la tristesse, la pitié."),
      Q("Ton petit frère demande pourquoi une élève monte sur l'estrade sous les applaudissements.",
        ['Azwi mbano ya liboso.', 'Abungi na kelasi.', 'Azali kobela.'],
        "Mbano ya liboso : le premier prix. Les autres disent qu'elle s'est perdue ou qu'elle est malade."),
      Q("Ton ami veut savoir comment tu as fait pour réussir l'examen.",
        ['Nayekolaki butu na moi.', 'Nalalaki butu na moi.', 'Nabinaki butu na moi.'],
        "Koyekola : étudier. Dormir ou danser jour et nuit ne t'aurait pas fait réussir !"),
      Q("Tu offres un livre à ton cousin pour son diplôme.",
        ['Likabo na yo oyo.', 'Buku na ngai oyo.', 'Kaye na yo wana.'],
        "Likabo na yo oyo : voici ton cadeau. « Buku na ngai » dirait que le livre est à toi."),
    ],
  },
};
