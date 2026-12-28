import Link from 'next/link';
import { ArrowRight, Building2, Check, GraduationCap, HeartPulse, Phone, Radio, Smartphone } from 'lucide-react';

export const metadata = {
  title: 'Toloba TTS, la voix de synthèse de nos langues',
  description:
    'Faites parler vos messages en lingala, kiswahili, kikongo ya leta et tshiluba : serveurs vocaux, mobile money, prévention santé, institutions, médias. Essai gratuit, paiement par mobile money ou carte.',
  alternates: { canonical: '/voix-de-synthese' },
};

const STUDIO = '/voix-de-synthese/studio';

const LANGUES = [
  ['Lingala', 'Kinshasa, l’ouest et le nord'],
  ['Kiswahili', 'l’est et le Katanga'],
  ['Kikongo ya leta', 'le Kongo-Central, le Kwango, le Kwilu'],
  ['Tshiluba', 'les deux Kasaï'],
];

const USAGES = [
  [Phone, 'Télécoms', 'Serveurs vocaux, messages d’attente, service client : « pour votre forfait, tapez 1 ».'],
  [Smartphone, 'Banque et mobile money', 'Confirmations, rappels de sécurité, guides pas à pas pour les agents et les clients.'],
  [HeartPulse, 'Santé', 'Messages de prévention et de sensibilisation : moustiquaire, lavage des mains, vaccination.'],
  [Building2, 'État et ONG', 'État civil, distributions, campagnes d’information, dans la langue de chaque province.'],
  [Radio, 'Médias', 'Spots radio, annonces, bulletins lus dans les quatre langues.'],
  [GraduationCap, 'Éducation', 'Leçons audio, manuels lus, consignes d’examen pour les élèves qui lisent encore mal.'],
];

const FORMULES = [
  {
    nom: 'Essai',
    prix: 'Gratuit',
    detail: '2 000 caractères offerts à la création du compte, environ 2 minutes d’audio',
    points: ['Les 4 langues, 16 voix', 'Téléchargement MP3', 'Sans carte ni engagement'],
  },
  {
    nom: 'Créateur',
    prix: '15 $',
    periode: 'pour 30 jours',
    detail: '40 000 caractères, environ 40 minutes d’audio',
    points: ['Usage commercial', 'Les 16 voix', 'Historique et téléchargements'],
  },
  {
    nom: 'Pro',
    prix: '69 $',
    periode: 'pour 30 jours',
    detail: '250 000 caractères, environ 4 heures d’audio',
    points: ['Accès par API, clé personnelle', 'Pour les serveurs vocaux, applications et sites', 'Chaque achat s’ajoute : les gros volumes cumulent'],
    phare: true,
  },
  {
    nom: 'Recharge',
    prix: '20 $',
    detail: '50 000 caractères de plus, sur un abonnement en cours',
    points: ['Ne change pas la date de fin', 'Créateur ou Pro', 'Ajoutée dès le paiement confirmé'],
  },
];

export default function PageVoixDeSynthese() {
  return (
    <main className="pb-16">
      <section className="bg-nuit-900 text-creme">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-wider text-or-300">Toloba TTS</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold text-creme sm:text-5xl">Vos messages, dans la langue de ceux qui les écoutent</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-creme/85">
            La voix de synthèse de Toloba parle le lingala, le kiswahili, le kikongo ya leta et le tshiluba, avec seize voix : jeunes et aînés, femmes et hommes. Vous écrivez le texte, vous recevez l’audio.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={STUDIO} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300">Essayer gratuitement <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            <a href="#titre-formules" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-creme/10 px-6 font-bold text-creme ring-1 ring-creme/20 hover:bg-creme/20">Voir les formules</a>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6" aria-labelledby="titre-langues-tts">
        <h2 id="titre-langues-tts" className="font-display text-3xl font-bold text-nuit-900">Quatre langues, tout le pays</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LANGUES.map(([nom, ou]) => (
            <li key={nom} className="rounded-3xl bg-or-50 p-5">
              <p className="font-display text-xl font-bold text-nuit-900">{nom}</p>
              <p className="mt-1 text-nuit-700">{ou}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6" aria-labelledby="titre-usages">
        <h2 id="titre-usages" className="font-display text-3xl font-bold text-nuit-900">Pour qui</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USAGES.map(([Icone, titre, texte]) => (
            <li key={titre} className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
              <Icone className="h-7 w-7 text-brique-600" aria-hidden />
              <p className="mt-3 font-bold text-nuit-900">{titre}</p>
              <p className="mt-1 text-nuit-700">{texte}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6" aria-labelledby="titre-fiabilite">
        <div className="rounded-[1.75rem] bg-nuit-50 p-6 sm:p-8">
          <h2 id="titre-fiabilite" className="font-display text-3xl font-bold text-nuit-900">Des voix entraînées sur nos langues</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-nuit-700">
            Les modèles de Toloba ont appris chacune des quatre langues, et leurs voix sont réécoutées par une machine de transcription sur des milliers de phrases de nos leçons. La voix lit exactement ce que vous écrivez : faites relire un message de santé, de sécurité ou d’une institution par un locuteur natif avant de le diffuser. Vos textes et vos audios ne servent qu’à vous, et les fichiers sont effacés au bout de 30 jours.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6" aria-labelledby="titre-formules">
        <h2 id="titre-formules" className="font-display text-3xl font-bold text-nuit-900">Formules</h2>
        <p className="mt-2 text-nuit-700">Paiement en dollars par mobile money (M-Pesa, Orange Money, Airtel Money) ou par carte. Un paiement vaut 30 jours : rien n’est prélevé ensuite. 1 000 caractères, espaces compris, font environ une minute d’audio.</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {FORMULES.map((f) => (
            <li key={f.nom} className={`flex flex-col rounded-3xl p-6 ${f.phare ? 'bg-nuit-900 text-creme shadow-card' : 'bg-paper shadow-soft ring-1 ring-nuit-900/5'}`}>
              <p className={`font-bold ${f.phare ? 'text-or-300' : 'text-brique-600'}`}>{f.nom}</p>
              <p className="mt-2 font-display text-4xl font-bold">
                {f.prix}
                {f.periode && <span className="ml-1 text-base font-normal opacity-75">{f.periode}</span>}
              </p>
              <p className={`mt-2 text-sm ${f.phare ? 'text-creme/80' : 'text-nuit-700'}`}>{f.detail}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-2"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${f.phare ? 'text-or-300' : 'text-teal-600'}`} aria-hidden />{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-3xl bg-or-50 p-5 text-nuit-700">Les recettes de Toloba TTS financent les écoles publiques de l’intérieur du pays.</p>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex flex-col gap-4 rounded-[1.75rem] bg-nuit-900 p-6 text-creme sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-2xl font-bold">Un projet, une campagne, un serveur vocal ?</p>
            <p className="mt-1 text-creme/80">Créez votre compte, écrivez votre texte, écoutez-le dans les quatre langues. Les 2 000 premiers caractères sont offerts.</p>
          </div>
          <Link href={STUDIO} className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300">Ouvrir le studio <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <p className="mt-6 text-sm text-nuit-700">L’apprentissage des langues sur Toloba reste gratuit. <Link href="/" className="underline">Retour aux cours</Link></p>
      </section>
    </main>
  );
}
