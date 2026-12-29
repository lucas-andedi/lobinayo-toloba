import Link from 'next/link';
import { ArrowRight, BookOpen, Heart, Languages, Mic, Music, RotateCcw, Timer, WifiOff } from 'lucide-react';

import { LANGUES, leconsAPlat, lireChansons, lireConversations, lireCours, lireDictionnaire } from '@/lib/langues';
import { Avancee } from '@/components/langues/Avancee';
import { Scene } from '@/components/scenes/Scene';
import { Dessin } from '@/components/scenes/Dessin';
import { SalutsAnimes } from '@/components/accueil/SalutsAnimes';
import { DevineMot } from '@/components/accueil/DevineMot';
import { Proverbes } from '@/components/accueil/Proverbes';
import { Revele } from '@/components/accueil/Revele';
import { EnVue } from '@/components/accueil/EnVue';

// Les dessins du jeu « devine le mot », dans cet ordre de preference : des
// choses concretes, qu'on reconnait du premier coup d'oeil.
const IMAGES_JEU = ['mangue', 'poisson', 'chien', 'moto', 'soleil', 'banane', 'poule', 'ballon', 'pirogue', 'maison', 'eau', 'enfant', 'chat', 'arbre', 'voiture'];
const PAR_JEU = 5;

// Des halos de couleur peints une fois pour toutes (pas de flou anime : il pesait sur le defilement).
const HALOS = 'radial-gradient(28rem 20rem at 0% 15%, rgba(174,69,39,0.28), transparent 70%), radial-gradient(30rem 22rem at 100% 45%, rgba(19,133,113,0.22), transparent 70%), radial-gradient(24rem 16rem at 40% 100%, rgba(224,169,60,0.14), transparent 70%)';

export const metadata = {
  title: 'Apprendre les langues du Congo',
  description:
    'Apprends le lingala, le kiswahili, le kikongo ya leta et le tshiluba, les quatre langues nationales de la RD Congo : leçons courtes, grammaire expliquée, dialogues de la vie réelle, révision des mots et dictionnaires.',
  alternates: { canonical: '/apprendre' },
};

const sansSyllabes = (s) => String(s).replace(/·/g, '');

/** Cinq questions par langue, preparees ici pour que serveur et navigateur affichent la meme chose. */
function questionsDe(cours) {
  const pool = [];
  for (const cle of IMAGES_JEU) {
    const m = cours.lexique.find((x) => x.image === cle && !x.aVerifier && !pool.some((p) => p.mot === x.mot));
    if (m) pool.push(m);
  }
  const retenus = pool.slice(0, PAR_JEU);
  return retenus.map((m, k) => {
    const autres = pool.filter((p) => p.mot !== m.mot && p.fr !== m.fr);
    const leurres = [autres[(k + 1) % autres.length], autres[(k + 3) % autres.length]].filter(Boolean).map((p) => p.mot);
    const choix = [...new Set([m.mot, ...leurres])];
    // L'ordre tourne d'une question a l'autre : la bonne reponse n'est jamais toujours en haut.
    const r = k % choix.length;
    return { mot: m.mot, fr: m.fr, choix: [...choix.slice(r), ...choix.slice(0, r)], dessin: <Dessin cle={m.image} className="h-full w-full" titre={m.fr} /> };
  });
}

