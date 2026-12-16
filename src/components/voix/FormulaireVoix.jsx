'use client';

// Le formulaire « Prete ta voix » : POST /api/langues/candidatures (compte
// facultatif). L'equipe voit la candidature dans l'administration (onglet
// Candidatures), rappelle la personne, puis lui donne un code pour le studio.

import { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { LANGUES } from '@/lib/langues/langues';
import { suivre } from '@/lib/suivi';
import { AUTRE, CANAUX, DISPONIBILITES, HORS_RDC, PROVINCES } from '@/lib/lieux';

const ANNEE = new Date().getFullYear();
const champ = 'min-h-[48px] w-full rounded-xl border border-nuit-900/15 bg-white px-3 text-base focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100';
const VIDE = { nom: '', telephone: '', email: '', langues: [], role: '', genre: '', anneeNaissance: '', province: '', ville: '', villeAutre: '', provinceOrigine: '', langueMaternelle: 'oui', disponibilites: [], connu: '', connuAutre: '', message: '', siteWeb: '' };
// Les listes gardent la fleche du telephone : on voit tout de suite qu'elles se deroulent.
const choix = `${champ} cursor-pointer pr-3`;

function Pastilles({ nom, valeur, options, onChange, multiple = false }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([v, l]) => {
        const pris = multiple ? valeur.includes(v) : valeur === v;
        return (
          <label key={v} className={`flex min-h-[44px] cursor-pointer items-center rounded-xl px-4 text-sm font-semibold ring-1 transition ${pris ? 'bg-nuit-900 text-creme ring-nuit-900' : 'bg-white text-nuit-800 ring-nuit-900/15 hover:ring-nuit-900/40'}`}>
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={nom}
              value={v}
              checked={pris}
              onChange={() => onChange(multiple ? (pris ? valeur.filter((x) => x !== v) : [...valeur, v]) : v)}
              className="sr-only"
            />
            {l}
          </label>
        );
      })}
    </div>
  );
}

// Un bloc a un seul champ est une vraie <label> : le lecteur d'ecran annonce
// le libelle, et toucher le libelle place le curseur. Un groupe de cases
// (langues, voix, role) est un groupe nomme par son libelle.
function Bloc({ libelle, erreur, aide, children, id, champ = false }) {
  const Tag = champ ? 'label' : 'div';
  const groupe = champ ? {} : { role: 'group', 'aria-labelledby': `${id}-l` };
  return (
    <Tag id={id} className="block" {...groupe}>
      <span id={`${id}-l`} className="mb-1.5 block text-sm font-semibold text-nuit-900">{libelle}</span>
      {children}
      {aide && !erreur && <span className="mt-1 block text-xs text-ardoise">{aide}</span>}
      {erreur && <span className="mt-1 block text-sm font-semibold text-brique-600" role="alert">{erreur}</span>}
    </Tag>
  );
}

