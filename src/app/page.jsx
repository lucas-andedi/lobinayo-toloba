import Link from 'next/link';
import {
  ArrowRight, AudioLines, BookOpen, Building2, Check, Code2, Ear, GraduationCap, HandHeart, HeartPulse,
  Landmark, Lock, Mic, Phone, Radio, ShieldCheck, Sparkles, Store,
} from 'lucide-react';

import { LANGUES, leconsAPlat, lireCours, lireDictionnaire } from '@/lib/langues';
import { FORMULES_VITRINE, RECHARGE, NOM_LANGUE_TTS, NOM_VOIX_TTS, USAGES } from '@/lib/tts/vitrine';
import { LecteurProvider, BoutonLecture } from '@/components/tts/vitrine/Lecteur';
import { Demonstration } from '@/components/tts/vitrine/Demonstration';
import { SceneApprendre, SceneHaut, SceneMetier } from '@/components/tts/vitrine/ScenesParlantes';
import { lireScenesVitrine } from '@/lib/tts/scenes';
import { Galerie } from '@/components/tts/vitrine/Galerie';
import { Emotions } from '@/components/tts/vitrine/Emotions';
import { OG_IMAGE, SITE_NOM, SITE_URL } from '@/lib/seo';

export const metadata = {
  title: { absolute: `${SITE_NOM} TTS · La voix de synthèse du lingala, du kiswahili, du kikongo et du tshiluba` },
  description:
    'Transformez vos textes en voix naturelles en lingala, kiswahili, kikongo ya leta et tshiluba : 18 voix, 8 émotions, votre propre voix clonée, une API. Pour les télécoms, les banques, la santé, les ONG, les écoles, les médias et les commerçants.',
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE_NOM} TTS · La voix de synthèse des langues du Congo`,
    description: 'Lingala, kiswahili, kikongo ya leta, tshiluba : 18 voix, 8 émotions, le clonage de votre voix et une API.',
    url: SITE_URL, type: 'website', locale: 'fr', images: [OG_IMAGE],
  },
};

const STUDIO = '/voix-de-synthese/studio';
const API_PUBLIQUE = process.env.NEXT_PUBLIC_API_URL || 'https://api.lobinayo.com';
const ICONES = { Phone, Landmark, HeartPulse, HandHeart, Building2, GraduationCap, Radio, Store, Ear, Code2 };
const HALOS = 'radial-gradient(32rem 22rem at 0% 0%, rgba(174,69,39,0.30), transparent 70%), radial-gradient(30rem 24rem at 100% 60%, rgba(19,133,113,0.24), transparent 70%), radial-gradient(26rem 16rem at 45% 110%, rgba(224,169,60,0.18), transparent 70%)';

const EXEMPLE_API = `curl -X POST ${API_PUBLIQUE}/api/tts/generations \\
  -H "Authorization: Bearer tlb_VOTRE_CLE" \\
  -H "Content-Type: application/json" \\
  -d '{"langue":"kiswahili","voix":"presentatrice",
       "emotion":"tendresse",
       "texte":"Mulale cini ya candarua kila usiku."}'

