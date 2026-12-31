import { ArrowRight, BookOpen, Ear, Handshake, HeartPulse, Mail, Mic, Users } from 'lucide-react';

// Objet social de Toloba (inclusion numerique) et raisons de soutenir le projet.
// Les initiatives citees ont ete verifiees le 31/12/2026 ; Toloba n'en fait pas partie,
// elles montrent seulement que le monde commence a investir dans l'IA des langues africaines.

const MISSION = [
  {
    icone: HeartPulse,
    titre: 'Les services, dans sa langue',
    texte: 'Un rappel de vaccination, un solde de mobile money, une consigne de la mairie : chacun doit pouvoir les comprendre sans passer par le français écrit.',
  },
  {
    icone: Ear,
    titre: 'Entendre plutôt que lire',
    texte: 'Pour une personne qui lit difficilement, malvoyante ou simplement pressée, une voix claire dans sa langue ouvre ce que l’écran lui fermait.',
  },
  {
    icone: BookOpen,
    titre: 'Transmettre les langues',
    texte: 'Les leçons de l’école des langues de Toloba restent gratuites : les enfants des villes et de la diaspora y retrouvent la langue de leurs parents.',
  },
  {
    icone: Mic,
    titre: 'Des données faites ici',
    texte: 'Les voix et les phrases viennent de locuteurs congolais, payés pour chaque heure enregistrée, pour que la machine parle comme on parle vraiment.',
  },
];

const INITIATIVES = [
  {
    nom: '#Elikya, PNUD RDC',
    texte: 'Le Programme des Nations unies pour le développement construit un corpus de lingala pour que l’intelligence artificielle comprenne cette langue, avec des centaines de volontaires.',
    lien: 'https://www.undp.org/fr/node/561781',
  },
  {
    nom: 'Vambo AI',
    texte: 'Cette entreprise sud-africaine a publié MORENA, un modèle ouvert entraîné dès le départ sur douze langues africaines, avec l’anglais et le français.',
    lien: 'https://allafrica.com/stories/202610090077.html',
  },
  {
    nom: 'Masakhane et LINGUA Africa',
    texte: 'La Fondation Gates, Google.org et Microsoft financent des équipes africaines qui bâtissent les données et les outils des langues du continent.',
    lien: 'https://www.microsoft.com/en-us/research/academic-program/lingua-africa-open-call/',
  },
  {
    nom: 'African Next Voices et Lacuna Fund',
    texte: 'Des fonds dédiés recueillent la parole et les textes de dizaines de langues africaines, directement auprès des communautés.',
    lien: 'https://lacunafund.org/',
  },
];

const RAISONS = [
  'Les quatre langues nationales de la RD Congo réunies, avec le français : lingala, kiswahili, kikongo ya leta et tshiluba.',
  'Un service déjà en ligne : voix de synthèse, traducteur, voix clonée, API et école des langues.',
  'Une équipe à Kinshasa, Idolo Technologies, qui vit dans ces langues tous les jours.',
  'Des progrès qu’on peut vérifier : chaque version du traducteur est comparée à la précédente sur les mêmes phrases.',
];

const SOUTIENS = [
  { titre: 'Financer', texte: 'Une subvention, un prix ou du temps de calcul pour entraîner les modèles.' },
  { titre: 'Partager des données', texte: 'Des textes, des enregistrements ou des glossaires de métier dont vous avez les droits.' },
  { titre: 'Déployer', texte: 'Faire parler un service public, une campagne ou une application dans les langues nationales.' },
];

const CONTACT_SOUTIEN = 'mailto:contact@idolo.com?subject=' + encodeURIComponent('Soutenir Toloba')
  + '&body=' + encodeURIComponent('Bonjour,\n\nNous aimerions soutenir Toloba.\n\nOrganisation :\nType de soutien (financement, données, déploiement) :\nTéléphone :\n\nMerci.');

export function Mission() {
  return (
    <>
      <section id="mission" className="scroll-mt-20 bg-sable/40 py-16" aria-labelledby="titre-mission">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Notre mission</p>
            <h2 id="titre-mission" className="mt-2 text-3xl sm:text-4xl">Personne ne doit rester hors du numérique faute de lire le français</h2>
            <p className="mt-4 text-lg leading-relaxed text-nuit-700">
              Toloba a un objet social : l’inclusion numérique. Au Congo, on se parle d’abord en lingala, en kiswahili, en kikongo ou en tshiluba, alors que presque tout ce qui passe par un écran est écrit en français. Nous construisons la voix et la traduction qui manquaient entre les deux.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MISSION.map(({ icone: Icone, titre, texte }) => (
              <li key={titre} className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-nuit-900/10">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-or-50 text-brique-600"><Icone className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-xl">{titre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ardoise">{texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="soutenir" className="scroll-mt-20 bg-nuit-900 py-16 text-creme" aria-labelledby="titre-soutenir">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-wider text-or-300">Nous soutenir</p>
            <h2 id="titre-soutenir" className="mt-2 text-3xl text-creme sm:text-4xl">Le monde commence à faire parler l’IA en langues africaines</h2>
            <p className="mt-4 text-lg leading-relaxed text-creme/85">
              Des institutions et des entreprises investissent déjà pour que l’intelligence artificielle comprenne les langues du continent. Toloba fait le même pari, au plus près des quatre langues nationales de la RD Congo.
            </p>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {INITIATIVES.map((i) => (
              <li key={i.nom} className="rounded-[1.5rem] bg-creme/5 p-6 ring-1 ring-creme/10">
                <h3 className="text-lg text-creme">{i.nom}</h3>
                <p className="mt-2 text-sm leading-relaxed text-creme/75">{i.texte}</p>
                <a href={i.lien} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-1 text-sm font-bold text-or-300 underline-offset-4 hover:underline">
                  En savoir plus <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-creme/60">Toloba n’est pas membre de ces initiatives : elles sont citées pour situer le projet.</p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <div className="rounded-[1.5rem] bg-creme p-6 text-nuit-900 sm:p-8">
              <h3 className="flex items-center gap-3 text-2xl"><Users className="h-6 w-6 text-brique-600" aria-hidden /> Pourquoi Toloba</h3>
              <ul className="mt-5 grid gap-3">
                {RAISONS.map((r) => (
                  <li key={r} className="rounded-2xl bg-sable/50 px-4 py-3 text-sm leading-relaxed text-nuit-800">{r}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-3 text-2xl text-creme"><Handshake className="h-6 w-6 text-or-300" aria-hidden /> Comment nous aider</h3>
              <ul className="mt-5 grid gap-3">
                {SOUTIENS.map((s) => (
                  <li key={s.titre} className="rounded-2xl bg-creme/5 px-5 py-4 ring-1 ring-creme/10">
                    <p className="font-bold text-or-300">{s.titre}</p>
                    <p className="mt-1 text-sm leading-relaxed text-creme/80">{s.texte}</p>
                  </li>
                ))}
              </ul>
              <a href={CONTACT_SOUTIEN} className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300">
                <Mail className="h-4 w-4" aria-hidden /> Parlons-en : contact@idolo.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
