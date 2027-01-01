import Link from 'next/link';
import { metadonnees } from '@/lib/seo';
import { StudioTts } from '@/components/tts/StudioTts';

export const metadata = metadonnees({
  titre: 'Studio Toloba TTS',
  description: 'Écrivez votre texte en lingala, kiswahili, kikongo ya leta ou tshiluba, choisissez une voix, téléchargez l’audio. 2 000 caractères offerts.',
  chemin: '/voix-de-synthese/studio',
  robots: { index: false, follow: true },
});

export default function PageStudioTts() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-brique-600"><Link href="/" className="hover:underline">Toloba TTS</Link></p>
          <h1 className="mt-1 font-display text-3xl font-bold text-nuit-900 sm:text-4xl">Le studio</h1>
        </div>
        <p className="text-nuit-700">La voix lit exactement ce que vous écrivez.</p>
      </div>
      <StudioTts />
    </main>
  );
}
