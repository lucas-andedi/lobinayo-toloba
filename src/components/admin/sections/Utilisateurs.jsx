'use client';

// LES COMPTES LOBINAYO, vus depuis Toloba : chercher, suspendre, ajouter au studio.
// Trois vues : tous les comptes, le studio (locuteurs, relecteurs), les
// apprenants (comptes dont la progression Toloba est enregistree, avec le
// resume de leur parcours). Le role Lobinayo se change sur lobinayo.com/admin.

import { useState } from 'react';
import { Search, UserPlus } from 'lucide-react';

import { AjoutStudio } from '../AjoutStudio';
import {
  Badge, Bouton, Carte, Chargement, Erreur, Tableau, classeChamp, date, NOM_LANGUE, nombre, useAdmin, useCharger,
} from '../outils';

const ROLES = { ELEVE: 'Élève', PARENT: 'Parent', PROFESSIONNEL: 'Professionnel', MENTOR: 'Mentor', CONSEILLER: 'Conseiller', ETABLISSEMENT: 'Établissement', ADMIN: 'Administrateur' };

export default function Utilisateurs() {
  const [saisie, setSaisie] = useState('');
  const [q, setQ] = useState('');
  const [filtre, setFiltre] = useState('');
  const [page, setPage] = useState(1);
  const [ajout, setAjout] = useState(null);
  const [message, setMessage] = useState(null);
  const { envoyer } = useAdmin();
  const chemin = `/utilisateurs?${new URLSearchParams({ ...(q && { q }), ...(filtre && { filtre }), page: String(page) })}`;
  const { donnees, erreur, chargement, recharger } = useCharger(chemin);
  const liste = donnees?.data || [];
  const pages = donnees ? Math.max(1, Math.ceil(donnees.total / donnees.parPage)) : 1;

  const basculer = async (u) => {
    const verbe = u.actif ? 'Suspendre' : 'Réactiver';
    if (!window.confirm(`${verbe} le compte de ${u.prenom} ${u.nom} ? ${u.actif ? 'La personne ne pourra plus se connecter à Lobinayo, ni à Toloba, ni à Learning.' : ''}`)) return;
    try {
      await envoyer('PUT', `/utilisateurs/${u.id}/actif`, { actif: !u.actif });
      setMessage(null);
      recharger();
    } catch (e) {
      setMessage(e.message);
    }
  };

  return (
    <div className="space-y-5">
      <Carte titre="Comptes">
        <form onSubmit={(e) => { e.preventDefault(); setPage(1); setQ(saisie.trim()); }} className="flex flex-wrap items-center gap-3">
          <input value={saisie} onChange={(e) => setSaisie(e.target.value)} className={`${classeChamp} max-w-md flex-1`} placeholder="Nom, e-mail ou téléphone" aria-label="Rechercher" />
          <Bouton type="submit"><Search className="h-4 w-4" aria-hidden /> Chercher</Bouton>
        </form>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Quels comptes">
          {[['', 'Tous les comptes', null], ['studio', 'Studio des voix', donnees?.compteurs?.studio], ['apprenants', 'Apprenants Toloba', donnees?.compteurs?.apprenants]].map(([v, lib, n]) => (
            <button key={v || 'tous'} type="button" onClick={() => { setPage(1); setFiltre(v); }} aria-pressed={filtre === v} className={`min-h-[40px] rounded-full px-4 text-sm font-bold transition ${filtre === v ? 'bg-nuit-900 text-creme' : 'bg-sable/60 text-nuit-800 hover:bg-sable'}`}>
              {lib}{n != null && <span className={`ml-2 rounded-full px-2 text-xs ${filtre === v ? 'bg-or-500 text-nuit-900' : 'bg-paper text-ardoise'}`}>{nombre(n)}</span>}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-ardoise">
          {donnees ? `${nombre(donnees.total)} compte${donnees.total > 1 ? 's' : ''}. ` : ''}
          {filtre === 'apprenants'
            ? 'Les comptes qui apprennent sur Toloba, les plus récemment actifs d’abord. Ceux qui apprennent sans compte ne sont visibles que dans les Statistiques.'
            : 'Les visiteurs qui apprennent sans compte ne sont visibles que dans les Statistiques.'}
        </p>
        {message && <div className="mt-3"><Erreur message={message} /></div>}
        {erreur && <div className="mt-3"><Erreur message={erreur} recharger={recharger} /></div>}
        <div className="mt-4">
          {chargement && !donnees ? <Chargement /> : (
            <Tableau
              lignes={liste}
              vide="Aucun compte ne correspond."
              colonnes={[
                { titre: 'Nom', rendu: (u) => <span className="font-semibold text-nuit-900">{u.prenom} {u.nom}</span> },
                { titre: 'E-mail', rendu: (u) => <span className="block min-w-[170px] break-all">{u.email}</span> },
                { titre: 'Téléphone', rendu: (u) => u.telephone || '—' },
                { titre: 'Rôle', rendu: (u) => ROLES[u.role] || u.role },
                { titre: 'État', rendu: (u) => (u.actif ? <Badge ton="vert">Actif</Badge> : <Badge ton="rouge">Suspendu</Badge>) },
                { titre: 'Inscrit', rendu: (u) => date(u.createdAt) },
                { titre: 'Dernière connexion', rendu: (u) => date(u.derniereConnexion) },
                { titre: 'Parcours Toloba', rendu: (u) => (u.parcours ? (
                  <div className="min-w-[150px] text-xs leading-relaxed">
                    <p className="font-semibold text-nuit-900">{nombre(u.parcours.points)} points · {nombre(u.parcours.lecons)} leçon{u.parcours.lecons > 1 ? 's' : ''}</p>
                    <p className="text-ardoise">{nombre(u.parcours.mots)} mots ({nombre(u.parcours.ancres)} bien retenus) · {nombre(u.parcours.joursActifs)} jour{u.parcours.joursActifs > 1 ? 's' : ''} actif{u.parcours.joursActifs > 1 ? 's' : ''}</p>
                    {u.parcours.langues?.length > 0 && <p className="text-ardoise">{u.parcours.langues.map((l) => NOM_LANGUE[l] || l).join(', ')}</p>}
                    {u.parcours.derniereActivite && <p className="text-ardoise">Dernière leçon : {date(u.parcours.derniereActivite)}</p>}
                  </div>
                ) : '—') },
                { titre: 'Studio', rendu: (u) => (u.studio?.length ? <div className="flex flex-wrap gap-1">{u.studio.map((s) => <Badge key={s.id} ton={s.actif ? (s.role === 'relecteur' ? 'nuit' : 'neutre') : 'rouge'}>{NOM_LANGUE[s.langue] || s.langue} · {s.role}</Badge>)}</div> : '—') },
                {
                  titre: 'Actions',
                  rendu: (u) => (
                    <div className="flex flex-wrap gap-1">
                      <Bouton variante="doux" onClick={() => setAjout(u)}><UserPlus className="h-4 w-4" aria-hidden /> Studio</Bouton>
                      {u.role !== 'ADMIN' && <Bouton variante={u.actif ? 'doux' : 'vert'} onClick={() => basculer(u)}>{u.actif ? 'Suspendre' : 'Réactiver'}</Bouton>}
                    </div>
                  ),
                },
              ]}
            />
          )}
        </div>
        {pages > 1 && (
          <div className="mt-4 flex items-center justify-between gap-3 text-sm">
            <Bouton variante="doux" disabled={page <= 1} onClick={() => setPage(page - 1)}>Précédent</Bouton>
            <span className="text-ardoise">Page {page} sur {pages}</span>
            <Bouton variante="doux" disabled={page >= pages} onClick={() => setPage(page + 1)}>Suivant</Bouton>
          </div>
        )}
      </Carte>
      <AjoutStudio ouvert={Boolean(ajout)} compte={ajout} fermer={() => setAjout(null)} onFait={recharger} />
    </div>
  );
}
