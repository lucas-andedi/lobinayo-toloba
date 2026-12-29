// Les scenes qui parlent de la vitrine (fabriquees par corpus/tts/omni/scenes_vitrine.py).
// Lu au rendu, cote serveur : absent tant que les voix ne sont pas faites.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function lireScenesVitrine() {
  const f = join(process.cwd(), 'src', 'lib', 'tts', 'scenes.json');
  if (!existsSync(f)) return [];
  try {
    return JSON.parse(readFileSync(f, 'utf8')).filter((s) => s.repliques?.length);
  } catch {
    return [];
  }
}
