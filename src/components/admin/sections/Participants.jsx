'use client';

// LOCUTEURS ET RELECTEURS : qui enregistre quoi, ce qui a ete paye et ce qui
// reste du. La paie est un forfait par prestation (60 $ par defaut, decision du
// 15 decembre 2026) ; le temps passe n'est donne que pour information.

import { useEffect, useMemo, useState } from 'react';
import { Headphones, Trash2, UserPlus } from 'lucide-react';

import { AjoutStudio } from '../AjoutStudio';
import { dateKinshasa, telechargerContrat } from '@/lib/contrat-pdf';
import {
  Badge, Bouton, Carte, Champ, Chargement, Chiffre, Choix, Erreur, Fenetre, Tableau, classeChamp, date, dollars, duree, heures,
  NOM_LANGUE, NOM_VOIX, OPTIONS_LANGUES, nombre, useAdmin, useCharger,
} from '../outils';

const MOYENS = ['Mobile money', 'M-Pesa', 'Airtel Money', 'Orange Money', 'Espèces', 'Virement'];

export default function Participants({ aller }) {
  const [langue, setLangue] = useState('');
  const [role, setRole] = useState('');
  const [fiche, setFiche] = useState(null);
  const [ajout, setAjout] = useState(false);
  const chemin = `/participants?${new URLSearchParams({ ...(langue && { langue }), ...(role && { role }) })}`;
  const { donnees, erreur, chargement, recharger } = useCharger(chemin);
  const { donnees: reg } = useCharger('/reglages');
  const r = reg?.data;
  const liste = donnees?.data || [];
  const totaux = useMemo(() => ({
    du: liste.reduce((s, l) => s + (l.travail?.du || 0), 0),
    paye: liste.reduce((s, l) => s + (l.travail?.paye || 0), 0),
    heures: liste.reduce((s, l) => s + (l.travail?.heures || 0), 0),
    minutes: liste.reduce((s, l) => s + (l.minutesValidees || 0), 0),
  }), [liste]);

  const colonnes = [
    { titre: 'Nom', rendu: (l) => <div><p className="font-semibold text-nuit-900">{l.nom}</p><p className="text-xs text-ardoise">{l.compte?.email || '—'}</p></div> },
    { titre: 'Langue', rendu: (l) => NOM_LANGUE[l.langue] || l.langue },
    { titre: 'Rôle', rendu: (l) => (l.role === 'relecteur' ? <Badge ton="nuit">Relecteur</Badge> : <Badge>Locuteur</Badge>) },
    { titre: 'Voix', rendu: (l) => (l.voix === 'a-preciser' ? <Badge ton="or">À préciser</Badge> : NOM_VOIX[l.voix]) },
    { titre: 'État', rendu: (l) => <div className="flex flex-col items-start gap-1">{l.actif ? <Badge ton="vert">Actif</Badge> : <Badge ton="rouge">Arrêté</Badge>}{!l.conditionsAJour && <Badge ton="or">Contrat à signer</Badge>}</div> },
    { titre: 'Validés', droite: true, rendu: (l) => nombre(l.valides) },
    { titre: 'À relire', droite: true, rendu: (l) => nombre(l.nouveaux) },
    { titre: 'Refusés', droite: true, rendu: (l) => nombre(l.rejetes) },
    { titre: 'Min. validées', droite: true, rendu: (l) => duree(l.minutesValidees) },
    { titre: 'Verdicts', droite: true, rendu: (l) => (l.role === 'relecteur' ? nombre(l.verdicts) : '—') },
    { titre: 'Prestation', droite: true, rendu: (l) => (l.role === 'relecteur' ? `${nombre(l.verdicts)} relus` : `${Math.min(100, Math.round(((l.minutesValidees || 0) / (donnees?.objectifMinutes || 300)) * 100))} %`) },
    { titre: 'Temps passé', droite: true, rendu: (l) => heures(l.travail?.heures) },
    { titre: 'Forfait', droite: true, rendu: (l) => dollars(l.travail?.forfait) },
    { titre: 'Payé', droite: true, rendu: (l) => dollars(l.travail?.paye) },
    { titre: 'Reste', droite: true, rendu: (l) => <span className={l.travail?.du > 0 ? 'font-bold text-brique-600' : ''}>{dollars(l.travail?.du)}</span> },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Chiffre libelle="Reste à payer" valeur={dollars(totaux.du)} accent={totaux.du > 0 ? 'text-brique-600' : 'text-nuit-900'} detail="à tous les participants affichés" />
        <Chiffre libelle="Déjà payé" valeur={dollars(totaux.paye)} />
        <Chiffre libelle="Temps passé" valeur={heures(totaux.heures)} detail="pour information : la paie est un forfait" />
        <Chiffre libelle="Voix validée" valeur={duree(totaux.minutes)} detail={`${nombre(liste.length)} participant${liste.length > 1 ? 's' : ''}`} />
      </div>

      <Carte
        titre="Participants"
        action={<Bouton variante="vert" onClick={() => setAjout(true)}><UserPlus className="h-4 w-4" aria-hidden /> Ajouter quelqu’un au studio</Bouton>}
      >
        <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:max-w-xl">
          <Choix valeur={langue} onChange={setLangue} options={OPTIONS_LANGUES} aria-label="Langue" />
          <Choix valeur={role} onChange={setRole} options={[['', 'Tous les rôles'], ['locuteur', 'Locuteurs'], ['relecteur', 'Relecteurs']]} aria-label="Rôle" />
        </div>
        {erreur && <Erreur message={erreur} recharger={recharger} />}
        {chargement && !donnees ? <Chargement /> : (
          <Tableau colonnes={colonnes} lignes={liste} onLigne={(l) => setFiche(l.id)} vide="Personne au studio pour l’instant. Crée des invitations à partir des candidatures." />
        )}
        <p className="mt-4 text-xs leading-relaxed text-ardoise">
          La paie est un forfait par prestation : {dollars(donnees?.forfaitLocuteur)} pour un locuteur, {dollars(donnees?.forfaitRelecteur)} pour un relecteur, par langue (réglable dans Réglages).
          Reste = forfait − ce qui a déjà été versé. « Prestation » donne l’avancée d’un locuteur : ses minutes validées sur l’objectif de {duree(donnees?.objectifMinutes)} par voix.
          Le temps passé (séances tirées des envois et des verdicts, coupées après {r?.pauseSessionMinutes ?? 10} minutes sans activité) est donné pour information.
        </p>
      </Carte>

      <FicheParticipant id={fiche} fermer={() => setFiche(null)} aller={aller} onChange={recharger} />
      <AjoutStudio ouvert={ajout} fermer={() => setAjout(false)} onFait={recharger} />
    </div>
  );
}

