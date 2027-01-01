'use client';

// L'ADMINISTRATION DE TOLOBA (toloba.lobinayo.com/admin).
//
// Reservee aux comptes Lobinayo de role ADMIN : la page verifie le role pour
// l'affichage, et l'API le verifie a chaque appel (c'est elle qui fait foi).
// Une seule page, des onglets dans l'adresse (?onglet=voix) : on peut garder
// un onglet en favori ou envoyer un lien.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  AudioLines, BarChart3, BookOpenText, ClipboardList, Flag, Gauge, Headphones, KeyRound, Languages, LogIn, Mail, Menu, Mic, Settings, Telescope, UserCog, Users, X,
} from 'lucide-react';

import { useAuth } from '@/lib/auth-context';
import { Chargement, Carte, useCharger } from './outils';
import TableauDeBord from './sections/TableauDeBord';
import Statistiques from './sections/Statistiques';
import Voix from './sections/Voix';
import Enregistrements from './sections/Enregistrements';
import Participants from './sections/Participants';
import Candidatures from './sections/Candidatures';
import Messages from './sections/Messages';
import Invitations from './sections/Invitations';
import Utilisateurs from './sections/Utilisateurs';
import Contenus from './sections/Contenus';
import Signalements from './sections/Signalements';
import Traductions from './sections/Traductions';
import Reglages from './sections/Reglages';
import VoixSynthese from './sections/VoixSynthese';
import Observatoire from './sections/Observatoire';

export const ONGLETS = [
  { cle: 'tableau', nom: 'Tableau de bord', icone: Gauge, Composant: TableauDeBord, groupe: 'Pilotage' },
  { cle: 'observatoire', nom: 'Observatoire', icone: Telescope, Composant: Observatoire, groupe: 'Pilotage', sousTitre: 'Toute l’utilisation de Toloba, pour décider, améliorer, rendre compte aux partenaires et nourrir la recherche.' },
  { cle: 'messages', nom: 'Messages', icone: Mail, Composant: Messages, compteur: 'messagesNouveaux', groupe: 'Pilotage', sousTitre: 'Les messages du formulaire « Nous écrire ». Chacun arrive aussi par e-mail.' },
  { cle: 'stats', nom: 'Audience', icone: BarChart3, Composant: Statistiques, groupe: 'Pilotage' },
  { cle: 'tts', nom: 'Toloba TTS', icone: Mic, Composant: VoixSynthese, groupe: 'Produits' },
  { cle: 'traductions', nom: 'Traductions', icone: Languages, Composant: Traductions, groupe: 'Produits' },
  { cle: 'contenus', nom: 'Contenus', icone: BookOpenText, Composant: Contenus, compteur: 'correctionsEnAttente', groupe: 'Produits' },
  { cle: 'signalements', nom: 'Signalements', icone: Flag, Composant: Signalements, compteur: 'signalementsOuverts', groupe: 'Produits' },
  { cle: 'voix', nom: 'Voix et dataset', icone: AudioLines, Composant: Voix, groupe: 'Collecte des voix' },
  { cle: 'enregistrements', nom: 'Enregistrements', icone: Headphones, Composant: Enregistrements, groupe: 'Collecte des voix' },
  { cle: 'participants', nom: 'Locuteurs et paiements', icone: Users, Composant: Participants, compteur: 'aRelire', groupe: 'Collecte des voix' },
  { cle: 'candidatures', nom: 'Candidatures', icone: ClipboardList, Composant: Candidatures, compteur: 'candidaturesNouvelles', groupe: 'Collecte des voix' },
  { cle: 'invitations', nom: 'Invitations', icone: KeyRound, Composant: Invitations, groupe: 'Collecte des voix' },
  { cle: 'utilisateurs', nom: 'Utilisateurs', icone: UserCog, Composant: Utilisateurs, groupe: 'Comptes' },
  { cle: 'reglages', nom: 'Réglages', icone: Settings, Composant: Reglages, groupe: 'Comptes' },
];
const GROUPES = [...new Set(ONGLETS.map((o) => o.groupe))];

const nombreCourt = (n) => Number(n || 0).toLocaleString('fr-FR');

