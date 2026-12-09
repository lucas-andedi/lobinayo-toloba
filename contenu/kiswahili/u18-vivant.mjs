// Unité 18, version 2. Le feuilleton : on retrouve Bahati et son petit frère
// Byamungu, de Bukavu (unité 14). Bahati part en vacances chez sa tante à
// Goma : le billet au port, le trajet sur la carte, l'attente avant
// l'embarquement, puis le départ du bateau.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  basi: 'taxi-bus', baiskeli: 'velo', meli: 'bateau', saa: 'horloge',
};

const bahati = (pose, regard, bulle, tient = null) => P('Bahati', 'ado', 'f', 'robe', 'cannelle', 'tresses', pose, regard, tient, bulle);
const byamungu = (pose, regard, bulle) => P('Byamungu', 'enfant', 'm', 'tshirt', 'cannelle', 'ras', pose, regard, null, bulle);

export default [
  // l1 : Bus, bateau, avion
  {
    scene: {
      decor: 'fleuve', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        bahati('parle', 'droite', 'Tiketi ya meli ni bei gani?'),
        P('Muuzaji wa tiketi', 'adulte', 'm', 'chemise', 'ebene', 'courts', 'parle', 'gauche', null, 'Dola kumi na tano.'),
        byamungu('ecoute', 'gauche', 'Na boti?'),
      ],
      objets: ['bateau', 'argent'],
      recit: "Les vacances de Noël. Bahati part voir sa tante à Goma. La veille, avec son petit frère Byamungu, elle va au port de Bukavu acheter son billet.",
      echange: [
        E('Bahati', 'Tiketi ya meli ni bei gani?', 'Combien coûte le billet de bateau ?'),
        E('Muuzaji wa tiketi', 'Dola kumi na tano.', 'Quinze dollars.'),
        E('Byamungu', 'Na boti?', 'Et la vedette ?'),
        E('Muuzaji wa tiketi', 'Boti ni ghali sana.', 'La vedette est très chère.'),
      ],
    },
    situations: [
      S("Au port, tu veux connaître le prix du billet.", ['Tiketi ni bei gani?', 'Tiketi yangu iko wapi?', 'Ninapanda basi.'], "Bei gani ? : combien ?"),
      S("Dans le bus, tu arrives à ton arrêt. Tu préviens le chauffeur.", ['Ninashuka hapa.', 'Ninapanda hapa.', 'Abiria wanashuka.'], "Kushuka : descendre. Kupanda, c'est monter."),
      S("Ton ami te demande comment tu vas à Goma. Tu prends le bateau.", ['Nitasafiri kwa meli.', 'Nitasafiri kwa baiskeli.', 'Uwanja wa ndege uko mbali.'], "Kwa meli : en bateau."),
    ],
    phrases: [
      p('Ndege imefika Goma.', "L'avion est arrivé à Goma."),
      p('Abiria wanashuka.', 'Les passagers descendent.'),
    ],
    plusLoin: [
      L('teksi', 'taxi'),
      L('lori', 'camion'),
      L('treni', 'train'),
      L('kivuko', 'bac, ferry'),
      L('kituo cha basi', 'arrêt de bus'),
    ],
  },
  // l2 : Nord, sud, devant
  {
    scene: {
      decor: 'salon', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        byamungu('assis', 'droite', 'Goma iko wapi, Bahati?'),
        bahati('montre', 'gauche', 'Goma iko kaskazini.', 'livre'),
      ],
      objets: ['lampe', 'table'],
      recit: "Le soir, Byamungu a ouvert sur la table du salon la carte de son livre de géographie. Il veut voir le chemin que prendra sa sœur.",
      echange: [
        E('Byamungu', 'Goma iko wapi, Bahati?', 'Où est Goma, Bahati ?'),
        E('Bahati', 'Angalia ramani. Goma iko kaskazini.', 'Regarde la carte. Goma est au nord.'),
        E('Byamungu', 'Na Bukavu?', 'Et Bukavu ?'),
        E('Bahati', 'Bukavu iko kusini ya ziwa.', 'Bukavu est au sud du lac.'),
      ],
    },
    situations: [
      S("Tu ne sais pas où mène un chemin. Tu demandes à une passante.", ['Njia hii inakwenda wapi?', 'Njia hii ni nzuri.', 'Angalia ramani.'], "Njia hii inakwenda wapi ? : où va ce chemin ?"),
      S("Ton ami veut partir, mais tu n'as pas fini de te préparer.", ['Subiri kidogo, tafadhali.', 'Kimbia haraka!', 'Nenda mbele.'], "Subiri kidogo : attends un peu."),
      S("Ton cousin demande dans quelle direction se trouve Lubumbashi quand on est à Bukavu.", ['Lubumbashi iko kusini.', 'Lubumbashi iko kaskazini.', 'Lubumbashi iko mashariki.'], "Kusini : le sud. Lubumbashi est loin au sud de Bukavu."),
    ],
    phrases: [
      p('Kituo kiko mbele.', "L'arrêt est plus loin devant."),
      p('Nenda mbele, kisha kushoto.', 'Va tout droit, puis à gauche.'),
    ],
    plusLoin: [
      L('dira', 'boussole'),
      L('umbali', 'distance'),
      L("ng'ambo", "l'autre rive, l'autre côté"),
      L('mwelekeo', 'direction'),
      L('pembeni', 'sur le côté'),
      L('Afrika Mashariki', "l'Afrique de l'Est"),
    ],
  },
  // l3 : Combien de temps ?
  {
    scene: {
      decor: 'fleuve', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        byamungu('parle', 'droite', 'Inachukua muda gani?'),
        bahati('parle', 'gauche', 'Dakika arobaini.'),
      ],
      objets: ['bateau', 'avion'],
      recit: "Le lendemain matin, au port. En attendant l'embarquement, Byamungu, qui n'a jamais quitté Bukavu, regarde un avion passer au-dessus du lac.",
      echange: [
        E('Byamungu', 'Kwa nini husafiri kwa ndege?', "Pourquoi tu ne voyages pas en avion ?"),
        E('Bahati', 'Ndege ni ghali sana!', "L'avion, c'est très cher !"),
        E('Byamungu', 'Inachukua muda gani?', 'Ça prend combien de temps ?'),
        E('Bahati', 'Dakika arobaini.', 'Quarante minutes.'),
      ],
    },
    situations: [
      S("Le contrôleur te demande jusqu'où tu vas. Tu vas jusqu'à Goma.", ['Mpaka Goma.', 'Kutoka Goma.', 'Kwa meli.'], "Mpaka : jusqu'à. Kutoka, ce serait « depuis Goma »."),
      S("Tu veux savoir combien de temps dure le trajet.", ['Inachukua muda gani?', 'Ni bei gani?', 'Njia hii inakwenda wapi?'], "Muda gani ? : combien de temps ?"),
      S("Un camarade te demande comment tu viens à l'école. Tu viens à pied.", ['Ninakuja kwa miguu.', 'Ninakuja kwa basi.', 'Ninakuja kwa baiskeli.'], "Kwa miguu : à pied."),
    ],
    phrases: [
      p('Kutoka asubuhi hadi jioni.', 'Du matin au soir.'),
    ],
  },
  // l4 : Le bateau pour Goma (dialogue)
  {
    scene: {
      decor: 'fleuve', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        bahati('court', 'droite', 'Meli ya Goma ni hii?', 'telephone'),
        P('Nahodha', 'adulte', 'm', 'chemise', 'brun', 'casquette', 'montre', 'gauche', null, 'Panda haraka, tumechelewa.'),
      ],
      objets: ['bateau'],
      recit: "Sept heures. La sirène du bateau a déjà sonné une fois, les passagers se pressent sur la passerelle, et Bahati traverse le quai en courant.",
    },
    situations: [
      S("Tu arrives au port en courant, le bateau va partir. Tu t'excuses de ton retard.", ['Samahani, nimechelewa!', 'Karibu, nahodha!', 'Meli imeondoka.'], "Nimechelewa : je suis en retard. Samahani : pardon."),
      S("Tu arrives au quai et tu veux savoir si le bateau est déjà parti.", ['Meli imeondoka?', 'Meli inakwenda wapi?', 'Meli ni kubwa?'], "Imeondoka : il est parti. La forme en -me- dit ce qui est déjà fait."),
      S("Au port de Goma, ta tante te demande comment s'est passé le voyage.", ['Nimefika salama, asante.', 'Nimechelewa sana.', 'Ninashuka hapa.'], "Nimefika salama : je suis bien arrivée."),
    ],
  },
];
