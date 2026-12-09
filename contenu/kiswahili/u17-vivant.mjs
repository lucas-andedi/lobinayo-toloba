// Unité 17, version 2. Le feuilleton : la famille de Ramazani, pêcheur à
// Kalemie, au bord du lac Tanganyika. Le départ en pirogue au coucher du
// soleil avec son fils Tumaini, la houe au champ de manioc avec Mama Asha,
// le récit de la pêche à l'école, et le retour après une nuit de tempête.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  mtumbwi: 'pirogue', taa: 'lampe',
};

const ramazani = (pose, regard, bulle, tient = null) => P('Ramazani', 'adulte', 'm', 'tshirt', 'ebene', 'courts', pose, regard, tient, bulle);
const tumaini = (pose, regard, bulle, tenue = 'tshirt', tient = null) => P('Tumaini', 'ado', 'm', tenue, 'ebene', 'ras', pose, regard, tient, bulle);
const asha = (pose, regard, bulle, tient = null) => P('Mama Asha', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);

export default [
  // l1 : La pêche
  {
    scene: {
      decor: 'fleuve', moment: 'soir', paysage: 'collines-lac',
      personnages: [
        tumaini('parle', 'droite', 'Baba, taa iko wapi?'),
        ramazani('montre', 'gauche', 'Iko mtumbwini.', 'lampe'),
      ],
      objets: ['pirogue', 'lampe'],
      recit: "Six heures du soir, sur la rive de Kalemie. Le soleil descend derrière les collines, et Ramazani prépare sa pirogue pour la nuit de pêche avec son fils Tumaini.",
      echange: [
        E('Tumaini', 'Baba, taa iko wapi?', 'Papa, où est la lampe ?'),
        E('Ramazani', 'Iko mtumbwini. Nipe kasia.', 'Elle est dans la pirogue. Donne-moi la rame.'),
        E('Tumaini', 'Hii hapa, baba.', 'La voici, papa.'),
        E('Ramazani', 'Asante. Tunarudi pwani asubuhi.', 'Merci. Nous rentrons au rivage demain matin.'),
      ],
    },
    situations: [
      S("Il fait nuit noire sur le lac. Tu demandes la lampe à ton père.", ['Baba, nipe taa.', 'Baba, nipe kasia.', 'Baba, taa yangu haina mafuta.'], "Nipe taa : donne-moi la lampe. Kasia, c'est la rame."),
      S("Ton ami te demande ce que fait ton père la nuit. Il pêche sur le lac.", ['Baba anavua samaki ziwani.', 'Baba analala usiku.', 'Baba anauza dagaa sokoni.'], "Kuvua samaki : pêcher du poisson."),
      S("Au matin, tu montres le filet à ta mère : il déborde de sardines.", ['Wavu una dagaa wengi!', 'Wavu ni mdogo sana.', 'Ndoano ni ndogo sana.'], "Wavu una dagaa wengi : il y a beaucoup de sardines dans le filet."),
    ],
    phrases: [
      p('Mama anauza dagaa sokoni.', 'Maman vend des sardines au marché.'),
      p('Mitumbwi mingi iko pwani.', 'Beaucoup de pirogues sont au rivage.'),
    ],
    plusLoin: [
      L('nanga', 'ancre'),
      L('tanga', 'voile'),
      L('mashua', 'barque, bateau'),
      L('ngalawa', 'pirogue à balancier'),
      L('kambale', 'poisson-chat, silure'),
    ],
  },
  // l2 : La houe et la lance
  {
    scene: {
      decor: 'champ', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        asha('montre', 'droite', 'Tumaini, palilia hapa.'),
        tumaini('ecoute', 'gauche', 'Jembe liko wapi?'),
      ],
      objets: ['manioc', 'arbre'],
      recit: "Pendant que son père dort après la pêche, Tumaini accompagne sa mère au champ de manioc, à la sortie de la ville.",
      echange: [
        E('Mama Asha', 'Tumaini, palilia hapa.', 'Tumaini, désherbe ici.'),
        E('Tumaini', 'Haya, mama. Jembe liko wapi?', "D'accord, maman. Où est la houe ?"),
        E('Mama Asha', 'Liko pale, karibu na panga.', 'Elle est là-bas, près de la machette.'),
      ],
    },
    situations: [
      S("Ta mère te demande avec quoi tu creuses. Avec la houe.", ['Ninachimba kwa jembe.', 'Ninachimba kwa panga.', 'Ninakata miti kwa jembe.'], "Kwa jembe : avec la houe. Le panga, la machette, sert à couper."),
      S("Ton cousin veut aller seul en brousse à la nuit tombée.", ['Pori ni hatari usiku.', 'Mwindaji anakwenda porini.', 'Tunapalilia shamba.'], "Pori ni hatari usiku : la brousse est dangereuse la nuit."),
      S("On te demande ce que fait ton oncle, qui part en brousse avec sa lance et ses chiens.", ['Yeye ni mwindaji.', 'Yeye ni mvuvi.', 'Yeye ni mkulima.'], "Mwindaji : le chasseur. Mvuvi, c'est le pêcheur."),
    ],
    phrases: [
      p('Majembe yote yako shambani.', 'Toutes les houes sont au champ.'),
      p('Panga hili ni kali.', 'Cette machette coupe bien.'),
    ],
    plusLoin: [
      L('upinde', 'arc'),
      L('mshale', 'flèche'),
      L('mtego', 'piège'),
      L('shoka', 'hache'),
      L('mundu', 'serpe, faucille'),
      L('swala', 'antilope, gazelle'),
    ],
  },
  // l3 : Raconter sa nuit de pêche
  {
    scene: {
      decor: 'cour-ecole', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        P('Juma', 'ado', 'm', 'uniforme', 'brun', 'courts', 'ecoute', 'droite', null, 'Jana ulifanya nini?'),
        tumaini('parle', 'gauche', 'Wavu ulijaa!', 'uniforme'),
      ],
      objets: ['ecole'],
      recit: "Lundi, à la récréation. Samedi, Tumaini a passé pour la première fois toute la nuit sur le lac avec son père, et il ne parle que de ça.",
      echange: [
        E('Juma', 'Jana ulifanya nini?', "Qu'est-ce que tu as fait hier ?"),
        E('Tumaini', 'Nilikwenda ziwani na baba, tukavua dagaa.', 'Je suis allé au lac avec papa, et nous avons pêché des sardines.'),
        E('Juma', 'Mlipata wengi?', 'Vous en avez pris beaucoup ?'),
        E('Tumaini', 'Ndiyo! Wavu ulijaa!', 'Oui ! Le filet était plein !'),
      ],
    },
    situations: [
      S("Ton ami te demande ce que tu as fait hier. Tu es allé au lac, puis tu as pêché.", ['Nilikwenda ziwani, nikavua samaki.', 'Nitakwenda ziwani, nitavua samaki.', 'Ninakwenda ziwani, ninavua samaki.'], "Nili- puis nika- : deux actions passées qui se suivent."),
      S("Tu racontes la fin de ta journée : tu es rentré, tu as mangé, puis tu as dormi.", ['Nilirudi, nikala, kisha nikalala.', 'Ninarudi, ninakula, kisha ninalala.', 'Nitarudi, nitakula, kisha nitalala.'], "C'est passé : nili- pour commencer, puis nika-. Kula devient nikala."),
      S("Ton père arrive avec un gros sac sur l'épaule. Tu proposes de l'aider.", ['Gunia ni zito, nikusaidie?', 'Gunia ni dogo, nikusaidie?', 'Gunia lilikuwa zito.'], "Zito : lourd. Nikusaidie ? : je t'aide ?"),
    ],
    phrases: [
      p('Tulivua dagaa, tukauza sokoni.', 'Nous avons pêché des sardines, puis nous les avons vendues au marché.'),
    ],
  },
  // l4 : Une nuit de tempête (dialogue)
  {
    scene: {
      decor: 'fleuve', moment: 'matin', paysage: 'collines-lac',
      personnages: [
        asha('parle', 'droite', 'Ramazani, umerudi!'),
        ramazani('porte', 'gauche', 'Tumefika salama.', 'poisson'),
      ],
      objets: ['pirogue', 'poisson'],
      recit: "L'aube, après une nuit de vent. Sur la rive de Kalemie, les femmes guettent les pirogues qui reviennent une à une, et Mama Asha reconnaît enfin celle de son mari.",
    },
    situations: [
      S("Ton oncle rentre du lac après une nuit de tempête. Tu es soulagé de le voir.", ['Pole sana! Umefika salama.', 'Mtumbwi umezama!', 'Tunarudi pwani asubuhi.'], "Umefika salama : tu es arrivé sain et sauf. C'est ce qu'on dit à celui qui revient d'un danger."),
      S("Ton ami demande pourquoi les pêcheurs ne sont pas sortis hier soir.", ['Kulikuwa na dhoruba.', 'Kulikuwa na dagaa wengi.', 'Taa ilikuwa nzuri.'], "Kulikuwa na dhoruba : il y avait une tempête."),
      S("Les vagues sont énormes. Tu conseilles aux pêcheurs de rester au rivage.", ['Mawimbi ni makubwa, kaeni pwani!', 'Mawimbi ni madogo, nendeni!', 'Wavu umejaa dagaa.'], "Mawimbi ni makubwa : les vagues sont grosses. Kaeni pwani : restez au rivage."),
    ],
  },
];
