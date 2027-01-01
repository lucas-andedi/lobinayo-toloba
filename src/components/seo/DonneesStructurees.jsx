// LES DONNEES STRUCTUREES (schema.org, JSON-LD) : elles disent aux moteurs qui
// fait Toloba et comment les sites se tiennent. Les memes identifiants (@id)
// sont repris sur lobinayo.com, learning.lobinayo.com et idolotech.com, pour
// que Google relie les quatre domaines a une seule organisation.

import { LEARNING_URL, LOBINAYO_URL, SITE_URL } from '@/lib/seo';

export const ID_IDOLO = 'https://www.idolotech.com/#organisation';
export const ID_LOBINAYO = 'https://www.lobinayo.com/#organisation';
export const ID_TOLOBA = `${SITE_URL}/#site`;

export const GRAPHE_ORGANISATIONS = [
  {
    '@type': 'Organization',
    '@id': ID_IDOLO,
    name: 'Idolo Technologies',
    legalName: 'IDOLO TECHNOLOGIES SARL',
    url: 'https://www.idolotech.com',
    email: 'contact@idolotech.com',
    address: { '@type': 'PostalAddress', streetAddress: '146, avenue Colonel Mondjiba', addressLocality: 'Kinshasa', addressCountry: 'CD' },
    brand: [{ '@id': ID_LOBINAYO }, { '@type': 'Brand', name: 'Toloba', url: SITE_URL, logo: `${SITE_URL}/icones/icone-512.png` }],
  },
  {
    '@type': 'Organization',
    '@id': ID_LOBINAYO,
    name: 'Lobinayo',
    url: LOBINAYO_URL,
    parentOrganization: { '@id': ID_IDOLO },
    sameAs: [LEARNING_URL, SITE_URL],
  },
];

export function JsonLd({ donnees }) {
  const texte = JSON.stringify({ '@context': 'https://schema.org', ...(Array.isArray(donnees) ? { '@graph': donnees } : donnees) }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: texte }} />;
}
