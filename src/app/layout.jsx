import './globals.css';

import { fontDisplay, fontSans } from '@/lib/fonts';
import { AuthProvider } from '@/lib/auth-context';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GRAPHE_ORGANISATIONS, ID_IDOLO, ID_TOLOBA, JsonLd } from '@/components/seo/DonneesStructurees';
import { BienvenuePro } from '@/components/pro/MarquePro';
import { Suivi } from '@/components/suivi/Suivi';
import { SynchroProgression } from '@/components/langues/SynchroProgression';
import { EnregistrerSW } from '@/components/pwa/EnregistrerSW';
import { languesOuvertes } from '@/lib/langues';
import { phrasesZola } from '@/lib/zola-phrases';
import { ZolaCompagnon } from '@/components/mascotte/ZolaCompagnon';
import { OG_IMAGE, SITE_NOM, SITE_SIGNATURE, SITE_URL } from '@/lib/seo';

const DESCRIPTION =
  'Apprends le lingala, le kiswahili, le kikongo ya leta et le tshiluba, les quatre langues nationales de la RD Congo : leçons courtes, grammaire expliquée, dialogues de la vie réelle, révision des mots et dictionnaires.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NOM} · Apprendre les langues du Congo`, template: `%s · ${SITE_NOM}` },
  description: DESCRIPTION,
  applicationName: SITE_SIGNATURE,
  appleWebApp: { capable: true, title: 'Toloba', statusBarStyle: 'default' },
  keywords: ['apprendre le lingala', 'apprendre le swahili', 'kikongo ya leta', 'apprendre le tshiluba', 'langues nationales RDC', 'cours de lingala', 'dictionnaire lingala français', 'synthèse vocale lingala', 'text to speech lingala', 'voix de synthèse swahili', 'TTS tshiluba', 'synthèse vocale langues africaines', 'API voix de synthèse RDC'],
  category: 'education',
  formatDetection: { telephone: false },
  openGraph: { title: `${SITE_NOM} · Apprendre les langues du Congo`, description: DESCRIPTION, url: SITE_URL, siteName: SITE_SIGNATURE, type: 'website', locale: 'fr', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: SITE_NOM, description: DESCRIPTION, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#0C2A3A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const ouvertes = languesOuvertes().map((c) => c.langue);
  return (
    <html lang="fr" className={`${fontDisplay.variable} ${fontSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-creme font-sans text-nuit-900 antialiased">
        <JsonLd donnees={[...GRAPHE_ORGANISATIONS, { '@type': 'WebSite', '@id': ID_TOLOBA, name: SITE_NOM, alternateName: 'Toloba TTS', url: SITE_URL, inLanguage: 'fr', publisher: { '@id': ID_IDOLO } }]} />
        <AuthProvider>
          <Suivi />
          <SynchroProgression />
          <EnregistrerSW />
          <Navbar ouvertes={ouvertes} />
          <div className="flex-1">{children}</div>
          <Footer ouvertes={ouvertes} />
          <BienvenuePro />
          <ZolaCompagnon phrases={phrasesZola()} />
        </AuthProvider>
      </body>
    </html>
  );
}
