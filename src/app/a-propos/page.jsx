import Link from 'next/link';
import {
  ArrowRight, AudioLines, BookOpen, Building2, Code2, Ear, FileText, GraduationCap, HandHeart, HeartPulse,
  Landmark, Languages, Mail, Mic, Phone, Radio, Server, ShieldCheck, Store, Users, Gauge,
} from 'lucide-react';

import { LANGUES, leconsAPlat, lireChansons, lireConversations, lireCours, lireDictionnaire } from '@/lib/langues';
import { CONTACT_SOUTIEN, FINANCE } from '@/components/tts/vitrine/Mission';
import { OG_IMAGE, SITE_NOM, SITE_URL } from '@/lib/seo';

// La page « À propos » : expliquer Toloba a ceux qui peuvent le soutenir
// (bailleurs, fondations, jurys de hackathon, partenaires). Lucas, 31/12/2026 :
// parler de nous seulement, jamais des autres initiatives.

export const metadata = {
  title: 'À propos de Toloba',
  description:
    'Toloba fait parler le numérique en lingala, kiswahili, kikongo ya leta et tshiluba : voix de synthèse, traducteur, transcription et école des langues, construits à Kinshasa avec des locuteurs congolais.',
  alternates: { canonical: '/a-propos' },
  openGraph: {
    title: `${SITE_NOM} · Le numérique dans les langues du Congo`,
    description: 'Voix de synthèse, traducteur, transcription et école des langues, construits à Kinshasa avec des locuteurs congolais.',
    url: `${SITE_URL}/a-propos`, type: 'website', locale: 'fr', images: [OG_IMAGE],
  },
};

const fr = (n) => n.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0');

const OUTILS = [
  { icone: AudioLines, titre: 'La voix de synthèse', texte: '18 voix et 8 émotions pour dire n’importe quel texte en lingala, kiswahili, kikongo ya leta, tshiluba ou français. Un serveur vocal, un spot radio, un rappel de rendez-vous.', lien: '/voix-de-synthese/studio' },
  { icone: Languages, titre: 'Le traducteur', texte: 'Du français vers les quatre langues nationales, et retour. Un modèle que nous entraînons nous-mêmes et que nous mesurons à chaque nouvelle version.', lien: '/traduire' },
  { icone: Ear, titre: 'La transcription', texte: 'Un message vocal ou un entretien devient du texte écrit. Le lingala, le kiswahili et le français aujourd’hui ; le kikongo ya leta et le tshiluba sont à l’entraînement.', lien: '/voix-de-synthese/studio' },
  { icone: FileText, titre: 'Les documents', texte: 'Une notice, un formulaire, un courrier en Word ou en PDF, traduit paragraphe par paragraphe et rendu en Word.', lien: '/voix-de-synthese/studio' },
  { icone: BookOpen, titre: 'L’école des langues', texte: 'Des leçons illustrées, des conversations, des chansons et des dictionnaires, gratuits, pour apprendre ou transmettre la langue de ses parents.', lien: '/apprendre' },
  { icone: Code2, titre: 'L’API et le chatbot', texte: 'Les entreprises branchent la voix et la traduction dans leurs applications : un assistant qui comprend et répond au client dans sa langue.', lien: '/#api' },
];

const SECTEURS = [
  { icone: HeartPulse, titre: 'Santé', texte: 'Rappels de vaccination, consignes de traitement, campagnes de prévention, dites dans la langue du patient.' },
  { icone: Landmark, titre: 'Banque et mobile money', texte: 'Un solde, une alerte de fraude, une confirmation de transfert que l’on comprend sans lire le français.' },
  { icone: Phone, titre: 'Télécoms', texte: 'Serveurs vocaux et messages de service dans les langues que parlent réellement les abonnés.' },
  { icone: GraduationCap, titre: 'Éducation', texte: 'Les premières années d’école se font dans les langues nationales : il leur faut des contenus et des voix.' },
  { icone: Building2, titre: 'Administration', texte: 'Une démarche, un avis de la mairie, une campagne d’enrôlement expliqués à tous.' },
  { icone: Radio, titre: 'Radio et médias', texte: 'Bulletins, jingles et émissions produits plus vite, dans plusieurs langues à la fois.' },
  { icone: HandHeart, titre: 'ONG et humanitaire', texte: 'Messages d’urgence et sensibilisation qui atteignent les villages, pas seulement les villes.' },
  { icone: Store, titre: 'Commerce', texte: 'Une annonce, une promotion, un mode d’emploi pour des clients qui achètent dans leur langue.' },
];

