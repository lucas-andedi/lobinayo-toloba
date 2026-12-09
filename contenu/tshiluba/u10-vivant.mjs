// Unité 10, version 2. Le feuilleton : Ngalula, à Kananga. En classe avec
// Mamu Kabedi, au champ avec son père le samedi, à la récréation avec son amie
// Mbelu, puis le dimanche, quand l'oncle Mutombo lui demande ce qu'elle veut
// faire plus tard.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { mukanda: 'livre', kaye: 'cahier', cibasa: 'tableau-noir', cilongelu: 'ecole' };

const ngalula = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Ngalula', 'ado', 'f', tenue, 'cannelle', 'tresses', pose, regard, tient, bulle);
const mbelu = (pose, regard, bulle = null, tenue = 'uniforme', tient = null) => Pe('Mbelu', 'ado', 'f', tenue, 'ebene', 'nattes', pose, regard, tient, bulle);

export default [
  // l1 : À l'école
  {
    scene: {
      decor: 'salle-de-classe', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        Pe('Mamu Kabedi', 'adulte', 'f', 'robe', 'brun', 'chignon', 'parle', 'droite', 'craie', 'Ngalula, udi ufunda cinyi ?'),
        ngalula('ecrit', 'gauche', 'Ndi mfunda mu kaye, mamu.')
      ],
      objets: ['tableau-noir', 'cahier', 'livre'],
      recit: "Mardi, neuf heures, dans une salle de classe de Kananga. Mamu Kabedi, l'enseignante, écrit une phrase en ciluba au tableau ; au premier banc, Ngalula recopie avec soin.",
      echange: [
        E('Mamu Kabedi', 'Ngalula, udi ufunda cinyi ?', "Ngalula, qu'est-ce que tu écris ?"),
        E('Ngalula', 'Ndi mfunda mu kaye, mamu.', "J'écris dans le cahier, maman."),
        E('Mamu Kabedi', 'Bimpe be !', 'Très bien !')
      ]
    },
    situations: [
      S("Ta mère te voit partir le matin avec ton cartable. Elle demande où tu vas.", ['Ndi nya ku kalasa.', 'Ndi nya ku cisalu.', 'Ndi mfunda mu kaye.'], 0, "ku kalasa, à l'école. Avec ton cartable, tu ne vas pas au marché !"),
      S("Le maître te demande ce que tu fais, penché sur ta table. Tu écris dans ton cahier.", ['Ndi mfunda mu kaye.', 'Balongi badi babala mikanda.', 'Ndi nya ku kalasa.'], 0, "ndi mfunda, j'écris, mu kaye, dans le cahier. La deuxième phrase parle des autres élèves."),
      S("Un visiteur entre dans la classe et demande ce que fait l'enseignante. Elle écrit au tableau.", ['Mulongeshi udi ufunda ku cibasa.', 'Ndi mfunda mu kaye.', 'Balongi badi babala mikanda.'], 0, "udi ufunda, elle écrit, ku cibasa, au tableau. « Ndi mfunda » parlerait de toi.", true),
      S("Ton oncle te demande ce que tu veux dans les années qui viennent. Tu veux d'abord terminer l'école.", ['Ndi musue kujikija cilongelu.', 'Ndi nya ku kalasa.', 'Mulongeshi udi ulongesha Ciluba.'], 0, "ndi musue, je veux, puis l'infinitif : kujikija, finir. Cilongelu, l'école.", true)
    ],
    phrases: [
      P('Udi ufunda mu kaye anyi ?', 'Tu écris dans le cahier ?', { vf: ['Est-ce que tu écris dans le cahier ?'] }),
      P('Mulongeshi wetu udi ulongesha Mfualanse.', 'Notre enseignant enseigne le français.', { vf: ['Notre enseignante enseigne le français.'] }),
      P('Balongi badi ku kalasa.', 'Les élèves sont en classe.', { vf: ["Les élèves sont à l'école."] })
    ],
    plusLoin: [
      M('tulasa', 'les classes (pluriel de kalasa)'),
      M('bilongelu', 'les écoles (pluriel de cilongelu)'),
      M('mikanda', 'les livres (pluriel de mukanda)'),
      M('kushintulula', 'traduire'),
      M('kulongolola', 'préparer, mettre en ordre', true)
    ]
  },
  // l2 : Les métiers
  {
    scene: {
      decor: 'champ', moment: 'matin', paysage: 'savane',
      personnages: [
        Pe('Tatu Mulumba', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'debout', 'droite'),
        ngalula('parle', 'droite', 'Ndi ngambuluisha tatu.', 'pagne'),
        mbelu('porte', 'gauche', 'Ngalula, udi wenza cinyi ?', 'robe', 'bassine')
      ],
      objets: ['manioc', 'mais', 'arbre'],
      recit: "Samedi, six heures et demie, dans le champ de la famille, à la sortie de Kananga. Tatu Mulumba retourne la terre entre les pieds de manioc et Ngalula le suit. Son amie Mbelu passe sur le sentier, une bassine sur la tête.",
      echange: [
        E('Mbelu', 'Ngalula, udi wenza cinyi ?', "Ngalula, qu'est-ce que tu fais ?"),
        E('Ngalula', 'Ndi ngambuluisha tatu.', "J'aide papa."),
        E('Mbelu', 'Bimpe be !', "C'est bien !")
      ]
    },
    situations: [
      S("Au mariage de ton cousin, tu fais la connaissance d'un monsieur. Tu lui demandes quel travail il fait.", ['Udi wenza mudimu kayi ?', 'Ndi ngambuluisha tatu.', 'Udi upeta makuta anyi ?'], 0, "mudimu kayi ?, quel travail ? Lui demander s'il gagne de l'argent, ce serait bien indiscret pour une première rencontre !"),
      S("Un camarade demande ce que fait ta mère. Elle est commerçante.", ['Mamu udi ngenda mushinga.', 'Mamu udi mulongeshi.', 'Tatu udi udima budimi.'], 0, "ngenda mushinga, « celui qui marche avec le prix », le commerçant. Mulongeshi, c'est l'enseignant."),
      S("Un voisin te voit partir de bonne heure et demande où tu vas. Tu aides ton père au champ.", ['Ndi ngambuluisha tatu mu budimi.', 'Ndi nya ku kalasa.', 'Bangenda mushinga badi ku cisalu.'], 0, "ndi ngambuluisha, j'aide, et mu budimi, au champ."),
      S("Ton cousin de Kinshasa s'étonne de voir des hommes creuser la terre près de Mbuji-Mayi. Tu lui expliques ce qu'ils cherchent.", ['Badi bakeba lusoka.', 'Badi bakeba lupitadi.', 'Tatu udi udima budimi.'], 0, "lusoka, le diamant. Ils ne cherchent pas l'hôpital, ils fouillent la terre !", true)
    ],
    phrases: [
      P('Ndi ngambuluisha mamu.', "J'aide maman."),
      P('Udi wenza mudimu anyi ?', 'Tu travailles ?', { vf: ['Est-ce que tu travailles ?'] }),
      P('Tatu udi wenza mudimu mu budimi.', 'Papa travaille au champ.')
    ],
    plusLoin: [
      M('mudimi', 'cultivateur (pluriel : badimi)', true),
      M('madimi', 'les champs (pluriel de budimi)'),
      M('lukasu', 'houe', true),
      M('kuloba', 'pêcher'),
      M('mubanji', 'une personne riche'),
      M('bubanji', 'la richesse')
    ]
  },
  // l3 : Grand, petit, bon : les adjectifs
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        mbelu('assis', 'droite', 'Mulongeshi wetu udi muimpe.'),
        ngalula('rit', 'gauche', 'Eyo ! Kalasa kadi kanene.')
      ],
      objets: ['ecole', 'cartable'],
      recit: "C'est la récréation. Ngalula et Mbelu se sont assises à l'ombre du bâtiment. Elles parlent de leur nouvelle année : une classe neuve, une nouvelle enseignante.",
      echange: [
        E('Mbelu', 'Mulongeshi wetu udi muimpe.', 'Notre enseignante est gentille.'),
        E('Ngalula', 'Eyo ! Kalasa kadi kanene.', 'Oui ! Et la classe est grande.')
      ]
    },
    situations: [
      S("Ta grand-mère demande comment est ton nouvel enseignant. Il est gentil.", ['Mulongeshi wetu udi muimpe.', 'Mulongeshi wetu udi mubi.', 'Mikanda idi mimpe.'], 0, "muimpe, bon, gentil. Mubi, c'est mauvais, méchant : pas de quoi rassurer ta grand-mère !"),
      S("Tu décris à ton cousin le marché de Kananga. Il est grand.", ['Cisalu cidi cinene.', 'Cisalu cidi cikese.', 'Kalasa kadi kanene.'], 0, "cisalu est en ci- : cidi cinene. Cikese, ce serait petit."),
      S("Ta tante cherche ton petit cousin de trois ans. Il est dans la maison.", ['Muana mukese udi mu nzubu.', 'Muana mukese udi panshi.', 'Bana bakese badi mu kalasa.'], 0, "muana mukese, le petit enfant, mu nzubu, dans la maison. La dernière phrase parle de plusieurs enfants, en classe."),
      S("Le libraire du marché te montre des livres d'occasion. Tu les trouves bons.", ['Mikanda idi mimpe.', 'Mukanda udi mubi.', 'Disama dibi.'], 0, "mikanda, les livres, en mi- : idi mimpe. « Disama dibi », une mauvaise maladie, n'a rien à faire chez le libraire.")
    ],
    phrases: [
      P('Nzubu wetu udi munene.', 'Notre maison est grande.'),
      P('Bana bakese badi mu kalasa.', 'Les petits enfants sont en classe.')
    ]
  },
  // l4 : Plus tard, je serai…
  {
    scene: {
      decor: 'salon', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        Pe('Manseba Mutombo', 'adulte', 'm', 'costume', 'ebene', 'courts', 'assis', 'droite', null, 'Mudimu wonso udi muimpe.'),
        ngalula('parle', 'gauche', 'Ndi musue kuikala munganga.', 'robe')
      ],
      objets: ['chaise', 'table', 'verre'],
      recit: "Dimanche après-midi, à Kananga. Manseba Mutombo, l'oncle maternel de Ngalula, passe à la maison. Il s'installe au salon et interroge sa nièce sur ses études."
    },
    situations: [
      S("Ton oncle demande quel métier tu veux faire. Tu veux devenir médecin.", ['Ndi musue kuikala munganga.', 'Ndi musue kuikala mulongeshi.', 'Kalala udi ngenda mushinga.'], 0, "munganga, le médecin. Mulongeshi, ce serait enseignant."),
      S("Ta mère vient d'apprendre que tu as eu de bonnes notes. Ta tante demande comment elle a réagi.", ['Udi ne disanka.', 'Udi usama.', 'Kena mumanye to.'], 0, "udi ne disanka, « elle est avec la joie », elle est contente."),
      S("Ton petit frère a honte parce que votre père vend au marché. Tu lui dis que tout travail est bon.", ['Mudimu wonso udi muimpe.', 'Mudimu wonso udi mubi.', 'Udi wenza mudimu kayi ?'], 0, "wonso, tout, et muimpe, bon : c'est la phrase de l'oncle Mutombo.", true),
      S("Ton oncle demande si tu travailles bien à l'école. C'est le cas.", ['Eyo, ndi ndonga bimpe be.', 'Ciena mumanye to.', 'Udi ulonga bimpe ku kalasa anyi ?'], 0, "ndi ndonga bimpe be, j'apprends très bien. La dernière phrase, c'est la question de ton oncle.")
    ]
  }
];