export default function Accueil() {
  const langues = LANGUES.map((l) => ({ ...l, cours: lireCours(l.cle) })).filter((l) => l.cours);
  const stats = Object.fromEntries(
    langues.map((l) => [l.cle, {
      lecons: leconsAPlat(l.cours).length,
      mots: lireDictionnaire(l.cle)?.entrees.length ?? l.cours.lexique.length,
      conversations: lireConversations(l.cle).length,
      chansons: lireChansons(l.cle).length,
    }]),
  );

  // Le heros : la premiere scene de chaque langue, des voisins qui se saluent.
  const scenes = langues
    .map((l) => {
      const lecon = leconsAPlat(l.cours).find((x) => x.scene?.echange?.length);
      return lecon && { cle: l.cle, nom: l.nom, couleur: l.couleur, ville: l.ou, echange: lecon.scene.echange, dessin: <Scene scene={lecon.scene} className="h-full w-full" /> };
    })
    .filter(Boolean);

  const jeu = langues.map((l) => ({ cle: l.cle, nom: l.nom, couleur: l.couleur, questions: questionsDe(l.cours) })).filter((l) => l.questions.length >= 3);

  // Les apercus : une scene de marche, une conversation, une chanson, le dictionnaire.
  const lingala = langues.find((l) => l.cle === 'lingala') ?? langues[0];
  const marche = leconsAPlat(lingala.cours).find((x) => x.scene?.decor === 'marche') ?? leconsAPlat(lingala.cours).find((x) => x.scene);
  const conv = langues.map((l) => ({ l, c: lireConversations(l.cle)[0] })).find((x) => x.c);
  const chant = langues.map((l) => ({ l, c: lireChansons(l.cle)[0] })).find((x) => x.c);
  const dico = langues.map((l) => ({ l, d: lireDictionnaire(l.cle) })).find((x) => x.d);
  const parmi = dico ? dico.d.entrees.filter((e) => e.source === 'cours' && /^[a-z]/i.test(e.mot) && e.mot.length > 3) : [];
  const motsDico = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((f) => parmi[Math.floor(f * parmi.length)]).filter(Boolean);
  const imagier = ['manioc', 'pirogue', 'mbabula', 'moto', 'ananas', 'radio'];
  const totalMots = Object.values(stats).reduce((s, x) => s + x.mots, 0);

  const proverbes = [];
  const maxP = Math.max(...langues.map((l) => l.cours.proverbes?.length ?? 0));
  for (let k = 0; k < maxP; k += 1) for (const l of langues) {
    const p = l.cours.proverbes?.[k];
    if (p) proverbes.push({ cle: l.cle, nom: l.nom, couleur: l.couleur, texte: p.texte, fr: p.fr, sens: p.sens });
  }

  return (
    <main>
      {/* ------------------------------------------------ Le heros */}
      <section className="relative overflow-hidden bg-nuit-900 text-creme" style={{ backgroundImage: HALOS }}>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1fr_1.15fr]">
          <div className="animate-fade-up">
            <h1 className="font-display text-4xl font-bold leading-[1.08] text-creme sm:text-5xl lg:text-[3.1rem]">
              Apprends les langues du Congo, comme on les parle <span className="soulignage text-or-300">chez nous</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-creme/85">
              Toloba t’apprend le lingala, le kiswahili, le kikongo ya leta et le tshiluba, les quatre langues nationales de la RD Congo. Des leçons de quelques minutes sur ton téléphone, du premier bonjour jusqu’aux discussions du marché et de la famille.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#langues" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 shadow-glow transition hover:-translate-y-0.5 hover:bg-or-300">
                Choisir ma langue <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <Link href="#jouer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-creme/10 px-6 font-bold text-creme ring-1 ring-creme/20 transition hover:bg-creme/20">
                Essayer en 1 minute
              </Link>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-creme/80">
              <div><dt className="sr-only">Leçons</dt><dd><b className="font-display text-2xl text-creme">{Object.values(stats).reduce((s, x) => s + x.lecons, 0)}</b> leçons</dd></div>
              <div><dt className="sr-only">Mots</dt><dd><b className="font-display text-2xl text-creme">{totalMots.toLocaleString('fr-FR')}</b> mots aux dictionnaires</dd></div>
            </dl>
          </div>
          {scenes.length ? (
            <div className="animate-fade-up [animation-delay:150ms]">
              <SalutsAnimes scenes={scenes} />
            </div>
          ) : null}
        </div>

      </section>

      {/* ------------------------------------------------ Les langues */}
      <section id="langues" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6" aria-labelledby="titre-langues">
        <Revele>
          <h2 id="titre-langues" className="text-3xl sm:text-4xl">Quelle langue veux-tu parler ?</h2>
          <p className="mt-2 max-w-2xl text-lg text-nuit-700">Chacune a son chemin de leçons, du « bonjour » jusqu’aux discussions du marché et de la famille.</p>
        </Revele>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {langues.map((l, k) => {
            const s = stats[l.cle];
            const salut = scenes.find((x) => x.cle === l.cle)?.echange[0]?.texte;
            return (
              <Revele as="li" key={l.cle} delai={k * 90}>
                <Link href={`/${l.cle}`} className="carte-langue group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-5 text-creme shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200" style={{ background: l.couleur }}>
                  <span aria-hidden className="pointer-events-none absolute -right-6 -top-8 h-32 w-32 rounded-full bg-creme/10 transition-transform duration-500 group-hover:scale-125" />
                  <span className="relative text-xs font-bold uppercase tracking-wider text-creme/75">{l.ou}</span>
                  <span className="relative mt-1 block font-display text-3xl font-bold">{l.nom}</span>
                  {salut ? <span className="relative mt-3 inline-flex w-fit rounded-2xl rounded-bl-sm bg-creme px-3 py-1.5 font-display text-lg font-bold text-nuit-900 shadow-soft transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105">{salut}</span> : null}
                  <span className="relative mt-3 block leading-snug text-creme/90">{l.cours.accroche}</span>
                  <span className="relative mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-creme/85">
                    <span>{s.lecons} leçons</span>
                    {s.conversations ? <span>{s.conversations} conversations</span> : null}
                    {s.chansons ? <span>{s.chansons} chansons</span> : null}
                  </span>
                  <span className="relative mt-4 block"><Avancee langue={l.cle} total={s.lecons} /></span>
                  <span className="relative mt-auto inline-flex items-center gap-2 pt-4 font-bold">
                    Commencer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Revele>
            );
          })}
        </ul>
      </section>

      {/* ------------------------------------------------ Le traducteur */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6" aria-labelledby="titre-traduire">
        <form action="/traduire" method="get" className="flex flex-col gap-4 rounded-[1.75rem] bg-nuit-900 p-6 text-creme shadow-card sm:p-8 lg:flex-row lg:items-end">
          <div className="lg:max-w-xs">
            <h2 id="titre-traduire" className="flex items-center gap-2 text-2xl text-creme sm:text-3xl"><Languages className="h-7 w-7 text-or-300" aria-hidden /> Traduire</h2>
            <p className="mt-2 text-creme/80">Une phrase, un mot : le cours et le dictionnaire de Toloba d’abord, la machine ensuite.</p>
          </div>
          <input type="hidden" name="de" value="francais" />
          <label className="min-w-0 flex-1">
            <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-or-300">En français</span>
            <input name="t" maxLength={600} placeholder="Bonjour, comment vas-tu ?" className="min-h-[48px] w-full rounded-2xl border-2 border-creme/20 bg-creme px-4 text-base text-nuit-900 placeholder:text-ardoise focus:border-or-300 focus:outline-none" />
          </label>
          <label className="lg:w-48">
            <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-or-300">Vers</span>
            <select name="vers" defaultValue={langues[0]?.cle} className="min-h-[48px] w-full rounded-2xl border-2 border-creme/20 bg-creme px-3 text-base font-bold text-nuit-900 focus:border-or-300 focus:outline-none">
              {langues.map((l) => <option key={l.cle} value={l.cle}>{l.nom}</option>)}
            </select>
          </label>
          <button type="submit" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 hover:bg-or-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-or-200">
            Traduire <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </form>
      </section>

      {/* ------------------------------------------------ Lire et ecrire */}
      {langues.some((l) => l.cours.aLecture) && (
        <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6" aria-labelledby="titre-lire">
          <div className="flex flex-col gap-5 rounded-[1.75rem] bg-paper p-6 shadow-card ring-1 ring-nuit-900/5 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex shrink-0 items-end gap-3 font-display text-6xl font-bold leading-none text-nuit-900" aria-hidden>
              <span className="text-brique-500">A</span><span>a</span><span className="text-teal-600">ba</span>
            </div>
            <div className="min-w-0 flex-1">
              <h2 id="titre-lire" className="text-2xl sm:text-3xl">Apprendre à lire dans sa langue</h2>
              <p className="mt-2 max-w-2xl text-nuit-700">Les lettres et leurs sons, les syllabes, puis les mots et les petites phrases, dans l’ordre de l’école primaire. Pour un enfant avec ses parents, ou pour un adulte qui n’a pas appris.</p>
            </div>
            <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:max-w-xs">
              {langues.filter((l) => l.cours.aLecture).map((l) => (
                <li key={l.cle}>
                  <Link href={`/${l.cle}/lire`} className="inline-flex min-h-[48px] w-full items-center justify-center gap-1 rounded-2xl px-4 text-sm font-bold text-creme hover:opacity-90" style={{ background: l.couleur }}>
                    {l.nom} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ------------------------------------------------ Le jeu */}
      {jeu.length ? (
        <EnVue as="section" id="jouer" className="scroll-mt-20 bg-sable/50 py-14" aria-labelledby="titre-jeu">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Revele>
              <p className="text-sm font-bold uppercase tracking-wider text-brique-500">Une minute, sans compte</p>
              <h2 id="titre-jeu" className="mt-2 text-3xl sm:text-4xl">Devine le mot</h2>
              <p className="mt-3 text-lg leading-relaxed text-nuit-700">Un dessin, trois mots : touche le bon. C’est un des exercices des leçons, où l’on apprend aussi la phrase qui va avec, la règle qui l’explique et le moment où on la dit.</p>
            </Revele>
            <Revele delai={120}>
              <DevineMot langues={jeu} />
            </Revele>
          </div>
        </EnVue>
      ) : null}

      {/* ------------------------------------------------ Ce qui t'attend */}
      <EnVue as="section" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="titre-dedans">
        <Revele>
          <h2 id="titre-dedans" className="text-3xl sm:text-4xl">Ce qu’il y a dedans</h2>
          <p className="mt-2 max-w-2xl text-lg text-nuit-700">Pas des listes de mots à réciter : des gens, des lieux, des histoires.</p>
        </Revele>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {marche?.scene ? (
            <Revele className="md:row-span-2">
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-paper shadow-card ring-1 ring-nuit-900/5">
                <div className="scene-boucle overflow-hidden bg-sable"><Scene scene={marche.scene} className="h-auto w-full" /></div>
                <div className="p-6">
                  <h3 className="text-2xl">Chaque leçon est une scène</h3>
                  <p className="mt-2 leading-relaxed text-nuit-700">Au marché, dans la cour, à l’école, à l’arrêt de bus : on voit qui parle, à qui, et ce qu’on se dit. {marche.scene.recit ? <span className="italic">« {marche.scene.recit} »</span> : null}</p>
                  <ul aria-hidden className="mt-5 grid grid-cols-6 gap-2">
                    {imagier.map((c, k) => <li key={c} className="dessin-vit rounded-2xl bg-sable/60 p-1" style={{ animationDelay: `${-k * 0.7}s` }}><Dessin cle={c} className="h-auto w-full" /></li>)}
                  </ul>
                  <Link href={`/${lingala.cle}/lecon/${marche.id}`} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-bold text-teal-700 underline-offset-4 hover:underline">Ouvrir cette leçon <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </div>
              </article>
            </Revele>
          ) : null}

          {conv ? (
            <Revele delai={100}>
              <article className="h-full rounded-[1.75rem] bg-nuit-900 p-6 text-creme shadow-card">
                <h3 className="text-2xl text-creme">Des conversations à jouer</h3>
                <p className="mt-1 text-creme/75">Tu es {conv.c.toi}. À toi de répondre.</p>
                <div className="discussion mt-5 space-y-2.5">
                  <p className="msg msg-1 max-w-[85%] rounded-2xl rounded-tl-sm bg-creme/10 px-4 py-2.5"><b className="block text-xs uppercase tracking-wider text-or-300">{conv.c.tours[0].qui}</b>{conv.c.tours[0].texte}</p>
                  <p className="msg msg-2 ml-auto w-fit rounded-2xl bg-creme/10 px-4 py-2.5" aria-hidden><span className="points"><i /><i /><i /></span></p>
                  <p className="msg msg-3 ml-auto max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 font-semibold text-nuit-900" style={{ background: conv.l.couleur === '#2F5A6E' ? '#E8B355' : '#EFCA82' }}>{conv.c.tours[0].reponses.find((r) => r.juste)?.texte}</p>
                  <p className="msg msg-4 max-w-[85%] rounded-2xl rounded-tl-sm bg-creme/10 px-4 py-2.5">{conv.c.tours[1]?.texte}</p>
                </div>
                <Link href={`/${conv.l.cle}/conversations/${conv.c.id}`} className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-bold text-or-300 underline-offset-4 hover:underline">Jouer « {conv.c.titre} » <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </article>
            </Revele>
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2">
            {chant ? (
              <Revele delai={160}>
                <article className="relative h-full overflow-hidden rounded-[1.75rem] p-6 text-creme shadow-card" style={{ background: chant.l.couleur }}>
                  <span aria-hidden className="note-flotte absolute right-5 top-4 text-3xl">♪</span>
                  <span aria-hidden className="note-flotte absolute right-12 top-12 text-xl [animation-delay:-1.5s]">♫</span>
                  <Music className="h-7 w-7" aria-hidden />
                  <h3 className="mt-2 text-xl text-creme">Des chansons</h3>
                  <ol className="karaoke mt-3 space-y-0.5 font-display text-lg font-bold">
                    {chant.c.vers.slice(0, 4).map((v, k) => <li key={k} style={{ animationDelay: `${k * 1.2}s` }}>{sansSyllabes(v.paroles)}</li>)}
                  </ol>
                  <Link href={`/${chant.l.cle}/chansons/${chant.c.cle}`} className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-bold underline-offset-4 hover:underline">Chanter <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </article>
              </Revele>
            ) : null}
            {dico ? (
              <Revele delai={220}>
                <article className="h-full rounded-[1.75rem] bg-paper p-6 shadow-card ring-1 ring-nuit-900/5">
                  <BookOpen className="h-7 w-7 text-teal-700" aria-hidden />
                  <h3 className="mt-2 text-xl">{totalMots.toLocaleString('fr-FR')} mots</h3>
                  <p className="text-nuit-700">dans les quatre dictionnaires</p>
                  <div className="defile-mots mt-3 h-14 overflow-hidden" aria-hidden>
                    <ul>
                      {[...motsDico, motsDico[0]].map((e, k) => (
                        <li key={k} className="h-14"><b className="block font-display text-lg text-nuit-900">{e.mot}</b><span className="block truncate text-sm text-ardoise">{e.sens[0]}</span></li>
                      ))}
                    </ul>
                  </div>
                  <Link href={`/${dico.l.cle}/dictionnaire`} className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-bold text-teal-700 underline-offset-4 hover:underline">Chercher un mot <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </article>
              </Revele>
            ) : null}
          </div>
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Timer, 'Cinq minutes par jour', 'Une leçon tient dans un trajet de taxi-bus.'],
            [RotateCcw, 'Revoir au bon moment', 'Un mot revient le lendemain, puis trois jours après, puis une semaine.'],
            [Heart, 'Se tromper ne coûte rien', 'Pas de vies à perdre : l’erreur revient à la fin, avec l’explication.'],
            [WifiOff, 'Léger', 'Pas de vidéo ni de publicité : ça s’ouvre même avec peu de réseau.'],
          ].map(([Icone, titre, texte], k) => (
            <Revele as="li" key={titre} delai={k * 80} className="flex gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icone className="h-5 w-5" aria-hidden /></span>
              <span><b className="block font-display text-lg text-nuit-900">{titre}</b><span className="text-nuit-700">{texte}</span></span>
            </Revele>
          ))}
        </ul>
      </EnVue>

      {/* ------------------------------------------------ Les voix */}
      <EnVue as="section" className="bg-nuit-900 py-14 text-creme" aria-labelledby="titre-voix">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[auto_1fr]">
          <div aria-hidden className="micro relative mx-auto grid h-40 w-40 place-items-center">
            <span className="onde" /><span className="onde [animation-delay:-1s]" /><span className="onde [animation-delay:-2s]" />
            <span className="relative grid h-24 w-24 place-items-center rounded-full bg-or-400 text-nuit-900 shadow-glow"><Mic className="h-11 w-11" /></span>
          </div>
          <Revele>
            <p className="text-sm font-bold uppercase tracking-wider text-or-300">Appel aux locuteurs</p>
            <h2 id="titre-voix" className="mt-2 text-3xl text-creme sm:text-4xl">Prête ta voix à ta langue</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-creme/85">
              Aucune machine ne sait encore parler le tshiluba ni le kikongo ya leta. Nous enregistrons des locuteurs natifs, depuis leur téléphone, pour que chaque mot de Toloba s’entende avec la vraie prononciation, et pour construire les premières voix de synthèse de nos langues. Ton nom figurera parmi ceux qui ont donné leur voix.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/voix" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 transition hover:-translate-y-0.5 hover:bg-or-300">Je veux enregistrer <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/studio" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-creme/10 px-6 font-bold text-creme ring-1 ring-creme/20 hover:bg-creme/20">J’ai un code : le studio</Link>
            </div>
          </Revele>
        </div>
      </EnVue>

      {/* ------------------------------------------------ Toloba TTS */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6" aria-labelledby="titre-tts">
        <div className="grid gap-6 rounded-[1.75rem] bg-or-50 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Pour les entreprises et les institutions</p>
            <h2 id="titre-tts" className="mt-2 text-3xl sm:text-4xl">Toloba TTS : faites parler vos messages</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-nuit-700">
              Serveurs vocaux, mobile money, prévention santé, campagnes d’ONG, radio, école : notre voix de synthèse dit vos textes en lingala, kiswahili, kikongo ya leta et tshiluba, avec dix-huit voix et huit émotions. L’apprentissage, lui, reste gratuit.
            </p>
          </div>
          <Link href="/" className="inline-flex min-h-[48px] items-center gap-2 justify-self-start rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">Découvrir Toloba TTS <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
      </section>

      {/* ------------------------------------------------ Les proverbes */}
      {proverbes.length ? (
        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6" aria-label="Proverbes">
          <Revele><Proverbes proverbes={proverbes} /></Revele>
        </section>
      ) : null}
    </main>
  );
}