const METHODE = [
  { icone: Users, titre: 'Des locuteurs congolais, rémunérés', texte: 'Les voix, les phrases et les vérifications viennent de personnes qui parlent ces langues tous les jours, payées pour leur temps.' },
  { icone: Server, titre: 'Nos modèles, nos machines', texte: 'La voix, le traducteur et la transcription sont entraînés et servis par nous, à Kinshasa. Ils ne dépendent pas d’un service étranger pour fonctionner.' },
  { icone: Gauge, titre: 'Chaque version mesurée', texte: 'Avant d’être mise en service, chaque nouvelle version passe sur les mêmes phrases de test que la précédente. Elle ne remplace l’ancienne que si elle fait mieux.' },
  { icone: ShieldCheck, titre: 'Les données respectées', texte: 'Une voix ne se clone qu’au micro, par son propriétaire. Un audio transcrit est effacé ensuite. Une contribution n’est enregistrée qu’avec un accord explicite.' },
];

const SUITE = [
  { quand: 'En cours', titre: 'La transcription du kikongo ya leta et du tshiluba', texte: 'Le modèle apprend sur des heures de parole enregistrée. Les quatre langues nationales seront alors transcrites.' },
  { quand: 'En cours', titre: 'Un traducteur plus juste', texte: 'Une nouvelle version, entraînée sur plus de cent vingt mille phrases, sur des sujets de la vie courante.' },
  { quand: 'Ensuite', titre: 'Des milliers de voix de contributeurs', texte: 'Grâce à « Donner sa voix », chacun lit ou vérifie des phrases pour que la machine entende tous les accents.' },
  { quand: 'Avec votre soutien', titre: 'Les autres langues du Congo', texte: 'Lomongo, kitetela, kinande, mashi, kiyombe, kisongye, zande : chaque langue demande des locuteurs, des heures d’enregistrement et du calcul.' },
];

function Sur({ children, clair = false }) {
  return <p className={`text-sm font-bold uppercase tracking-wider ${clair ? 'text-or-300' : 'text-brique-600'}`}>{children}</p>;
}

