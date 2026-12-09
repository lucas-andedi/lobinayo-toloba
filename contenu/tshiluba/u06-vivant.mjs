// Unité 6, version 2. Le feuilleton : les vacances à Mwene-Ditu. La cousine
// Mujinga arrive de Kananga ; Ngalula lui montre la maison, le réveil est
// difficile pour le petit Kanku, le samedi on fait le ménage, et un matin très
// tôt Ngalula partage les corvées.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { nzubu: 'maison', bulalu: 'lit', nkuasa: 'chaise', mesa: 'table', ciibi: 'porte', muendu: 'lampe', kanti: 'seau', musulu: 'riviere' };

const ngalula = (pose, regard, bulle = null, tient = null) => Pe('Ngalula', 'ado', 'f', 'pagne', 'brun', 'foulard', pose, regard, tient, bulle);
const kanku = (pose, regard, bulle = null, tient = null) => Pe('Kanku', 'enfant', 'm', 'tshirt', 'brun', 'ras', pose, regard, tient, bulle);
const mujinga = (pose, regard, bulle = null) => Pe('Mujinga', 'ado', 'f', 'robe', 'miel', 'tresses', pose, regard, null, bulle);
const ngandu = (pose, regard, bulle = null, tient = null) => Pe('Mamu Ngandu', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);

