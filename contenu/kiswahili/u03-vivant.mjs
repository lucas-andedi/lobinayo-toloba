// Unité 3, version 2. Le feuilleton : la famille de Zawadi, à Kisangani.
// Un collègue du père passe à la maison, la grand-mère et l'oncle arrivent
// de l'autre rive du fleuve, et à l'école Zawadi montre ses photos à Baraka.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  mtoto: 'enfant', babu: 'grand-pere', bibi: 'grand-mere', msichana: 'fille', mvulana: 'garcon',
};

const zawadi = (pose, regard, bulle, tenue = 'robe', tient = null) => P('Zawadi', 'ado', 'f', tenue, 'brun', 'tresses', pose, regard, tient, bulle);
const kasongo = (pose, regard, bulle, tient = null) => P('Baba Kasongo', 'adulte', 'm', 'chemise', 'ebene', 'courts', pose, regard, tient, bulle);
const bibi = (pose, regard, bulle, tient = null) => P('Bibi', 'aine', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);
const ramazani = (pose, regard, bulle, tient = null) => P('Mjomba Ramazani', 'adulte', 'm', 'boubou', 'cacao', 'ras', pose, regard, tient, bulle);

export default [
  // l1 : Voici ma famille
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'fleuve',
      personnages: [
        P('Baba Tambwe', 'adulte', 'm', 'costume', 'brun', 'ras', 'salue', 'droite', null, 'Jambo, mama!'),
        kasongo('montre', 'droite', 'Karibu! Huyu ni mke wangu.'),
        P('Mama Asha', 'adulte', 'f', 'pagne', 'noisette', 'foulard', 'salue', 'gauche', null, null),
        zawadi('debout', 'gauche', null),
      ],
      objets: ['television', 'chaise'],
      recit: "Dimanche soir à Kisangani. Baba Tambwe, un collègue de Baba Kasongo, passe à la maison ; Baba Kasongo lui présente sa femme, Mama Asha, puis sa fille Zawadi.",
      echange: [
        E('Baba Kasongo', 'Karibu! Huyu ni mke wangu.', 'Bienvenue ! Voici ma femme.'),
        E('Baba Tambwe', 'Jambo, mama!', 'Bonjour, madame !'),
        E('Baba Kasongo', 'Na huyu ni mtoto wangu, Zawadi.', "Et voici mon enfant, Zawadi."),
        E('Baba Tambwe', 'Jambo, Zawadi!', 'Bonjour, Zawadi !'),
      ],
    },
    situations: [
      S("Un ami de ton père arrive à la maison. Tu lui présentes ta mère.", ['Huyu ni mama yangu.', 'Huyu ni mke wangu.', 'Mama yako anaitwa nani?'], "Pour toi, c'est « mama yangu », ma mère. « Mke wangu », ma femme, c'est ton père qui le dit."),
      S("Une dame te montre son bébé. Tu veux savoir comment il s'appelle.", ['Mtoto wako anaitwa nani?', 'Mtoto wangu anaitwa nani?', 'Huyu ni mtoto wangu.'], "C'est son enfant à elle : mtoto wako, ton enfant."),
      S("Tu présentes ton grand frère à ton professeur.", ['Huyu ni kaka yangu.', 'Huyu ni kaka yako.', 'Kaka yako anaitwa nani?'], "« Huyu ni kaka yangu » : voici mon grand frère. « Kaka yako » voudrait dire le frère du professeur."),
      S("Ta tante revient de voyage avec son mari, que tu ne connais pas. Tu veux savoir d'où il vient.", ['Mume wako anatoka wapi?', 'Mke wako anatoka wapi?', 'Familia yako inakaa wapi?'], "Le mari, c'est « mume » ; « mke », c'est l'épouse."),
    ],
    phrases: [
      p('Huyu ni mtoto wangu.', 'Voici mon enfant.', { vfr: ["C'est mon enfant."] }),
      p('Mke wako anaitwa nani?', "Comment s'appelle ta femme ?"),
      p('Huyu ni mume wangu.', 'Voici mon mari.', { vfr: ["C'est mon mari."] }),
      p('Familia yangu inakaa Kisangani.', 'Ma famille habite à Kisangani.'),
    ],
    plusLoin: [
      L('binti', 'fille ; jeune fille'),
      L('pacha', 'jumeau, jumelle'),
      L('kifungua mimba', 'premier-né'),
      L('kitinda mimba', 'dernier-né'),
      L('ndoa', 'mariage'),
      L('harusi', 'noces, fête de mariage'),
    ],
  },
  // l2 : Grands-parents, oncles et tantes
  {
    scene: {
      decor: 'fleuve', moment: 'midi', paysage: 'fleuve',
      personnages: [
        zawadi('salue', 'droite', 'Jambo, bibi! Karibu!'),
        bibi('serre-main', 'gauche', 'Jambo, mjukuu wangu!'),
        ramazani('porte', 'gauche', null, 'bassine'),
      ],
      objets: ['pirogue'],
      recit: "Samedi midi, au bord du fleuve Congo. Une pirogue arrive de la rive gauche : Bibi, la grand-mère de Zawadi, en descend avec Mjomba Ramazani, le frère de sa mère, qui porte les bagages.",
      echange: [
        E('Bibi', 'Jambo, mjukuu wangu!', 'Bonjour, ma petite-fille !'),
        E('Zawadi', 'Jambo, bibi! Karibu!', 'Bonjour, grand-mère ! Bienvenue !'),
        E('Mjomba Ramazani', 'Habari, Zawadi? Mama yako hajambo?', 'Ça va, Zawadi ? Ta maman va bien ?'),
        E('Zawadi', 'Hajambo, mjomba.', 'Elle va bien, tonton.'),
      ],
    },
    situations: [
      S("Tu présentes à ton ami le frère de ta mère.", ['Huyu ni mjomba wangu.', 'Huyu ni shangazi yangu.', 'Huyu ni babu yangu.'], "Le frère de ta mère, c'est « mjomba ». « Shangazi » est la sœur de ton père, « babu » le grand-père."),
      S("Tu présentes à ta professeure la sœur de ton père.", ['Huyu ni shangazi yangu.', 'Huyu ni mjomba wangu.', 'Huyu ni bibi yangu.'], "La sœur du père, c'est « shangazi ». Et attention : au Congo, « bibi yangu » se comprend d'abord « ma femme »."),
      S("Tu montres un garçon à ton ami et tu dis que c'est le frère de Zawadi.", ['Mvulana huyu ni ndugu yake.', 'Msichana huyu ni ndugu yake.', 'Mvulana huyu ni ndugu yangu.'], "Un garçon, c'est « mvulana » ; le frère de Zawadi, c'est « ndugu yake », son frère."),
      S("Tu es la grand-mère. Tu présentes ta petite-fille à une voisine.", ['Huyu ni mjukuu wangu.', 'Huyu ni mjomba wangu.', 'Huyu ni dada yangu.'], "Pour une grand-mère, l'enfant de son enfant est « mjukuu »."),
    ],
    phrases: [
      p('Babu na bibi wanakaa Kindu.', 'Grand-père et grand-mère habitent à Kindu.'),
      p('Mjukuu wake anaitwa Esther.', "Sa petite-fille s'appelle Esther."),
      p('Mvulana huyu anatoka wapi?', "D'où vient ce garçon ?"),
    ],
    plusLoin: [
      L('binamu', 'cousin, cousine'),
      L('mpwa', 'neveu, nièce'),
      L('shemeji', 'beau-frère, belle-sœur'),
      L('mkwe', 'beau-parent ; gendre, belle-fille'),
      L('kitukuu', 'arrière-petit-enfant'),
      L('baba mdogo', 'oncle, petit frère du père'),
    ],
  },
  // l3 : Mon, ton, son, notre…
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'fleuve',
      personnages: [
        P('Baraka', 'ado', 'm', 'tshirt', 'miel', 'afro', 'montre', 'droite', null, 'Huyu ni nani?'),
        zawadi('parle', 'gauche', 'Ni bibi yetu.'),
        P('Esther', 'enfant', 'f', 'robe', 'brun', 'nattes', 'debout', 'gauche', null, null),
        bibi('assis', 'gauche', 'Jambo, mwanangu.'),
      ],
      objets: ['chaise', 'mbabula'],
      recit: "Le soir, Baraka, le voisin de classe de Zawadi, passe la tête par le portail. Bibi est assise dans la cour avec Zawadi et sa petite sœur Esther.",
      echange: [
        E('Baraka', 'Huyu ni nani?', 'Qui est-ce ?'),
        E('Zawadi', 'Ni bibi yetu.', "C'est notre grand-mère."),
        E('Baraka', 'Jambo, bibi!', 'Bonjour, grand-mère !'),
        E('Bibi', 'Jambo, mwanangu.', 'Bonjour, mon enfant.'),
      ],
    },
    situations: [
      S("Le directeur demande à toi et à ton frère où habitent vos parents. Ils habitent à Bukavu.", ['Wazazi wetu wanakaa Bukavu.', 'Wazazi wenu wanakaa Bukavu.', 'Wazazi wao wanakaa Bukavu.'], "Ce sont vos parents à toi et à ton frère : wazazi wetu, nos parents."),
      S("Tu t'adresses à deux sœurs et tu leur demandes d'où vient leur famille.", ['Familia yenu inatoka wapi?', 'Familia yao inatoka wapi?', 'Familia yetu inatoka wapi?'], "Tu leur parles en face : familia yenu, votre famille. « Yao » parlerait d'elles à quelqu'un d'autre."),
      S("Tu parles à ta mère des enfants des voisins : ils parlent swahili.", ['Watoto wao wanasema Kiswahili.', 'Watoto wenu wanasema Kiswahili.', 'Watoto wetu wanasema Kiswahili.'], "Les enfants des voisins, ce sont « leurs » enfants : watoto wao."),
    ],
    phrases: [
      p('Mama yao anatoka Uvira.', "Leur mère vient d'Uvira."),
      p('Huyu ni mtoto wetu.', 'Voici notre enfant.', { vfr: ["C'est notre enfant."] }),
      p('Wazazi wenu wanakaa wapi?', 'Où habitent vos parents ?'),
    ],
  },
  // l4 : La photo de famille (dialogue)
  {
    scene: {
      decor: 'cour-ecole', moment: 'midi', paysage: 'fleuve',
      personnages: [
        P('Baraka', 'ado', 'm', 'uniforme', 'miel', 'afro', 'ecoute', 'droite', null, 'Huyu ni nani, Zawadi?'),
        zawadi('montre', 'gauche', 'Huyu ni baba yangu.', 'uniforme', 'telephone'),
      ],
      objets: ['ecole'],
      recit: "Lundi, à la récréation. Zawadi sort son téléphone et fait défiler les photos de la famille ; Baraka se penche pour regarder.",
    },
    situations: [
      S("Tu montres à un ami la photo de ton grand frère.", ['Huyu ni kaka yangu mkubwa.', 'Huyu ni dada yangu mdogo.', 'Familia yako ni kubwa!'], "Grand frère : kaka mkubwa. « Dada mdogo », c'est la petite sœur."),
      S("Ton ami a sept frères et sœurs. Tu t'étonnes.", ['Familia yako ni kubwa!', 'Familia yangu ni kubwa!', 'Huyu ni nani?'], "C'est sa famille à lui qui est grande : familia yako."),
      S("Sur une photo, ton amie te montre une femme. Tu crois que c'est sa mère et tu le lui demandes.", ['Ni mama yako?', 'Ni mama yangu.', 'Hapana, huyu ni shangazi yangu.'], "Tu poses la question : « Ni mama yako ? », c'est ta mère ?"),
    ],
  },
];
