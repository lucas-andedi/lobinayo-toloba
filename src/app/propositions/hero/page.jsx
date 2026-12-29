import Link from 'next/link';
import { LecteurProvider } from '@/components/tts/vitrine/Lecteur';
import { HeroCarte } from '@/components/tts/vitrine/propositions/HeroCarte';
import { HeroRadio } from '@/components/tts/vitrine/propositions/HeroRadio';
import { HeroRue } from '@/components/tts/vitrine/propositions/HeroRue';

export const metadata = {
  title: 'Propositions pour le haut de page',
  robots: { index: false, follow: false },
};

const STUDIO = '/voix-de-synthese/studio';

function Bandeau({ n, titre, idee }) {
  return (
    <div className="bg-sable">
      <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brique-500">Proposition {n}</p>
        <p className="mt-1 font-display text-2xl text-nuit-900">{titre}</p>
        <p className="mt-1 max-w-3xl text-sm text-nuit-700">{idee}</p>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <LecteurProvider>
      <main id="contenu">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
          <h1 className="text-3xl text-nuit-900">Trois idées pour le haut de la page d’accueil</h1>
          <p className="mt-2 text-nuit-700">Chacune se touche et parle avec les vraies voix de Toloba. <Link href="/" className="font-bold underline">Voir l’accueil actuel</Link>.</p>
        </div>
        <Bandeau n={1} titre="La carte qui parle" idee="La RDC se dessine à l’ouverture. On touche une ville : la voix part de là, dans la langue de la région, et des ondes sortent de la ville au rythme réel de la voix." />
        <HeroCarte studio={STUDIO} />
        <Bandeau n={2} titre="Le poste radio" idee="Au Congo, la radio parle toutes les langues. Chaque station est une langue : on tourne l’aiguille, un souffle, puis la voix. Le cadran écrit le texte mot à mot, le vu-mètre suit la voix." />
        <HeroRadio studio={STUDIO} />
        <Bandeau n={3} titre="La rue qui parle" idee="Une rue de Kinshasa en grand. Chaque passant parle une langue : on le touche, il répond, et ses mots s’allument pendant qu’il parle." />
        <HeroRue studio={STUDIO} />
      </main>
    </LecteurProvider>
  );
}
