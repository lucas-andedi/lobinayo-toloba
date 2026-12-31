import Link from 'next/link';
import { Clock, Mic, Phone, ShieldCheck, Wallet } from 'lucide-react';

import { FormulaireVoix } from '@/components/voix/FormulaireVoix';
import { LANGUES } from '@/lib/langues/langues';

export const metadata = {
  title: 'Prête ta voix à ta langue',
  description:
    'Toloba cherche des locuteurs du lingala, du kiswahili, du kikongo ya leta et du tshiluba pour enregistrer le cours depuis leur téléphone. Rémunéré 60 $ la prestation.',
  alternates: { canonical: '/voix' },
};

// Les quatre voix recherchees dans chaque langue (voir l'administration, onglet Voix).
const VOIX = [
  { nom: 'Une jeune femme', age: '18 à 35 ans' },
  { nom: 'Un jeune homme', age: '18 à 35 ans' },
  { nom: 'Une femme', age: '50 ans et plus' },
  { nom: 'Un homme', age: '50 ans et plus' },
];

const ETAPES = [
  ['Tu remplis le formulaire', 'Deux minutes. Pas besoin de compte.'],
  ['On t’appelle', 'Sur WhatsApp, pour t’entendre parler ta langue et répondre à tes questions.'],
  ['Tu reçois ton code', 'Un code personnel d’entrée au studio. Tu y lis ton contrat, tu le signes en ligne et tu en gardes une copie.'],
  ['Tu enregistres', 'Au studio de Toloba, depuis ton téléphone, quand tu veux.'],
];

export default function PageVoix() {
  return (
    <main className="pb-16">
      <section className="bg-nuit-900 text-creme">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr] md:py-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-or-300">Appel aux locuteurs</p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-creme sm:text-5xl">Prête ta voix à ta langue</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-creme/85">
              Aucune machine ne sait encore bien parler le tshiluba ni le kikongo ya leta, et le lingala de Kinshasa se prononce mieux qu’il ne s’écrit. Nous enregistrons des locuteurs natifs pour que chaque mot de Toloba s’entende avec sa vraie prononciation, et pour construire les premières voix de synthèse de nos langues.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {LANGUES.map((l) => (
                <span key={l.cle} className="inline-flex items-center gap-2 rounded-full bg-creme/10 px-3 py-1.5 text-sm font-semibold ring-1 ring-creme/15">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.couleur }} aria-hidden />{l.nom}
                </span>
              ))}
            </div>
            <a href="#formulaire" className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300">
              <Mic className="h-4 w-4" aria-hidden /> Je me propose
            </a>
            <p className="mt-4 text-sm text-creme/75">
              Quelques minutes seulement ? <Link prefetch={false} href="/voix/donner" className="font-bold text-or-300 underline">Donnez votre voix bénévolement</Link> : lisez quelques phrases, ou validez celles des autres.
            </p>
          </div>
          <div className="self-center rounded-3xl bg-creme/[0.06] p-5 ring-1 ring-creme/10">
            <p className="text-xs font-bold uppercase tracking-wider text-or-300">Dans chaque langue, nous cherchons</p>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {VOIX.map((v) => (
                <li key={v.nom + v.age} className="rounded-2xl bg-creme/[0.07] p-3">
                  <p className="font-display font-bold">{v.nom}</p>
                  <p className="text-sm text-creme/70">{v.age}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-creme/75">Et des <strong className="text-creme">relecteurs</strong>, qui réécoutent les enregistrements et disent ce qui est à refaire.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 grid w-full max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {[
          [Phone, 'Ce que ça demande', 'Lire à voix haute des mots et des phrases courtes qui s’affichent sur ton téléphone, dans une pièce calme. Une séance dure environ une heure, au rythme que tu choisis.'],
          [Wallet, 'La paie', 'Un forfait de 60 $ pour la prestation, versé par mobile money (M-Pesa, Airtel Money, Orange Money). Le montant et les délais de versement sont écrits dans ton contrat.'],
          [Clock, 'Le temps', 'Une voix complète demande entre 5 et 10 heures d’enregistrements validés, réparties sur plusieurs semaines. Tu peux arrêter quand tu veux.'],
          [ShieldCheck, 'Ta voix', 'Tu cèdes à Lobinayo le droit d’utiliser tes enregistrements, y compris pour une voix de synthèse. Tout est écrit en clair dans un contrat que tu lis et signes avant de commencer, signé aussi par Idolo Technologies. Ta voix ne servira jamais à te faire dire ce que tu n’as pas choisi.'],
        ].map(([Icone, titre, texte]) => (
          <article key={titre} className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
            <Icone className="h-6 w-6 text-teal-600" aria-hidden />
            <h2 className="mt-3 font-display text-lg font-bold text-nuit-900">{titre}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-nuit-800">{texte}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-nuit-900">Comment ça se passe</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPES.map(([t, d], i) => (
            <li key={t} className="rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-nuit-900/5">
              <span className="font-display text-3xl font-bold text-or-500">{i + 1}</span>
              <p className="mt-1 font-display font-bold text-nuit-900">{t}</p>
              <p className="mt-1 text-sm text-nuit-800">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="formulaire" className="mx-auto mt-10 w-full max-w-3xl scroll-mt-24 px-4 sm:px-6">
        <FormulaireVoix />
        <p className="mt-4 text-center text-sm text-ardoise">
          Tu as déjà reçu ton code ? <Link href="/studio" className="font-bold text-teal-700 underline">Va au studio des voix</Link>.
        </p>
      </section>
    </main>
  );
}