# la réponse donne un identifiant ; quelques secondes plus tard :
curl -o message.mp3 \\
  ${API_PUBLIQUE}/api/tts/generations/IDENTIFIANT/audio \\
  -H "Authorization: Bearer tlb_VOTRE_CLE"`;

const QUESTIONS = [
  ['Les voix sont-elles de vraies voix ?', 'Ce sont des voix de synthèse, créées par notre modèle, entraîné sur des heures de parole dans chacune des quatre langues nationales ; elles parlent aussi français. Aucune n’imite une personne réelle, sauf la vôtre si vous la clonez.'],
  ['Combien de temps d’audio représente un abonnement ?', 'Comptez environ 1 000 caractères pour une minute de parole. Créateur donne donc une trentaine de minutes par mois, Pro environ trois heures. Une recharge de 10 $ ajoute 20 000 caractères, une vingtaine de minutes, quand le mois est chargé.'],
  ['Que contient l’essai gratuit ?', '2 000 caractères, environ deux minutes de voix, à répartir comme vous voulez, dans les langues, les voix et les émotions de votre choix. Ensuite, il faut passer à une formule payante.'],
  ['Comment se passe le paiement ?', 'En dollars, par mobile money (M-Pesa, Orange Money, Airtel Money) ou par carte, sans engagement : chaque achat vaut 30 jours, et rien n’est prélevé ensuite.'],
  ['Qui peut utiliser ma voix clonée ?', 'Vous seul. Elle est rattachée à votre compte, n’apparaît nulle part ailleurs, et vous pouvez la supprimer d’un clic : l’enregistrement d’origine est effacé avec elle.'],
  ['Puis-je utiliser les audios dans une publicité ou un serveur vocal ?', 'Oui, avec une formule payante : l’usage commercial est compris. L’essai sert à juger la qualité.'],
  ['Pourquoi les audios ne sont-ils pas instantanés ?', 'Chaque demande passe dans une file et notre machine la traite en quelques secondes. Le studio et l’API vous préviennent dès que le fichier est prêt.'],
];

function Titre({ sur, id, children, clair = false, centre = false }) {
  return (
    <div className={centre ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={`text-sm font-bold uppercase tracking-wider ${clair ? 'text-or-300' : 'text-brique-600'}`}>{sur}</p>
      <h2 id={id} className={`mt-2 text-3xl sm:text-4xl ${clair ? 'text-creme' : ''}`}>{children}</h2>
    </div>
  );
}

export default function AccueilTts() {
  const cours = LANGUES.map((l) => ({ l, c: lireCours(l.cle) })).filter((x) => x.c);
  const lecons = cours.reduce((s, x) => s + leconsAPlat(x.c).length, 0);
  const mots = cours.reduce((s, x) => s + (lireDictionnaire(x.l.cle)?.entrees.length ?? x.c.lexique.length), 0);
  const scenes = lireScenesVitrine();
  // La premiere scene de chaque langue en haut ; une autre scene lingala pour l'ecole des langues.
  const haut = scenes.filter((s, i) => scenes.findIndex((x) => x.langue === s.langue) === i);
  const ecole = scenes.find((s) => !haut.includes(s)) || null;

  return (
    <LecteurProvider>
      <main id="contenu">
        {/* ------------------------------------------------ Heros */}
        <section className="relative overflow-hidden bg-nuit-900 text-creme" aria-labelledby="titre-tts">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: HALOS }} />
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-creme/10 px-3 py-1 text-sm font-semibold text-or-200">
                <AudioLines className="h-4 w-4" aria-hidden /> Toloba TTS
              </p>
              <h1 id="titre-tts" className="mt-5 text-4xl leading-[1.08] text-creme sm:text-5xl lg:text-6xl">
                Vos textes, dits dans les langues du Congo.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-creme/85">
                Lingala, kiswahili, kikongo ya leta, tshiluba : écrivez, choisissez une voix et une émotion, téléchargez le MP3. Pour parler à vos clients, vos patients, vos élèves, vos auditeurs, dans la langue qu’ils comprennent.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={STUDIO} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-or-400 px-7 font-bold text-nuit-900 transition hover:-translate-y-0.5 hover:bg-or-300 motion-reduce:transition-none">
                  Essayer gratuitement <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a href="#voix" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-creme/10 px-7 font-bold text-creme ring-1 ring-creme/20 hover:bg-creme/20">
                  Écouter les voix
                </a>
              </div>
              <p className="mt-4 text-sm text-creme/65">Deux minutes de voix offertes, sans carte. Paiement par mobile money ou carte.</p>
            </div>
            {haut.length ? <SceneHaut scenes={haut} /> : <Demonstration />}
          </div>
        </section>

        {haut.length ? (
          <section className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6" aria-labelledby="titre-demo">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <Titre sur="Au travail" id="titre-demo">Écoutez-la répondre à vos clients</Titre>
                <p className="mt-3 text-lg leading-relaxed text-nuit-700">Un serveur vocal, un conseil de santé, un spot radio : choisissez un métier, la voix le dit dans la langue de vos clients.</p>
              </div>
              <div className="rounded-[1.75rem] bg-nuit-900 p-1"><Demonstration /></div>
            </div>
          </section>
        ) : null}

        {/* ------------------------------------------------ Chiffres */}
        <section aria-label="En bref" className="bg-paper">
          <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
            {[['4', 'langues nationales'], ['18', 'voix, de l’enfant à l’aîné'], ['8', 'émotions'], ['30 s', 'pour cloner votre voix']].map(([n, t]) => (
              <div key={t}>
                <dt className="sr-only">{t}</dt>
                <dd className="font-display text-4xl text-nuit-900">{n}</dd>
                <dd className="mt-1 text-sm text-ardoise">{t}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ------------------------------------------------ Pour qui */}
        <section id="usages" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6" aria-labelledby="titre-usages">
          <Titre sur="Pour qui" id="titre-usages">Une voix pour chaque métier</Titre>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-nuit-700">
            En RD Congo, beaucoup comprennent mieux un message qu’on leur dit qu’un message qu’on leur fait lire. Touchez une scène : elle vous dit son message.
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {USAGES.map((u) => {
              const Icone = ICONES[u.icone];
              return (
                <li key={u.cle} className="flex flex-col rounded-[1.5rem] bg-paper p-4 ring-1 ring-nuit-900/10 transition hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none">
                  <SceneMetier usage={u} />
                  <div className="mt-4 flex items-center gap-3 px-2">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-or-50 text-brique-600"><Icone className="h-5 w-5" aria-hidden /></span>
                    <h3 className="text-xl">{u.titre}</h3>
                  </div>
                  <div className="flex flex-1 flex-col px-2 pb-2">
                  <p className="mt-1 text-sm font-semibold text-nuit-800">{u.pour}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ardoise">{u.detail}</p>
                  {u.texte ? (
                    <div className="mt-5 flex items-center gap-3 rounded-2xl bg-creme p-3">
                      <BoutonLecture src={`/tts/usages/${u.cle}.mp3`} libelle={u.titre} taille="sm" />
                      <span className="text-xs leading-snug text-ardoise">
                        <span className="font-bold text-nuit-800">{NOM_LANGUE_TTS[u.langue]}</span>, {NOM_VOIX_TTS[u.voix].toLowerCase()}
                      </span>
                    </div>
                  ) : (
                    <a href={u.lien} className="mt-5 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-nuit-900 px-5 text-sm font-bold text-creme hover:bg-nuit-800">
                      Voir l’API <ArrowRight className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ------------------------------------------------ Les voix */}
        <section id="voix" className="scroll-mt-20 bg-sable/40 py-16" aria-labelledby="titre-galerie">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <Titre sur="La bibliothèque" id="titre-galerie">Dix-huit voix dans chaque langue</Titre>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-nuit-700">
              Des enfants pour les leçons, des conseillers pour le service client, des présentateurs pour le journal, des conteurs pour les histoires. Toutes parlent les quatre langues nationales, et le français.
            </p>
            <div className="mt-8"><Galerie /></div>
          </div>
        </section>

        {/* ------------------------------------------------ Emotions */}
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center" aria-labelledby="titre-emotions">
          <div>
            <Titre sur="L’intention" id="titre-emotions">Le ton juste, d’un clic</Titre>
            <p className="mt-3 text-lg leading-relaxed text-nuit-700">
              Joie pour une promotion, tendresse pour un conseil de santé, enthousiasme pour un jingle, gravité pour une alerte. Chaque émotion change la hauteur, la mélodie, le débit et la force de la voix, comme le ferait un comédien.
            </p>
            <p className="mt-3 text-sm text-ardoise">Choisissez une émotion : chacune est dite sur une phrase qui la porte, par la même voix.</p>
          </div>
          <Emotions />
        </section>

        {/* ------------------------------------------------ Clonage */}
        <section className="bg-nuit-900 py-16 text-creme" aria-labelledby="titre-clone">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <Titre sur="Votre voix" id="titre-clone" clair>Clonez votre voix, elle parle les quatre langues et le français</Titre>
              <p className="mt-4 text-lg leading-relaxed text-creme/85">
                Lisez une phrase en français pendant une trentaine de secondes. Votre voix de synthèse est prête quelques minutes plus tard, et elle dit vos textes en lingala, en kiswahili, en kikongo et en tshiluba, même si vous ne les parlez pas.
              </p>
              <ul className="mt-6 grid gap-3 text-creme/85">
                <li className="flex gap-3"><Lock className="mt-0.5 h-5 w-5 shrink-0 text-or-300" aria-hidden /> Elle n’est utilisable que depuis votre compte, par personne d’autre.</li>
                <li className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-or-300" aria-hidden /> La phrase à lire contient votre nom et deux mots tirés au hasard : impossible de cloner la voix d’un autre avec un vieil enregistrement.</li>
                <li className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-or-300" aria-hidden /> Supprimée d’un clic, avec l’enregistrement d’origine.</li>
              </ul>
            </div>
            <ol className="grid gap-4">
              {[
                [Mic, 'Enregistrez', 'Depuis le studio, au micro du téléphone ou de l’ordinateur, ou en envoyant un fichier.'],
                [ShieldCheck, 'Nous vérifions', 'Notre machine écoute la phrase : c’est bien vous, et vous avez bien lu les deux mots demandés.'],
                [Sparkles, 'Votre voix est prête', 'Elle apparaît dans la liste « Mes voix », avec les dix-huit autres et toutes les émotions.'],
              ].map(([Icone, t, d], k) => (
                <li key={t} className="flex gap-4 rounded-2xl bg-creme/[0.06] p-5 ring-1 ring-creme/15">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-or-400 font-bold text-nuit-900">{k + 1}</span>
                  <div>
                    <p className="flex items-center gap-2 font-bold text-creme"><Icone className="h-4 w-4 text-or-300" aria-hidden /> {t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-creme/75">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="mx-auto mt-8 w-full max-w-6xl px-4 text-sm text-creme/60 sm:px-6">Le clonage est compris dans les formules Créateur (3 voix) et Pro (10 voix).</p>
        </section>

        {/* ------------------------------------------------ API */}
        <section id="api" className="mx-auto grid w-full max-w-6xl scroll-mt-20 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center" aria-labelledby="titre-api">
          <div>
            <Titre sur="Développeurs" id="titre-api">Une API, trois appels</Titre>
            <p className="mt-3 text-lg leading-relaxed text-nuit-700">
              Branchez Toloba TTS sur votre serveur vocal, votre application mobile ou votre site. Vous envoyez le texte, vous récupérez un MP3. La clé se crée en un clic dans le studio, avec la formule Pro.
            </p>
            <ul className="mt-5 grid gap-2 text-nuit-800">
              <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal-700" aria-hidden /> Facturation au caractère, le solde est rendu si la génération échoue.</li>
              <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal-700" aria-hidden /> Les mêmes voix, émotions et voix clonées que dans le studio.</li>
              <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal-700" aria-hidden /> Jusqu’à 5 000 caractères par demande.</li>
            </ul>
          </div>
          <pre className="overflow-x-auto rounded-[1.5rem] bg-nuit-900 p-5 text-[13px] leading-relaxed text-creme/90"><code>{EXEMPLE_API}</code></pre>
        </section>

        {/* ------------------------------------------------ Tarifs */}
        <section id="tarifs" className="scroll-mt-20 bg-paper py-16" aria-labelledby="titre-tarifs">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <Titre sur="Tarifs" id="titre-tarifs" centre>Payez ce que vous faites parler</Titre>
            <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-nuit-700">Sans engagement : chaque formule vaut 30 jours. Mobile money ou carte.</p>
            <ul className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
              {FORMULES_VITRINE.map((f) => (
                <li key={f.nom} className={`flex flex-col rounded-[1.5rem] p-6 ${f.phare ? 'bg-nuit-900 text-creme' : 'bg-creme ring-1 ring-nuit-900/10'}`}>
                  <p className={`text-sm font-bold uppercase tracking-wider ${f.phare ? 'text-or-300' : 'text-brique-600'}`}>{f.nom}{f.phare ? ' · le plus choisi' : ''}</p>
                  <p className="mt-3 font-display text-4xl">{f.prix}{f.periode ? <span className={`ml-1 font-sans text-sm ${f.phare ? 'text-creme/70' : 'text-ardoise'}`}>/ {f.periode}</span> : null}</p>
                  <p className={`mt-2 text-sm font-semibold ${f.phare ? 'text-creme/90' : 'text-nuit-800'}`}>{f.detail}</p>
                  <ul className="mt-5 grid flex-1 gap-2 text-sm">
                    {f.points.map((p) => (
                      <li key={p} className="flex gap-2"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${f.phare ? 'text-or-300' : 'text-teal-700'}`} aria-hidden /> {p}</li>
                    ))}
                  </ul>
                  <Link href={STUDIO} className={`mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full px-5 font-bold ${f.phare ? 'bg-or-400 text-nuit-900 hover:bg-or-300' : 'bg-nuit-900 text-creme hover:bg-nuit-800'}`}>
                    {f.nom === 'Essai' ? 'Commencer' : 'Choisir'}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-3xl rounded-2xl bg-creme px-5 py-4 text-center text-sm text-nuit-800">
              <span className="font-bold">Besoin de plus en cours de mois ?</span> Les abonnés Créateur et Pro ajoutent une recharge de {RECHARGE.caracteres} caractères (environ {RECHARGE.minutes} minutes) pour {RECHARGE.prix}, sans changer leur date de fin.
            </p>
            <p className="mt-4 text-center text-sm text-ardoise">Un projet à grande échelle (opérateur, ministère, campagne nationale) ? Le Pro se cumule : plusieurs achats s’additionnent sur la même période.</p>
          </div>
        </section>

        {/* ------------------------------------------------ Apprendre */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="titre-apprendre">
          <div className="grid gap-8 rounded-[1.75rem] bg-teal-50 p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Toloba, l’application</p>
              <h2 id="titre-apprendre" className="mt-2 text-3xl sm:text-4xl">Et si vous appreniez ces langues ?</h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-nuit-700">
                Toloba est d’abord une école : {lecons} leçons courtes, {new Intl.NumberFormat('fr-FR').format(mots)} mots, des dialogues de la vie réelle, des chansons et un traducteur, pour apprendre le lingala, le kiswahili, le kikongo ya leta et le tshiluba. Gratuit, et ça le restera.
              </p>
              <Link href="/apprendre" className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-teal-700 px-7 font-bold text-creme hover:bg-teal-800">
                <BookOpen className="h-5 w-5" aria-hidden /> Commencer à apprendre
              </Link>
            </div>
            <div>
              <SceneApprendre scene={ecole} />
              <p className={`mt-2 text-xs text-ardoise ${ecole ? '' : 'hidden'}`}>Une scène d’une leçon de lingala : chaque personnage parle quand on le touche.</p>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ Questions */}
        <section className="mx-auto w-full max-w-3xl px-4 pb-20 sm:px-6" aria-labelledby="titre-faq">
          <Titre sur="Questions" id="titre-faq" centre>Ce qu’on nous demande</Titre>
          <div className="mt-8 grid gap-3">
            {QUESTIONS.map(([q, r]) => (
              <details key={q} className="group rounded-2xl bg-paper p-5 ring-1 ring-nuit-900/10">
                <summary className="cursor-pointer list-none font-bold marker:hidden">
                  <span className="flex items-center justify-between gap-4">{q}<span aria-hidden className="text-xl text-ardoise transition group-open:rotate-45 motion-reduce:transition-none">+</span></span>
                </summary>
                <p className="mt-3 leading-relaxed text-nuit-700">{r}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={STUDIO} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-nuit-900 px-7 font-bold text-creme hover:bg-nuit-800">
              Ouvrir le studio <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>
    </LecteurProvider>
  );
}
