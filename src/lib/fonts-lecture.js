import { Andika } from 'next/font/google';

// La police des pages « Lire et écrire » : Andika (SIL), dessinée pour les
// enfants qui apprennent à lire. Son a et son g ont la forme qu'on trace à
// l'école (a rond, g à une boucle), et l, I, 1 ne se confondent pas. Chargée
// seulement sur ces pages (ce module n'est importé que par elles).
export const fontLecture = Andika({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lecture',
  display: 'swap',
});
