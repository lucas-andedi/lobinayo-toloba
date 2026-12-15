// LOBINAYO Toloba. Tire les corrections publiees dans l'administration, avant
// la construction du site (npm run build -> prebuild).
//
//   node outils/tirer-corrections.mjs
//
// Ecrit src/lib/langues/corrections.json (hors depot), que lireCours et les
// autres lecteurs appliquent (src/lib/langues/corrections.js). Ne fait JAMAIS
// echouer la construction : sans reseau ou si l'API ne repond pas, il ecrit une
// liste vide et le site se construit sur les fichiers du depot.
//
// IPv4 force : sur le Mac de l'equipe, Node choisit l'IPv6, qui est casse.
import { writeFileSync } from 'node:fs';
import https from 'node:https';
import http from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
const CIBLE = join(RACINE, 'src', 'lib', 'langues', 'corrections.json');
const API = (process.env.NEXT_PUBLIC_API_URL || 'https://api.lobinayo.com').replace(/\/$/, '');
const DELAI = 8000;

function lire(url) {
  return new Promise((ok, ko) => {
    const mod = url.startsWith('https:') ? https : http;
    const req = mod.get(url, { family: 4, timeout: DELAI, headers: { Accept: 'application/json' } }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        ko(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      let corps = '';
      res.setEncoding('utf8');
      res.on('data', (m) => { corps += m; });
      res.on('end', () => {
        try {
          ok(JSON.parse(corps));
        } catch (e) {
          ko(e);
        }
      });
    });
    req.on('timeout', () => req.destroy(new Error('délai dépassé')));
    req.on('error', ko);
  });
}

let liste = [];
try {
  const r = await lire(`${API}/api/langues/corrections`);
  liste = Array.isArray(r?.data) ? r.data.filter((c) => c && typeof c.chemin === 'string' && c.langue && c.fichier) : [];
  console.log(`[corrections] ${liste.length} correction(s) publiée(s) appliquée(s) au contenu.`);
} catch (e) {
  console.warn(`[corrections] API injoignable (${e.message}) : le site se construit sans corrections.`);
  liste = [];
}
writeFileSync(CIBLE, `${JSON.stringify(liste, null, 1)}\n`);
