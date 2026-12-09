// LOBINAYO Toloba. Les quatre langues : ce que le site en dit avant de les ouvrir.
// Module pur (sans node:fs) : le bandeau et les composants client l'importent.

// Chaque langue a son adresse a la racine du site : /lingala, /kiswahili…
export const RACINE_LANGUES = '';

/** L'ordre d'affichage et ce que le site dit de chaque langue avant de l'ouvrir. */
export const LANGUES = [
  { cle: 'lingala', nom: 'Lingala', couleur: '#AE4527', clair: '#FBEDE7', ou: 'Kinshasa, l’Équateur, la musique' },
  { cle: 'kiswahili', nom: 'Kiswahili', couleur: '#138571', clair: '#E6F4F1', ou: 'Lubumbashi, Goma, Bukavu, Kisangani' },
  { cle: 'kikongo', nom: 'Kikongo ya leta', couleur: '#A8761C', clair: '#FCF4E2', ou: 'Matadi, Kikwit, Bandundu' },
  { cle: 'tshiluba', nom: 'Tshiluba', couleur: '#2F5A6E', clair: '#EAF0F3', ou: 'Mbuji-Mayi, Kananga, Mwene-Ditu' },
];

/** La fiche d'une langue, ou undefined. */
export const langue = (cle) => LANGUES.find((l) => l.cle === cle);
