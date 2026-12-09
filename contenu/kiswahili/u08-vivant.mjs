// Unité 8, version 2. Le feuilleton : Daniel arrive de Kisangani à Goma, où
// son oncle est soigné à l'hôpital. Le taxi-bus le dépose, il appelle sa
// cousine Kahindo, se perd, et finit par demander son chemin.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  hospitali: 'hopital', kanisa: 'eglise', duka: 'boutique', barabara: 'route', mto: 'riviere', pikipiki: 'moto',
};

const daniel = (pose, regard, bulle, tient = null) => P('Daniel', 'adulte', 'm', 'chemise', 'cannelle', 'courts', pose, regard, tient, bulle);

export default [
  // l1 : Les lieux
  {
    scene: {
      decor: 'arret-bus', moment: 'matin', paysage: 'volcan',
      personnages: [
        P('Muhindo', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'parle', 'droite', null, 'Karibu Goma! Unatoka wapi?'),
        daniel('ecoute', 'gauche', 'Ninatoka Kisangani.'),
      ],
      objets: ['taxi-bus', 'route'],
      recit: "Huit heures. Le taxi-bus s'arrête au bord de la route, et Daniel descend avec son sac. Muhindo, le chauffeur, a compris à son accent qu'il n'est pas d'ici.",
      echange: [
        E('Muhindo', 'Karibu Goma! Unatoka wapi?', "Bienvenue à Goma ! Tu viens d'où ?"),
        E('Daniel', 'Ninatoka Kisangani.', 'Je viens de Kisangani.'),
        E('Muhindo', 'Ziwa Kivu ni zuri sana!', 'Le lac Kivu est très beau !'),
        E('Daniel', 'Ndiyo! Na mto Kongo pia.', 'Oui ! Et le fleuve Congo aussi.'),
      ],
    },
    situations: [
      S("Tu es perdu en ville et tu cherches l'hôpital.", ['Hospitali iko wapi?', 'Hospitali ni kubwa sana.', 'Barabara ni ndefu.'], "« Iko wapi ? » : où se trouve… ? C'est la question de celui qui cherche son chemin."),
      S("Ton cousin de Kinshasa voit le lac Kivu pour la première fois. Tu lui dis qu'il est très beau.", ['Ziwa Kivu ni zuri sana.', 'Mto Kongo ni mrefu.', 'Barabara ni ndefu.'], "Le lac, c'est « ziwa » ; « mto », c'est la rivière ou le fleuve."),
      S("Ton ami te demande comment est la boutique où tu achètes ton crédit. Elle est minuscule.", ['Duka ni dogo.', 'Kanisa ni kubwa sana.', 'Hospitali iko wapi?'], "Duka, la boutique ; dogo, petit."),
      S("Un ami de Goma te demande comment est le fleuve Congo. Il est long.", ['Mto Kongo ni mrefu.', 'Ziwa Kivu ni zuri sana.', 'Duka ni dogo.'], "« Mto Kongo ni mrefu » : le fleuve Congo est long."),
    ],
    phrases: [
      p('Barabara ni nzuri.', 'La route est belle.', { vfr: ['La route est bonne.'] }),
      p('Msikiti ni mdogo.', 'La mosquée est petite.'),
      p('Hospitali ni kubwa.', "L'hôpital est grand."),
      p('Mto ni mrefu sana.', 'La rivière est très longue.'),
    ],
    plusLoin: [
      L('uwanja wa ndege', 'aéroport'),
      L('bandari', 'port'),
      L('daraja', 'pont'),
      L('mlima', 'montagne, colline'),
      L('benki', 'banque'),
      L('posta', 'poste'),
      L('polisi', 'police ; policier'),
    ],
  },
  // l2 : Aller et venir
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'volcan',
      personnages: [
        daniel('parle', 'droite', 'Kahindo, nimefika Goma!', 'telephone'),
      ],
      objets: ['boutique', 'moto'],
      recit: "Daniel pose son sac au bord de la rue et appelle sa cousine Kahindo, qui veille leur oncle à l'hôpital.",
      echange: [
        E('Daniel', 'Kahindo, nimefika Goma!', 'Kahindo, je suis arrivé à Goma !'),
        E('Kahindo (au téléphone)', 'Karibu! Unakuja sasa?', 'Bienvenue ! Tu viens maintenant ?'),
        E('Daniel', 'Ndiyo, ninakuja.', "Oui, j'arrive."),
      ],
    },
    situations: [
      S("Tu croises un ami qui marche vite. Tu veux savoir où il va.", ['Unakwenda wapi?', 'Unatoka wapi?', 'Unakuja Goma?'], "« Unakwenda wapi ? » : où vas-tu ? « Unatoka wapi ? » demande d'où il vient."),
      S("Un passant te demande si l'hôpital est loin. Il est à deux minutes.", ['Hapana, iko karibu.', 'Ndiyo, iko mbali.', 'Nyumba yetu iko kushoto.'], "« Karibu » : tout près. « Mbali », c'est loin."),
      S("Tu expliques à un visiteur que votre maison est à gauche.", ['Nyumba yetu iko kushoto.', 'Nyumba yetu iko kulia.', 'Nyumba yetu iko mbali.'], "Kushoto : à gauche. Kulia : à droite."),
      S("En route, tu appelles ta mère pour lui dire que vous arriverez à Bukavu le soir.", ['Tunafika Bukavu jioni.', 'Tunafika Bukavu asubuhi.', 'Ninatoka Bukavu.'], "« Jioni » : le soir. « Asubuhi », c'est le matin."),
    ],
    phrases: [
      p('Ninakuja sasa.', "J'arrive tout de suite.", { vfr: ['Je viens maintenant.'] }),
      p('Hospitali iko kulia.', "L'hôpital est à droite."),
      p('Nenda moja kwa moja.', 'Va tout droit.'),
    ],
    plusLoin: [
      L('kupanda', 'monter'),
      L('kushuka', 'descendre'),
      L('kuvuka', 'traverser'),
      L('kona', 'virage ; coin'),
      L('mbele', 'devant'),
      L('nyuma', 'derrière'),
      L('juu', 'en haut'),
      L('chini', 'en bas'),
    ],
  },
  // l3 : Où ? Ici, là-bas, dedans
  {
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'volcan',
      personnages: [
        daniel('parle', 'droite', 'Niko nje, karibu na kanisa.', 'telephone'),
      ],
      objets: ['eglise', 'boutique'],
      recit: "Midi. Daniel marche depuis une heure et ne reconnaît rien. Son téléphone sonne : c'est Kahindo, qui s'inquiète.",
      echange: [
        E('Kahindo (au téléphone)', 'Daniel, uko wapi?', 'Daniel, tu es où ?'),
        E('Daniel', 'Niko nje, karibu na kanisa.', "Je suis dehors, près d'une église."),
        E('Kahindo (au téléphone)', 'Mimi niko ndani ya hospitali, na mjomba.', "Moi, je suis dans l'hôpital, avec l'oncle."),
        E('Daniel', 'Haya, ninakuja!', "D'accord, j'arrive !"),
      ],
    },
    situations: [
      S("Ta mère t'appelle et te demande où tu es. Tu es juste devant la maison, dehors.", ['Niko nje!', 'Niko ndani!', 'Watoto wako nje.'], "Niko : je suis (quelque part). Nje : dehors ; ndani : dedans."),
      S("Un ami demande où est ton père. Il est à l'hôpital.", ['Baba yuko hospitalini.', 'Baba yuko kanisani.', 'Mama yuko hospitalini.'], "Pour une personne, « est (quelque part) » se dit yuko ; « hospitalini », à l'hôpital."),
      S("Tu dis à ta sœur que tu vas au marché.", ['Ninakwenda sokoni.', 'Ninakwenda kanisani.', 'Niko sokoni.'], "« Sokoni » : au marché. « Niko sokoni » voudrait dire que tu y es déjà."),
      S("Tu cherches ton petit frère. Tu demandes à ta mère où il est.", ['Yuko wapi?', 'Uko wapi?', 'Wako wapi?'], "Pour « il », c'est yuko. « Uko wapi ? », c'est « où es-tu ? », et « wako wapi ? », « où sont-ils ? »."),
    ],
    phrases: [
      p('Mjomba yuko hospitalini.', "L'oncle est à l'hôpital."),
      p('Uko wapi sasa?', 'Où es-tu maintenant ?', { vfr: ['Tu es où maintenant ?'] }),
    ],
  },
  // l4 : Où est l'hôpital ? (dialogue)
  {
    scene: {
      decor: 'rue', moment: 'midi', paysage: 'volcan',
      personnages: [
        daniel('parle', 'droite', 'Asante sana, mama!'),
        P('La femme', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'montre', 'gauche', null, 'Karibu. Safari njema!'),
      ],
      objets: ['moto', 'boutique'],
      recit: "Au bord de la route, une femme attend devant une boutique. Daniel s'approche d'elle ; plus loin, des motos-taxis attendent les clients.",
    },
    situations: [
      S("Tu veux aborder une inconnue pour lui demander ton chemin.", ['Samahani, mama.', 'Pole, mama.', 'Kwaheri, mama.'], "Pour aborder quelqu'un, on dit « samahani », pardon. « Pole » compatit à une peine."),
      S("Ton ami part en voyage pour Kalemie. Tu lui souhaites bonne route.", ['Safari njema!', 'Karibu tena!', 'Ugua pole!'], "« Safari njema » : bon voyage, bonne route."),
      S("L'hôpital est trop loin pour y aller à pied. Tu conseilles à ton cousin de prendre une moto.", ['Chukua pikipiki.', 'Ninakwenda kwa miguu.', 'Pikipiki ziko wapi?'], "« Chukua pikipiki » : prends une moto. À Goma, on dit surtout « moto »."),
      S("Dans la foule du marché, tu bouscules quelqu'un. Tu t'excuses.", ['Samahani!', 'Pole!', 'Asante!'], "Pour une faute que tu as commise, c'est « samahani ». « Pole » se dit plutôt à celui qui a mal."),
    ],
  },
];