export function FormulaireVoix() {
  const { jetonFrais } = useAuth();
  const [f, setF] = useState(VIDE);
  const [erreurs, setErreurs] = useState({});
  const [etat, setEtat] = useState(null); // null | envoi | fait | message d'erreur
  const maj = (k) => (v) => setF((x) => ({ ...x, [k]: v?.target ? v.target.value : v }));

  const envoyer = async (e) => {
    e.preventDefault();
    // Les controles evidents avant l'envoi ; le serveur verifie tout de nouveau.
    const err = {};
    if (f.nom.trim().length < 2) err.nom = 'Ton nom est demandé.';
    if (f.telephone.replace(/\D/g, '').length < 8) err.telephone = 'Un numéro de téléphone (WhatsApp) est demandé.';
    if (!f.langues.length) err.langues = 'Choisis au moins une langue.';
    if (!f.role) err.role = 'Dis-nous ce que tu veux faire.';
    if (!f.genre) err.genre = 'Ce choix range ta voix parmi les quatre que nous cherchons.';
    const annee = Number(f.anneeNaissance);
    if (!annee || annee < 1920 || annee > ANNEE - 16) err.anneeNaissance = 'Une année de naissance valable (il faut avoir au moins 16 ans).';
    setErreurs(err);
    if (Object.keys(err).length) {
      document.getElementById(`c-${Object.keys(err)[0]}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    setEtat('envoi');
    try {
      await api('/langues/candidatures', {
        method: 'POST',
        token: (await jetonFrais()) || undefined,
        body: {
          nom: f.nom.trim(),
          telephone: f.telephone.trim(),
          email: f.email.trim() || undefined,
          langues: f.langues,
          role: f.role,
          genre: f.genre,
          anneeNaissance: annee,
          province: f.province || undefined,
          ville: (f.ville === AUTRE ? f.villeAutre.trim() : f.ville) || undefined,
          provinceOrigine: f.provinceOrigine || undefined,
          langueMaternelle: f.langueMaternelle === 'oui',
          // Les cases cochees, dans l'ordre de la semaine, separees par « · » (lisibles et faciles a relire en machine).
          disponibilite: DISPONIBILITES.filter((d) => f.disponibilites.includes(d)).join(' · ') || undefined,
          connu: (f.connu === AUTRE ? `Autre : ${f.connuAutre.trim()}` : f.connu) || undefined,
          message: f.message.trim() || undefined,
          siteWeb: f.siteWeb,
        },
      });
      suivre('candidature', { l: f.langues[0] });
      setEtat('fait');
    } catch (x) {
      const parChamp = {};
      for (const d of x.details ?? []) if (d.champ && !parChamp[d.champ.split('.')[0]]) parChamp[d.champ.split('.')[0]] = d.message;
      setErreurs(parChamp);
      setEtat(Object.keys(parChamp).length ? 'Vérifie les champs signalés en rouge.' : x.message || 'L’envoi n’a pas marché. Vérifie ta connexion et réessaie.');
    }
  };

  if (etat === 'fait') {
    return (
      <div className="rounded-3xl bg-paper p-6 text-center shadow-card ring-1 ring-nuit-900/5 sm:p-8">
        <CheckCircle2 className="mx-auto h-12 w-12 text-teal-500" aria-hidden />
        <h2 className="mt-3 font-display text-2xl font-bold text-nuit-900">Merci, {f.nom.trim().split(/\s+/)[0]} !</h2>
        <p className="mx-auto mt-2 max-w-md leading-relaxed text-nuit-800">
          Ta candidature est arrivée. Nous te contactons sur WhatsApp au <strong>{f.telephone.trim()}</strong> dans les prochains jours, pour t’entendre et répondre à tes questions. Si tu es retenu(e), tu recevras ton code d’entrée au studio.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} noValidate className="space-y-6 rounded-3xl bg-paper p-5 shadow-card ring-1 ring-nuit-900/5 sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-nuit-900">Je me propose</h2>
        <p className="mt-1 text-sm text-ardoise">Deux minutes, sans compte. Les champs marqués d’un astérisque sont demandés.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Bloc champ id="c-nom" libelle="Ton nom complet *" erreur={erreurs.nom}>
          <input value={f.nom} onChange={maj('nom')} autoComplete="name" className={champ} maxLength={120} />
        </Bloc>
        <Bloc champ id="c-telephone" libelle="Ton numéro WhatsApp *" erreur={erreurs.telephone} aide="Avec l’indicatif, par exemple +243 81 234 5678.">
          <input value={f.telephone} onChange={maj('telephone')} type="tel" autoComplete="tel" inputMode="tel" className={champ} maxLength={40} />
        </Bloc>
        <Bloc champ id="c-email" libelle="Ton e-mail (facultatif)" erreur={erreurs.email}>
          <input value={f.email} onChange={maj('email')} type="email" autoComplete="email" className={champ} maxLength={160} />
        </Bloc>
        <Bloc champ id="c-province" libelle="La province où tu vis" erreur={erreurs.province}>
          <select value={f.province} onChange={(e) => setF((x) => ({ ...x, province: e.target.value, ville: '', villeAutre: '' }))} className={choix}>
            <option value="">Choisir une province</option>
            {PROVINCES.map((p) => <option key={p.nom} value={p.nom}>{p.nom}</option>)}
            <option value={HORS_RDC}>{HORS_RDC}</option>
          </select>
        </Bloc>
      </div>

      {f.province && (
        <div className="grid gap-5 sm:grid-cols-2">
          {f.province !== HORS_RDC ? (
            <Bloc champ id="c-ville" libelle={f.province === 'Kinshasa' ? 'Ta commune' : 'Ta ville ou ton territoire'} erreur={erreurs.ville}>
              <select value={f.ville} onChange={maj('ville')} className={choix}>
                <option value="">{f.province === 'Kinshasa' ? 'Choisir une commune' : 'Choisir une ville'}</option>
                {PROVINCES.find((p) => p.nom === f.province)?.villes.map((v) => <option key={v} value={v}>{v}</option>)}
                <option value={AUTRE}>Autre (je l’écris)</option>
              </select>
            </Bloc>
          ) : null}
          {(f.ville === AUTRE || f.province === HORS_RDC) && (
            <Bloc champ id="c-villeAutre" libelle={f.province === HORS_RDC ? 'Ta ville et ton pays' : 'Écris ta ville ou ton territoire'} erreur={erreurs.villeAutre}>
              <input value={f.villeAutre} onChange={maj('villeAutre')} className={champ} maxLength={120} placeholder={f.province === HORS_RDC ? 'Brazzaville, Congo' : ''} />
            </Bloc>
          )}
        </div>
      )}

      <Bloc champ id="c-provinceOrigine" libelle="La province où tu as grandi" erreur={erreurs.provinceOrigine} aide="Elle compte pour l’accent : une voix de Mbandaka ne sonne pas comme une voix de Kinshasa.">
        <select value={f.provinceOrigine} onChange={maj('provinceOrigine')} className={`${choix} sm:max-w-[calc(50%-0.625rem)]`}>
          <option value="">Choisir une province</option>
          {f.province && f.province !== HORS_RDC && <option value={f.province}>La même ({f.province})</option>}
          {PROVINCES.filter((p) => p.nom !== f.province).map((p) => <option key={p.nom} value={p.nom}>{p.nom}</option>)}
          <option value={HORS_RDC}>{HORS_RDC}</option>
        </select>
      </Bloc>

      <Bloc id="c-langues" libelle="La ou les langues que tu parles depuis l’enfance *" erreur={erreurs.langues}>
        <Pastilles nom="langues" multiple valeur={f.langues} onChange={maj('langues')} options={LANGUES.map((l) => [l.cle, l.nom])} />
      </Bloc>

      <Bloc id="c-langueMaternelle" libelle="Est-ce ta langue maternelle ?" erreur={erreurs.langueMaternelle}>
        <Pastilles nom="maternelle" valeur={f.langueMaternelle} onChange={maj('langueMaternelle')} options={[['oui', 'Oui'], ['non', 'Non, mais je la parle tous les jours']]} />
      </Bloc>

      <Bloc id="c-role" libelle="Ce que tu veux faire *" erreur={erreurs.role} aide="Le relecteur réécoute les enregistrements des autres et signale ce qui est à refaire.">
        <Pastilles nom="role" valeur={f.role} onChange={maj('role')} options={[['locuteur', 'Enregistrer ma voix'], ['relecteur', 'Relire les enregistrements'], ['les-deux', 'Les deux']]} />
      </Bloc>

      <div className="grid gap-5 sm:grid-cols-2">
        <Bloc id="c-genre" libelle="Ta voix *" erreur={erreurs.genre}>
          <Pastilles nom="genre" valeur={f.genre} onChange={maj('genre')} options={[['f', 'Voix de femme'], ['m', 'Voix d’homme']]} />
        </Bloc>
        <Bloc champ id="c-anneeNaissance" libelle="Ton année de naissance *" erreur={erreurs.anneeNaissance} aide="Nous cherchons des voix de 18 à 35 ans et de 50 ans et plus.">
          <input value={f.anneeNaissance} onChange={maj('anneeNaissance')} type="number" inputMode="numeric" min={1920} max={ANNEE - 16} className={champ} placeholder="1990" />
        </Bloc>
      </div>

      <Bloc id="c-disponibilite" libelle="Quand es-tu disponible ?" erreur={erreurs.disponibilite} aide="Coche tout ce qui te convient.">
        <Pastilles nom="disponibilites" multiple valeur={f.disponibilites} onChange={maj('disponibilites')} options={DISPONIBILITES.map((d) => [d, d])} />
      </Bloc>

      <div className="grid gap-5 sm:grid-cols-2">
        <Bloc champ id="c-connu" libelle="Comment as-tu connu Toloba ?" erreur={erreurs.connu}>
          <select value={f.connu} onChange={maj('connu')} className={choix}>
            <option value="">Choisir</option>
            {CANAUX.map((c) => <option key={c} value={c}>{c === AUTRE ? 'Autrement (je l’écris)' : c}</option>)}
          </select>
        </Bloc>
        {f.connu === AUTRE && (
          <Bloc champ id="c-connuAutre" libelle="Comment ?" erreur={erreurs.connuAutre}>
            <input value={f.connuAutre} onChange={maj('connuAutre')} className={champ} maxLength={100} />
          </Bloc>
        )}
      </div>

      <Bloc champ id="c-message" libelle="Un mot pour l’équipe (facultatif)" erreur={erreurs.message}>
        <textarea value={f.message} onChange={maj('message')} rows={3} maxLength={1500} className={`${champ} py-2`} placeholder="Ton métier, ton expérience de la radio ou du chant, une question…" />
      </Bloc>

      {/* Piege a robots : invisible pour les personnes. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Site web<input tabIndex={-1} autoComplete="off" value={f.siteWeb} onChange={maj('siteWeb')} /></label>
      </div>

      <p className="rounded-2xl bg-or-50 p-4 text-sm leading-relaxed text-nuit-800 ring-1 ring-or-200">
        Tes coordonnées ne servent qu’à te recontacter pour ce projet. Elles ne sont ni publiées ni transmises. Si tu enregistres, tu signes d’abord en ligne un contrat qui dit tout en clair (forfait, droits sur ta voix), et tu en reçois une copie.
      </p>

      {etat && etat !== 'envoi' && <p className="text-sm font-semibold text-brique-600" role="alert">{etat}</p>}
      <button type="submit" disabled={etat === 'envoi'} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-teal-500 px-6 font-bold text-white hover:bg-teal-600 disabled:opacity-50">
        {etat === 'envoi' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5" aria-hidden />}
        Envoyer ma candidature
      </button>
    </form>
  );
}

export default FormulaireVoix;
