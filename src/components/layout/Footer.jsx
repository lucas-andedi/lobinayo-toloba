import Link from 'next/link';

import { LANGUES } from '@/lib/langues/langues';
import { LEARNING_URL, LOBINAYO_URL } from '@/lib/seo';
import { Logo } from './Navbar';
import { BadgesApplis } from './BadgesApplis';

export function Footer({ ouvertes = [] }) {
  return (
    <footer className="mt-16 bg-nuit-900 text-creme">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo clair />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-creme/75">
            La voix de synthèse et l’école des quatre langues nationales de la RD Congo.
          </p>
          <BadgesApplis clair className="mt-5" />
        </div>
        <nav aria-label="Toloba TTS">
          <h2 className="text-xs font-bold uppercase tracking-wider text-or-300">Toloba TTS</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link prefetch={false} href="/" className="text-creme/85 hover:text-creme">La voix de synthèse</Link></li>
            <li><Link prefetch={false} href="/voix-de-synthese/studio" className="text-creme/85 hover:text-creme">Le studio</Link></li>
            <li><Link prefetch={false} href="/#tarifs" className="text-creme/85 hover:text-creme">Tarifs</Link></li>
            <li><Link prefetch={false} href="/#api" className="text-creme/85 hover:text-creme">API</Link></li>
            <li><Link prefetch={false} href="/a-propos" className="text-creme/85 hover:text-creme">À propos de Toloba</Link></li>
            <li><Link prefetch={false} href="/contact" className="text-creme/85 hover:text-creme">Nous écrire</Link></li>
          </ul>
        </nav>
        <nav aria-label="Les langues">
          <h2 className="text-xs font-bold uppercase tracking-wider text-or-300">Les langues</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link prefetch={false} href="/apprendre" className="text-creme/85 hover:text-creme">Apprendre, l’accueil</Link></li>
            {LANGUES.filter((l) => ouvertes.includes(l.cle)).map((l) => (
              <li key={l.cle}><Link prefetch={false} href={`/${l.cle}`} className="text-creme/85 hover:text-creme">{l.nom}</Link></li>
            ))}
            <li><Link prefetch={false} href="/traduire" className="text-creme/85 hover:text-creme">Traduire</Link></li>
          </ul>
        </nav>
        <nav aria-label="La famille Lobinayo">
          <h2 className="text-xs font-bold uppercase tracking-wider text-or-300">La famille Lobinayo</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href={LOBINAYO_URL} className="text-creme/85 hover:text-creme">Lobinayo, l’orientation</a></li>
            <li><a href={LEARNING_URL} className="text-creme/85 hover:text-creme">Lobinayo Learning, l’encyclopédie</a></li>
            <li><Link prefetch={false} href="/voix" className="text-creme/85 hover:text-creme">Prête ta voix à ta langue</Link></li>
            <li><Link prefetch={false} href="/studio" className="text-creme/85 hover:text-creme">Le studio des voix</Link></li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-creme/10 py-4 text-center text-xs text-creme/60">© {new Date().getFullYear()} Lobinayo · Kinshasa</p>
    </footer>
  );
}

export default Footer;
