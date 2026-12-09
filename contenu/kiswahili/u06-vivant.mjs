// Unité 6, version 2. Le feuilleton : la maison de Pascaline, à Kalemie, au
// bord du lac Tanganyika. Sa cousine Mwajuma visite la nouvelle maison ; les
// enfants, Tumaini et Amina, font (ou ne font pas) leurs tâches.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  nyumba: 'maison', kitanda: 'lit', kiti: 'chaise', meza: 'table', mlango: 'porte', sahani: 'assiette',
};

const pascaline = (pose, regard, bulle, tient = null) => P('Pascaline', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const mwajuma = (pose, regard, bulle, tient = null) => P('Mwajuma', 'adulte', 'f', 'robe', 'cacao', 'chignon', pose, regard, tient, bulle);
const tumaini = (pose, regard, bulle, tient = null) => P('Tumaini', 'enfant', 'm', 'tshirt', 'ebene', 'ras', pose, regard, tient, bulle);
const amina = (pose, regard, bulle, tient = null) => P('Amina', 'enfant', 'f', 'robe', 'brun', 'nattes', pose, regard, tient, bulle);

export default [
  // l1 : À la maison
  {
    scene: {
      decor: 'salon', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        mwajuma('parle', 'droite', 'Nyumba yako ni kubwa!'),
        pascaline('montre', 'gauche', 'Ndiyo, ina vyumba vitatu.'),
      ],
      objets: ['chaise', 'table', 'porte'],
      recit: "Kalemie, un dimanche à midi. Pascaline vient d'emménager avec sa famille ; elle fait visiter la maison à sa cousine Mwajuma, pièce par pièce.",
      echange: [
        E('Mwajuma', 'Nyumba yako ni kubwa!', 'Ta maison est grande !'),
        E('Pascaline', 'Ndiyo, ina vyumba vitatu.', 'Oui, elle a trois chambres.'),
        E('Mwajuma', 'Na jiko?', 'Et la cuisine ?'),
        E('Pascaline', 'Jiko ni dogo.', 'La cuisine est petite.'),
      ],
    },
    situations: [
      S("Tu visites la nouvelle maison de ta tante. Elle est très grande.", ['Nyumba yako ni kubwa!', 'Nyumba yetu ni kubwa!', 'Kitanda changu ni kidogo.'], "C'est sa maison à elle : nyumba yako, ta maison."),
      S("Un camarade te demande combien de chambres il y a chez toi. Il y en a trois.", ['Nyumba yetu ina vyumba vitatu.', 'Nyumba yetu ina viti vitatu.', 'Chumba changu kina kitanda.'], "Les chambres, c'est « vyumba » ; « viti », ce sont des chaises."),
      S("Ta cousine dort chez toi et trouve ton lit étroit. Tu t'excuses : il est petit.", ['Kitanda changu ni kidogo.', 'Nyumba yako ni kubwa.', 'Jiko letu ni dogo.'], "Le lit, « kitanda », est de la classe ki- : kitanda changu, kidogo."),
    ],
    phrases: [
      p('Nyumba ina milango miwili.', 'La maison a deux portes.'),
      p('Kiti changu ni kidogo.', 'Ma chaise est petite.'),
      p('Meza yetu ni kubwa.', 'Notre table est grande.'),
      p('Nyumba yetu ina choo.', 'Notre maison a des toilettes.'),
    ],
    plusLoin: [
      L('dirisha', 'fenêtre'),
      L('ukuta', 'mur'),
      L('paa', 'toit'),
      L('sebule', 'salon'),
      L('taa', 'lampe'),
      L('ufunguo', 'clé'),
      L('kabati', 'armoire'),
    ],
  },
  // l2 : Ma journée
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        pascaline('parle', 'droite', 'Tumaini, unafanya nini?'),
        tumaini('porte', 'gauche', 'Ninafagia, mama.', 'balai'),
      ],
      objets: ['seau', 'bidon'],
      recit: "Six heures, le soleil se lève sur le lac. Pascaline sort de la maison ; dans la cour, on entend déjà le balai de Tumaini. Amina, elle, se lave derrière la maison.",
      echange: [
        E('Pascaline', 'Tumaini, unafanya nini?', 'Tumaini, tu fais quoi ?'),
        E('Tumaini', 'Ninafagia, mama.', 'Je balaie, maman.'),
        E('Pascaline', 'Na Amina?', 'Et Amina ?'),
        E('Tumaini', 'Anaoga.', 'Elle se lave.'),
      ],
    },
    situations: [
      S("Ta mère te voit avec un balai et te demande ce que tu fais.", ['Ninafagia, mama.', 'Ninaoga, mama.', 'Ninalala, mama.'], "Avec un balai, tu balaies : « ninafagia ». « Ninaoga », c'est je me lave."),
      S("Tu veux savoir ce que ton ami fait l'après-midi.", ['Unafanya nini mchana?', 'Unafanya nini usiku?', 'Ninaamka asubuhi.'], "L'après-midi, c'est « mchana » ; « usiku », c'est la nuit."),
      S("Il est neuf heures du soir et ton petit frère joue encore. Tu lui rappelles que les enfants dorment la nuit.", ['Watoto wanalala usiku.', 'Watoto wanaamka asubuhi.', 'Ninaoga kila asubuhi.'], "« Wanalala usiku » : ils dorment la nuit."),
      S("Le médecin te demande si tu te laves chaque matin. C'est le cas.", ['Ninaoga kila asubuhi.', 'Ninafagia kila asubuhi.', 'Ninalala kila asubuhi.'], "Se laver soi-même, c'est « kuoga » : ninaoga, je me lave."),
    ],
    phrases: [
      p('Ninalala usiku.', 'Je dors la nuit.'),
      p('Mama anaamka asubuhi sana.', 'Maman se lève très tôt.'),
      p('Unafagia kila siku?', 'Tu balaies tous les jours ?'),
      p('Watoto wanaoga jioni.', 'Les enfants se lavent le soir.'),
    ],
    plusLoin: [
      L('alfajiri', 'aube, petit matin'),
      L('saa', 'heure ; montre'),
      L('kuvaa', "s'habiller ; mettre (un vêtement)"),
      L('kupumzika', 'se reposer'),
      L('kusafisha', 'nettoyer'),
      L('kupiga pasi', 'repasser'),
    ],
  },
  // l3 : Je ne fais pas
  {
    scene: {
      decor: 'cuisine-cour', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        pascaline('montre', 'droite', 'Ninyi hamfanyi kitu!'),
        tumaini('allonge', 'gauche', 'Hapana, mama. Ninalala.'),
        amina('assis', 'gauche', null),
      ],
      objets: ['assiette', 'marmite', 'bassine'],
      recit: "Midi passé. Les assiettes du repas s'empilent dans la bassine, à côté du brasero. Tumaini s'est allongé sur une natte, Amina regarde ailleurs.",
      echange: [
        E('Pascaline', 'Tumaini, unaosha sahani?', 'Tumaini, tu laves la vaisselle ?'),
        E('Tumaini', 'Hapana, mama. Ninalala.', 'Non, maman. Je dors.'),
        E('Pascaline', 'Ninyi hamfanyi kitu!', 'Vous ne faites rien !'),
      ],
    },
    situations: [
      S("Une vendeuse te propose sa marchandise, mais tu ne veux rien.", ['Sitaki kitu, asante.', 'Ninataka kitu, asante.', 'Sina njaa, asante.'], "« Sitaki kitu » : je ne veux rien. Avec un verbe au négatif, « kitu » veut dire « rien »."),
      S("Tu rapportes à ta mère que ton frère ne lave pas son linge.", ['Kaka hafui nguo zake.', 'Kaka anafua nguo zake.', 'Sifui nguo zangu.'], "Pour « il », le négatif commence par ha- : ha-fu-i. « Sifui », c'est toi qui ne laves pas."),
      S("Ta tante demande si tu dors l'après-midi. Ce n'est pas ton habitude.", ['Hapana, silali mchana.', 'Ndiyo, ninalala mchana.', 'Hatulali usiku.'], "Silali : je ne dors pas. Si- au début, -i à la fin, et le -na- disparaît."),
      S("Tu remarques que les enfants n'ont pas fait la vaisselle.", ['Watoto hawaoshi sahani.', 'Watoto wanaosha sahani.', 'Sioshi sahani.'], "Pour « ils », le négatif est hawa- : hawaoshi, ils ne lavent pas."),
    ],
    phrases: [
      p('Sifui nguo usiku.', 'Je ne lave pas le linge la nuit.'),
      p('Hatuna kitu.', "Nous n'avons rien."),
    ],
  },
  // l4 : Le soir, à Kalemie (dialogue)
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        mwajuma('salue', 'droite', 'Pole, dada! Unafanya nini?'),
        pascaline('debout', 'gauche', 'Asante sana, dada yangu!', 'bassine'),
      ],
      objets: ['assiette', 'seau', 'pagne'],
      recit: "Fin d'après-midi. Mwajuma repasse chez sa cousine. Pascaline, penchée sur sa bassine, frotte les assiettes ; le linge attend à côté.",
    },
    situations: [
      S("Ta cousine lave une montagne de linge. Tu arrives et tu l'encourages.", ['Pole, dada!', 'Karibu, dada!', 'Kwaheri, dada!'], "Devant quelqu'un qui travaille dur, on dit « pole » : courage."),
      S("Après une journée au champ, ta mère te demande comment tu vas. Tu es épuisé.", ['Nimechoka sana.', 'Nimeshiba sana.', 'Umechoka?'], "« Nimechoka » : je suis fatigué. « Nimeshiba », c'est j'ai assez mangé."),
      S("Ta voisine porte deux seaux d'eau. Tu proposes de l'aider.", ['Ninakusaidia!', 'Watoto hawasaidii!', 'Nimechoka.'], "« Ninakusaidia » : je t'aide. Le -ku- au milieu veut dire « toi »."),
    ],
  },
];
