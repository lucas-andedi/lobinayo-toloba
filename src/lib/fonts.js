import { Lexend, Source_Sans_3 } from 'next/font/google';

// Police d'affichage (titres) : Lexend, ronde et tres lisible, choisie par le
// proprietaire le 2026-10-11 a la place de Bricolage Grotesque
export const fontDisplay = Lexend({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

// Police de corps : Source Sans 3, tres lisible, a la place de Plus Jakarta Sans
// (choix du proprietaire, 2026-10-11)
export const fontSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});
