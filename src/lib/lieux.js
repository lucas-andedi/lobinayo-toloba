// LES LIEUX DE LA RD CONGO, pour les formulaires : des listes plutot que du
// texte libre, parce que ces reponses servent ensuite (trier les candidats,
// decrire l'accent d'une voix dans le jeu de donnees, compter par province).
//
// Les 26 provinces de la Constitution de 2006 (decoupage en vigueur depuis
// 2015), avec leur chef-lieu en tete puis les autres villes et territoires les
// plus connus. Pour Kinshasa, ses 24 communes. « Autre » laisse toujours ecrire
// un lieu absent de la liste.
//
// La meme liste des provinces vit cote API (lobinayo-backend/src/services/
// toloba.js, PROVINCES_RDC) pour valider les envois : les garder identiques.

export const HORS_RDC = 'Hors de la RD Congo';
export const AUTRE = 'Autre';

export const COMMUNES_KINSHASA = [
  'Bandalungwa', 'Barumbu', 'Bumbu', 'Gombe', 'Kalamu', 'Kasa-Vubu', 'Kimbanseke', 'Kinshasa', 'Kintambo', 'Kisenso',
  'Lemba', 'Limete', 'Lingwala', 'Makala', 'Maluku', 'Masina', 'Matete', 'Mont-Ngafula', 'Ndjili', 'Ngaba', 'Ngaliema',
  'Ngiri-Ngiri', 'Nsele', 'Selembao',
];

export const PROVINCES = [
  { nom: 'Kinshasa', villes: COMMUNES_KINSHASA, mot: 'commune' },
  { nom: 'Kongo-Central', villes: ['Matadi', 'Boma', 'Mbanza-Ngungu', 'Muanda', 'Kimpese', 'Kasangulu', 'Inkisi', 'Tshela', 'Lukula', 'Songololo', 'Luozi', 'Seke-Banza'] },
  { nom: 'Kwango', villes: ['Kenge', 'Kasongo-Lunda', 'Popokabaka', 'Feshi', 'Kahemba'] },
  { nom: 'Kwilu', villes: ['Bandundu', 'Kikwit', 'Bulungu', 'Idiofa', 'Gungu', 'Masi-Manimba', 'Bagata'] },
  { nom: 'Mai-Ndombe', villes: ['Inongo', 'Nioki', 'Bolobo', 'Kutu', 'Mushie', 'Oshwe', 'Kiri', 'Yumbi'] },
  { nom: 'Kasaï', villes: ['Tshikapa', 'Ilebo', 'Luebo', 'Mweka', 'Dekese', 'Kamonia'] },
  { nom: 'Kasaï-Central', villes: ['Kananga', 'Demba', 'Dibaya', 'Dimbelenge', 'Kazumba', 'Luiza'] },
  { nom: 'Kasaï-Oriental', villes: ['Mbuji-Mayi', 'Kabeya-Kamwanga', 'Katanda', 'Lupatapata', 'Miabi', 'Tshilenge'] },
  { nom: 'Lomami', villes: ['Kabinda', 'Mwene-Ditu', 'Ngandajika', 'Lubao', 'Kamiji', 'Luilu'] },
  { nom: 'Sankuru', villes: ['Lusambo', 'Lodja', 'Kole', 'Lomela', 'Katako-Kombe', 'Lubefu'] },
  { nom: 'Maniema', villes: ['Kindu', 'Kasongo', 'Kibombo', 'Kabambare', 'Kailo', 'Lubutu', 'Pangi', 'Punia'] },
  { nom: 'Sud-Kivu', villes: ['Bukavu', 'Uvira', 'Kamituga', 'Kabare', 'Kalehe', 'Walungu', 'Mwenga', 'Shabunda', 'Fizi', 'Idjwi'] },
  { nom: 'Nord-Kivu', villes: ['Goma', 'Butembo', 'Beni', 'Rutshuru', 'Masisi', 'Walikale', 'Lubero', 'Nyiragongo'] },
  { nom: 'Ituri', villes: ['Bunia', 'Aru', 'Mahagi', 'Djugu', 'Irumu', 'Mambasa'] },
  { nom: 'Haut-Uele', villes: ['Isiro', 'Watsa', 'Dungu', 'Faradje', 'Niangara', 'Rungu', 'Wamba'] },
  { nom: 'Tshopo', villes: ['Kisangani', 'Basoko', 'Banalia', 'Bafwasende', 'Isangi', 'Opala', 'Ubundu', 'Yahuma', 'Yangambi'] },
  { nom: 'Bas-Uele', villes: ['Buta', 'Aketi', 'Bondo', 'Ango', 'Bambesa', 'Poko'] },
  { nom: 'Nord-Ubangi', villes: ['Gbadolite', 'Mobayi-Mbongo', 'Bosobolo', 'Businga', 'Yakoma'] },
  { nom: 'Mongala', villes: ['Lisala', 'Bumba', 'Bongandanga'] },
  { nom: 'Sud-Ubangi', villes: ['Gemena', 'Zongo', 'Libenge', 'Budjala', 'Kungu'] },
  { nom: 'Équateur', villes: ['Mbandaka', 'Basankusu', 'Bikoro', 'Bolomba', 'Bomongo', 'Ingende', 'Lukolela', 'Makanza'] },
  { nom: 'Tshuapa', villes: ['Boende', 'Befale', 'Bokungu', 'Djolu', 'Ikela', 'Monkoto'] },
  { nom: 'Tanganyika', villes: ['Kalemie', 'Kongolo', 'Manono', 'Moba', 'Nyunzu', 'Kabalo'] },
  { nom: 'Haut-Lomami', villes: ['Kamina', 'Kabongo', 'Kaniama', 'Bukama', 'Malemba-Nkulu'] },
  { nom: 'Lualaba', villes: ['Kolwezi', 'Dilolo', 'Kapanga', 'Lubudi', 'Mutshatsha', 'Sandoa', 'Kasaji'] },
  { nom: 'Haut-Katanga', villes: ['Lubumbashi', 'Likasi', 'Kipushi', 'Kasumbalesa', 'Kasenga', 'Kambove', 'Mitwaba', 'Pweto', 'Sakania'] },
];

export const NOMS_PROVINCES = PROVINCES.map((p) => p.nom);

/** Les choix de disponibilite (cases a cocher), dans l'ordre de la semaine. */
export const DISPONIBILITES = ['En semaine, le matin', 'En semaine, l’après-midi', 'En semaine, le soir', 'Le samedi', 'Le dimanche'];

/** Comment la personne a connu Toloba. */
export const CANAUX = ['Un ami ou un proche', 'WhatsApp', 'Facebook', 'TikTok', 'Instagram', 'YouTube', 'La radio ou la télévision', 'L’école ou l’université', 'L’église', 'Le site Lobinayo', AUTRE];

/** Les tranches d'age (meme liste que l'API : TRANCHES_AGE). Il faut avoir 18 ans. */
export const TRANCHES_AGE = [
  ['18-25', '18 à 25 ans'],
  ['26-35', '26 à 35 ans'],
  ['36-49', '36 à 49 ans'],
  ['50-59', '50 à 59 ans'],
  ['60+', '60 ans et plus'],
];
export const libelleAge = (t) => TRANCHES_AGE.find(([v]) => v === t)?.[1] ?? null;
/** La voix d'une tranche : jeune (18 a 35 ans), aine (50 ans et plus), sinon null. */
export const voixDeTranche = (t) => (t === '18-25' || t === '26-35' ? 'jeune' : t === '50-59' || t === '60+' ? 'aine' : null);
