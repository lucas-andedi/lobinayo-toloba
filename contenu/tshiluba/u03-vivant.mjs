// Unité 3, version 2. Le feuilleton : la famille de Tshibola, à Kananga. Son
// amie Ngalula fait la connaissance du petit frère ; la grande sœur Mbuyi
// arrive de Mwene-Ditu avec son mari Kalala et leur bébé ; Kalala demande des
// nouvelles de tout le monde ; et Tshibola montre la photo de famille à l'école.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { muana: 'enfant', kaku: 'grand-mere', 'muana-wa-balume': 'garcon', 'muana-wa-bakaji': 'fille' };

const tshibola = (pose, regard, bulle = null, tenue = 'robe', tient = null) => Pe('Tshibola', 'ado', 'f', tenue, 'noisette', 'nattes', pose, regard, tient, bulle);
const ngalula = (pose, regard, bulle = null, tenue = 'robe') => Pe('Ngalula', 'ado', 'f', tenue, 'cacao', 'tresses', pose, regard, null, bulle);
const kalala = (pose, regard, bulle = null) => Pe('Kalala', 'adulte', 'm', 'chemise', 'ebene', 'courts', pose, regard, null, bulle);

export default [
  // l1 : Papa, maman et les enfants
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        ngalula('parle', 'droite', 'Udi muakunyi anyi ?'),
        tshibola('montre', 'droite'),
        Pe('Tshimanga', 'enfant', 'm', 'tshirt', 'noisette', 'ras', 'parle', 'gauche', 'ballon', 'Eyo, Tshibola udi mukulu.')
      ],
      objets: ['chaise', 'poule'],
      recit: "Samedi, quatre heures de l'après-midi, à Kananga. Ngalula passe chez son amie Tshibola. Dans la cour, un petit garçon joue avec un ballon usé.",
      echange: [
        E('Tshibola', 'Ngalula, Tshimanga udi muanetu.', 'Ngalula, Tshimanga est mon frère.'),
        E('Ngalula', 'Udi muakunyi anyi ?', 'Tu es le cadet ?'),
        E('Tshimanga', 'Eyo, Tshibola udi mukulu.', "Oui, Tshibola est l'aînée.")
      ]
    },
    situations: [
      S("Une voisine te demande qui est la vieille dame assise devant ta maison. C'est ta grand-mère.", ['Yeye udi kaku.', 'Yeye udi muanetu.', 'Yeye udi muana.'], 0, "kaku, c'est la grand-mère (et aussi le grand-père). muanetu, ce serait ta sœur, et muana, une enfant."),
      S("Tu présentes ton grand frère Kalala à un camarade.", ['Kalala udi mukulu.', 'Kalala udi muakunyi.', 'Kalala udi kaku.'], 0, "Le grand frère, c'est l'aîné : mukulu. muakunyi, c'est le cadet, le plus petit."),
      S("À l'école, le directeur demande qui sont l'homme et la femme qui t'accompagnent. Ce sont ton père et ta mère.", ['Badi baledi.', 'Badi bana.', 'Badi bana betu.'], 0, "baledi, les parents. bana, ce sont des enfants, et bana betu, tes frères et sœurs."),
      S("Ton petit cousin te demande où est grand-père. Il est resté au village.", ['Kaku udi mu musoko.', 'Kaku udi mu cimenga.', 'Kaku udi muena Kananga.'], 0, "musoko, le village. cimenga, c'est la ville, et « udi muena Kananga » dirait seulement qu'il est originaire de Kananga.")
    ],
    phrases: [
      P('Meme ndi mukulu.', "Moi, je suis l'aîné.", { vf: ["Moi, je suis l'aînée."] }),
      P('Kaku udi muena Kananga.', 'Grand-mère est de Kananga.', { vf: ['Grand-père est de Kananga.'] })
    ],
    plusLoin: [
      M('muledi', 'un parent (singulier de baledi)'),
      M('bana betu', 'mes frères et sœurs, toute la fratrie'),
      M('nkambua', 'ancêtre, aïeul', true),
      M('muikulu', 'petit-enfant', true)
    ]
  },
  // l2 : Oncles, tantes et compagnie
  {
    scene: {
      decor: 'salon', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        tshibola('rit', 'droite', 'Moyo, yaya ! Moyo, Kalala !'),
        Pe('Mbuyi', 'adulte', 'f', 'pagne', 'noisette', 'foulard', 'porte', 'gauche', 'bebe', 'Tudi ne muana wa bakaji.'),
        kalala('debout', 'gauche')
      ],
      objets: ['table', 'chaise'],
      recit: "Dimanche midi. Mbuyi, la grande sœur de Tshibola, arrive de Mwene-Ditu avec son mari Kalala. Dans ses bras, il y a un bébé que Tshibola n'a encore jamais vu.",
      echange: [
        E('Tshibola', 'Moyo, yaya ! Moyo, Kalala !', 'Bonjour, grande sœur ! Bonjour, Kalala !'),
        E('Mbuyi', 'Tudi ne muana wa bakaji.', 'Nous avons une fille.'),
        E('Tshibola', 'Muana wa bakaji ! Bimpe be !', 'Une fille ! Que c’est bien !')
      ]
    },
    situations: [
      S("Un camarade demande qui est le monsieur qui te dépose à l'école. C'est le frère de ta mère.", ['Udi manseba.', 'Udi tatu mukulu.', 'Udi tatu mukaji.'], 0, "Le frère de ta mère, c'est manseba. Tatu mukulu est le grand frère de ton père, et tatu mukaji, la sœur de ton père."),
      S("On te demande si tu as une grande sœur. Tu en as une.", ['Eyo, ndi ne yaya.', 'Eyo, ndi yaya.', 'To, ndi ne muakunyi.'], 0, "ndi ne, « je suis avec », veut dire « j'ai ». Sans ne, « ndi yaya » dirait que tu es toi-même la grande sœur."),
      S("Une voisine demande à ta tante si son bébé est un garçon. C'est une fille.", ['To, muana wa bakaji.', 'Eyo, muana wa balume.', 'To, muana wa balume.'], 0, "Ce n'est pas un garçon : « To », et c'est « muana wa bakaji », l'enfant des femmes, une fille."),
      S("Ta tante, la sœur de ton père, vit à Mbuji-Mayi. Tu le dis à ton ami.", ['Tatu mukaji udi mu Mbujimayi.', 'Manseba udi mu Mbujimayi.', 'Tatu mukulu udi mu Mbujimayi.'], 0, "La sœur du père s'appelle tatu mukaji, « le père femme ». Les deux autres sont des oncles.", true)
    ],
    phrases: [
      P('Ndi ne manseba mu Kananga.', "J'ai un oncle à Kananga.", { vf: ["J'ai un oncle maternel à Kananga."] }),
      P('Yaya udi ne muana wa balume.', 'Ma grande sœur a un garçon.')
    ],
    plusLoin: [
      M('dibaka', 'le mariage'),
      M('muku', 'beau-père, belle-mère, belle-famille (pluriel : baku)', true),
      M('mukaji wende', 'sa femme (à lui)'),
      M('bana ba manseba', "les enfants de l'oncle maternel, les cousins")
    ]
  },
  // l3 : Mon, ton, son
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'terre-rouge',
      personnages: [
        kalala('assis', 'droite', 'Tatu webe udi penyi ?'),
        tshibola('parle', 'gauche', 'Tatu wanyi udi mu cimenga.')
      ],
      objets: ['television', 'verre'],
      recit: "Le soir, la maison est calme. Kalala, le mari de Mbuyi, boit un verre d'eau au salon et demande des nouvelles de la famille à Tshibola.",
      echange: [
        E('Kalala', 'Tatu webe udi penyi ?', 'Où est ton papa ?'),
        E('Tshibola', 'Tatu wanyi udi mu cimenga.', 'Mon papa est en ville.'),
        E('Kalala', 'Kadi kaku wenu ?', 'Et votre grand-mère ?'),
        E('Tshibola', 'Kaku wetu udi mu musoko.', 'Notre grand-mère est au village.')
      ]
    },
    situations: [
      S("Au marché, ton camarade a perdu de vue son petit frère. Tu lui demandes où il est.", ['Muakunyi webe udi penyi ?', 'Muakunyi wanyi udi penyi ?', 'Muakunyi wabu udi penyi ?'], 0, "C'est le petit frère de ton camarade : webe, ton. Wanyi parlerait de ton propre petit frère, wabu du leur."),
      S("Un visiteur demande qui est votre enseignante. Tu réponds au nom de toute la classe.", ['Mulongeshi wetu udi Mamu Kabedi.', 'Mulongeshi wabu udi Mamu Kabedi.', 'Mulongeshi wende udi Mamu Kabedi.'], 0, "Tu parles pour la classe entière, dont tu fais partie : wetu, notre. Wabu, ce serait « leur », et wende, « son »."),
      S("Tu parles de tes voisins : leur enfant est dans ta classe.", ['Muana wabu udi mulongi.', 'Muana wenu udi mulongi.', 'Muana wende udi mulongi.'], 0, "Les voisins sont plusieurs : wabu, leur. Wende, c'est quand le parent est une seule personne."),
      S("Tu rends visite à deux frères. Tu leur demandes où est leur maman.", ['Mamu wenu udi penyi ?', 'Mamu webe udi penyi ?', 'Mamu wanyi udi penyi ?'], 0, "Tu parles aux deux à la fois : wenu, votre. Webe ne s'adresse qu'à un seul.")
    ],
    phrases: [
      P('Tatu webe udi penyi ?', 'Où est ton papa ?', { vf: ['Ton papa est où ?'] }),
      P('Mamu wanyi udi mu cimenga.', 'Ma maman est en ville.', { vf: ['Ma mère est en ville.'] }),
      P('Muana wabu udi mulongi.', 'Leur enfant est élève.')
    ]
  },
  // l4 : La photo de famille
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        tshibola('montre', 'droite', 'Eu mmamu wanyi.', 'uniforme', 'telephone'),
        ngalula('ecoute', 'gauche', 'Eu nganyi ?', 'uniforme')
      ],
      objets: ['ecole'],
      recit: "Lundi, à la récréation, dans la cour d'une école de Kananga. Tshibola sort son téléphone et montre à Ngalula une photo de toute la famille, prise dimanche."
    },
    situations: [
      S("Une camarade te montre une photo et pointe du doigt un vieil homme. Tu veux savoir qui c'est.", ['Eu nganyi ?', 'Kadi eu ?', 'Bayende nganyi ?'], 0, "« Eu nganyi ? », qui est celui-ci ? « Kadi eu ? », et celui-ci ?, sert pour la personne suivante, quand on a déjà commencé."),
      S("On te montre la photo de ta propre mère et on te demande qui c'est.", ['Eu mmamu wanyi.', 'Eu mmamu webe.', 'Eu ntatu wanyi.'], 0, "C'est ta mère à toi : wanyi, ma. Webe, ce serait la mère de ton amie."),
      S("Ton cousin s'est marié l'an passé. Une voisine demande s'il est encore célibataire.", ['To, udi musela.', 'Eyo, udi musela.', 'Udi ne yaya.'], 0, "Elle demande s'il est célibataire : tu dis non, « To », puis qu'il est marié, udi musela."),
      S("Tu veux savoir si ta tante et son mari ont des enfants.", ['Badi ne bana anyi ?', 'Badi bana anyi ?', 'Udi ne yaya anyi ?'], 0, "badi ne, « ils sont avec », veut dire « ils ont ». Sans ne, « badi bana » demanderait s'ils sont eux-mêmes des enfants.")
    ]
  }
];
