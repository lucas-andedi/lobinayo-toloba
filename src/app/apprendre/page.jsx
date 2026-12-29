import Link from 'next/link';
import { ArrowRight, Baby, BookOpen, Briefcase, Heart, HeartPulse, Languages, Mic, Music, RotateCcw, ShoppingBasket, Timer, Users, WifiOff } from 'lucide-react';

import { audiosPour, LANGUES, leconsAPlat, lireChansons, lireConversations, lireCours, lireDictionnaire } from '@/lib/langues';
import { lireScenesVitrine } from '@/lib/tts/scenes';
import { Avancee } from '@/components/langues/Avancee';
import { Scene } from '@/components/scenes/Scene';
import { SceneVivante } from '@/components/scenes/SceneVivante';
import { Dessin } from '@/components/scenes/Dessin';
import { HeroConversation } from '@/components/accueil/HeroConversation';
import { MurSaluts } from '@/components/accueil/MurSaluts';
import { RueQuiParle } from '@/components/accueil/RueQuiParle';
import { VideoSpot } from '@/components/accueil/VideoSpot';
import { EssaiLecon } from '@/components/accueil/EssaiLecon';
import { CarteLangues } from '@/components/accueil/CarteLangues';
import { Proverbes } from '@/components/accueil/Proverbes';
import { Revele } from '@/components/accueil/Revele';
import { EnVue } from '@/components/accueil/EnVue';


// Des halos de couleur peints une fois pour toutes (pas de flou anime : il pesait sur le defilement).
const HALOS = 'radial-gradient(28rem 20rem at 0% 15%, rgba(174,69,39,0.28), transparent 70%), radial-gradient(30rem 22rem at 100% 45%, rgba(19,133,113,0.22), transparent 70%), radial-gradient(24rem 16rem at 40% 100%, rgba(224,169,60,0.14), transparent 70%)';

export const metadata = {
  title: 'Apprendre les langues du Congo',
  description:
    'Apprends le lingala, le kiswahili, le kikongo ya leta et le tshiluba, les quatre langues nationales de la RD Congo : leçons courtes, grammaire expliquée, dialogues de la vie réelle, révision des mots et dictionnaires.',
  alternates: { canonical: '/apprendre' },
};

const VIDEOS = 'https://malewaf-fac.sfo3.cdn.digitaloceanspaces.com/lobinayo/toloba/videos/';
const SPOT = {
  large: { src: `${VIDEOS}apprendre-16x9-38c9bdc4.mp4`, poster: `${VIDEOS}apprendre-16x9-8c50e2e3.jpg` },
  haut: { src: `${VIDEOS}apprendre-9x16-cde725a3.mp4`, poster: `${VIDEOS}apprendre-9x16-51325054.jpg` },
};

const sansSyllabes = (s) => String(s).replace(/·/g, '');

