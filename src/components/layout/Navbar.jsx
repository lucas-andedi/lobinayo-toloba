'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AudioLines, BookOpen, ChevronDown, Flame, Languages, LayoutDashboard, LogIn, LogOut, Menu, Mic, ShieldCheck, UserRound, X } from 'lucide-react';

import { useAuth } from '@/lib/auth-context';
import { LANGUES } from '@/lib/langues/langues';
import { serie } from '@/lib/langues/progression';
import { SITE_NOM } from '@/lib/seo';
import { useProgression } from '@/components/langues/useProgression';
import { CarteMembrePro, EtoilePro, useMembrePro } from '@/components/pro/MarquePro';

/** sous : la ligne sous le nom (« Voix de synthèse » ou « Apprendre les langues »). */
export function Logo({ clair = false, sous = 'par Lobinayo' }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/toloba-icone.svg" alt="" width={36} height={36} className="h-9 w-9" />
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold ${clair ? 'text-creme' : 'text-nuit-900'}`}>{SITE_NOM}</span>
        <span className={`block whitespace-nowrap text-[11px] font-semibold ${clair ? 'text-creme/70' : 'text-ardoise'}`}>{sous}</span>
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

/** Les entrees du compte : les memes dans le menu deroulant et le menu mobile. */
function entreesCompte(user) {
  const e = [{ href: '/moi', libelle: 'Mon parcours', detail: 'ta progression et tes chiffres', icone: LayoutDashboard }];
  if (user) e.push({ href: '/studio', libelle: 'Studio des voix', detail: 'enregistrer, relire, ton tableau', icone: Mic });
  if (user?.role === 'ADMIN') e.push({ href: '/admin', libelle: 'Administration', detail: 'gérer Toloba', icone: ShieldCheck });
  return e;
}

/**
 * LE COMPTE, en haut a droite. Connecte : un menu (Mon parcours, Studio,
 * Administration, Se deconnecter), qui se ferme par Echap, par un clic
 * ailleurs ou en changeant de page. Visiteur : « Mon parcours » (la
 * progression de l'appareil) et « Se connecter ».
 */
function Compte() {
  const { user, loading, lienConnexion, deconnecter } = useAuth();
  // Membre Pro : anneau or et etoile sur le bouton, carte dans le menu. Pour
  // lui seul (components/pro/MarquePro.jsx) ; les autres ne voient rien changer.
  const membrePro = useMembrePro();
  const [ouvert, setOuvert] = useState(false);
  const [sortie, setSortie] = useState(false);
  const boite = useRef(null);
  const bouton = useRef(null);
  const chemin = usePathname();
  useEffect(() => setOuvert(false), [chemin]);
  useEffect(() => {
    if (!ouvert) return undefined;
    const clic = (ev) => {
      if (boite.current && !boite.current.contains(ev.target)) setOuvert(false);
    };
    const touche = (ev) => {
      if (ev.key === 'Escape') {
        setOuvert(false);
        bouton.current?.focus();
      }
    };
    document.addEventListener('mousedown', clic);
    document.addEventListener('touchstart', clic);
    document.addEventListener('keydown', touche);
    return () => {
      document.removeEventListener('mousedown', clic);
      document.removeEventListener('touchstart', clic);
      document.removeEventListener('keydown', touche);
    };
  }, [ouvert]);

  if (loading) return <span className="inline-block h-10 w-24" aria-hidden />;
  if (!user) {
    return (
      <span className="inline-flex items-center gap-2">
        <Link prefetch={false} href="/moi" className="hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-nuit-800 hover:bg-sable/60 lg:inline-flex">
          <LayoutDashboard className="h-4 w-4" aria-hidden /> Mon parcours
        </Link>
        <a href={lienConnexion()} className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full bg-nuit-900 px-4 text-sm font-bold text-creme hover:bg-nuit-800">
          Se connecter
        </a>
      </span>
    );
  }
  const prenom = String(user.prenom || 'Mon compte').split(/\s+/)[0];
  const sortir = async () => {
    setSortie(true);
    await deconnecter();
  };
  return (
    <div ref={boite} className="relative">
      <button
        ref={bouton}
        type="button"
        onClick={() => setOuvert((o) => !o)}
        aria-expanded={ouvert}
        aria-haspopup="menu"
        aria-controls="menu-compte"
        title={membrePro ? 'Compte Pro' : undefined}
        className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-sm font-semibold text-nuit-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 ${
          membrePro ? 'bg-or-50 ring-2 ring-or-400 hover:bg-or-100' : 'bg-paper ring-1 ring-nuit-900/10 hover:bg-sable/40'
        }`}
      >
        <UserRound className="h-4 w-4" aria-hidden /> {prenom}
        {membrePro ? <EtoilePro className="h-4 w-4" /> : null}
        <ChevronDown className={`h-4 w-4 transition-transform motion-reduce:transition-none ${ouvert ? 'rotate-180' : ''}`} aria-hidden />
        <span className="sr-only">{membrePro ? ', Compte Pro' : ''}, menu du compte</span>
      </button>
      {ouvert && (
        <div id="menu-compte" role="menu" aria-label="Mon compte" className="absolute right-0 top-[calc(100%+8px)] z-50 w-72 overflow-hidden rounded-2xl bg-paper shadow-lift ring-1 ring-nuit-900/10">
          <div className="border-b border-nuit-900/10 px-4 py-3">
            <p className="font-semibold text-nuit-900">{[user.prenom, user.nom].filter(Boolean).join(' ')}</p>
            {user.email && <p className="truncate text-xs text-ardoise">{user.email}</p>}
          </div>
          {membrePro ? <CarteMembrePro compacte className="mx-1.5 mt-1.5" /> : null}
          <ul className="p-1.5">
            {entreesCompte(user).map((x) => (
              <li key={x.href}>
                <Link prefetch={false} role="menuitem" href={x.href} className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 text-sm font-semibold text-nuit-900 hover:bg-sable/60 focus-visible:bg-sable/60 focus-visible:outline-none">
                  <x.icone className="h-4 w-4 text-teal-700" aria-hidden />
                  <span className="flex-1">{x.libelle}<span className="block text-xs font-normal text-ardoise">{x.detail}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-nuit-900/10 p-1.5">
            <button role="menuitem" type="button" onClick={sortir} disabled={sortie} className="flex min-h-[48px] w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-brique-600 hover:bg-brique-50 focus-visible:bg-brique-50 focus-visible:outline-none disabled:opacity-50">
              <LogOut className="h-4 w-4" aria-hidden /> {sortie ? 'Déconnexion…' : 'Se déconnecter'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Le compte dans le menu mobile : les memes entrees, en liste. */
function CompteMobile() {
  const { user, loading, lienConnexion, deconnecter } = useAuth();
  const membrePro = useMembrePro();
  const [sortie, setSortie] = useState(false);
  if (loading) return null;
  return (
    <div className="mt-3 border-t border-nuit-900/10 pt-3">
      {user && <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wider text-ardoise">{String(user.prenom || 'Mon compte').split(/\s+/)[0]}</p>}
      {user && membrePro ? <CarteMembrePro compacte className="mb-2" /> : null}
      <ul className="grid gap-1">
        {entreesCompte(user).map((x) => (
          <li key={x.href}>
            <Link prefetch={false} href={x.href} className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
              <x.icone className="h-4 w-4 text-teal-700" aria-hidden />
              <span className="flex-1">{x.libelle}</span>
              <span className="text-xs font-normal text-ardoise">{x.detail}</span>
            </Link>
          </li>
        ))}
        <li>
          {user ? (
            <button type="button" disabled={sortie} onClick={async () => { setSortie(true); await deconnecter(); }} className="flex min-h-[48px] w-full items-center gap-3 rounded-xl px-3 text-left font-semibold text-brique-600 hover:bg-brique-50 disabled:opacity-50">
              <LogOut className="h-4 w-4" aria-hidden /> {sortie ? 'Déconnexion…' : 'Se déconnecter'}
            </button>
          ) : (
            <a href={lienConnexion()} className="flex min-h-[48px] items-center gap-3 rounded-xl bg-nuit-900 px-3 font-bold text-creme hover:bg-nuit-800">
              <LogIn className="h-4 w-4" aria-hidden /> Se connecter
            </a>
          )}
        </li>
      </ul>
    </div>
  );
}

const LIENS_TTS = [
  ['/#voix', 'Voix'],
  ['/#usages', 'Usages'],
  ['/#api', 'API'],
  ['/#chatbot', 'Chatbot'],
  ['/#tarifs', 'Tarifs'],
  ['/voix-de-synthese/studio', 'Studio'],
  ['/a-propos', 'À propos'],
];

/** ouvertes : les cles des langues dont le cours existe (lues par le serveur). */
export function Navbar({ ouvertes = [] }) {
  const langues = LANGUES.filter((l) => ouvertes.includes(l.cle));
  const chemin = usePathname() ?? '/';
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(false), [chemin]);
  const active = (cle) => chemin === `/${cle}` || chemin.startsWith(`/${cle}/`);
  // L'accueil et le studio parlent de la voix de synthese ; le reste du site, des cours.
  const tts = chemin === '/' || chemin.startsWith('/voix-de-synthese') || chemin === '/a-propos';

  return (
    <header className="sticky top-0 z-40 border-b border-nuit-900/10 bg-creme">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        {/* Deux applications : le logo ramene a l'accueil de celle ou l'on est. */}
        <Link prefetch={false} href={tts ? '/' : '/apprendre'} className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200" aria-label={tts ? `${SITE_NOM}, accueil de la voix de synthèse` : `${SITE_NOM}, accueil des cours de langues`}>
          <Logo sous={tts ? 'Voix de synthèse' : 'Apprendre les langues'} />
        </Link>
        {tts ? (
          <nav aria-label="Toloba TTS" className="ml-4 hidden items-center gap-1 md:flex">
            {LIENS_TTS.map(([href, libelle]) => (
              <Link prefetch={false} key={href} href={href} aria-current={chemin === href ? 'page' : undefined} className={`inline-flex min-h-[40px] items-center rounded-full px-3 text-sm font-semibold ${chemin === href ? 'bg-nuit-900 text-creme' : 'text-nuit-800 hover:bg-sable/60'}`}>
                {libelle}
              </Link>
            ))}
            <Link prefetch={false} href="/apprendre" className="ml-1 inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-teal-700 hover:bg-teal-50">
              <BookOpen className="h-4 w-4" aria-hidden /> Apprendre les langues
            </Link>
          </nav>
        ) : (
        <nav aria-label="Les langues" className="ml-4 hidden items-center gap-1 md:flex">
          {langues.map((l) => (
            <Link
              key={l.cle}
              href={`/${l.cle}`}
              aria-current={active(l.cle) ? 'page' : undefined}
              className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-semibold ${active(l.cle) ? 'bg-nuit-900 text-creme' : 'text-nuit-800 hover:bg-sable/60'}`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.couleur }} aria-hidden />
              {l.nom}
            </Link>
          ))}
          <Link
            href="/traduire"
            aria-current={chemin === '/traduire' ? 'page' : undefined}
            className={`ml-1 inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-semibold ${chemin === '/traduire' ? 'bg-nuit-900 text-creme' : 'text-nuit-800 hover:bg-sable/60'}`}
          >
            <Languages className="h-4 w-4" aria-hidden /> Traduire
          </Link>
          <Link prefetch={false} href="/" className="ml-1 hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-brique-600 hover:bg-brique-50 lg:inline-flex">
            <AudioLines className="h-4 w-4" aria-hidden /> Voix de synthèse
          </Link>
        </nav>
        )}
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
            {tts ? LIENS_TTS.map(([href, libelle]) => (
              <li key={href}>
                <Link prefetch={false} href={href} className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
                  <AudioLines className="h-4 w-4 text-brique-500" aria-hidden /> {libelle}
                </Link>
              </li>
            )) : null}
            {tts ? (
              <li>
                <Link prefetch={false} href="/apprendre" className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-teal-700 hover:bg-teal-50">
                  <BookOpen className="h-4 w-4" aria-hidden /> Apprendre les langues
                </Link>
              </li>
            ) : null}
            {!tts && langues.map((l) => (
              <li key={l.cle}>
                <Link prefetch={false} href={`/${l.cle}`} className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
                  <span className="h-3 w-3 rounded-full" style={{ background: l.couleur }} aria-hidden />
                  <span className="flex-1">{l.nom}</span>
                  <span className="text-xs font-normal text-ardoise">{l.ou}</span>
                </Link>
              </li>
            ))}
            {!tts ? (<>
            <li>
              <Link prefetch={false} href="/traduire" aria-current={chemin === '/traduire' ? 'page' : undefined} className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
                <Languages className="h-4 w-4 text-teal-700" aria-hidden />
                <span className="flex-1">Traduire</span>
                <span className="text-xs font-normal text-ardoise">une phrase, un mot</span>
              </Link>
            </li>
            <li>
              <Link prefetch={false} href="/voix" className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
                <Mic className="h-4 w-4 text-brique-500" aria-hidden />
                <span className="flex-1">Prête ta voix</span>
                <span className="text-xs font-normal text-ardoise">enregistrer ta langue</span>
              </Link>
            </li>
            <li>
              <Link prefetch={false} href="/" className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 font-semibold text-nuit-900 hover:bg-sable/60">
                <AudioLines className="h-4 w-4 text-nuit-700" aria-hidden />
                <span className="flex-1">Voix de synthèse</span>
                <span className="text-xs font-normal text-ardoise">Toloba TTS</span>
              </Link>
            </li>
            </>) : null}
          </ul>
          <CompteMobile />
        </nav>
      )}
    </header>
  );
}

export default Navbar;
