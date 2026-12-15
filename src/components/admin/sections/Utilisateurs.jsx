'use client';

// LES COMPTES LOBINAYO, vus depuis Toloba : chercher, suspendre, ajouter au studio.
// (Le role Lobinayo d'un compte se change sur lobinayo.com/admin.)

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
  const [toloba, setToloba] = useState(false);
  const [page, setPage] = useState(1);
  const [ajout, setAjout] = useState(null);
  const [message, setMessage] = useState(null);
  const { envoyer } = useAdmin();
  const chemin = `/utilisateurs?${new URLSearchParams({ ...(q && { q }), ...(toloba && { toloba: '1' }), page: String(page) })}`;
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
          <label className="flex min-h-[40px] items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={toloba} onChange={(e) => { setPage(1); setToloba(e.target.checked); }} className="h-5 w-5" />
            Seulement les participants Toloba
          </label>
        </form>
        <p className="mt-2 text-xs text-ardoise">{donnees ? `${nombre(donnees.total)} compte${donnees.total > 1 ? 's' : ''}` : ''}. Les élèves qui apprennent sur Toloba sans compte n’apparaissent pas ici : ils sont comptés dans les Statistiques.</p>
        {message && <div className="mt-3"><Erreur message={message} /></div>}
        {erreur && <div className="mt-3"><Erreur message={erreur} recharger={recharger} /></div>}
        <div className="mt-4">
          {chargement && !donnees ? <Chargement /> : (
            <Tableau
              lignes={liste}
              vide="Aucun compte ne correspond."
              colonnes={[
                { titre: 'Nom', rendu: (u) => <span className="font-semibold text-nuit-900">{u.prenom} {u.nom}</span> },
                { titre: 'E-mail', rendu: (u) => <span className="break-all">{u.email}</span> },
                { titre: 'Téléphone', rendu: (u) => u.telephone || '—' },
                { titre: 'Rôle', rendu: (u) => ROLES[u.role] || u.role },
                { titre: 'État', rendu: (u) => (u.actif ? <Badge ton="vert">Actif</Badge> : <Badge ton="rouge">Suspendu</Badge>) },
                { titre: 'Inscrit', rendu: (u) => date(u.createdAt) },
                { titre: 'Dernière connexion', rendu: (u) => date(u.derniereConnexion) },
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