const QUESTIONS = [
  ['C’est vraiment gratuit ?', 'Oui. Les leçons, les dictionnaires, les conversations, les chansons et les jeux sont gratuits, sans publicité.'],
  ['Faut-il créer un compte ?', 'Non. Tu commences tout de suite, et ta progression reste sur ton téléphone ou ton ordinateur.'],
  ['Pour quel âge ?', 'Dès qu’on sait lire un peu. Pour les plus petits, la partie « Apprendre à lire » se fait avec un parent : les lettres, les sons, puis les premiers mots.'],
  ['Quel kikongo apprend-on ?', 'Le kikongo ya leta (on dit aussi kituba), la langue nationale qu’on parle de Matadi à Kikwit et Bandundu.'],
  ['Qui parle dans les leçons ?', 'Les voix de Toloba, notre voix de synthèse faite pour les langues du Congo. Et tu peux aider à les améliorer en prêtant ta voix.'],
  ['Ça marche avec peu de réseau ?', 'Oui : pas de vidéo, pas de publicité, et les sons ne se téléchargent que quand tu les demandes. Le site s’installe aussi comme une appli sur ton téléphone.'],
];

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

  // Les voix : celles des lecons, et a defaut celles des scenes de la vitrine (memes repliques).
  const vitrine = Object.fromEntries(lireScenesVitrine().flatMap((x) => x.repliques.map((r) => [`${x.langue}|${r.texte}`, r.src])));
  const avecSons = (cle, echange) => {
    const sons = audiosPour(cle, echange.map((r) => r.texte));
    return echange.map((r) => ({ ...r, src: sons[r.texte] || vitrine[`${cle}|${r.texte}`] || null }));
  };

  // Le heros : la premiere scene de chaque langue, des voisins qui se saluent. On l'ecoute.
  const scenes = langues
    .map((l) => {
      const lecon = leconsAPlat(l.cours).find((x) => x.scene?.echange?.length);
      return lecon && { cle: l.cle, nom: l.nom, couleur: l.couleur, ville: l.ou, echange: avecSons(l.cle, lecon.scene.echange), dessin: <Scene scene={lecon.scene} className="h-full w-full" /> };
    })
    .filter(Boolean);

  const lingala = langues.find((l) => l.cle === 'lingala') ?? langues[0];

  // Le heros : la premiere scene de chaque langue devient une conversation avec le visiteur.
  const AUTRE_SENS = /merci|revoir|pas bien|nuit|courage|bienvenue/i;
  const conversation = langues.map((l, k) => {
    const lecon = leconsAPlat(l.cours).find((x) => x.scene?.echange?.length >= 2);
    if (!lecon) return null;
    const noms = (lecon.scene.personnages ?? []).map((p) => p.nom);
    const ech = avecSons(l.cle, lecon.scene.echange).map((r) => ({ nom: r.qui, qui: Math.max(0, noms.indexOf(r.qui)), texte: r.texte, fr: r.fr, src: r.src }));
    const [a, b, c] = ech;
    if (!a?.src || !b) return null;
    const phrases = leconsAPlat(l.cours).filter((x) => x.unite === lecon.unite).flatMap((x) => x.phrases ?? []).filter((p) => p.texte && p.fr && p.fr !== b.fr && p.texte !== b.texte);
    const pieges = [...phrases.filter((p) => AUTRE_SENS.test(p.fr)), ...phrases].filter((p, j, t) => t.findIndex((y) => y.fr === p.fr) === j).slice(0, 2);
    const options = pieges.map((p) => ({ texte: p.texte, fr: p.fr, juste: false }));
    options.splice((k + 1) % (options.length + 1), 0, { texte: b.texte, fr: b.fr, juste: true });
    return { cle: l.cle, nom: l.nom, couleur: l.couleur, ville: l.ou.split(',')[0], scene: lecon.scene, a, b, c: c && c.qui === a.qui ? c : null, options, lien: `/${l.cle}/lecon/${lecon.id}` };
  }).filter(Boolean);

  // Le mur des saluts : les phrases de la premiere unite, avec leur voix quand elle existe.
  const murs = langues.map((l) => {
    const lecons = leconsAPlat(l.cours).filter((x) => x.unite === l.cours.unites[0].id);
    const brut = lecons.flatMap((x) => [...(x.scene?.echange ?? []), ...(x.phrases ?? [])]).filter((r) => r.texte && r.fr && r.texte.length <= 30);
    const mots = avecSons(l.cle, brut).filter((r, j, t) => t.findIndex((y) => y.texte.replace(/[.!]$/, '') === r.texte.replace(/[.!]$/, '')) === j);
    const tri = [...mots.filter((m) => m.src), ...mots.filter((m) => !m.src)].slice(0, 12).map((m) => ({ texte: m.texte, fr: m.fr, src: m.src }));
    return { cle: l.cle, nom: l.nom, couleur: l.couleur, mots: tri };
  }).filter((x) => x.mots.length >= 4);

  // La rue qui parle : une personne de chaque langue, au meme marche.
  const rue = conversation.slice(0, 4).map((x) => ({ cle: x.cle, ville: x.ville, langue: x.nom, couleur: x.couleur, perso: x.scene.personnages[x.a.qui], nom: x.a.nom, texte: x.a.texte, fr: x.a.fr, src: x.a.src }));
  const sceneRue = { decor: 'marche', moment: 'matin', personnages: rue.map((x) => ({ ...x.perso, bulle: null, pose: 'salue' })), objets: (leconsAPlat(lingala.cours).find((x) => x.scene?.decor === 'marche')?.scene.objets ?? []).slice(0, 3), recit: 'Un matin au grand marché : quatre personnes, quatre langues.' };

  // L'essai de lecon : trois repliques avec leur voix, et deux sens voisins pour se tromper.
  const essai = langues.map((l) => {
    const lecons = leconsAPlat(l.cours);
    const premiere = lecons.find((x) => x.scene?.echange?.length);
    const sources = lecons.slice(0, 8).flatMap((x) => [...(x.scene?.echange ?? []), ...(x.phrases ?? [])]).filter((r) => r.texte && r.fr);
    const avec = avecSons(l.cle, sources).filter((r, k, t) => r.src && t.findIndex((y) => y.texte === r.texte) === k);
    const sens = [...new Set(sources.map((r) => r.fr))];
    const questions = avec.slice(0, 3).map((r, k) => {
      const autres = sens.filter((f) => f !== r.fr);
      const faux = [autres[(k * 3 + 1) % autres.length], autres[(k * 3 + 4) % autres.length]].filter((f, j, t) => f && t.indexOf(f) === j);
      const choix = [...faux];
      choix.splice(k % (faux.length + 1), 0, r.fr);
      return { texte: r.texte, fr: r.fr, src: r.src, choix };
    });
    return { cle: l.cle, nom: l.nom, couleur: l.couleur, lien: premiere ? `/${l.cle}/lecon/${premiere.id}` : `/${l.cle}`, questions };
  }).filter((x) => x.questions.length >= 2);

  // La carte : chaque langue, son salut (avec sa voix) et ses chiffres.
  const carte = langues.map((l) => {
    const premier = scenes.find((x) => x.cle === l.cle)?.echange[0];
    return { cle: l.cle, nom: l.nom, couleur: l.couleur, ou: l.ou, accroche: l.cours.accroche, salut: premier?.texte ?? null, salutFr: premier?.fr ?? null, src: premier?.src ?? null, lire: Boolean(l.cours.aLecture), ...stats[l.cle] };
  });

  // Pour qui : une vraie scene de lecon pour chaque raison d'apprendre.
  const sceneDe = (cle, unite) => {
    const l = langues.find((x) => x.cle === cle);
    const lecon = l && leconsAPlat(l.cours).find((x) => x.unite === unite && x.scene?.echange?.length);
    if (!lecon) return null;
    const noms = (lecon.scene.personnages ?? []).map((p) => p.nom);
    return { l, lecon, repliques: avecSons(cle, lecon.scene.echange).map((r) => ({ qui: Math.max(0, noms.indexOf(r.qui)), texte: r.texte, fr: r.fr, src: r.src })) };
  };
  const pourQui = [
    [Users, 'Pour parler avec les grands-parents', 'Ta grand-mère te parle en tshiluba et tu réponds en français ? Apprends à lui répondre, avec les mots de la famille.', 'tshiluba', 'u03'],
    [ShoppingBasket, 'Pour le marché', 'Saluer, demander le prix, discuter, remercier : au marché, le lingala ouvre les sourires et fait baisser les prix.', 'lingala', 'u04'],
    [Briefcase, 'Pour le travail', 'Une mutation à Lubumbashi, Goma ou Bukavu ? Arrive en sachant saluer, te présenter et demander ton chemin en kiswahili.', 'kiswahili', 'u10'],
    [Heart, 'Pour la belle-famille', 'Se présenter à la famille de son conjoint, à Matadi ou à Kikwit, et la saluer comme il faut en kikongo ya leta.', 'kikongo', 'u01'],
    [HeartPulse, 'Pour se soigner', 'Dire où l’on a mal, comprendre l’infirmier, expliquer à un parent : les mots qui comptent le jour où l’on en a besoin.', 'kiswahili', 'u27'],
    [Baby, 'Pour ses enfants', 'Leur transmettre la langue de la maison, avec des chansons, des histoires, et une partie pour apprendre à lire.', 'lingala', 'u32'],
  ].map(([Icone, titre, texte, cle, unite]) => ({ Icone, titre, texte, ...sceneDe(cle, unite) })).filter((x) => x.lecon);

  const themes = lingala.cours.unites.map((u) => ({ titre: u.titre, objectif: u.objectif }));

  // Les apercus : une scene de marche, une conversation, une chanson, le dictionnaire.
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

  const totalLecons = Object.values(stats).reduce((s, x) => s + x.lecons, 0);
  const totalConv = Object.values(stats).reduce((s, x) => s + x.conversations, 0);
  const totalChansons = Object.values(stats).reduce((s, x) => s + x.chansons, 0);

  return (
    <main>
      {/* ------------------------------------------------ Le heros : une conversation */}
      {conversation.length ? <HeroConversation langues={conversation} /> : null}

      {/* ------------------------------------------------ Les chiffres */}
      <section aria-label="En bref" className="bg-paper">
        <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:grid-cols-6">
          {[['4', 'langues nationales'], [totalLecons, 'leçons courtes'], [totalMots.toLocaleString('fr-FR'), 'mots aux dictionnaires'], [totalConv, 'conversations à jouer'], [totalChansons, 'chansons'], ['0 $', 'c’est gratuit']].map(([n, t]) => (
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
        <Revele>
          <p className="text-sm font-bold uppercase tracking-wider text-brique-600">En une minute</p>
          <h2 id="titre-video" className="mt-2 text-3xl sm:text-4xl">Toloba, en vidéo</h2>
          <p className="mt-3 text-lg leading-relaxed text-nuit-700">Ton grand-père te parle en tshiluba, ton cousin en lingala. Et toi, tu réponds en français ? Voici comment Toloba t’apprend nos quatre langues.</p>
          <p className="mt-3 text-sm text-ardoise">La vidéo ne se télécharge que si tu appuies sur lecture.</p>
        </Revele>
        <Revele delai={120}><VideoSpot large={SPOT.large} haut={SPOT.haut} titre="Apprendre avec Toloba" duree="1 min" poids="6 Mo" /></Revele>
      </section>

      {/* ------------------------------------------------ L'essai */}
      {essai.length ? (
        <EnVue as="section" id="jouer" className="scroll-mt-20 py-16" aria-labelledby="titre-jeu">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Revele>
              <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Une minute, sans compte</p>
              <h2 id="titre-jeu" className="mt-2 text-3xl sm:text-4xl">Ta première leçon commence ici</h2>
              <p className="mt-3 text-lg leading-relaxed text-nuit-700">Trois phrases d’une vraie leçon : tu les écoutes, tu choisis ce qu’elles veulent dire. C’est comme ça que commence chaque leçon de Toloba, avant les mots, la règle qui les explique et le dialogue.</p>
              <ul className="mt-5 grid gap-2 text-nuit-800">
                {['Des phrases dites par des voix de chez nous', 'Une erreur ne coûte rien : elle revient plus tard', 'Cinq minutes suffisent pour une leçon'].map((t) => (
                  <li key={t} className="flex gap-2"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-500" />{t}</li>
                ))}
              </ul>
            </Revele>
            <Revele delai={120}><EssaiLecon langues={essai} /></Revele>
          </div>
        </EnVue>
      ) : null}

      {/* ------------------------------------------------ Les langues, sur la carte */}
      <EnVue as="section" id="langues" className="scroll-mt-20 bg-sable/40 py-16" aria-labelledby="titre-langues">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Revele>
            <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Quatre langues, tout le pays</p>
            <h2 id="titre-langues" className="mt-2 text-3xl sm:text-4xl">Quelle langue veux-tu parler ?</h2>
            <p className="mt-2 max-w-2xl text-lg text-nuit-700">Touche une région : elle te dit bonjour dans sa langue. Chacune a son chemin de leçons, du premier salut jusqu’aux discussions du marché et de la famille.</p>
          </Revele>
          <div className="mt-8"><CarteLangues langues={carte} /></div>
        </div>
      </EnVue>

      {/* ------------------------------------------------ Pour qui */}
      {pourQui.length ? (
        <EnVue as="section" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="titre-pourqui">
          <Revele>
            <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Pour qui</p>
            <h2 id="titre-pourqui" className="mt-2 text-3xl sm:text-4xl">Chacun a sa raison d’apprendre</h2>
            <p className="mt-2 max-w-2xl text-lg text-nuit-700">Chaque carte est une vraie scène de leçon. Touche-la : les personnages se parlent.</p>
          </Revele>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pourQui.map(({ Icone, titre, texte, l, lecon, repliques }, k) => (
              <Revele as="li" key={titre} delai={(k % 3) * 90} className="flex flex-col rounded-[1.5rem] bg-paper p-4 ring-1 ring-nuit-900/10 transition hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none">
                <SceneVivante scene={lecon.scene} repliques={repliques} auto={false} titre={lecon.scene.recit} className="overflow-hidden rounded-2xl" />
                <div className="mt-4 flex items-center gap-3 px-2">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl" style={{ background: l.clair, color: l.couleur }}><Icone className="h-5 w-5" aria-hidden /></span>
                  <h3 className="text-xl">{titre}</h3>
                </div>
                <p className="mt-2 flex-1 px-2 text-sm leading-relaxed text-ardoise">{texte}</p>
                <Link prefetch={false} href={`/${l.cle}/lecon/${lecon.id}`} className="mt-4 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full px-5 text-sm font-bold text-creme hover:opacity-90" style={{ background: l.couleur }}>
                  Cette leçon, en {l.nom.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Revele>
            ))}
          </ul>
        </EnVue>
      ) : null}

      {/* ------------------------------------------------ Le mur des saluts */}
      {murs.length ? (
        <EnVue as="section" className="overflow-hidden bg-nuit-900 py-16 text-creme" style={{ backgroundImage: HALOS }} aria-labelledby="titre-mur">
          <Revele className="mx-auto w-full max-w-6xl px-4 text-center sm:px-6">
            <p className="text-sm font-bold uppercase tracking-wider text-or-300">Les saluts</p>
            <h2 id="titre-mur" className="mt-2 text-3xl text-creme sm:text-5xl">Dis bonjour à tout le Congo</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-creme/75">Au Congo, on ne passe pas sans saluer. Voici les premières phrases de chaque langue, celles de la toute première leçon.</p>
          </Revele>
          <div className="mt-10"><MurSaluts rangees={murs} /></div>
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
                <SceneVivante scene={marche.scene} repliques={avecSons(lingala.cle, marche.scene.echange ?? []).map((r) => ({ qui: Math.max(0, (marche.scene.personnages ?? []).findIndex((p) => p.nom === r.qui)), texte: r.texte, fr: r.fr, src: r.src }))} titre={marche.scene.recit} className="overflow-hidden bg-sable" />
                <div className="p-6">
                  <h3 className="text-2xl">Chaque leçon est une scène</h3>
                  <p className="mt-2 leading-relaxed text-nuit-700">Au marché, dans la cour, à l’école, à l’arrêt de bus : on voit qui parle, à qui, et ce qu’on se dit. {marche.scene.recit ? <span className="italic">« {marche.scene.recit} »</span> : null}</p>
                  <ul aria-hidden className="mt-5 grid grid-cols-6 gap-2">
                    {imagier.map((c, k) => <li key={c} className="dessin-vit rounded-2xl bg-sable/60 p-1" style={{ animationDelay: `${-k * 0.7}s` }}><Dessin cle={c} className="h-auto w-full" /></li>)}
                  </ul>
                  <Link prefetch={false} href={`/${lingala.cle}/lecon/${marche.id}`} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-bold text-teal-700 underline-offset-4 hover:underline">Ouvrir cette leçon <ArrowRight className="h-4 w-4" aria-hidden /></Link>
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
                <Link prefetch={false} href={`/${conv.l.cle}/conversations/${conv.c.id}`} className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-bold text-or-300 underline-offset-4 hover:underline">Jouer « {conv.c.titre} » <ArrowRight className="h-4 w-4" aria-hidden /></Link>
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
                  <Link prefetch={false} href={`/${chant.l.cle}/chansons/${chant.c.cle}`} className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-bold underline-offset-4 hover:underline">Chanter <ArrowRight className="h-4 w-4" aria-hidden /></Link>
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
                  <Link prefetch={false} href={`/${dico.l.cle}/dictionnaire`} className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-bold text-teal-700 underline-offset-4 hover:underline">Chercher un mot <ArrowRight className="h-4 w-4" aria-hidden /></Link>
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

      {/* ------------------------------------------------ La rue qui parle */}
      {rue.length === 4 ? (
        <EnVue as="section" className="bg-sable/40 py-16" aria-labelledby="titre-rue">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
            <Revele>
              <p className="text-sm font-bold uppercase tracking-wider text-brique-600">Au marché</p>
              <h2 id="titre-rue" className="mt-2 text-3xl sm:text-4xl">Tout le Congo se croise au marché</h2>
              <p className="mt-3 text-lg leading-relaxed text-nuit-700">{rue.map((x) => `${x.nom} de ${x.ville}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}. Chacun parle sa langue. Avec Toloba, tu les comprends tous.</p>
            </Revele>
            <Revele delai={120}><RueQuiParle scene={sceneRue} lignes={rue} /></Revele>
          </div>
        </EnVue>
      ) : null}

      {/* ------------------------------------------------ Le chemin */}
      <EnVue as="section" className="bg-nuit-900 py-16 text-creme" style={{ backgroundImage: HALOS }} aria-labelledby="titre-chemin">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Revele>
            <p className="text-sm font-bold uppercase tracking-wider text-or-300">Le chemin</p>
            <h2 id="titre-chemin" className="mt-2 text-3xl text-creme sm:text-4xl">Du premier bonjour à la vie de tous les jours</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-creme/80">{themes.length} thèmes, dans le même ordre pour les quatre langues. Chacun a ses leçons, sa règle de grammaire et un mot sur la culture.</p>
          </Revele>
          <ol className="mt-10 flex flex-wrap gap-2.5">
            {themes.map((t, k) => (
              <Revele as="li" key={t.titre} delai={Math.min(k, 20) * 30}>
                <span title={t.objectif} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold ${k < 4 ? 'bg-or-400 text-nuit-900' : 'bg-creme/[0.08] text-creme/90 ring-1 ring-creme/15'}`}>
                  <b className={`font-mono text-xs ${k < 4 ? 'text-nuit-900/60' : 'text-or-300'}`}>{String(k + 1).padStart(2, '0')}</b>{t.titre}
                </span>
              </Revele>
            ))}
          </ol>
          <p className="mt-6 text-sm text-creme/60">En jaune : les quatre premiers thèmes, de quoi saluer, te présenter, parler de ta famille et acheter au marché.</p>
        </div>
      </EnVue>

      {/* ------------------------------------------------ Lire et ecrire */}
      {langues.some((l) => l.cours.aLecture) && (
        <section className="mx-auto w-full max-w-6xl px-4 pb-6 pt-16 sm:px-6" aria-labelledby="titre-lire">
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
                  <Link prefetch={false} href={`/${l.cle}/lire`} className="inline-flex min-h-[48px] w-full items-center justify-center gap-1 rounded-2xl px-4 text-sm font-bold text-creme hover:opacity-90" style={{ background: l.couleur }}>
                    {l.nom} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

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

      {/* ------------------------------------------------ Les proverbes */}
      {proverbes.length ? (
        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6" aria-label="Proverbes">
          <Revele><Proverbes proverbes={proverbes} /></Revele>
        </section>
      ) : null}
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
              Toloba parle déjà les quatre langues. Pour que chaque mot s’entende avec l’accent de chez toi, nous enregistrons des locuteurs natifs, depuis leur téléphone. Ton nom figurera parmi ceux qui ont donné leur voix.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link prefetch={false} href="/voix" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-or-400 px-6 font-bold text-nuit-900 transition hover:-translate-y-0.5 hover:bg-or-300">Je veux enregistrer <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link prefetch={false} href="/studio" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-creme/10 px-6 font-bold text-creme ring-1 ring-creme/20 hover:bg-creme/20">J’ai un code : le studio</Link>
            </div>
          </Revele>
        </div>
      </EnVue>

      {/* ------------------------------------------------ Questions */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6" aria-labelledby="titre-faq">
        <p className="text-center text-sm font-bold uppercase tracking-wider text-brique-600">Questions</p>
        <h2 id="titre-faq" className="mt-2 text-center text-3xl sm:text-4xl">Ce qu’on nous demande</h2>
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
      </section>

      {/* ------------------------------------------------ Le dernier appel */}
      <section className="px-4 pb-6 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 overflow-hidden rounded-[2rem] bg-nuit-900 p-8 text-creme sm:p-12 md:flex-row md:items-center md:justify-between" style={{ backgroundImage: HALOS }}>
          <div>
            <h2 className="text-3xl text-creme sm:text-4xl">Ta première leçon prend cinq minutes.</h2>
            <p className="mt-2 text-lg text-creme/80">Choisis ta langue, et commence par dire bonjour.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {langues.map((l) => (
              <Link prefetch={false} key={l.cle} href={`/${l.cle}`} className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 font-bold text-creme ring-1 ring-creme/20 transition hover:-translate-y-0.5 motion-reduce:transition-none" style={{ background: l.couleur }}>
                {l.nom} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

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
          <Link prefetch={false} href="/" className="inline-flex min-h-[48px] items-center gap-2 justify-self-start rounded-full bg-nuit-900 px-6 font-bold text-creme hover:bg-nuit-800">Découvrir Toloba TTS <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
      </section>

    </main>
  );
}
