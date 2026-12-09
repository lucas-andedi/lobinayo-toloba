// Toloba. Appel minimal de l'API Gemini, en IPv4 (sur certaines machines,
// fetch de Node part en IPv6 et echoue : on passe par https.request).

import https from 'node:https';
import { readFileSync, existsSync } from 'node:fs';

export function cleGemini() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  const f = process.env.GEMINI_ENV_FILE;
  if (f && existsSync(f)) {
    const m = readFileSync(f, 'utf8').match(/^GEMINI_API_KEY\s*=\s*["']?([^"'\r\n]+)/m);
    if (m) return m[1].trim();
  }
  return null;
}

function post(chemin, corps, cle) {
  return new Promise((ok, ko) => {
    const donnees = Buffer.from(JSON.stringify(corps));
    const req = https.request(
      {
        host: 'generativelanguage.googleapis.com',
        path: chemin,
        method: 'POST',
        family: 4,
        timeout: 240000,
        headers: { 'content-type': 'application/json', 'content-length': donnees.length, 'x-goog-api-key': cle },
      },
      (res) => {
        const morceaux = [];
        res.on('data', (c) => morceaux.push(c));
        res.on('end', () => {
          const texte = Buffer.concat(morceaux).toString('utf8');
          if (res.statusCode !== 200) return ko(new Error(`HTTP ${res.statusCode} : ${texte.slice(0, 300)}`));
          try {
            ok(JSON.parse(texte));
          } catch (e) {
            ko(e);
          }
        });
      },
    );
    req.on('timeout', () => req.destroy(new Error('delai depasse')));
    req.on('error', ko);
    req.end(donnees);
  });
}

// Renvoie le JSON produit par le modele (reponse forcee en application/json).
export async function demanderJSON(prompt, { modele, cle, essais = 4 } = {}) {
  let derniere;
  for (let i = 0; i < essais; i++) {
    try {
      const r = await post(
        `/v1beta/models/${modele}:generateContent`,
        {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.2, responseMimeType: 'application/json' },
        },
        cle,
      );
      const texte = (r.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
      return JSON.parse(texte);
    } catch (e) {
      derniere = e;
      await new Promise((ok) => setTimeout(ok, 3000 * (i + 1)));
    }
  }
  throw derniere;
}
