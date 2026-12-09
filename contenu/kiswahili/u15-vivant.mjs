// Unité 15, version 2. Le feuilleton : la famille de Mama Kavira, à Butembo.
// Kahambu tient l'étal de fruits au marché, sème le maïs avec sa mère aux
// premières pluies, récolte les pommes de terre, puis sa mère négocie la
// récolte avec Bwana Kasereka, un acheteur qui revend à Goma.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  embe: 'mangue', parachichi: 'avocat', chungwa: 'orange', ndizi: 'banane', nanasi: 'ananas',
  mahindi: 'mais', muhogo: 'manioc', karanga: 'arachide',
};

const kahambu = (pose, regard, bulle, tient = null) => P('Kahambu', 'ado', 'f', 'pagne', 'ebene', 'nattes', pose, regard, tient, bulle);
const kavira = (pose, regard, bulle, tient = null) => P('Mama Kavira', 'adulte', 'f', 'pagne', 'cacao', 'foulard', pose, regard, tient, bulle);

export default [
  // l1 : Les fruits
  {
    scene: {
      decor: 'marche', moment: 'matin', paysage: 'aucun',
      personnages: [
        P('Mama Neema', 'adulte', 'f', 'robe', 'brun', 'chignon', 'parle', 'droite', null, 'Embe hili ni bivu?'),
        kahambu('montre', 'gauche', 'Ndiyo, ni bivu sana.', 'mangue'),
      ],
      objets: ['mangue', 'avocat', 'ananas', 'banane'],
      recit: "Samedi matin, au marché de Butembo. Kahambu tient l'étal de fruits de sa mère : mangues, avocats et ananas empilés sur une bâche.",
      echange: [
        E('Mama Neema', 'Embe hili ni bivu?', 'Cette mangue est mûre ?'),
        E('Kahambu', 'Ndiyo, mama, ni bivu sana.', 'Oui, madame, elle est bien mûre.'),
        E('Mama Neema', 'Na parachichi ni bei gani?', "Et l'avocat, c'est combien ?"),
        E('Kahambu', 'Faranga mia tano.', 'Cinq cents francs.'),
      ],
    },
    situations: [
      S("Au marché, tu veux savoir si une mangue est mûre.", ['Embe hili ni bivu?', 'Embe hili ni bei gani?', 'Ninapenda maembe sana.'], "Bivu : mûr. « Ni bei gani ? », ce serait le prix."),
      S("Ton petit frère mord dans un ananas encore vert. Tu lui dis qu'il n'est pas mûr.", ['Nanasi hili si bivu.', 'Nanasi hili ni tamu.', 'Ninataka nanasi.'], "Si bivu : pas mûr."),
      S("La vendeuse te demande combien de bananes tu veux. Tu en veux deux.", ['Ninataka ndizi mbili.', 'Ninataka ndizi tano.', 'Ndizi hizi ni tamu.'], "Ndizi mbili : deux bananes. Un fruit n'est pas un animal : mbili, et non wawili."),
    ],
    phrases: [
      p('Ninataka ndizi mbili.', 'Je veux deux bananes.'),
      p('Maembe mengi ni mabivu.', 'Beaucoup de mangues sont mûres.'),
    ],
    plusLoin: [
      L('mwembe', 'manguier'),
      L('pera', 'goyave'),
      L('limau', 'citron'),
      L('fenesi', 'jacque'),
      L('nazi', 'noix de coco'),
      L('tikiti', 'pastèque'),
      L('miwa', 'canne à sucre'),
    ],
  },
  // l2 : Au champ
  {
    scene: {
      decor: 'champ', moment: 'matin', paysage: 'aucun',
      personnages: [
        kavira('parle', 'droite', 'Leo tunapanda mahindi.', 'mais'),
        kahambu('ecoute', 'gauche', 'Na karanga, mama?'),
      ],
      objets: ['mais', 'arachide', 'manioc'],
      recit: "Septembre, les premières pluies sont tombées. Kahambu et sa mère, Mama Kavira, sont au champ dès l'aube, sur la colline derrière la maison.",
      echange: [
        E('Mama Kavira', 'Leo tunapanda mahindi.', "Aujourd'hui, nous semons le maïs."),
        E('Kahambu', 'Na karanga, mama?', 'Et les arachides, maman ?'),
        E('Mama Kavira', 'Karanga tutapanda kesho.', 'Les arachides, nous les sèmerons demain.'),
      ],
    },
    situations: [
      S("Ton ami de Kinshasa te demande ce que fait ta mère au champ en septembre. Elle sème le maïs.", ['Mama anapanda mahindi.', 'Mama anavuna mahindi.', 'Mama ananunua mahindi.'], "Kupanda : semer, planter. Kuvuna : récolter."),
      S("On te demande où se trouve le champ de ta famille. Il est sur la colline.", ['Shamba letu liko mlimani.', 'Shamba letu ni kubwa.', 'Tunalima shamba.'], "Liko mlimani : il est sur la colline. Liko, parce que shamba est de la famille ji-/ma-."),
      S("Le voisin demande ce que vous faites cette semaine au champ. Vous récoltez les pommes de terre.", ['Tunavuna viazi.', 'Tunapanda viazi.', 'Tunauza karanga.'], "Kuvuna : récolter. Kupanda, ce serait semer."),
    ],
    phrases: [
      p('Mashamba mengi yako mlimani.', 'Beaucoup de champs sont sur les collines.'),
      p('Ninapanda karanga leo.', "Je sème des arachides aujourd'hui."),
    ],
    plusLoin: [
      L('mavuno', 'récolte'),
      L('mbegu', 'semence, graine'),
      L('mbolea', 'engrais, fumier'),
      L('mtama', 'sorgho'),
      L('mpunga', 'riz (en herbe, non décortiqué)'),
      L('kabichi', 'chou'),
    ],
  },
  // l3 : Beaucoup, peu, tout
  {
    scene: {
      decor: 'champ', moment: 'midi', paysage: 'aucun',
      personnages: [
        kahambu('rit', 'droite', 'Tumevuna viazi vingi!'),
        kavira('parle', 'gauche', 'Hapana, tutakula vichache.'),
      ],
      objets: ['bassine', 'seau'],
      recit: "Décembre, la récolte des pommes de terre. Depuis le matin, Kahambu et sa mère remplissent les sacs de jute alignés au bout du champ.",
      echange: [
        E('Kahambu', 'Mama, tumevuna viazi vingi!', 'Maman, nous avons récolté beaucoup de pommes de terre !'),
        E('Mama Kavira', 'Ndiyo, magunia kumi!', 'Oui, dix sacs !'),
        E('Kahambu', 'Tutauza viazi vyote?', 'Nous allons vendre toutes les pommes de terre ?'),
        E('Mama Kavira', 'Hapana, tutakula vichache.', 'Non, nous en mangerons quelques-unes.'),
      ],
    },
    situations: [
      S("Ta tante demande s'il reste beaucoup d'arachides. Il en reste peu.", ['Karanga ni chache.', 'Karanga ni nyingi.', 'Karanga zote ni zako.'], "Chache : peu nombreuses. Nyingi, ce serait beaucoup."),
      S("Ton père demande où sont les ouvriers. Ils sont tous au champ.", ['Wote wako shambani.', 'Wachache wako shambani.', 'Mmoja yuko shambani.'], "Wote : tous. Wachache : quelques-uns seulement."),
      S("Tu offres à ta grand-mère un panier de mangues : il est tout entier pour elle.", ['Kikapu chote ni chako, bibi.', 'Kikapu changu ni kidogo, bibi.', 'Vikapu vyote ni vyangu, bibi.'], "Chote : tout entier. Chako : à toi."),
    ],
    phrases: [
      p('Vikapu vyote viko hapa.', 'Tous les paniers sont ici.'),
    ],
  },
  // l4 : Vendre la récolte (dialogue)
  {
    scene: {
      decor: 'marche', moment: 'midi', paysage: 'aucun',
      personnages: [
        kavira('parle', 'droite', 'Pima gunia hili kwanza.'),
        P('Bwana Kasereka', 'adulte', 'm', 'chemise', 'brun', 'casquette', 'ecoute', 'gauche', 'argent', 'Ni ghali mno!'),
      ],
      objets: ['argent'],
      recit: "Le lendemain, au marché de Butembo. Les dix sacs de Mama Kavira sont alignés contre un mur, et un acheteur venu de Goma fait le tour en les tâtant.",
    },
    situations: [
      S("Un acheteur trouve ton prix trop élevé. Tu lui proposes de peser le sac d'abord.", ['Pima gunia hili kwanza.', 'Gunia moja ni bei gani?', 'Nitakuja na gari kesho.'], "Pima : pèse. Kwanza : d'abord."),
      S("Tu as vendu toute ta récolte, mais à petit prix. Ta mère te demande si tu as gagné quelque chose.", ['Faida ni ndogo.', 'Faida ni kubwa sana.', 'Mzigo ni mkubwa.'], "Faida : le bénéfice. Ndogo, parce que faida est de la famille n-."),
      S("Tu veux savoir combien de sacs a un cultivateur.", ['Una magunia mangapi?', 'Gunia moja ni bei gani?', 'Nina magunia kumi.'], "Mangapi : combien, accordé avec magunia, famille ma-."),
    ],
  },
];
