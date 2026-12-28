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
    <main className="mx-auto w-full max-w-4xl px-4 pb-16 pt-10 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-brique-600"><Link href="/voix-de-synthese" className="hover:underline">Toloba TTS</Link></p>
      <h1 className="mt-1 font-display text-4xl font-bold text-nuit-900">Le studio</h1>
      <p className="mt-2 mb-8 text-lg text-nuit-700">Écrivez, choisissez une voix, écoutez. La voix lit exactement ce que vous écrivez.</p>
      <StudioTts />
    </main>
  );
}