export default [
  // l1 : Chez nous
  {
    scene: {
      decor: 'chambre', moment: 'soir', paysage: 'savane',
      personnages: [
        mujinga('parle', 'droite', 'Kadi muendu udi penyi ?'),
        ngalula('montre', 'gauche', 'Muendu udi pa mesa.')
      ],
      objets: ['lit', 'lampe', 'table', 'moustiquaire'],
      recit: "Les vacances commencent à Mwene-Ditu. Mujinga, la cousine de Kananga, vient d'arriver avec son sac. Le soir, Ngalula lui montre la chambre où elles dormiront toutes les deux.",
      echange: [
        E('Ngalula', 'Mujinga, bulalu budi mu cibambalu.', 'Mujinga, le lit est dans la chambre.'),
        E('Mujinga', 'Kadi muendu udi penyi ?', 'Et la lampe, elle est où ?'),
        E('Ngalula', 'Muendu udi pa mesa.', 'La lampe est sur la table.')
      ]
    },
    situations: [
      S("Ta tante demande où est ta mère. Elle est dans la cuisine.", ['Mamu udi mu cikuku.', 'Mamu udi mu cibambalu.', 'Mamu udi ku cisalu.'], 0, "cikuku, la cuisine. cibambalu, c'est la chambre, et cisalu, le marché."),
      S("Ton petit frère cherche le seau pour aller puiser. Il est dans la cuisine.", ['Kanti kadi mu cikuku.', 'Muendu udi mu cikuku.', 'Kanti kadi mu cibambalu.'], 0, "kanti, le seau, avec son verbe kadi. Muendu, c'est la lampe."),
      S("Un visiteur demande où se trouve votre maison. Elle est à Mwene-Ditu.", ['Nzubu wetu udi mu Mwene-Ditu.', 'Nzubu wetu udi mu Kananga.', 'Ciibi cia nzubu.'], 0, "nzubu wetu, notre maison, puis le lieu. « Ciibi cia nzubu », la porte de la maison, ne répond pas à la question."),
      S("La nuit tombe et tu cherches la lampe à pétrole. Tu demandes où elle est.", ['Muendu udi penyi ?', 'Muendu udi pa mesa.', 'Bulalu budi penyi ?'], 0, "penyi ? pour demander où. « Muendu udi pa mesa », c'est la réponse qu'on te fera.")
    ],
    phrases: [
      P('Muendu udi penyi ?', 'Où est la lampe ?', { vf: ['La lampe est où ?'] }),
      P('Nkuasa ibidi idi mu cikuku.', 'Deux chaises sont dans la cuisine.', { vf: ['Il y a deux chaises dans la cuisine.'] }),
      P('Bulalu budi penyi ?', 'Où est le lit ?')
    ],
    plusLoin: [
      M('lupangu', 'la parcelle, la cour clôturée'),
      M('muci', 'arbre (pluriel : mici)'),
      M('mudilu', 'le feu'),
      M('dikala', 'charbon de bois', true),
      M('dibue', 'pierre, caillou')
    ]
  },
  // l2 : Du matin au soir
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'savane',
      personnages: [
        mujinga('parle', 'droite', 'Kanku udi penyi ?'),
        ngalula('debout', 'gauche', 'Kanku udi ulala.', 'bassine'),
        ngandu('parle', 'gauche', 'Tudi tujuka mu dinda !', 'balai')
      ],
      objets: ['seau', 'mbabula'],
      recit: "Six heures du matin. Mamu Ngandu balaie déjà la cour, Ngalula se lave le visage au-dessus d'une bassine. Mujinga cherche le petit Kanku, qui n'est pas encore sorti.",
      echange: [
        E('Mujinga', 'Kanku udi penyi ?', 'Où est Kanku ?'),
        E('Ngalula', 'Kanku udi ulala.', 'Kanku dort.'),
        E('Mamu Ngandu', 'Tudi tujuka mu dinda !', 'Chez nous, on se lève le matin !')
      ]
    },
    situations: [
      S("Ton ami t'appelle à six heures du matin. Tu viens tout juste d'ouvrir les yeux.", ['Ndi mbika.', 'Ndi ndala.', 'Ndi ngowa mayi.'], 0, "ndi mbika, je me réveille. Ndi ndala, je dors, ce serait faux puisque tu réponds au téléphone !"),
      S("Ta grand-mère demande ce que fait ta mère. Elle balaie la maison.", ['Mamu udi ukomba nzubu.', 'Mamu udi ulamba biakudia.', 'Bana badi balala dilolo.'], 0, "ukomba, de kukomba, balayer. Ulamba, c'est faire la cuisine."),
      S("Le soir, un voisin passe et demande où sont les enfants. Ils dorment déjà.", ['Bana badi balala.', 'Bana badi badia.', 'Tudi tujuka mu dinda.'], 0, "balala, de kulala, dormir. Badia, ce serait manger."),
      S("Ta cousine demande à quel moment vous mangez dans la journée. Chez vous, c'est à midi.", ['Tudi tudia mu midi.', 'Tudi tujuka mu dinda.', 'Bana badi balala dilolo.'], 0, "tudi tudia, nous mangeons, mu midi, à midi. Les deux autres parlent du lever et du coucher.")
    ],
    phrases: [
      P('Udi wenza cinyi ?', 'Que fais-tu ?', { vf: ["Qu'est-ce que tu fais ?"] }),
      P('Tatu udi ukomba nzubu.', 'Papa balaie la maison.'),
      P('Ndi ndala dilolo.', 'Je me couche le soir.', { vf: ['Je dors le soir.'] })
    ],
    plusLoin: [
      M('kulota', 'rêver'),
      M('kuteleja', 'écouter'),
      M('kuenda', 'marcher'),
      M('kuseka', 'rire'),
      M('bitala', 'le chant du coq, avant le jour', true)
    ]
  },
  // l3 : Le présent : ndi ndia
  {
    scene: {
      decor: 'salon', moment: 'matin', paysage: 'savane',
      personnages: [
        ngandu('parle', 'droite', 'Lelu tudi tukomba nzubu !', 'balai'),
        ngalula('parle', 'gauche', 'Kanku, udi wenza cinyi ?'),
        kanku('debout', 'gauche', 'Ndi mvuala bilamba !')
      ],
      objets: ['chaise', 'seau', 'television'],
      recit: "Samedi, huit heures. Mamu Ngandu pousse les fauteuils contre le mur : c'est le grand ménage. Ngalula cherche Kanku, qui sort de la chambre à moitié habillé.",
      echange: [
        E('Mamu Ngandu', 'Lelu tudi tukomba nzubu !', "Aujourd'hui, nous balayons la maison !"),
        E('Ngalula', 'Kanku, udi wenza cinyi ?', "Kanku, qu'est-ce que tu fais ?"),
        E('Kanku', 'Ndi mvuala bilamba !', "Je m'habille !")
      ]
    },
    situations: [
      S("Ton père t'appelle pendant que tu enfiles ta chemise. Il demande ce que tu fais.", ['Ndi mvuala bilamba.', 'Ndi nkomba nzubu.', 'Ndi ndala.'], 0, "ndi mvuala, je m'habille : le n- de « je » devient m- devant v."),
      S("Tu entres dans la cuisine ; ta sœur remue quelque chose dans la marmite. Tu veux savoir ce qu'elle fait.", ['Udi wenza cinyi ?', 'Ndi ngenza cinyi ?', 'Badi benza cinyi ?'], 0, "Tu parles à ta sœur : udi wenza, tu fais. Benza, c'est « ils font »."),
      S("Un ami te propose un match de foot. Tu ne peux pas : aujourd'hui, vous balayez la maison.", ['Lelu tudi tukomba nzubu.', 'Butuku badi balala.', 'Ndi ngowa mayi.'], 0, "lelu, aujourd'hui, et tudi tukomba, nous balayons : voilà ton excuse."),
      S("Ton petit frère demande ce que font les gens la nuit.", ['Butuku badi balala.', 'Lelu tudi tukomba nzubu.', 'Ndi mbika mu dinda.'], 0, "butuku, la nuit, badi balala, ils dorment.")
    ],
    phrases: [
      P('Kanku udi wenza cinyi ?', 'Que fait Kanku ?', { vf: ["Qu'est-ce que Kanku fait ?"] }),
      P('Tudi tunua mayi.', "Nous buvons de l'eau."),
      P('Badi bakomba nzubu.', 'Ils balaient la maison.'),
      P('Mpindieu ndi ndia bidia.', 'Maintenant, je mange du bidia.')
    ]
  },
  // l4 : Les corvées du matin
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'savane',
      personnages: [
        ngalula('parle', 'droite', 'Kanku, mulala bishi ?', 'balai'),
        kanku('debout', 'gauche', 'Ndi ngowa mayi.', 'bassine')
      ],
      objets: ['seau', 'bidon', 'mbabula'],
      recit: "Mwene-Ditu, très tôt le matin ; le ciel est encore gris au-dessus de la savane. Ngalula, l'aînée, sort dans la cour pour partager les corvées avec son petit frère Kanku."
    },
    situations: [
      S("Ta petite sœur finit de se laver. Tu lui dis d'aller ensuite puiser de l'eau à la rivière.", ['Pashishe, sunaku mayi ku musulu.', 'Kudi nkunyi anyi ?', 'Ndi nkomba nzubu.'], 0, "pashishe, ensuite, puis sunaku, va puiser (avec le -ku poli). Musulu, la rivière.", true),
      S("Ta tante veut allumer le feu. Tu veux savoir s'il y a du bois.", ['Kudi nkunyi anyi ?', 'Kakuena nkunyi to.', 'Angataku nkunyi.'], 0, "kudi… anyi ?, est-ce qu'il y a ? « Kakuena nkunyi to » affirme qu'il n'y en a pas."),
      S("Il n'y a plus de bois dans la cuisine. Tu le dis à ta mère.", ['Kakuena nkunyi to.', 'Kudi nkunyi anyi ?', 'Ndi ngowa mayi.'], 0, "kakuena… to, il n'y a pas. Tu n'as pas à le demander : tu as vu qu'il n'y en avait plus."),
      S("Ta grande sœur te demande de balayer la cour. Tu acceptes avec respect.", ['Bimpe, mukulu wanyi !', 'Kakuena nkunyi to.', 'Ndi ngowa mayi.'], 0, "« Bimpe, mukulu wanyi », d'accord, mon aînée : c'est la réponse de Kanku à Ngalula dans le dialogue.")
    ]
  }
];
