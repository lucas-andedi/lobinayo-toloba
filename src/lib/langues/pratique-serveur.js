// Les donnees d'une page « Pratiquer » : le lexique allege (avec l'unite de
// chaque mot, pour les niveaux) et les sons des mots et de leurs exemples.
import { audiosPour, lireCours } from './index';
import { unitesDesMots } from './pratique';

export function donneesPratique(langue) {
  const c = lireCours(langue);
  if (!c) return null;
  const unites = unitesDesMots(c);
  const lexique = c.lexique.map(({ id, mot, fr, autresFr, nature, image, exemple }) => ({ id, mot, fr, autresFr: autresFr || [], nature, image: image || null, exemple: exemple || null, unite: unites[id] || null }));
  const textes = lexique.flatMap((m) => [m.mot, m.exemple?.texte]);
  return { cours: c, langue: { cle: c.meta.cle, nom: c.meta.nom, couleur: c.meta.couleur }, lexique, audios: audiosPour(c.langue, textes) };
}
