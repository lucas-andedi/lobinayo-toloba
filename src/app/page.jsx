import Link from 'next/link';
import {
  ArrowRight, Building2, Check, Code2, Ear, GraduationCap, HandHeart, HeartPulse,
  Landmark, Lock, Mail, MessageCircle, Mic, Phone, Radio, ShieldCheck, Sparkles, Store,
} from 'lucide-react';

import { LANGUES, leconsAPlat, lireChansons, lireConversations, lireCours, lireDictionnaire } from '@/lib/langues';
import { jeuDevineMot } from '@/components/accueil/questionsJeu';
import { EcoleToloba } from '@/components/tts/vitrine/EcoleToloba';
import { FORMULES_VITRINE, RECHARGE, NOM_LANGUE_TTS, NOM_VOIX_TTS, USAGES, CONTACT_COMMERCIAL } from '@/lib/tts/vitrine';
import { LecteurProvider, BoutonLecture } from '@/components/tts/vitrine/Lecteur';
import { Demonstration } from '@/components/tts/vitrine/Demonstration';
import { SceneMetier } from '@/components/tts/vitrine/ScenesParlantes';
import { HeroCarte } from '@/components/tts/vitrine/propositions/HeroCarte';
import { HeroRadio } from '@/components/tts/vitrine/propositions/HeroRadio';
import { HeroRue } from '@/components/tts/vitrine/propositions/HeroRue';
import { lireScenesVitrine } from '@/lib/tts/scenes';
import { Galerie } from '@/components/tts/vitrine/Galerie';
import { Emotions } from '@/components/tts/vitrine/Emotions';
import { OG_IMAGE, SITE_NOM, SITE_URL } from '@/lib/seo';
import { VideoSpot } from '@/components/accueil/VideoSpot';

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
const VIDEOS = 'https://malewaf-fac.sfo3.cdn.digitaloceanspaces.com/lobinayo/toloba/videos/';
const SPOT = {
  large: { src: `${VIDEOS}tts-16x9-2b769130.mp4`, poster: `${VIDEOS}tts-16x9-407afde2.jpg` },
  haut: { src: `${VIDEOS}tts-9x16-12fde7d0.mp4`, poster: `${VIDEOS}tts-9x16-bbbb18f1.jpg` },
};
const API_PUBLIQUE = process.env.NEXT_PUBLIC_API_URL || 'https://api.lobinayo.com';
const ICONES = { Phone, Landmark, HeartPulse, HandHeart, Building2, GraduationCap, Radio, Store, Ear, Code2 };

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

const EXEMPLE_CHATBOT = `curl -X POST ${API_PUBLIQUE}/api/tts/repondre \\
  -H "Authorization: Bearer tlb_VOTRE_CLE" \\
  -H "Content-Type: application/json" \\
  -d '{"langue":"lingala",
       "message":"Nalingi koyeba ntango nini boutique efungwamaka",
       "consignes":"Boutique Mama Ida, Gombe. Ouvert de 8 h à 18 h, sauf dimanche.",
       "voix":"presentatrice"}'

# réponse :
# { "reponse": "…en lingala…", "reponseFr": "Nous ouvrons de 8 h à 18 h…",
#   "confiance": "haute", "generation": { "id": "…" } }`;

