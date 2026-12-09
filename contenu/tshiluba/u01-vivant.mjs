// Unité 1, version 2. Le feuilleton : un dimanche à Mbuji-Mayi. Kabeya salue
// ses parents dans la parcelle, puis Tatu Mukendi à son kiosque, une vieille
// maman devant l'église, et rend visite l'après-midi à Mamu Ngalula.
import { P, Pe, E, S, M } from './h.mjs';

export const images = { tatu: 'pere', mamu: 'mere' };

const kabeya = (pose, regard, bulle = null, tenue = 'tshirt') => Pe('Kabeya', 'ado', 'm', tenue, 'brun', 'courts', pose, regard, null, bulle);

export default [
  // l1 : Moyo !
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        kabeya('salue', 'droite', 'Moyo wenu !'),
        Pe('Tatu Kalonji', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'assis', 'gauche', null, 'Eyo, moyo !'),
        Pe('Mamu Mujinga', 'adulte', 'f', 'pagne', 'brun', 'foulard', 'assis', 'gauche', null, 'Moyo webe, Kabeya !')
      ],
      objets: ['chaise', 'seau'],
      recit: "Dimanche, sept heures du matin, dans une parcelle de Mbuji-Mayi. Kabeya sort de la maison. Son père, Tatu Kalonji, et sa mère, Mamu Mujinga, sont déjà assis sous le manguier.",
      echange: [
        E('Kabeya', 'Moyo wenu !', 'Bonjour à vous !'),
        E('Tatu Kalonji', 'Eyo, moyo !', 'Oui, bonjour !'),
        E('Mamu Mujinga', 'Moyo webe, Kabeya !', 'Bonjour à toi, Kabeya !')
      ]
    },
    situations: [
      S("Tu entres dans la cour où ta tante prend le frais avec ses trois enfants. Tu salues tout le monde d'un coup.", ['Moyo wenu !', 'Moyo webe, mamu !', 'Malu kayi, tatu ?'], 0, "« Moyo webe » ne salue qu'une seule personne. Avec wenu, « votre », tu salues tout le groupe. Et « Malu kayi ? » vient après le bonjour, pas à sa place."),
      S("Un vieux papa du quartier te lance « Moyo ! » en passant devant ta parcelle. Tu lui rends son salut.", ['Eyo, moyo !', 'To, mamu.', 'Moyo wenu !'], 0, "À « Moyo ! », on répond « Eyo, moyo ! ». « Moyo wenu » salue un groupe, et « To, mamu » dit non à une femme."),
      S("Tu viens de saluer la vendeuse de pain. Tu veux maintenant savoir comment vont les choses chez elle.", ['Malu kayi, mamu ?', 'Moyo webe, mamu !', 'Eyo, moyo !'], 0, "Le bonjour est déjà fait. « Malu kayi ? », quelles affaires, demande les nouvelles."),
      S("Ta mère te demande si tu as déjà balayé la cour. Tu ne l'as pas encore fait.", ['To, mamu.', 'Eyo, mamu.', 'Moyo, mamu !'], 0, "« To », c'est non. « Eyo » serait un mensonge, et « Moyo » un bonjour, alors que vous êtes ensemble depuis le matin.")
    ],
    phrases: [
      P('Moyo, mamu !', 'Bonjour, maman !', { vf: ['Bonjour, madame !'] }),
      P('Eyo, tatu.', 'Oui, papa.', { vf: ['Oui, monsieur.'] }),
      P('Malu kayi, mamu ?', 'Quelles nouvelles, maman ?', { vf: ['Comment ça va, maman ?'] }),
      P('Moyo webe, tatu !', 'Bonjour à toi, papa !', { vf: ['Bonjour, monsieur !'] })
    ],
    plusLoin: [
      M('mulunda', 'ami (pluriel : balunda)'),
      M('muenyi', 'visiteur, invité, étranger (pluriel : benyi)'),
      M('kuela moyo', 'saluer (mot à mot « lancer la vie »)', true),
      M('mfumu', 'chef'),
      M('nsongalume', 'jeune homme', true),
      M('nsongakaji', 'jeune fille', true)
    ]
  },
  // l2 : Ça va, merci
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        kabeya('parle', 'droite', 'Moyo, tatu ! Malu kayi ?'),
        Pe('Tatu Mukendi', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'assis', 'gauche', 'telephone', 'Malu mimpe. Kadi wewe ?')
      ],
      objets: ['chaise'],
      recit: "Un peu plus tard, Kabeya descend la rue en terre rouge du quartier. Devant son kiosque de crédit téléphonique, Tatu Mukendi lui fait signe de la main.",
      echange: [
        E('Kabeya', 'Moyo, tatu ! Malu kayi ?', 'Bonjour, papa ! Quelles nouvelles ?'),
        E('Tatu Mukendi', 'Malu mimpe. Kadi wewe ?', 'Ça va bien. Et toi ?'),
        E('Kabeya', 'Ndi bimpe be, tuasakidila.', 'Je vais très bien, merci.')
      ]
    },
    situations: [
      S("Ta voisine te demande « Malu kayi ? ». Tout va bien chez vous.", ['Malu mimpe, mamu.', 'Malu kayi, mamu ?', 'Shala bimpe, mamu !'], 0, "Elle a posé la question, tu donnes la réponse : « Malu mimpe », de bonnes nouvelles. Lui renvoyer « Malu kayi ? » sans répondre, ce serait l'esquiver, et « Shala bimpe » sert à partir."),
      S("Ton oncle te tend un sachet de beignets tout chauds. Tu le remercies.", ['Tuasakidila, tatu !', 'Ndi bimpe, tatu.', 'Moyo, tatu !'], 0, "Pour remercier, c'est « tuasakidila ». « Ndi bimpe » répond à une question sur ta santé."),
      S("Tu quittes l'atelier du menuisier ; lui reste à son travail.", ['Shala bimpe, tatu !', 'Moyo, tatu !', 'Malu mimpe, tatu.'], 0, "Tu pars, il reste : tu lui souhaites de « bien rester », shala bimpe. « Moyo », c'était pour arriver."),
      S("Ton ami te demande comment tu vas. Depuis hier, tu as un peu mal à la tête : ça va, sans plus.", ['Ndi bimpe kakese.', 'Bimpe be !', 'Shala bimpe !'], 0, "kakese, « un peu », dit que ça va à moitié. « Bimpe be », très bien, serait trop beau.")
    ],
    phrases: [
      P('Malu mimpe, kadi wewe ?', 'Ça va bien, et toi ?', { vf: ['Bonnes nouvelles, et toi ?'] }),
      P('Tuasakidila be, tatu !', 'Merci beaucoup, papa !', { vf: ['Merci beaucoup, monsieur !'] }),
      P('Shala bimpe, mamu !', 'Au revoir, maman !', { vf: ['Au revoir, madame !'] })
    ],
    plusLoin: [
      M('tuasanka', 'nous sommes contents (réponse à « tuasakidila »)'),
      M('shalayi bimpe', 'au revoir (à plusieurs personnes qui restent)'),
      M('bulelela', 'vraiment ; la vérité'),
      M('lupandu', 'la santé, le salut')
    ]
  },
  // l3 : Les mots de la politesse
  {
    scene: {
      decor: 'eglise', moment: 'matin', paysage: 'terre-rouge',
      personnages: [
        kabeya('parle', 'droite', 'Mulala bishi, mamu ?', 'chemise'),
        Pe('Mamu Kabedi', 'aine', 'f', 'pagne', 'cacao', 'gris', 'ecoute', 'gauche', null, 'Bimpe, kadi wewe ?')
      ],
      objets: ['livre'],
      recit: "Huit heures, devant l'église du quartier. Les familles arrivent endimanchées pour la prière ; Kabeya aperçoit Mamu Kabedi, une vieille maman que toute la paroisse connaît.",
      echange: [
        E('Kabeya', 'Mulala bishi, mamu ?', 'Tu as bien dormi, maman ?'),
        E('Mamu Kabedi', 'Bimpe, kadi wewe ?', 'Bien, et toi ?'),
        E('Kabeya', 'Bimpe, tuasakidila.', 'Bien, merci.')
      ]
    },
    situations: [
      S("Six heures du matin. Ton grand-père sort de sa chambre et te trouve dans la cour.", ['Mulala bishi, tatu ?', 'Netumonangane, tatu !', 'Waya bimpe, tatu !'], 0, "Le matin, on demande comment l'autre a dormi. « Netumonangane » et « waya bimpe » servent à se quitter."),
      S("Ton camarade rentre chez lui après les devoirs faits ensemble chez toi. Toi, tu restes à la maison.", ['Waya bimpe !', 'Shala bimpe !', 'Mulala bishi ?'], 0, "C'est lui qui part : tu lui dis « Waya bimpe », va bien. « Shala bimpe », c'est lui qui te le dira, à toi qui restes.", true),
      S("Tu dois demander un service à un monsieur que tu ne connais pas. Tu commences par la formule polie.", ['Ndi nkulomba, tatu.', 'Tuasakidila, tatu.', 'Shala bimpe, tatu.'], 0, "« Ndi nkulomba », je te demande : c'est ainsi qu'on ouvre une demande. « Tuasakidila » viendra après, quand il t'aura rendu le service."),
      S("Ta cousine repart pour Kananga. Vous vous reverrez aux vacances.", ['Netumonangane !', 'Mulala bishi ?', 'Moyo wenu !'], 0, "« Netumonangane », nous nous reverrons. Les deux autres sont des salutations d'arrivée.")
    ],
    phrases: [
      P('Mulala bishi, tatu ?', 'Tu as bien dormi, papa ?', { vf: ['Bonjour, papa, bien dormi ?'] }),
      P('Netumonangane, mamu !', 'À bientôt, maman !')
    ]
  },
  // l4 : Visite chez Mamu Ngalula
  {
    scene: {
      decor: 'parcelle', moment: 'midi', paysage: 'terre-rouge',
      personnages: [
        kabeya('salue', 'droite', 'Konkonko !', 'chemise'),
        Pe('Mamu Ngalula', 'adulte', 'f', 'pagne', 'noisette', 'chignon', 'parle', 'gauche', null, 'Nganyi ?')
      ],
      objets: ['porte', 'chaise'],
      recit: "Dimanche, trois heures de l'après-midi. Kabeya pousse le portail de Mamu Ngalula, une amie de sa mère, et s'arrête devant la porte de la maison."
    },
    situations: [
      S("Tu arrives devant la porte fermée d'une voisine. Tu t'annonces.", ['Konkonko !', 'Buelaku !', 'Sombaku !'], 0, "« Konkonko », toc toc, c'est le visiteur qui le dit. « Buelaku » et « sombaku », c'est la maîtresse de maison qui te les dira."),
      S("On frappe chez toi, mais tu ne vois pas qui est derrière la porte.", ['Nganyi ?', 'Konkonko !', 'Netumonangane !'], 0, "« Nganyi ? », qui est là ? « Konkonko », c'est ce que dit celui qui frappe."),
      S("Ton oncle arrive chez vous et reste debout à l'entrée du salon. Tu l'invites à entrer et à s'asseoir.", ['Buelaku, sombaku, tatu.', 'Shala bimpe, tatu.', 'Mulala bishi, tatu ?'], 0, "buelaku, entre donc ; sombaku, assieds-toi donc. La finale -ku rend l'invitation polie."),
      S("Tu t'appelles Kabeya. Tu frappes chez Mamu Ngalula et elle demande « Nganyi ? ». Tu te présentes.", ['Kabeya, mamu.', 'Konkonko !', 'Buelaku, mamu.'], 0, "On te demande qui tu es : tu donnes ton nom, avec « mamu » par respect. Tu as déjà dit « konkonko », et « buelaku », c'est à elle de le dire.")
    ]
  }
];