function FicheParticipant({ id, fermer, aller, onChange }) {
  const { envoyer } = useAdmin();
  const { donnees, erreur, recharger } = useCharger(id ? `/participants/${id}` : null);
  const p = donnees?.data;
  const [f, setF] = useState(null);
  const [paiement, setPaiement] = useState(null);
  const [etat, setEtat] = useState(null);

  useEffect(() => {
    if (!p) return;
    setF({
      role: p.role, voix: p.voix === 'a-preciser' ? `-${p.genre}` : p.voix, anneeNaissance: p.anneeNaissance ?? '', telephone: p.telephone ?? '',
      region: p.region ?? '', actif: p.actif, noteAdmin: p.noteAdmin ?? '', nom: p.nom,
    });
    setPaiement({ montant: p.travail?.du ? String(p.travail.du) : '', moyen: 'M-Pesa', reference: '', periodeDu: '', periodeAu: '', note: '' });
    setEtat(null);
  }, [p]);

  if (!id) return null;
  const enregistrer = async () => {
    const [tranche, genre] = f.voix.split('-');
    setEtat('envoi');
    try {
      await envoyer('PUT', `/participants/${id}`, {
        role: f.role, nom: f.nom.trim(), genre, tranche: tranche || null, anneeNaissance: f.anneeNaissance ? Number(f.anneeNaissance) : null,
        telephone: f.telephone.trim() || null, region: f.region.trim() || null, actif: f.actif, noteAdmin: f.noteAdmin.trim() || null,
      });
      setEtat('ok');
      recharger();
      onChange();
    } catch (e) {
      setEtat(e.message);
    }
  };
  const payer = async () => {
    setEtat('paiement');
    try {
      await envoyer('POST', `/participants/${id}/paiements`, {
        montant: Number(String(paiement.montant).replace(',', '.')),
        heures: p.travail?.heures || undefined,
        moyen: paiement.moyen || undefined, reference: paiement.reference.trim() || undefined, note: paiement.note.trim() || undefined,
        periodeDu: paiement.periodeDu || undefined, periodeAu: paiement.periodeAu || undefined,
      });
      setEtat(null);
      recharger();
      onChange();
    } catch (e) {
      setEtat(e.message);
    }
  };
  const supprimerPaiement = async (pid) => {
    if (!window.confirm('Supprimer ce paiement du registre ?')) return;
    await envoyer('DELETE', `/paiements/${pid}`).catch((e) => setEtat(e.message));
    recharger();
    onChange();
  };

  return (
    <Fenetre titre={p ? p.nom : 'Participant'} ouvert={Boolean(id)} fermer={fermer} large>
      {erreur && <Erreur message={erreur} />}
      {!p || !f ? <Chargement /> : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Badge ton="nuit">{NOM_LANGUE[p.langue] || p.langue}</Badge>
            <Badge>{p.role === 'relecteur' ? 'Relecteur' : 'Locuteur'}</Badge>
            <Badge ton={p.voix === 'a-preciser' ? 'or' : 'neutre'}>{NOM_VOIX[p.voix]}</Badge>
            {p.conditionsAJour ? <Badge ton="vert">Conditions acceptées le {date(p.accepteLe)}</Badge> : <Badge ton="or">Conditions pas encore acceptées</Badge>}
            <Bouton variante="lien" onClick={() => { fermer(); aller('enregistrements', { locuteur: String(p.id), langue: p.langue }); }}>
              <Headphones className="h-4 w-4" aria-hidden /> Voir ses enregistrements
            </Bouton>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <Chiffre libelle="Temps passé" valeur={heures(p.travail?.heures)} detail={`${nombre(p.travail?.seances)} séance${p.travail?.seances > 1 ? 's' : ''}`} />
            <Chiffre libelle="Enregistrement" valeur={heures(p.travail?.heuresEnregistrement)} detail={`${nombre(p.travail?.envois)} envois`} />
            <Chiffre libelle="Relecture" valeur={heures(p.travail?.heuresRelecture)} detail={`${nombre(p.travail?.verdicts)} verdicts`} />
            <Chiffre libelle="Reste à verser" valeur={dollars(p.travail?.du)} accent={p.travail?.du > 0 ? 'text-brique-600' : 'text-nuit-900'} detail={`forfait ${dollars(p.travail?.forfait)}, versé ${dollars(p.travail?.paye)}`} />
          </div>

          <section className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/5">
            <h3 className="mb-2 font-display font-bold text-nuit-900">Compte Lobinayo</h3>
            {p.compte ? (
              <dl className="grid gap-1 text-sm sm:grid-cols-2">
                <div><dt className="inline text-ardoise">E-mail : </dt><dd className="inline">{p.compte.email}</dd></div>
                <div><dt className="inline text-ardoise">Téléphone du compte : </dt><dd className="inline">{p.compte.telephone || '—'}</dd></div>
                <div><dt className="inline text-ardoise">Dernière connexion : </dt><dd className="inline">{date(p.compte.derniereConnexion, true)}</dd></div>
                <div><dt className="inline text-ardoise">Compte : </dt><dd className="inline">{p.compte.actif ? 'actif' : 'suspendu'}, créé le {date(p.compte.createdAt)}</dd></div>
              </dl>
            ) : <p className="text-sm text-ardoise">Compte introuvable.</p>}
          </section>

          <section className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/5">
            <h3 className="mb-3 font-display font-bold text-nuit-900">Modifier</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <Champ libelle="Nom crédité"><input value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} className={classeChamp} /></Champ>
              <Champ libelle="Rôle"><Choix valeur={f.role} onChange={(v) => setF({ ...f, role: v })} options={[['locuteur', 'Locuteur'], ['relecteur', 'Relecteur']]} /></Champ>
              <Champ libelle="Voix">
                <Choix valeur={f.voix} onChange={(v) => setF({ ...f, voix: v })} options={[['jeune-f', 'Jeune femme'], ['jeune-m', 'Jeune homme'], ['aine-f', 'Femme aînée'], ['aine-m', 'Homme aîné'], ['-f', 'Femme, âge à préciser'], ['-m', 'Homme, âge à préciser']]} />
              </Champ>
              <Champ libelle="Année de naissance"><input inputMode="numeric" value={f.anneeNaissance} onChange={(e) => setF({ ...f, anneeNaissance: e.target.value.replace(/\D/g, '').slice(0, 4) })} className={classeChamp} /></Champ>
              <Champ libelle="Téléphone (paiement)"><input value={f.telephone} onChange={(e) => setF({ ...f, telephone: e.target.value })} className={classeChamp} /></Champ>
              <Champ libelle="Ville ou région"><input value={f.region} onChange={(e) => setF({ ...f, region: e.target.value })} className={classeChamp} /></Champ>
              <Champ libelle="Note interne"><textarea rows={3} value={f.noteAdmin} onChange={(e) => setF({ ...f, noteAdmin: e.target.value })} className={`${classeChamp} py-2`} /></Champ>
              <label className="flex min-h-[40px] items-center gap-3 self-end text-sm font-semibold">
                <input type="checkbox" checked={f.actif} onChange={(e) => setF({ ...f, actif: e.target.checked })} className="h-5 w-5" />
                Actif (décoché : n’a plus accès au studio pour cette langue)
              </label>
            </div>
            <div className="mt-3 flex items-center justify-end gap-3">
              {etat === 'ok' && <span className="text-sm font-semibold text-teal-700">Enregistré.</span>}
              <Bouton variante="vert" occupe={etat === 'envoi'} onClick={enregistrer}>Enregistrer les modifications</Bouton>
            </div>
          </section>

          <ContratsDuParticipant id={id} />

          <section className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/5">
            <h3 className="mb-3 font-display font-bold text-nuit-900">Paiements</h3>
            {p.paiements?.length ? (
              <ul className="mb-4 divide-y divide-nuit-900/10 text-sm">
                {p.paiements.map((x) => (
                  <li key={x.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span>
                      <b className="tabular-nums">{dollars(x.montant)}</b> le {date(x.payeLe)}
                      {x.moyen ? ` · ${x.moyen}` : ''}{x.reference ? ` · réf. ${x.reference}` : ''}
                      {x.periodeDu ? ` · du ${date(x.periodeDu)} au ${date(x.periodeAu)}` : ''}
                      {x.note ? <span className="block text-xs text-ardoise">{x.note}</span> : null}
                    </span>
                    <button type="button" onClick={() => supprimerPaiement(x.id)} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brique-600 hover:bg-brique-50" aria-label="Supprimer ce paiement"><Trash2 className="h-4 w-4" aria-hidden /></button>
                  </li>
                ))}
              </ul>
            ) : <p className="mb-4 text-sm text-ardoise">Aucun paiement enregistré.</p>}
            {paiement && (
              <div className="grid gap-3 sm:grid-cols-3">
                <Champ libelle="Montant ($)"><input inputMode="decimal" value={paiement.montant} onChange={(e) => setPaiement({ ...paiement, montant: e.target.value })} className={classeChamp} /></Champ>
                <Champ libelle="Moyen"><Choix valeur={paiement.moyen} onChange={(v) => setPaiement({ ...paiement, moyen: v })} options={MOYENS.map((m) => [m, m])} /></Champ>
                <Champ libelle="Référence de la transaction"><input value={paiement.reference} onChange={(e) => setPaiement({ ...paiement, reference: e.target.value })} className={classeChamp} /></Champ>
                <Champ libelle="Période du"><input type="date" value={paiement.periodeDu} onChange={(e) => setPaiement({ ...paiement, periodeDu: e.target.value })} className={classeChamp} /></Champ>
                <Champ libelle="au"><input type="date" value={paiement.periodeAu} onChange={(e) => setPaiement({ ...paiement, periodeAu: e.target.value })} className={classeChamp} /></Champ>
                <Champ libelle="Note"><input value={paiement.note} onChange={(e) => setPaiement({ ...paiement, note: e.target.value })} className={classeChamp} /></Champ>
                <div className="sm:col-span-3 flex justify-end">
                  <Bouton variante="principal" occupe={etat === 'paiement'} disabled={!(Number(String(paiement.montant).replace(',', '.')) > 0)} onClick={payer}>Enregistrer le paiement</Bouton>
                </div>
              </div>
            )}
          </section>

          <section className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/5">
            <h3 className="mb-3 font-display font-bold text-nuit-900">Activité, jour par jour</h3>
            <Tableau
              cle={(x) => x.jour}
              lignes={p.activite}
              vide="Aucune activité pour l’instant."
              colonnes={[
                { titre: 'Jour', rendu: (x) => date(x.jour) },
                { titre: 'Envois', droite: true, rendu: (x) => nombre(x.envois) },
                { titre: 'Minutes enregistrées', droite: true, rendu: (x) => duree(x.minutes) },
                { titre: 'Verdicts', droite: true, rendu: (x) => nombre(x.verdicts) },
              ]}
            />
          </section>

          {etat && !['envoi', 'ok', 'paiement'].includes(etat) && <Erreur message={etat} />}
        </div>
      )}
    </Fenetre>
  );
}

/** Les contrats signes par un participant : reference, date, preuve, copie PDF. */
function ContratsDuParticipant({ id }) {
  const { donnees } = useCharger(id ? `/participants/${id}/contrats` : null);
  const liste = donnees?.data;
  return (
    <section className="rounded-2xl bg-paper p-4 ring-1 ring-nuit-900/5">
      <h3 className="mb-3 font-display font-bold text-nuit-900">Contrat</h3>
      {!liste ? null : !liste.length ? (
        <p className="text-sm font-semibold text-brique-600">Pas encore signé. Le studio lui présentera le contrat à sa prochaine visite ; il ne peut rien enregistrer avant.</p>
      ) : (
        <ul className="divide-y divide-nuit-900/10 text-sm">
          {liste.map((c) => (
            <li key={c.reference} className="flex flex-wrap items-center justify-between gap-3 py-2">
              <div>
                <p className="font-semibold text-nuit-900">{c.reference} · version {c.version}</p>
                <p className="text-ardoise">Signé « {c.nomSaisi} » le {dateKinshasa(c.accepteLe)}{c.ip ? ` · IP ${c.ip}` : ''}</p>
              </div>
              <Bouton variante="doux" onClick={() => telechargerContrat(c)}>Copie PDF</Bouton>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
