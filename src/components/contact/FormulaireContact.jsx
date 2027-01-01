'use client';

// LE FORMULAIRE DE CONTACT (toloba.lobinayo.com/contact).
//
// Le message est enregistre par l'API (onglet Messages de l'administration)
// et envoye par e-mail a l'equipe, avec l'adresse de la personne en reponse :
// il suffit de repondre au courriel. ?sujet=entreprise preselectionne le sujet.

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, Send } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export const SUJETS = [
  ['question', 'Une question'],
  ['entreprise', 'Offre Entreprise ou API'],
  ['partenariat', 'Partenariat ou subvention'],
  ['presse', 'Presse'],
  ['autre', 'Autre chose'],
];

const champ = 'min-h-[48px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-base focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100';

function Bloc({ id, libelle, erreur, aide, children }) {
  return (
    <label id={id} className="block">
      <span className="mb-1.5 block text-sm font-semibold text-nuit-900">{libelle}</span>
      {children}
      {aide && !erreur && <span className="mt-1 block text-xs text-ardoise">{aide}</span>}
      {erreur && <span className="mt-1 block text-sm font-semibold text-brique-600" role="alert">{erreur}</span>}
    </label>
  );
}

export function FormulaireContact() {
  const params = useSearchParams();
  const { user, jetonFrais } = useAuth();
  const sujetDemande = params.get('sujet');
  const [f, setF] = useState(() => ({
    nom: '', email: '', telephone: '', organisation: '', message: '', siteWeb: '',
    sujet: SUJETS.some(([v]) => v === sujetDemande) ? sujetDemande : 'question',
  }));
  const [erreurs, setErreurs] = useState({});
  const [etat, setEtat] = useState(null); // null | envoi | fait | message d'erreur
  const maj = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  // Connecte : le nom et l'adresse du compte sont proposes, modifiables.
  useEffect(() => {
    if (!user) return;
    const n = [user.prenom, user.nom].filter(Boolean).join(' ');
    setF((x) => ({ ...x, nom: x.nom || n, email: x.email || user.email || '' }));
  }, [user]);
  const { nom, email } = f;

  const envoyer = async (e) => {
    e.preventDefault();
    const err = {};
    if (nom.trim().length < 2) err.nom = 'Votre nom est demandé.';
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) err.email = 'Une adresse e-mail valide est demandée : c’est là que nous répondons.';
    if (f.message.trim().length < 10) err.message = 'Écrivez quelques mots de plus.';
    setErreurs(err);
    if (Object.keys(err).length) {
      document.getElementById(`m-${Object.keys(err)[0]}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    setEtat('envoi');
    try {
      await api('/langues/contact', {
        method: 'POST',
        token: (await jetonFrais()) || undefined,
        body: {
          nom: nom.trim(),
          email: email.trim(),
          telephone: f.telephone.trim() || undefined,
          organisation: f.organisation.trim() || undefined,
          sujet: f.sujet,
          message: f.message.trim(),
          page: document.referrer ? new URL(document.referrer).pathname.slice(0, 200) : undefined,
          siteWeb: f.siteWeb,
        },
      });
      setEtat('fait');
    } catch (x) {
      const parChamp = {};
      for (const d of x.details ?? []) if (d.champ && !parChamp[d.champ]) parChamp[d.champ] = d.message;
      setErreurs(parChamp);
      setEtat(Object.keys(parChamp).length ? 'Vérifiez les champs signalés en rouge.' : x.message || 'L’envoi n’a pas marché. Vérifiez votre connexion et réessayez.');
    }
  };

  if (etat === 'fait') {
    return (
      <div className="rounded-3xl bg-paper p-6 text-center shadow-card ring-1 ring-nuit-900/5 sm:p-8">
        <CheckCircle2 className="mx-auto h-12 w-12 text-teal-500" aria-hidden />
        <h2 className="mt-3 font-display text-2xl font-bold text-nuit-900">Message reçu, merci</h2>
        <p className="mx-auto mt-2 max-w-md leading-relaxed text-nuit-800">
          Nous vous répondons par e-mail, à l’adresse {email.trim()}. Pensez à regarder les courriers indésirables si rien n’arrive.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} noValidate className="relative space-y-5 rounded-3xl bg-paper p-5 shadow-card ring-1 ring-nuit-900/5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Bloc id="m-nom" libelle="Votre nom *" erreur={erreurs.nom}>
          <input value={nom} onChange={maj('nom')} autoComplete="name" className={champ} maxLength={120} />
        </Bloc>
        <Bloc id="m-email" libelle="Votre e-mail *" erreur={erreurs.email}>
          <input value={email} onChange={maj('email')} type="email" autoComplete="email" className={champ} maxLength={160} />
        </Bloc>
        <Bloc id="m-telephone" libelle="Téléphone ou WhatsApp (facultatif)" erreur={erreurs.telephone}>
          <input value={f.telephone} onChange={maj('telephone')} type="tel" autoComplete="tel" inputMode="tel" className={champ} maxLength={40} />
        </Bloc>
        <Bloc id="m-organisation" libelle="Entreprise ou organisation (facultatif)" erreur={erreurs.organisation}>
          <input value={f.organisation} onChange={maj('organisation')} autoComplete="organization" className={champ} maxLength={160} />
        </Bloc>
      </div>
      <Bloc id="m-sujet" libelle="Sujet" erreur={erreurs.sujet}>
        <select value={f.sujet} onChange={maj('sujet')} className={`${champ} cursor-pointer`}>
          {SUJETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </Bloc>
      <Bloc id="m-message" libelle="Votre message *" erreur={erreurs.message} aide={f.sujet === 'entreprise' ? 'Dites-nous les langues, le volume approximatif (minutes ou caractères par mois) et l’usage : serveur vocal, chatbot, radio…' : undefined}>
        <textarea value={f.message} onChange={maj('message')} rows={6} maxLength={5000} className={`${champ} py-3`} />
      </Bloc>

      {/* Piege a robots : invisible pour les personnes. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Site web<input tabIndex={-1} autoComplete="off" value={f.siteWeb} onChange={maj('siteWeb')} /></label>
      </div>

      <p className="text-sm text-ardoise">Vos coordonnées ne servent qu’à vous répondre. Elles ne sont ni publiées ni transmises.</p>
      {etat && etat !== 'envoi' && <p className="text-sm font-semibold text-brique-600" role="alert">{etat}</p>}
      <button type="submit" disabled={etat === 'envoi'} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800 disabled:opacity-50">
        {etat === 'envoi' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5" aria-hidden />}
        Envoyer le message
      </button>
    </form>
  );
}

export default FormulaireContact;
