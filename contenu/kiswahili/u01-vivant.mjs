// Unité 1, version 2. Le feuilleton : un matin à Bukavu, Neema se prépare
// pour l'école et salue tout le monde, de la cour de la parcelle à la rue.
import { P, E, S, L } from './h.mjs';
import { p } from './h.mjs';

export const images = { baba: 'pere', mama: 'mere' };

const neema = (pose, regard, bulle, tient = null) => P('Neema', 'ado', 'f', 'uniforme', 'cacao', 'tresses', pose, regard, tient, bulle);
const baraka = (pose, regard, bulle, tient = null) => P('Baraka', 'ado', 'm', 'tshirt', 'ebene', 'ras', pose, regard, tient, bulle);

export default [
  // l1 : Jambo !
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        neema('salue', 'droite', 'Jambo, baba!'),
        P('Baba Mugisho', 'adulte', 'm', 'chemise', 'brun', 'courts', 'assis', 'gauche', 'the', 'Jambo, Neema. Hujambo?'),
      ],
      objets: ['chaise', 'seau'],
      recit: "Six heures et demie, dans une parcelle de Bukavu, sur une colline qui regarde le lac Kivu. Neema sort de la maison en uniforme ; son père, Baba Mugisho, boit son thé, assis dans la cour.",
      echange: [
        E('Neema', 'Jambo, baba!', 'Bonjour, papa !'),
        E('Baba Mugisho', 'Jambo, Neema. Hujambo?', 'Bonjour, Neema. Tu vas bien ?'),
        E('Neema', 'Sijambo, baba. Habari?', 'Je vais bien, papa. Et toi, ça va ?'),
        E('Baba Mugisho', 'Nzuri.', 'Bien.'),
      ],
    },
    situations: [
      S("Tu arrives chez ta tante un matin. Elle est dans la cour. Tu la salues la première.", ['Jambo, mama!', 'Sijambo, mama.', 'Nzuri, mama.'], "« Sijambo » et « nzuri » sont des réponses : on les dit quand l'autre t'a déjà demandé de tes nouvelles. Pour ouvrir la conversation, c'est « jambo »."),
      S("Un vieil homme du quartier te demande « Hujambo ? ». Tu lui réponds.", ['Sijambo, mzee.', 'Hujambo, mzee?', 'Jambo, mama.'], "À « hujambo ? » (tu n'as pas de souci ?), on répond « sijambo » (je n'ai pas de souci). Et à un vieil homme, on dit « mzee », pas « mama »."),
      S("Ton père rentre du travail. Tu veux savoir comment il va.", ['Habari, baba?', 'Nzuri, baba.', 'Sijambo, baba.'], "« Habari ? » demande les nouvelles. « Nzuri » et « sijambo » répondent à une question qu'on ne t'a pas encore posée."),
      S("La voisine te demande « Habari ? ». Tout va bien chez toi.", ['Nzuri, mama.', 'Habari, mama?', 'Jambo, mzee.'], "À « habari ? », la réponse attendue est « nzuri » : les nouvelles sont bonnes."),
    ],
    phrases: [
      p('Habari, mama?', 'Ça va, maman ?', { vfr: ['Comment ça va, maman ?'] }),
      p('Jambo, baba. Hujambo?', 'Bonjour, papa. Tu vas bien ?'),
      p("Sijambo, mzee.", "Je vais bien, l'ancien.", { vfr: ['Je vais bien, papa.'] }),
    ],
    plusLoin: [
      L('salama', 'paix ; ça va bien', {}),
      L('habari za mchana', "bon après-midi ; ça va cet après-midi ?"),
      L('habari za jioni', 'bonsoir ; ça va ce soir ?'),
      L('bwana', 'monsieur'),
    ],
  },
  // l2 : Merci, au revoir
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        baraka('porte', 'droite', 'Asante sana, dada.', 'bidon'),
        neema('parle', 'gauche', 'Pole, kaka!'),
      ],
      objets: ['seau', 'balai'],
      recit: "Baraka, le grand frère de Neema, remonte la pente avec un bidon jaune plein d'eau sur la tête. Il pousse le portail en tôle, tout essoufflé.",
      echange: [
        E('Neema', 'Pole, kaka!', 'Courage, grand frère !'),
        E('Baraka', 'Asante sana, dada.', 'Merci beaucoup, petite sœur.'),
        E('Neema', 'Karibu, kaka.', 'Je t\'en prie, grand frère.'),
      ],
    },
    situations: [
      S("Ta grande sœur te tend une assiette de nourriture. Tu la remercies.", ['Asante sana, dada.', 'Karibu, dada.', 'Pole, dada.'], "Pour remercier, c'est « asante ». « Karibu » accueille ou répond à un merci, « pole » encourage quelqu'un qui peine."),
      S("Le grand frère de ton ami frappe à la porte. Tu le fais entrer.", ['Karibu, kaka!', 'Kwaheri, kaka!', 'Asante, kaka.'], "« Karibu » : entre, sois le bienvenu. « Kwaheri », c'est pour celui qui s'en va."),
      S("Tu quittes la maison de ta tante après une visite.", ['Kwaheri, mama!', 'Karibu, mama!', 'Tafadhali, mama.'], "En partant, on dit « kwaheri ». « Karibu », c'est elle qui te le disait quand tu es arrivé."),
      S("Ta mère rentre du marché avec une lourde bassine sur la tête.", ['Pole, mama!', 'Asante, mama!', 'Kwaheri, mama!'], "Devant quelqu'un qui porte, qui travaille dur ou qui souffre, on dit « pole » : courage, je vois ta peine."),
    ],
    phrases: [
      p('Asante, baba. Kwaheri!', 'Merci, papa. Au revoir !'),
      p('Karibu sana, mama.', 'Sois la bienvenue, maman.', { vfr: ['Bienvenue, maman.'] }),
      p('Habari gani, dada?', 'Quoi de neuf, ma sœur ?', { vfr: ['Comment ça va, ma sœur ?'] }),
    ],
    plusLoin: [
      L('tutaonana', 'à tout à l\'heure ; on se reverra'),
      L('lala salama', 'bonne nuit, dors bien'),
      L('usiku mwema', 'bonne nuit'),
      L('siku njema', 'bonne journée'),
    ],
  },
  // l3 : Tu vas bien ? Vous allez bien ?
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        neema('salue', 'droite', 'Hatujambo, mama.'),
        baraka('debout', 'droite', null),
        P('Mama Riziki', 'adulte', 'f', 'pagne', 'cannelle', 'foulard', 'porte', 'gauche', 'bassine', 'Hamjambo?'),
      ],
      objets: ['bidon'],
      recit: "Mama Riziki, la voisine, passe devant le portail avec sa bassine de légumes : elle descend au marché. Neema et Baraka sont tous les deux dans la cour.",
      echange: [
        E('Mama Riziki', 'Hamjambo?', 'Vous allez bien ?'),
        E('Neema', 'Hatujambo, mama. Habari za asubuhi?', 'Nous allons bien, maman. Et ce matin, ça va ?'),
        E('Mama Riziki', 'Nzuri sana. Baba hajambo?', 'Très bien. Votre papa va bien ?'),
        E('Baraka', 'Hajambo, asante.', 'Il va bien, merci.'),
      ],
    },
    situations: [
      S("Tu entres dans le salon où sont assis trois amis de ton père. Tu les salues tous à la fois.", ['Hamjambo?', 'Hujambo?', 'Hatujambo.'], "Pour plusieurs personnes, c'est « hamjambo ? ». « Hujambo » ne s'adresse qu'à une seule, et « hatujambo » est la réponse de plusieurs."),
      S("Le professeur salue toute la classe : « Hamjambo ? ». Toi et tes camarades répondez ensemble.", ['Hatujambo!', 'Sijambo!', 'Hamjambo!'], "Vous répondez pour vous tous : « hatujambo », nous allons bien. « Sijambo », ce serait toi tout seul."),
      S("Le matin, tu croises une maman du quartier pour la première fois de la journée.", ['Habari za asubuhi, mama?', 'Kwaheri, mama.', 'Nzuri sana, asante.'], "Le matin, on demande « habari za asubuhi ? », les nouvelles du matin. « Nzuri sana » répond à une question qu'elle ne t'a pas encore posée."),
      S("Une voisine te demande des nouvelles de ton grand frère. Il va bien.", ['Hajambo, asante.', 'Sijambo, asante.', 'Hamjambo?'], "Pour quelqu'un d'autre, on dit « hajambo », il va bien. « Sijambo », c'est toi qui vas bien."),
    ],
    phrases: [
      p('Mama hajambo, asante.', 'Maman va bien, merci.'),
      p('Habari za asubuhi, mzee?', "Comment ça va ce matin, l'ancien ?", { vfr: ['Bien dormi, papa ?'] }),
      p('Hatujambo, asante sana.', 'Nous allons bien, merci beaucoup.'),
    ],
  },
  // l4 : Le voisin, un matin (dialogue)
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        neema('salue', 'droite', 'Jambo, mzee Bahati!', 'cartable'),
        P('Mzee Bahati', 'aine', 'm', 'costume', 'brun', 'gris', 'salue', 'gauche', null, 'Jambo, mwanangu. Hujambo?'),
      ],
      objets: ['boutique'],
      recit: "Neema prend la rue en pente qui descend vers l'école, son cartable sur le dos. Devant la parcelle d'à côté, Mzee Bahati, le voisin, regarde passer les enfants.",
    },
    situations: [
      S("Le vieux voisin te dit « Salamu kwa mama ! ». Tu le remercies et tu continues ta route.", ['Asante, mzee. Kwaheri!', 'Karibu, mzee!', 'Hujambo, mzee?'], "Il t'a chargé de saluer ta mère : tu remercies, « asante », et tu prends congé, « kwaheri »."),
      S("Un adulte du quartier te demande si ta maman va bien. Elle va bien.", ['Ndiyo, hajambo.', 'Ndiyo, sijambo.', 'Hamjambo?'], "On parle de ta mère, donc de « elle » : « hajambo ». « Sijambo » parlerait de toi."),
      S("Ton ami rentre chez lui. Tu veux qu'il dise bonjour à son père de ta part.", ['Salamu kwa baba!', 'Pole, baba!', 'Kwaheri, mwanangu.'], "« Salamu kwa baba ! » : mes salutations à ton papa. « Mwanangu », c'est un adulte qui le dit à un enfant, pas un camarade."),
    ],
  },
];