const QUESTIONS = [
  ['Les voix sont-elles de vraies voix ?', 'Ce sont des voix de synthèse, créées par notre modèle, entraîné sur des heures de parole dans chacune des quatre langues nationales ; elles parlent aussi français. Aucune n’imite une personne réelle, sauf la vôtre si vous la clonez.'],
  ['Combien de temps d’audio représente un abonnement ?', 'Comptez environ 1 000 caractères pour une minute de parole. Créateur donne donc une trentaine de minutes par mois, Pro environ trois heures. Une recharge de 10 $ ajoute 20 000 caractères, une vingtaine de minutes, quand le mois est chargé.'],
  ['Que contient l’essai gratuit ?', '2 000 caractères, environ deux minutes de voix, à répartir comme vous voulez, dans les langues, les voix et les émotions de votre choix. Ensuite, il faut passer à une formule payante.'],
  ['Comment se passe le paiement ?', 'En dollars, par mobile money (M-Pesa, Orange Money, Airtel Money) ou par carte, sans engagement : chaque achat vaut 30 jours, et rien n’est prélevé ensuite.'],
  ['Qui peut utiliser ma voix clonée ?', 'Vous seul. Elle est rattachée à votre compte, n’apparaît nulle part ailleurs, et vous pouvez la supprimer d’un clic : l’enregistrement d’origine est effacé avec elle.'],
  ['Puis-je utiliser les audios dans une publicité ou un serveur vocal ?', 'Oui, avec une formule payante : l’usage commercial est compris. L’essai sert à juger la qualité.'],
  ['Mon chatbot peut-il répondre en lingala ou en tshiluba ?', 'Oui, avec la formule Pro. L’API traduit le message de votre client, votre assistant répond, et la réponse repart dans sa langue, en texte et, si vous le voulez, en voix. Chaque caractère traduit ou écrit compte comme un caractère dit ; vos consignes et l’historique comptent pour un dixième.'],
  ['Peut-on acheter le montant de son choix ?', 'Oui. Dans le studio, les crédits sur mesure se paient au montant de votre choix, en dollars ronds, dès 5 $ : 5, 10, 20, 50, 100 $ ou davantage. À partir de 50 $, c’est le tarif du Pro, l’API comprise. Pour un contrat, une facture ou un accompagnement, écrivez au service commercial : contact@idolo.com.'],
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
  const conversations = cours.reduce((s, x) => s + lireConversations(x.l.cle).length, 0);
  const chansons = cours.reduce((s, x) => s + lireChansons(x.l.cle).length, 0);
  const jeu = jeuDevineMot(cours.map((x) => ({ ...x.l, cours: x.c })));
  // Chaque langue se presente par la premiere replique de sa premiere scene (un salut).
  const ecoleLangues = cours.map((x) => ({ cle: x.l.cle, nom: x.l.nom, couleur: x.l.couleur, ou: x.l.ou, salut: leconsAPlat(x.c).find((y) => y.scene?.echange?.length)?.scene.echange[0].texte ?? null }));
  const scenes = lireScenesVitrine();
  // Une scene lingala pour l'ecole des langues (la premiere de chaque langue reste pour les metiers).
  const haut = scenes.filter((s, i) => scenes.findIndex((x) => x.langue === s.langue) === i);
  const ecole = scenes.find((s) => !haut.includes(s)) || null;

  return (
    <LecteurProvider>
      <main id="contenu">
        {/* ------------------------------------------------ Heros : la carte qui parle */}
        <HeroCarte studio={STUDIO} />

          <section className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6" aria-labelledby="titre-demo">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <Titre sur="Au travail" id="titre-demo">Écoutez-la répondre à vos clients</Titre>
                <p className="mt-3 text-lg leading-relaxed text-nuit-700">Un serveur vocal, un conseil de santé, un spot radio : choisissez un métier, la voix le dit dans la langue de vos clients.</p>
              </div>
              <div className="rounded-[1.75rem] bg-nuit-900 p-1"><Demonstration /></div>
            </div>
          </section>
        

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

        {/* ------------------------------------------------ La video */}
        <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 pt-16 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center" aria-labelledby="titre-video">
          <div>
            <Titre sur="En une minute" id="titre-video">Toloba TTS, en vidéo</Titre>
            <p className="mt-3 text-lg leading-relaxed text-nuit-700">À Goma, à Matadi, à Kananga, votre message est-il vraiment compris ? Écoutez nos voix parler lingala, kiswahili, kikongo ya leta et tshiluba.</p>
            <p className="mt-3 text-sm text-ardoise">La vidéo ne se télécharge que si vous appuyez sur lecture.</p>
          </div>
          <VideoSpot large={SPOT.large} haut={SPOT.haut} titre="Toloba TTS" duree="1 min" poids="6 Mo" />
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
                  ) : null}
                  {u.lien ? (
                    <a href={u.lien} className="mt-3 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-nuit-900 px-5 text-sm font-bold text-creme hover:bg-nuit-800">
                      Voir l’API <ArrowRight className="h-4 w-4" aria-hidden />
                    </a>
                  ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ------------------------------------------------ Le poste radio */}
        <HeroRadio studio={STUDIO} />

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

        {/* ------------------------------------------------ Toloba dans votre chatbot */}
        <section id="chatbot" className="scroll-mt-20 bg-sable/40 py-16" aria-labelledby="titre-chatbot">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <Titre sur="Chatbots" id="titre-chatbot">Toloba dans votre chatbot</Titre>
              <p className="mt-3 text-lg leading-relaxed text-nuit-700">
                Vos clients vous écrivent en lingala, en kiswahili, en kikongo ou en tshiluba. Votre assistant leur répond dans la même langue, par écrit ou à voix haute, sur WhatsApp, sur votre site, dans votre application ou au téléphone.
              </p>
              <ol className="mt-6 grid gap-3">
                {[
                  ['Le client écrit', 'dans sa langue, comme il parle.'],
                  ['Toloba comprend', 'et passe le message à votre assistant, avec vos consignes : horaires, produits, ce qu’il ne doit pas dire.'],
                  ['Votre assistant répond', 'dans la langue du client, et la voix de votre choix peut le dire.'],
                ].map(([titre, texte], i) => (
                  <li key={titre} className="flex gap-3 rounded-2xl bg-paper p-4">
                    <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-nuit-900 font-bold text-creme">{i + 1}</span>
                    <p className="text-nuit-800"><span className="font-bold">{titre}</span> {texte}</p>
                  </li>
                ))}
              </ol>
              <ul className="mt-6 grid gap-2 text-nuit-800">
                <li className="flex gap-2"><MessageCircle className="mt-1 h-4 w-4 shrink-0 text-teal-700" aria-hidden /> <span>Deux appels : <code className="rounded bg-paper px-1.5 text-sm">/tts/traduire</code> si vous avez déjà votre assistant, <code className="rounded bg-paper px-1.5 text-sm">/tts/repondre</code> pour que Toloba réponde.</span></li>
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal-700" aria-hidden /> Inclus dans la formule Pro, sur le même solde de caractères.</li>
                <li className="flex gap-2"><Code2 className="mt-1 h-4 w-4 shrink-0 text-teal-700" aria-hidden /> <span>Un serveur MCP pour brancher Toloba sur un agent IA compatible, comme Claude : <a href="/mcp/toloba-mcp.mjs" download className="font-bold underline">le télécharger</a>, <a href="/mcp/LISEZMOI.md" className="font-bold underline">la notice</a>.</span></li>
              </ul>
            </div>
            <pre className="overflow-x-auto rounded-[1.5rem] bg-nuit-900 p-5 text-[13px] leading-relaxed text-creme/90"><code>{EXEMPLE_CHATBOT}</code></pre>
          </div>
        </section>

        {/* ------------------------------------------------ La rue qui parle */}
        <HeroRue studio={STUDIO} />

        {/* ------------------------------------------------ Tarifs */}
        <section id="tarifs" className="scroll-mt-20 bg-paper py-16" aria-labelledby="titre-tarifs">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <Titre sur="Tarifs" id="titre-tarifs" centre>Payez ce que vous faites parler</Titre>
            <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-nuit-700">Sans engagement : chaque formule vaut 30 jours. Mobile money ou carte.</p>
            <ul className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-4">
              {FORMULES_VITRINE.map((f) => (
                <li key={f.nom} className={`flex flex-col rounded-[1.5rem] p-6 ${f.phare ? 'bg-nuit-900 text-creme' : 'bg-creme ring-1 ring-nuit-900/10'}`}>
                  <p className={`text-sm font-bold uppercase tracking-wider ${f.phare ? 'text-or-300' : 'text-brique-600'}`}>{f.nom}{f.phare ? ' · le plus choisi' : ''}</p>
                  <p className="mt-3 font-display text-4xl">{f.prix}{f.periode ? <span className={`ml-1 font-sans text-sm ${f.phare ? 'text-creme/70' : 'text-ardoise'}`}>/ {f.periode}</span> : null}</p>
                  <p className={`mt-2 text-sm font-semibold ${f.phare ? 'text-creme/90' : 'text-nuit-800'}`}>{f.detail}</p>
                  <ul className="mt-5 grid flex-1 content-start gap-2 text-sm">
                    {f.points.map((p) => (
                      <li key={p} className="flex gap-2"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${f.phare ? 'text-or-300' : 'text-teal-700'}`} aria-hidden /> {p}</li>
                    ))}
                  </ul>
                  {f.entreprise ? (
                    <a href={CONTACT_COMMERCIAL} className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brique-600 px-5 text-center font-bold text-creme hover:bg-brique-500">
                      <Mail className="h-4 w-4 shrink-0" aria-hidden /> Contacter le service commercial
                    </a>
                  ) : (
                    <Link prefetch={false} href={STUDIO} className={`mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full px-5 font-bold ${f.phare ? 'bg-or-400 text-nuit-900 hover:bg-or-300' : 'bg-nuit-900 text-creme hover:bg-nuit-800'}`}>
                      {f.nom === 'Essai' ? 'Commencer' : 'Choisir'}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-3xl rounded-2xl bg-creme px-5 py-4 text-center text-sm text-nuit-800">
              <span className="font-bold">Besoin de plus en cours de mois ?</span> Les abonnés Créateur et Pro ajoutent une recharge de {RECHARGE.caracteres} caractères (environ {RECHARGE.minutes} minutes) pour {RECHARGE.prix}, sans changer leur date de fin.
            </p>
            <p className="mx-auto mt-3 max-w-3xl rounded-2xl bg-creme px-5 py-4 text-center text-sm text-nuit-800">
              <span className="font-bold">Crédits sur mesure.</span> Achetez le montant de votre choix, dès 5 $ : 5, 10, 20, 50, 100 $ ou davantage. À partir de 50 $, le tarif et les droits du Pro, l’API comprise. <Link prefetch={false} href={`${STUDIO}#formules-tts`} className="font-bold underline">Dans le studio</Link>.
            </p>
            <p className="mt-4 text-center text-sm text-ardoise">Un projet à grande échelle (opérateur, ministère, campagne nationale) ? <a href={CONTACT_COMMERCIAL} className="font-bold text-nuit-900 underline">Écrivez au service commercial</a>, contact@idolo.com.</p>
          </div>
        </section>

        {/* ------------------------------------------------ Apprendre : l'ecole des langues */}
        <EcoleToloba langues={ecoleLangues} chiffres={{ lecons, mots, conversations, chansons }} jeu={jeu} ecole={ecole} />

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
            <Link prefetch={false} href={STUDIO} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-nuit-900 px-7 font-bold text-creme hover:bg-nuit-800">
              Ouvrir le studio <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>
    </LecteurProvider>
  );
}
