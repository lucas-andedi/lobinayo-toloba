'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, Menu, Mic, ShieldCheck, UserRound, X } from 'lucide-react';

import { useAuth } from '@/lib/auth-context';
import { LANGUES } from '@/lib/langues/langues';
import { serie } from '@/lib/langues/progression';
import { SITE_NOM } from '@/lib/seo';
import { useProgression } from '@/components/langues/useProgression';

export function Logo({ clair = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/toloba-icone.svg" alt="" width={36} height={36} className="h-9 w-9" />
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold ${clair ? 'text-creme' : 'text-nuit-900'}`}>{SITE_NOM}</span>
        <span className={`block text-[11px] font-semibold ${clair ? 'text-creme/70' : 'text-ardoise'}`}>par Lobinayo</span>
      </span>
    </span>
  );
}

/** La flamme de la serie de jours, discrete tant qu'il n'y a rien. */
function Serie() {
  const { etat } = useProgression();
  if (!etat) return null;
  const s = serie(etat);
  if (!s.jours) return null;
  return (
    <span
      className={`inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 text-sm font-bold ${s.faiteAujourdhui ? 'bg-or-100 text-or-700' : 'bg-sable/60 text-ardoise'}`}
      title={s.faiteAujourdhui ? 'Ta série continue aujourd’hui' : 'Fais une leçon aujourd’hui pour garder ta série'}
    >
      <Flame className={`h-4 w-4 ${s.faiteAujourdhui ? 'text-brique-500' : ''}`} aria-hidden />
      {s.jours}
      <span className="sr-only"> jour{s.jours > 1 ? 's' : ''} d’affilée</span>
    </span>
  );
}

function Compte() {
  const { user, loading, lienConnexion } = useAuth();
  if (loading) return <span className="h-10 w-24" aria-hidden />;
  if (user) {
    return (
      <span className="inline-flex items-center gap-2">
        {user.role === 'ADMIN' && (
          <Link href="/admin" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-nuit-900 px-3 text-sm font-bold text-creme hover:bg-nuit-800">
            <ShieldCheck className="h-4 w-4" aria-hidden /> Administration
          </Link>
        )}
        <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-paper px-3 text-sm font-semibold text-nuit-800 ring-1 ring-nuit-900/10">
          <UserRound className="h-4 w-4" aria-hidden /> {String(user.prenom || 'Mon compte').split(/\s+/)[0]}
        </span>
      </span>
    );
  }
  return (
    <a href={lienConnexion()} className="inline-flex min-h-[40px] items-center rounded-full bg-nuit-900 px-4 text-sm font-bold text-creme hover:bg-nuit-800">
      Se connecter
    </a>
  );
}

/** ouvertes : les cles des langues dont le cours existe (lues par le serveur). */
export function Navbar({ ouvertes = [] }) {
  const langues = LANGUES.filter((l) => ouvertes.includes(l.cle));
  const chemin = usePathname() ?? '/';
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(false), [chemin]);
  const active = (cle) => chemin === `/${cle}` || chemin.startsWith(`/${cle}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-nuit-900/10 bg-creme">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200" aria-label={`${SITE_NOM}, accueil`}>
          <Logo />
        </Link>
        <nav aria-label="Les langues" className="ml-4 hidden items-center gap-1 md:flex">
          {langues.map((l) => (
            <Link
              key={l.cle}
              href={`/${l.cle}`}
              aria-current={active(l.cle) ? 'page' : undefined}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-sm font-semibold ${active(l.cle) ? 'bg-nuit-900 text-creme' : 'text-nuit-800 hover:bg-sable/60'}`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.couleur }} aria-hidden />
              {l.nom}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Serie />
          <span className="hidden sm:block"><Compte /></span>
          <button
            type="button"
            onClick={() => setOuvert((o) => !o)}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-nuit-900 hover:bg-sable/60 md:hidden"
          >
            {ouvert ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            <span className="sr-only">{ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
          </button>
        </div>
      </div>
      {ouvert && (
        <nav id="menu-mobile" aria-label="Menu" className="border-t border-nuit-900/10 bg-creme px-4 pb-4 pt-2 md:hidden">
          <ul className="grid gap-1">
            {langues.map((l) => (
              <li key={l.cle}>
                <Link href={`/${l.cle}`} className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
                  <span className="h-3 w-3 rounded-full" style={{ background: l.couleur }} aria-hidden />
                  <span className="flex-1">{l.nom}</span>
                  <span className="text-xs font-normal text-ardoise">{l.ou}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/voix" className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
                <Mic className="h-4 w-4 text-brique-500" aria-hidden />
                <span className="flex-1">Prête ta voix</span>
                <span className="text-xs font-normal text-ardoise">enregistrer ta langue</span>
              </Link>
            </li>
          </ul>
          <div className="mt-3 sm:hidden"><Compte /></div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
