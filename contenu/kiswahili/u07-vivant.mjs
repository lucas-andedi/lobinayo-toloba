// Unité 7, version 2. Le feuilleton : à Bukavu, Esther joue avec son petit
// frère Shukuru à nommer les parties du corps ; la nuit, il a de la fièvre ;
// le lendemain matin, elle l'emmène au centre de santé.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  kichwa: 'tete', jicho: 'oeil', sikio: 'oreille', pua: 'nez', mdomo: 'bouche', jino: 'dent', nywele: 'cheveux',
  mkono: 'main', mguu: 'pied', tumbo: 'ventre', mgongo: 'dos', daktari: 'medecin',
};

const esther = (pose, regard, bulle, tient = null) => P('Esther', 'ado', 'f', 'robe', 'brun', 'nattes', pose, regard, tient, bulle);
const shukuru = (pose, regard, bulle, tient = null) => P('Shukuru', 'enfant', 'm', 'tshirt', 'cacao', 'ras', pose, regard, tient, bulle);

export default [
  // l1 : La tête
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        esther('montre', 'droite', 'Shukuru, una macho mawili.'),
        shukuru('rit', 'gauche', 'Na masikio mawili!'),
      ],
      objets: ['seau', 'savon'],
      recit: "Un samedi matin à Bukavu. Esther vient de laver le visage de son petit frère Shukuru, cinq ans ; pour le faire tenir tranquille, elle lui fait compter ce qu'il a sur la figure.",
      echange: [
        E('Esther', 'Shukuru, una macho mawili.', 'Shukuru, tu as deux yeux.'),
        E('Shukuru', 'Na masikio mawili!', 'Et deux oreilles !'),
        E('Esther', 'Na pua moja.', 'Et un nez.'),
        E('Shukuru', 'Na mdomo mmoja!', 'Et une bouche !'),
      ],
    },
    situations: [
      S("Ta petite sœur te demande combien d'yeux on a.", ['Tuna macho mawili.', 'Tuna masikio mawili.', 'Kichwa kimoja.'], "Les yeux, ce sont « macho » (un œil : jicho). « Masikio », ce sont les oreilles."),
      S("Ta cousine sort de chez la tresseuse. Tu lui fais un compliment sur ses cheveux.", ['Nywele zako ni nzuri!', 'Meno yako ni mazuri!', 'Masikio yako ni makubwa.'], "Les cheveux, « nywele », s'accordent en z- et n- : nywele zako ni nzuri."),
      S("Ton petit frère te montre fièrement ses dents toutes blanches.", ['Meno yako ni mazuri!', 'Masikio yako ni makubwa!', 'Nywele zako ni nzuri!'], "Les dents : meno. L'adjectif prend ma- : mazuri."),
    ],
    phrases: [
      p('Pua yako ni ndogo.', 'Ton nez est petit.'),
      p('Nywele zake ni nzuri.', 'Ses cheveux sont beaux.', { vfr: ['Elle a de beaux cheveux.'] }),
      p('Mtoto ana meno mawili.', "L'enfant a deux dents.", { vfr: ['Le bébé a deux dents.'] }),
      p('Mdomo wako ni mdogo.', 'Ta bouche est petite.'),
    ],
    plusLoin: [
      L('shingo', 'cou'),
      L('kidevu', 'menton'),
      L('shavu', 'joue'),
      L('ulimi', 'langue (dans la bouche)'),
      L('nyusi', 'sourcils'),
    ],
  },
  // l2 : Le corps
  {
    scene: {
      decor: 'parcelle', moment: 'midi', paysage: 'collines-lac',
      personnages: [
        esther('parle', 'droite', 'Mkono una vidole vingapi?'),
        shukuru('montre', 'gauche', 'Vidole vitano!'),
      ],
      objets: ['bassine', 'assiette'],
      recit: "Avant le repas de midi, Esther fait laver les mains à Shukuru dans la bassine. Il lève les mains bien haut, les doigts écartés.",
      echange: [
        E('Esther', 'Mkono una vidole vingapi?', 'Une main a combien de doigts ?'),
        E('Shukuru', 'Vidole vitano!', 'Cinq doigts !'),
        E('Esther', 'Na mikono miwili?', 'Et deux mains ?'),
        E('Shukuru', 'Vidole kumi!', 'Dix doigts !'),
      ],
    },
    situations: [
      S("Le maître demande combien de doigts a une main.", ['Mkono una vidole vitano.', 'Mtoto ana mikono miwili.', 'Miguu miwili, vidole kumi.'], "La question porte sur une main : mkono una vidole vitano."),
      S("Ton grand frère soulève des sacs de ciment ; tu remarques qu'il a de gros bras.", ['Mikono yako ni mikubwa!', 'Tumbo lako ni kubwa!', 'Mwili wake ni mdogo.'], "Les bras et les mains, c'est le même mot : mikono. L'adjectif prend mi- : mikubwa."),
      S("Ton oncle a beaucoup mangé à la fête. Il se tapote le ventre en riant.", ['Tumbo langu ni kubwa!', 'Mikono yangu ni mikubwa!', 'Mgongo wangu ni mkubwa.'], "Le ventre, « tumbo », est de la classe ji-/ma- : tumbo langu, kubwa."),
    ],
    phrases: [
      p('Mguu wangu ni mdogo.', 'Mon pied est petit.'),
      p('Kifua chake ni kikubwa.', 'Il a une large poitrine.', { vfr: ['Sa poitrine est large.'] }),
      p('Mtoto ana miguu miwili.', "L'enfant a deux jambes.", { vfr: ["L'enfant a deux pieds."] }),
    ],
    plusLoin: [
      L('bega', 'épaule'),
      L('goti', 'genou'),
      L('kiuno', 'taille, hanches'),
      L('ngozi', 'peau'),
      L('mfupa', 'os'),
      L('damu', 'sang'),
    ],
  },
  // l3 : Les familles de noms
  {
    scene: {
      decor: 'chambre', moment: 'nuit', paysage: 'aucun',
      personnages: [
        shukuru('allonge', 'droite', 'Mama, kichwa kinaniuma.'),
        P('Mama Nabintu', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'assis', 'gauche', null, 'Pole, mwanangu. Una homa.'),
        esther('debout', 'gauche', 'Ni mgonjwa?', 'lampe'),
      ],
      objets: ['lit', 'moustiquaire'],
      recit: "Deux heures du matin. Shukuru pleure dans son lit. Sa mère, Mama Nabintu, pose la main sur son front : il est brûlant. Esther arrive avec la lampe.",
      echange: [
        E('Shukuru', 'Mama, kichwa kinaniuma.', "Maman, j'ai mal à la tête."),
        E('Mama Nabintu', 'Pole, mwanangu. Una homa.', 'Mon pauvre enfant. Tu as de la fièvre.'),
        E('Esther', 'Ni mgonjwa?', 'Il est malade ?'),
        E('Mama Nabintu', 'Ndiyo, anaumwa.', 'Oui, il est malade.'),
      ],
    },
    situations: [
      S("Depuis ce matin, tu as mal à la tête. Tu le dis à ta mère.", ['Mama, kichwa kinaniuma.', 'Mama, tumbo linaniuma.', 'Mama, nina njaa.'], "La tête, « kichwa » : kichwa kinaniuma. « Tumbo », c'est le ventre."),
      S("Tu as mangé trop de mangues vertes et ton ventre te fait souffrir.", ['Tumbo linaniuma sana.', 'Mguu unaniuma.', 'Macho yananiuma.'], "Le ventre, « tumbo », prend li- : tumbo linaniuma."),
      S("Ton ami te demande pourquoi tu restes couché. Tu es malade, avec de la fièvre.", ['Ninaumwa, nina homa.', 'Nimeshiba, asante.', 'Ninalala usiku.'], "« Ninaumwa » : je suis malade ; « nina homa » : j'ai de la fièvre."),
      S("Tu es tombé en jouant au foot et ton pied te fait mal.", ['Mguu unaniuma.', 'Kichwa kinaniuma.', 'Mgonjwa ana homa.'], "Le pied, « mguu », prend u- : mguu unaniuma."),
    ],
    phrases: [
      p('Mgonjwa ana homa.', 'Le malade a de la fièvre.'),
      p('Mgongo unaniuma.', "J'ai mal au dos."),
    ],
  },
  // l4 : Chez le docteur (dialogue)
  {
    scene: {
      decor: 'centre-de-sante', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        P('Le docteur', 'adulte', 'm', 'blouse', 'ebene', 'ras', 'parle', 'droite', null, 'Karibu. Habari gani?'),
        esther('ecoute', 'gauche', 'Asante sana, daktari.'),
        shukuru('assis', 'gauche', null),
      ],
      objets: ['chaise'],
      recit: "Le lendemain matin, au centre de santé du quartier. Esther a porté Shukuru sur son dos jusqu'au banc d'attente ; c'est enfin leur tour.",
    },
    situations: [
      S("Au centre de santé, le docteur demande ce qu'a ton petit frère : il a de la fièvre.", ['Ana homa, daktari.', 'Nina homa, daktari.', 'Ni malaria.'], "Tu parles de ton frère : a-na homa, il a de la fièvre. « Nina homa », ce serait toi."),
      S("Tu rends visite à un camarade malade. En partant, tu lui souhaites de guérir.", ['Ugua pole!', 'Karibu tena!', 'Habari gani?'], "« Ugua pole » : mot à mot, sois malade doucement. C'est le souhait de bon rétablissement."),
      S("Le docteur te remet les médicaments pour ton frère. Tu le remercies.", ['Asante sana, daktari.', 'Pole sana, daktari.', 'Ugua pole, daktari.'], "Pour remercier : « asante sana ». « Ugua pole », c'est pour le malade."),
    ],
  },
];
