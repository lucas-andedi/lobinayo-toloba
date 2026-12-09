// Unité 13, version 2. Le feuilleton : les vacances de Kambale, venu de Goma,
// chez son grand-père Babu Paluku, dans un village près de Rutshuru. Le tour
// de la parcelle, un serpent sur le chemin du champ avec sa cousine Masika,
// les lapins de Babu, et une journée à garder les chèvres.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  mbwa: 'chien', paka: 'chat', kuku: 'poule', mbuzi: 'chevre', nguruwe: 'cochon', ngombe: 'vache',
  tumbili: 'singe', nyoka: 'serpent', mamba: 'crocodile', ndege: 'oiseau', mbu: 'moustique',
};

const kambale = (pose, regard, bulle, tient = null) => P('Kambale', 'ado', 'm', 'tshirt', 'brun', 'courts', pose, regard, tient, bulle);
const babu = (pose, regard, bulle, tient = null) => P('Babu Paluku', 'aine', 'm', 'chemise', 'noisette', 'gris', pose, regard, tient, bulle);
const masika = (pose, regard, bulle) => P('Masika', 'ado', 'f', 'pagne', 'cacao', 'tresses', pose, regard, null, bulle);

export default [
  // l1 : Les animaux de la parcelle
  {
    scene: {
      decor: 'parcelle', moment: 'matin', paysage: 'volcan',
      personnages: [
        babu('montre', 'droite', 'Hawa ni wanyama wangu.'),
        kambale('parle', 'gauche', 'Una mbuzi wangapi?'),
      ],
      objets: ['poule', 'chevre', 'chien'],
      recit: "Les vacances. Kambale, venu de Goma, arrive chez son grand-père, dans un village près de Rutshuru. Babu Paluku lui fait faire le tour de la parcelle.",
      echange: [
        E('Babu Paluku', 'Karibu, Kambale! Hawa ni wanyama wangu.', 'Bienvenue, Kambale ! Voici mes animaux.'),
        E('Kambale', 'Babu, una mbuzi wangapi?', 'Grand-père, tu as combien de chèvres ?'),
        E('Babu Paluku', "Mbuzi kumi, ng'ombe sita, na kuku ishirini.", 'Dix chèvres, six vaches, et vingt poules.'),
      ],
    },
    situations: [
      S("Un voisin te demande combien de chèvres a ton grand-père. Il en a deux.", ['Babu ana mbuzi wawili.', 'Babu ana mbuzi kumi.', "Babu ana ng'ombe wawili."], "Mbuzi : les chèvres ; wawili : deux. Ng'ombe, ce sont les vaches."),
      S("Le coq chante, mais tu ne le vois pas. Tu demandes où il est.", ['Jogoo yuko wapi?', 'Mbwa yuko wapi?', 'Jogoo ni mweupe.'], "Jogoo : le coq. Pour un animal, on demande « yuko wapi ? », comme pour une personne."),
      S("Ta petite sœur demande ce que mange le chat.", ['Paka anakula samaki.', 'Paka anakunywa maji.', 'Mbwa anakula samaki.'], "Paka : le chat ; anakula samaki : il mange du poisson."),
    ],
    phrases: [
      p('Wanyama wako wapi?', 'Où sont les animaux ?'),
      p('Kuku wangu ni mweusi.', 'Ma poule est noire.'),
    ],
    plusLoin: [
      L('kondoo', 'mouton'),
      L('bata', 'canard'),
      L('punda', 'âne'),
      L('farasi', 'cheval'),
      L('kifaranga', 'poussin'),
    ],
  },
  // l2 : Les animaux de la brousse
  {
    scene: {
      decor: 'champ', moment: 'midi', paysage: 'volcan',
      personnages: [
        masika('montre', 'droite', 'Hatari! Nyoka yuko pale!'),
        kambale('ecoute', 'gauche', 'Ninaogopa nyoka!'),
      ],
      objets: ['serpent', 'oiseau', 'arbre'],
      recit: "Midi. Sa cousine Masika emmène Kambale au champ, au pied du volcan. Sur le sentier, quelque chose glisse dans l'herbe.",
      echange: [
        E('Masika', 'Hatari! Nyoka yuko pale!', 'Attention ! Il y a un serpent là-bas !'),
        E('Kambale', 'Wapi? Ninaogopa nyoka!', "Où ? J'ai peur des serpents !"),
        E('Masika', 'Usiogope, amekimbia.', "N'aie pas peur, il s'est sauvé."),
      ],
    },
    situations: [
      S("Sur le sentier, tu vois un serpent juste devant ton ami.", ['Hatari! Nyoka yuko pale!', 'Ninaona ndege watatu.', 'Tumbili anaiba chakula.'], "Hatari : danger ! Nyoka : le serpent."),
      S("Tu te grattes le bras au réveil. Ta mère demande ce qui t'arrive.", ['Mbu ameniuma.', 'Mdudu mdogo yuko kitandani.', 'Nyoka ameniuma.'], "Mbu, le moustique, pique la nuit : mbu ameniuma, un moustique m'a piqué."),
      S("Au bord de la rivière, un petit veut se baigner là où vivent les crocodiles.", ['Hatari! Mamba wanakaa hapa.', 'Tembo wanakunywa maji ziwani.', 'Simba ni mnyama mkubwa.'], "Mamba : les crocodiles. Wanakaa hapa : ils vivent ici."),
    ],
    phrases: [
      p('Usiogope, nyoka amekimbia.', "N'aie pas peur, le serpent s'est sauvé."),
      p('Simba anakula nyama.', 'Le lion mange de la viande.'),
    ],
    plusLoin: [
      L('chui', 'léopard'),
      L('nyati', 'buffle'),
      L('twiga', 'girafe'),
      L('fisi', 'hyène'),
      L('sokwe', 'chimpanzé'),
      L('inzi', 'mouche'),
      L('mchwa', 'termites'),
      L('buibui', 'araignée'),
    ],
  },
  // l3 : Un chien, deux chiens
  {
    scene: {
      decor: 'parcelle', moment: 'soir', paysage: 'volcan',
      personnages: [
        kambale('montre', 'droite', 'Paka amekamata panya!'),
        babu('rit', 'gauche', 'Vizuri! Paka ni rafiki yangu.'),
      ],
      objets: ['chat', 'chevre'],
      recit: "Le soir, derrière la maison, Babu Paluku montre à Kambale les cages de ses lapins. Le chat passe devant eux, une souris dans la gueule.",
      echange: [
        E('Kambale', 'Babu, unafuga sungura pia?', 'Grand-père, tu élèves aussi des lapins ?'),
        E('Babu Paluku', 'Ndiyo, sungura wanne.', 'Oui, quatre lapins.'),
        E('Kambale', 'Angalia! Paka amekamata panya!', 'Regarde ! Le chat a attrapé une souris !'),
        E('Babu Paluku', 'Vizuri! Paka ni rafiki yangu.', 'Très bien ! Le chat est mon ami.'),
      ],
    },
    situations: [
      S("Ton ami de Kinshasa demande ce que fait ton grand-père. Il élève des chèvres.", ['Babu anafuga mbuzi.', 'Babu anakula mbuzi.', 'Babu anauza mbuzi.'], "Kufuga : élever des animaux."),
      S("Tu montres deux papillons à ta petite sœur.", ['Angalia vipepeo wawili!', 'Angalia kipepeo mmoja!', 'Angalia ndege wawili!'], "Vipepeo, pluriel de kipepeo, avec l'accord des personnes : wawili."),
      S("Il y a des rats dans la cuisine. Tu préviens ta mère.", ['Mama, panya wako jikoni!', 'Mama, paka yuko jikoni!', 'Mama, panya amekimbia.'], "Panya wako jikoni : il y a des rats à la cuisine. Wako : l'accord des personnes, au pluriel."),
    ],
    phrases: [
      p('Sungura wanne wako hapa.', 'Il y a quatre lapins ici.'),
    ],
  },
  // l4 : Garder les chèvres (dialogue)
  {
    scene: {
      decor: 'champ', moment: 'matin', paysage: 'volcan',
      personnages: [
        babu('parle', 'droite', 'Leo utawachunga wewe.'),
        kambale('ecoute', 'gauche', 'Mbuzi wangapi wako nje?'),
      ],
      objets: ['chevre', 'arbre', 'riviere'],
      recit: "Le lendemain, au lever du jour. Les dix chèvres bêlent devant l'enclos, et Babu Paluku a décidé que Kambale était assez grand pour les garder seul.",
    },
    situations: [
      S("Ton grand-père te demande d'aller garder les chèvres. Tu acceptes.", ['Haya, ninakwenda kuchunga mbuzi.', 'Sitaki kuchunga mbuzi.', 'Mbuzi wako nje.'], "Haya : d'accord. Kuchunga mbuzi : garder les chèvres."),
      S("Ton cousin veut toucher une ruche. Tu le préviens.", ['Hatari! Kuna nyuki.', 'Ninapenda asali sana.', 'Nyuki wanafanya asali.'], "Hatari : attention ! Kuna nyuki : il y a des abeilles."),
      S("Ta grand-mère te propose du pain avec du miel. Tu acceptes avec plaisir.", ['Asante, ninapenda asali!', 'Hapana, ninaogopa nyuki.', 'Nyuki ni wadogo.'], "Ninapenda asali : j'aime le miel."),
    ],
  },
];
