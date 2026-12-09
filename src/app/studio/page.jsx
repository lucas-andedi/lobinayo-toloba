import { Studio } from '@/components/langues/Studio';

export const metadata = {
  title: 'Le studio des voix',
  description: 'Les locuteurs de Toloba enregistrent ici les mots et les phrases du cours.',
  robots: { index: false, follow: false },
};

export default function PageStudio() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <Studio />
    </main>
  );
}
