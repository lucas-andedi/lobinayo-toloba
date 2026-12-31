import Link from 'next/link';
import { ArrowRight, BookOpen, Cpu, Ear, HeartPulse, Languages, Mail, Mic, Users } from 'lucide-react';

// Objet social de Toloba (inclusion numerique) et appel aux subventions.
// Lucas, 31/12/2026 : parler de nous, pas des autres initiatives.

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

const FINANCE = [
  {
    icone: Users,
    titre: 'Recruter plus de volontaires',
    texte: 'Chaque heure de voix enregistrée et chaque phrase vérifiée par un locuteur rend la machine plus juste. Une subvention nous permet de recruter dans toutes les provinces, et de payer chaque contributeur pour son temps.',
  },
  {
    icone: Cpu,
    titre: 'Améliorer nos modèles',
    texte: 'Du temps de calcul et des machines pour entraîner la voix, le traducteur et la transcription, puis mesurer chaque nouvelle version sur les mêmes phrases avant de la mettre en service.',
  },
  {
    icone: Languages,
    titre: 'Ouvrir les autres langues du Congo',
    texte: 'Le pays compte plus de deux cents langues. Le lomongo, le kitetela, le kinande, le mashi, le kiyombe, le kisongye, le zande et bien d’autres doivent eux aussi profiter des progrès de l’intelligence artificielle.',
  },
];

const ACQUIS = [
  'Une voix de synthèse en lingala, kiswahili, kikongo ya leta, tshiluba et français, déjà en service.',
  'Un traducteur entraîné chez nous, dont les progrès sont publiés version après version.',
  'Une école des langues gratuite, des voix clonées, une API pour les entreprises.',
  'Une équipe à Kinshasa, Idolo Technologies, qui vit dans ces langues tous les jours.',
];

const CONTACT_SOUTIEN = 'mailto:contact@idolo.com?subject=' + encodeURIComponent('Subvention ou partenariat pour Toloba')
  + '&body=' + encodeURIComponent('Bonjour,\n\nNous aimerions soutenir Toloba.\n\nOrganisation :\nType de soutien (subvention, calcul, partenariat) :\nLangues concernées :\nTéléphone :\n\nMerci.');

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
            <h2 id="titre-soutenir" className="mt-2 text-3xl text-creme sm:text-4xl">Aidez-nous à faire parler l’IA dans toutes les langues du Congo</h2>
            <p className="mt-4 text-lg leading-relaxed text-creme/85">
              Toloba est né à Kinshasa. Ce qui fonctionne aujourd’hui a été construit avec des locuteurs congolais, une heure d’enregistrement après l’autre. Fondations, bailleurs, institutions et entreprises : une subvention nous permet d’aller plus vite, et plus loin.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {FINANCE.map(({ icone: Icone, titre, texte }) => (
              <li key={titre} className="rounded-[1.5rem] bg-creme/5 p-6 ring-1 ring-creme/10">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-or-400/15 text-or-300"><Icone className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-xl text-creme">{titre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-creme/80">{texte}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div className="rounded-[1.5rem] bg-creme p-6 text-nuit-900 sm:p-8">
              <h3 className="text-2xl">Ce qui existe déjà</h3>
              <ul className="mt-5 grid gap-3">
                {ACQUIS.map((r) => (
                  <li key={r} className="rounded-2xl bg-sable/50 px-4 py-3 text-sm leading-relaxed text-nuit-800">{r}</li>
                ))}
              </ul>
              <Link prefetch={false} href="/traduire/progres" className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-brique-600 underline-offset-4 hover:underline">
                Voir les progrès du traducteur <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-creme/85">
                Chaque soutien est suivi : nous rendons compte des heures enregistrées, des locuteurs recrutés, et des scores de chaque nouvelle version.
              </p>
              <a href={CONTACT_SOUTIEN} className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300">
                <Mail className="h-4 w-4" aria-hidden /> Proposer une subvention : contact@idolo.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
