import { permanentRedirect } from 'next/navigation';

// La presentation de Toloba TTS est devenue la page d'accueil ; le studio reste a /voix-de-synthese/studio.
export default function PageVoixDeSynthese() {
  permanentRedirect('/');
}
