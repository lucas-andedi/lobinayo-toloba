// Les constantes d'identite du site, en un seul endroit.

// LE NOM DU SITE TIENT ICI, ET NULLE PART AILLEURS.
// « Toloba » : « parlons », en lingala. Nom de travail, a confirmer par le
// proprietaire : le changer, c'est changer ces deux lignes (et le logo).
export const SITE_NOM = 'Toloba';
export const SITE_SIGNATURE = 'Toloba, par Lobinayo';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://toloba.lobinayo.com';
export const LEARNING_URL = process.env.NEXT_PUBLIC_LEARNING_URL || 'https://learning.lobinayo.com';

// Le site d'orientation : les comptes y vivent (connexion, inscription).
export const LOBINAYO_URL = process.env.NEXT_PUBLIC_LOBINAYO_URL || 'https://www.lobinayo.com';

// L'image de partage par defaut (1200x630).
export const OG_IMAGE = {
  url: `${SITE_URL}/og-toloba.png`,
  width: 1200,
  height: 630,
  alt: 'Toloba : apprendre le lingala, le kiswahili, le kikongo et le tshiluba',
};

/** Metadonnees d'une page, avec la canonique qui va avec. */
export function metadonnees({ titre, description, chemin = '/', image, robots }) {
  const url = `${SITE_URL}${chemin}`;
  return {
    title: titre,
    description,
    alternates: { canonical: chemin },
    ...(robots ? { robots } : {}),
    openGraph: {
      title: titre,
      description,
      url,
      siteName: SITE_NOM,
      type: 'article',
      locale: 'fr',
      images: [image ?? OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: titre,
      description,
      images: [(image ?? OG_IMAGE).url],
    },
  };
}
