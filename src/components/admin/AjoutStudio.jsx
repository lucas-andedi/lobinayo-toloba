'use client';

// Ajouter un compte Lobinayo au studio, sans code d'invitation (POST
// /langues/admin/participants). La personne acceptera les conditions de
// cession de sa voix a sa premiere entree au studio.

import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';

import {
  Bouton, Champ, Choix, Erreur, Fenetre, classeChamp, CLES_LANGUES, NOM_LANGUE, useAdmin,
} from './outils';

const OPTIONS_VOIX_AJOUT = [
  ['jeune-f', 'Jeune femme (18 à 35 ans)'],
  ['jeune-m', 'Jeune homme (18 à 35 ans)'],
  ['aine-f', 'Femme aînée (50 ans et plus)'],
  ['aine-m', 'Homme aîné (50 ans et plus)'],
  ['-f', 'Femme, âge à préciser'],
  ['-m', 'Homme, âge à préciser'],
];

/**
 * compte : un compte deja choisi ({ id, prenom, nom, email }) ; sinon on cherche.
 */
export function AjoutStudio({ ouvert, fermer, compte: compteInitial = null, onFait }) {
  const { get, envoyer } = useAdmin();
  const [compte, setCompte] = useState(compteInitial);
  const [q, setQ] = useState('');
  const [resultats, setResultats] = useState(null);
  const [f, setF] = useState({ langue: 'lingala', role: 'locuteur', voix: 'jeune-f', nom: '', anneeNaissance: '', telephone: '', region: '' });
  const [etat, setEtat] = useState(null);

  useEffect(() => {
    if (!ouvert) return;
    setCompte(compteInitial);
    setResultats(null);
    setQ('');
    setEtat(null);
    setF((x) => ({ ...x, nom: compteInitial ? `${compteInitial.prenom || ''} ${compteInitial.nom || ''}`.trim() : '', telephone: compteInitial?.telephone || '' }));
  }, [ouvert, compteInitial]);

  const chercher = async (e) => {
    e?.preventDefault();
    if (q.trim().length < 2) return;
    try {
      const r = await get(`/utilisateurs?q=${encodeURIComponent(q.trim())}`);
      setResultats(r.data);
    } catch (err) {
      setEtat(err.message);
    }
  };

  const choisir = (u) => {
    setCompte(u);
    setF((x) => ({ ...x, nom: `${u.prenom || ''} ${u.nom || ''}`.trim(), telephone: u.telephone || x.telephone }));
  };

  const valider = async () => {
    if (!compte) return;
    const [tranche, genre] = f.voix.split('-');
    setEtat('envoi');
    try {
      await envoyer('POST', '/participants', {
        userId: compte.id, langue: f.langue, role: f.role, nom: f.nom.trim(), genre, tranche: tranche || null,
        anneeNaissance: f.anneeNaissance ? Number(f.anneeNaissance) : null,
        telephone: f.telephone.trim() || null, region: f.region.trim() || null,
      });
      setEtat(null);
      onFait?.();
      fermer();
    } catch (err) {
      setEtat(err.message);
    }
  };

  return (
    <Fenetre titre="Ajouter quelqu’un au studio" ouvert={ouvert} fermer={fermer}>
      {!compte ? (
        <div className="space-y-3">
          <p className="text-sm text-nuit-800">La personne doit déjà avoir un compte Lobinayo. Cherche-la par son nom, son e-mail ou son téléphone.</p>
          <form onSubmit={chercher} className="flex gap-2">
            <input value={q} onChange={(e) => setQ(e.target.value)} className={classeChamp} placeholder="Nom, e-mail ou téléphone" aria-label="Rechercher un compte" />
            <Bouton type="submit"><Search className="h-4 w-4" aria-hidden /> Chercher</Bouton>
          </form>
          {resultats && !resultats.length && <p className="text-sm text-ardoise">Aucun compte trouvé. La personne peut en créer un sur lobinayo.com.</p>}
          {resultats?.length > 0 && (
            <ul className="divide-y divide-nuit-900/10 rounded-2xl bg-paper ring-1 ring-nuit-900/5">
              {resultats.map((u) => (
                <li key={u.id}>
                  <button type="button" onClick={() => choisir(u)} className="flex min-h-[48px] w-full flex-col items-start px-4 py-2 text-left hover:bg-sable/40">
                    <span className="font-semibold text-nuit-900">{u.prenom} {u.nom}</span>
                    <span className="text-xs text-ardoise">{u.email}{u.telephone ? ` · ${u.telephone}` : ''}{u.studio?.length ? ` · déjà au studio : ${u.studio.map((s) => `${NOM_LANGUE[s.langue] || s.langue} (${s.role})`).join(', ')}` : ''}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-paper p-3 ring-1 ring-nuit-900/5">
            <div>
              <p className="font-semibold text-nuit-900">{compte.prenom} {compte.nom}</p>
              <p className="text-xs text-ardoise">{compte.email}</p>
            </div>
            {!compteInitial && <Bouton variante="lien" onClick={() => setCompte(null)}>Changer</Bouton>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Champ libelle="Langue"><Choix valeur={f.langue} onChange={(v) => setF({ ...f, langue: v })} options={CLES_LANGUES.map((l) => [l, NOM_LANGUE[l] || l])} /></Champ>
            <Champ libelle="Rôle"><Choix valeur={f.role} onChange={(v) => setF({ ...f, role: v })} options={[['locuteur', 'Locuteur (enregistre)'], ['relecteur', 'Relecteur (enregistre et relit)']]} /></Champ>
            <Champ libelle="Voix"><Choix valeur={f.voix} onChange={(v) => setF({ ...f, voix: v })} options={OPTIONS_VOIX_AJOUT} /></Champ>
            <Champ libelle="Nom crédité"><input value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} className={classeChamp} /></Champ>
            <Champ libelle="Année de naissance"><input inputMode="numeric" value={f.anneeNaissance} onChange={(e) => setF({ ...f, anneeNaissance: e.target.value.replace(/\D/g, '').slice(0, 4) })} className={classeChamp} /></Champ>
            <Champ libelle="Téléphone"><input value={f.telephone} onChange={(e) => setF({ ...f, telephone: e.target.value })} className={classeChamp} /></Champ>
            <Champ libelle="Ville ou région"><input value={f.region} onChange={(e) => setF({ ...f, region: e.target.value })} className={classeChamp} /></Champ>
          </div>
          <p className="text-xs text-ardoise">À sa première entrée au studio, la personne lira et acceptera les conditions de cession de sa voix avant de pouvoir enregistrer.</p>
          {etat && etat !== 'envoi' && <Erreur message={etat} />}
          <div className="flex justify-end gap-2">
            <Bouton variante="doux" onClick={fermer}>Annuler</Bouton>
            <Bouton variante="vert" occupe={etat === 'envoi'} disabled={f.nom.trim().length < 2} onClick={valider}>Ajouter au studio</Bouton>
          </div>
        </div>
      )}
    </Fenetre>
  );
}