export default function PageAPropos() {
  const cours = LANGUES.map((l) => ({ l, c: lireCours(l.cle) })).filter((x) => x.c);
  const lecons = cours.reduce((s, x) => s + leconsAPlat(x.c).length, 0);
  const mots = cours.reduce((s, x) => s + (lireDictionnaire(x.l.cle)?.entrees.length ?? x.c.lexique.length), 0);
  const conversations = cours.reduce((s, x) => s + lireConversations(x.l.cle).length, 0);
  const chansons = cours.reduce((s, x) => s + lireChansons(x.l.cle).length, 0);
  const saluts = Object.fromEntries(cours.map((x) => [x.l.cle, leconsAPlat(x.c).find((y) => y.scene?.echange?.length)?.scene.echange[0].texte ?? null]));

  const CHIFFRES = [
    [5, 'langues parlées par la voix de synthèse'],
    [18, 'voix, et 8 émotions'],
    [lecons, 'leçons illustrées, gratuites'],
    [mots, 'mots dans nos dictionnaires'],
    [conversations, 'conversations de la vie courante'],
    [chansons, 'chansons pour apprendre'],
  ];

  return (
    <main>
      {/* ------------------------------------------------ Ouverture */}
      <section className="bg-nuit-900 text-creme">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Sur clair>À propos</Sur>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-creme sm:text-5xl">
              Le numérique parle français. Le Congo parle d’abord lingala, kiswahili, kikongo et tshiluba.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-creme/85">
              Toloba construit ce qui manquait entre les deux : une voix, un traducteur, une transcription et une école, dans les quatre langues nationales de la RD Congo. Pour qu’un message de santé, un solde de mobile money ou une leçon d’école se comprennent sans passer par le français écrit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CONTACT_SOUTIEN} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300">
                <Mail className="h-4 w-4" aria-hidden /> Nous soutenir
              </a>
              <Link prefetch={false} href="/voix-de-synthese/studio" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-creme/10 px-6 font-bold text-creme ring-1 ring-creme/20 hover:bg-creme/15">
                Essayer Toloba <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-creme/5 p-6 ring-1 ring-creme/10">
            <p className="text-sm text-creme/70">Le nom</p>
            <p className="mt-1 font-display text-3xl font-bold text-or-300">Tóloba</p>
            <p className="mt-3 leading-relaxed text-creme/85">
              En lingala, « tóloba » veut dire « parlons ». C’est tout le projet : que chacun puisse parler à la machine, et l’entendre, dans sa langue.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Le constat */}
      <section className="py-16" aria-labelledby="titre-constat">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Sur>Le constat</Sur>
            <h2 id="titre-constat" className="mt-2 text-3xl sm:text-4xl">Un pays de plus de cent millions d’habitants, laissé au bord de l’écran</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[1.5rem] bg-sable/50 p-6">
              <p className="font-display text-4xl font-bold text-nuit-900">100&nbsp;M+</p>
              <p className="mt-2 leading-relaxed text-nuit-700">Congolais. Le pays francophone le plus peuplé du monde, où le français reste pourtant la langue de l’école et des bureaux bien plus que celle de la maison.</p>
            </div>
            <div className="rounded-[1.5rem] bg-sable/50 p-6">
              <p className="font-display text-4xl font-bold text-nuit-900">4</p>
              <p className="mt-2 leading-relaxed text-nuit-700">langues nationales reconnues par la Constitution. Chacune est la langue commune de plusieurs provinces et de dizaines de millions de personnes.</p>
            </div>
            <div className="rounded-[1.5rem] bg-sable/50 p-6">
              <p className="font-display text-4xl font-bold text-nuit-900">200+</p>
              <p className="mt-2 leading-relaxed text-nuit-700">langues parlées dans le pays. Presque aucune n’a de voix de synthèse, de traducteur ou de transcription dignes de ce nom.</p>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-nuit-700">
            Les assistants vocaux et les traducteurs grand public parlent rarement ces langues, et souvent mal. Ceux qui lisent difficilement le français, les personnes âgées, les malvoyants, une grande partie des villages, restent alors en dehors des services qui passent désormais par le téléphone.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ Les quatre langues */}
      <section className="bg-sable/40 py-16" aria-labelledby="titre-langues">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Sur>Nos langues</Sur>
            <h2 id="titre-langues" className="mt-2 text-3xl sm:text-4xl">Quatre langues, tout un pays</h2>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LANGUES.map((l) => (
              <li key={l.cle} className="rounded-[1.5rem] p-6" style={{ backgroundColor: l.clair }}>
                <p className="font-display text-2xl font-bold" style={{ color: l.couleur }}>{l.nom}</p>
                <p className="mt-2 text-sm leading-relaxed text-nuit-700">{l.ou}</p>
                {saluts[l.cle] ? <p className="mt-4 rounded-2xl bg-paper/80 px-4 py-3 font-semibold text-nuit-900">« {saluts[l.cle]} »</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ Ce que nous avons construit */}
      <section className="py-16" aria-labelledby="titre-outils">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Sur>Ce qui fonctionne déjà</Sur>
            <h2 id="titre-outils" className="mt-2 text-3xl sm:text-4xl">Pas une promesse : des outils en service</h2>
            <p className="mt-4 text-lg leading-relaxed text-nuit-700">Tout ce qui suit est en ligne et utilisé aujourd’hui, sur ordinateur comme sur téléphone.</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OUTILS.map(({ icone: Icone, titre, texte, lien }) => (
              <li key={titre}>
                <Link prefetch={false} href={lien} className="group flex h-full flex-col rounded-[1.5rem] bg-paper p-6 ring-1 ring-nuit-900/10 hover:ring-nuit-900/25">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-or-50 text-brique-600"><Icone className="h-5 w-5" aria-hidden /></span>
                  <h3 className="mt-4 text-xl">{titre}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ardoise">{texte}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-700">Voir <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-[1.75rem] bg-nuit-900 p-6 text-creme sm:p-10">
            <h3 className="text-2xl text-creme">En chiffres, aujourd’hui</h3>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3">
              {CHIFFRES.map(([n, libelle]) => (
                <div key={libelle}>
                  <dt className="sr-only">{libelle}</dt>
                  <dd>
                    <span className="block font-display text-4xl font-bold text-or-300">{fr(n)}</span>
                    <span className="mt-1 block text-sm text-creme/80">{libelle}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Usages */}
      <section className="bg-sable/40 py-16" aria-labelledby="titre-impact">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Sur>L’impact</Sur>
            <h2 id="titre-impact" className="mt-2 text-3xl sm:text-4xl">Là où une langue comprise change quelque chose</h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECTEURS.map(({ icone: Icone, titre, texte }) => (
              <li key={titre} className="rounded-[1.5rem] bg-paper p-5 ring-1 ring-nuit-900/10">
                <Icone className="h-5 w-5 text-teal-700" aria-hidden />
                <h3 className="mt-3 text-lg">{titre}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ardoise">{texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ Methode */}
      <section className="py-16" aria-labelledby="titre-methode">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Sur>Notre méthode</Sur>
              <h2 id="titre-methode" className="mt-2 text-3xl sm:text-4xl">Fait au Congo, par ceux qui parlent ces langues</h2>
              <p className="mt-4 text-lg leading-relaxed text-nuit-700">
                Une machine ne parle bien une langue que si elle l’a entendue de la bouche de ceux qui la vivent. C’est pourquoi nous ne nous contentons pas de textes trouvés en ligne : nous enregistrons, nous vérifions, nous mesurons.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {METHODE.map(({ icone: Icone, titre, texte }) => (
                <li key={titre} className="rounded-[1.5rem] bg-sable/50 p-6">
                  <Icone className="h-5 w-5 text-brique-600" aria-hidden />
                  <h3 className="mt-3 text-lg">{titre}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-nuit-700">{texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ La suite */}
      <section className="bg-sable/40 py-16" aria-labelledby="titre-suite">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Sur>La suite</Sur>
            <h2 id="titre-suite" className="mt-2 text-3xl sm:text-4xl">Ce que nous construisons maintenant</h2>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SUITE.map(({ quand, titre, texte }, i) => (
              <li key={titre} className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-nuit-900/10">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-nuit-900 text-sm font-bold text-creme">{i + 1}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${i === 3 ? 'bg-or-100 text-brique-600' : 'bg-teal-50 text-teal-700'}`}>{quand}</span>
                </div>
                <h3 className="mt-4 text-lg">{titre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ardoise">{texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------ Nous soutenir */}
      <section id="soutenir" className="scroll-mt-20 bg-nuit-900 py-16 text-creme" aria-labelledby="titre-soutien">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Sur clair>Nous soutenir</Sur>
            <h2 id="titre-soutien" className="mt-2 text-3xl text-creme sm:text-4xl">Votre soutien devient des heures de voix, des locuteurs payés et de nouvelles langues</h2>
            <p className="mt-4 text-lg leading-relaxed text-creme/85">
              Toloba a été construit sans attendre : ce qui existe aujourd’hui le prouve. Une subvention, un don de temps de calcul ou un partenariat nous permettent maintenant d’aller plus vite et plus loin, dans toutes les provinces.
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

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[1.5rem] bg-creme p-6 text-nuit-900 sm:p-8">
              <h3 className="text-2xl">Pourquoi Toloba</h3>
              <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-nuit-800">
                <li className="rounded-2xl bg-sable/50 px-4 py-3"><strong>Un besoin immense.</strong> Des dizaines de millions de personnes parlent ces langues et n’ont presque aucun outil numérique dans leur langue.</li>
                <li className="rounded-2xl bg-sable/50 px-4 py-3"><strong>Une équipe qui livre.</strong> Voix, traducteur, transcription, école et API sont déjà en ligne, construits et entretenus à Kinshasa.</li>
                <li className="rounded-2xl bg-sable/50 px-4 py-3"><strong>Un modèle qui dure.</strong> Les entreprises paient la voix et l’API ; l’école des langues reste gratuite pour tous.</li>
                <li className="rounded-2xl bg-sable/50 px-4 py-3"><strong>Des comptes rendus réguliers.</strong> Heures enregistrées, locuteurs recrutés, scores de chaque version : vous voyez où va votre soutien.</li>
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <div className="rounded-[1.5rem] bg-or-400 p-6 text-nuit-900 sm:p-8">
                <h3 className="text-2xl">Fondations, bailleurs, institutions, entreprises</h3>
                <p className="mt-3 leading-relaxed">Subvention, temps de calcul, partenariat de terrain ou intégration dans vos services : écrivez-nous, nous répondons à chaque demande.</p>
                <a href={CONTACT_SOUTIEN} className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">
                  <Mail className="h-4 w-4" aria-hidden /> contact@idolo.com
                </a>
              </div>
              <div className="rounded-[1.5rem] bg-creme/5 p-6 ring-1 ring-creme/10 sm:p-8">
                <h3 className="text-2xl text-creme">Vous parlez une de ces langues ?</h3>
                <p className="mt-3 leading-relaxed text-creme/85">Lisez quelques phrases au micro ou écoutez celles des autres pour les valider. Chaque contribution rend la machine plus juste.</p>
                <Link prefetch={false} href="/voix/donner" className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-creme px-6 font-bold text-nuit-900 hover:bg-white">
                  <Mic className="h-4 w-4" aria-hidden /> Donner sa voix
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Qui sommes-nous */}
      <section className="py-16" aria-labelledby="titre-equipe">
        <div className="mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <Sur>Qui sommes-nous</Sur>
          <h2 id="titre-equipe" className="mt-2 text-3xl sm:text-4xl">Une équipe de Kinshasa</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-nuit-700">
            Toloba est développé par Idolo Technologies, à Kinshasa, au sein de la famille Lobinayo : l’orientation scolaire, l’encyclopédie Lobinayo Learning et, aujourd’hui, les langues du Congo. Nous vivons dans ces langues tous les jours ; c’est pour cela que nous les construisons.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link prefetch={false} href="/apprendre" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">Apprendre une langue</Link>
            <Link prefetch={false} href="/credits" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-sable/60 px-6 font-bold text-nuit-900 hover:bg-sable">Nos sources et crédits</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