export function Administration() {
  const { user, loading, lienConnexion } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  const chemin = usePathname();
  const cle = params.get('onglet') || 'tableau';
  const onglet = ONGLETS.find((o) => o.cle === cle) || ONGLETS[0];
  const estAdmin = user?.role === 'ADMIN';
  const { donnees: resume, recharger } = useCharger(estAdmin ? '/resume' : null);
  const [menu, setMenu] = useState(false);

  // Les compteurs du menu se rafraichissent quand on change d'onglet.
  useEffect(() => {
    if (estAdmin) recharger();
    setMenu(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, estAdmin]);

  /** Aller a un onglet, avec des parametres en plus (ex. { langue: 'lingala' }). */
  const aller = (o, extra = {}) => {
    const p = new URLSearchParams({ onglet: o, ...extra });
    router.push(`${chemin}?${p.toString()}`, { scroll: true });
  };

  if (loading) return <div className="mx-auto max-w-6xl px-4 py-10"><Chargement /></div>;
  if (!user) {
    return (
      <main className="mx-auto max-w-xl px-4 py-12">
        <Carte titre="Administration de Toloba">
          <p className="text-nuit-800">Connecte-toi avec ton compte administrateur Lobinayo.</p>
          <a href={lienConnexion('/admin')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-nuit-900 px-5 font-bold text-creme"><LogIn className="h-4 w-4" aria-hidden /> Se connecter</a>
        </Carte>
      </main>
    );
  }
  if (!estAdmin) {
    return (
      <main className="mx-auto max-w-xl px-4 py-12">
        <Carte titre="Accès réservé">
          <p className="text-nuit-800">Cet espace est réservé aux administrateurs de Lobinayo. Si tu es relecteur ou locuteur, ton espace est le <Link href="/studio" className="font-bold text-teal-700 underline">studio des voix</Link>.</p>
        </Carte>
      </main>
    );
  }

  const { Composant } = onglet;
  const r = resume?.data;
  return (
    <div className="mx-auto flex w-full max-w-7xl gap-8 px-4 pb-16 pt-6 sm:px-6">
      <aside className={`${menu ? 'fixed inset-0 z-50 block overflow-y-auto bg-creme p-4' : 'hidden'} w-64 shrink-0 lg:static lg:block lg:bg-transparent lg:p-0 print:hidden`}>
        <div className="lg:sticky lg:top-24">
          <div className="mb-3 flex items-center justify-between px-1">
            <p className="font-display text-lg font-bold text-nuit-900">Administration</p>
            <button type="button" aria-label="Fermer le menu" className="rounded-full p-2 lg:hidden" onClick={() => setMenu(false)}><X className="h-5 w-5" aria-hidden /></button>
          </div>
          <nav aria-label="Sections de l’administration" className="space-y-4 rounded-[1.75rem] bg-paper p-3 shadow-soft ring-1 ring-nuit-900/5">
            {GROUPES.map((g) => (
              <div key={g}>
                <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wider text-ardoise">{g}</p>
                <div className="space-y-0.5">
                  {ONGLETS.filter((o) => o.groupe === g).map((o) => {
                    const n = o.compteur ? r?.[o.compteur] : 0;
                    const actif = o.cle === onglet.cle;
                    return (
                      <button key={o.cle} type="button" onClick={() => aller(o.cle)} aria-current={actif ? 'page' : undefined} className={`flex min-h-[42px] w-full items-center gap-3 rounded-2xl px-3 text-left text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200 motion-reduce:transition-none ${actif ? 'bg-nuit-900 text-creme' : 'text-nuit-800 hover:bg-nuit-50'}`}>
                        <o.icone className={`h-4 w-4 shrink-0 ${actif ? 'text-or-300' : 'text-nuit-500'}`} aria-hidden />
                        <span className="flex-1">{o.nom}</span>
                        {n > 0 && <span className={`rounded-full px-2 py-0.5 text-xs ${actif ? 'bg-or-300 text-nuit-900' : 'bg-brique-50 text-brique-600'}`}>{n}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
          <div className="mt-4 rounded-[1.75rem] bg-nuit-900 p-4 text-sm text-creme">
            <p className="text-xs font-bold uppercase tracking-wider text-or-300">Connecté</p>
            <p className="mt-1 font-bold">{user.prenom} {user.nom}</p>
            {r && <p className="mt-2 flex items-center gap-2 text-xs text-creme/80"><span className="h-2 w-2 rounded-full bg-teal-300" aria-hidden />{nombreCourt(r.enDirect)} visiteur{r.enDirect > 1 ? 's' : ''} en ce moment</p>}
          </div>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <div className="mb-6 flex items-start gap-3">
          <button type="button" onClick={() => setMenu(true)} className="inline-flex items-center gap-2 rounded-xl bg-paper px-3 py-2 text-sm font-bold ring-1 ring-nuit-900/10 lg:hidden print:hidden"><Menu className="h-4 w-4" aria-hidden /> Menu</button>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">{onglet.groupe}</p>
            <h1 className="font-display text-2xl font-bold text-nuit-900 sm:text-3xl">{onglet.nom}</h1>
            {onglet.sousTitre && <p className="mt-1 max-w-3xl text-sm text-ardoise">{onglet.sousTitre}</p>}
          </div>
        </div>
        <Composant aller={aller} params={params} resume={r} rechargerResume={recharger} />
      </main>
    </div>
  );
}
