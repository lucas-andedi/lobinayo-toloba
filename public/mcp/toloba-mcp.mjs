#!/usr/bin/env node
// TOLOBA MCP. Branche Toloba (toloba.lobinayo.com) sur un agent IA compatible
// MCP : traduire, faire repondre un chatbot, et mettre un texte en voix, en
// lingala, kiswahili, kikongo ya leta, tshiluba et francais.
//
// Aucune dependance : Node 18 ou plus suffit. Transport stdio (JSON-RPC 2.0,
// un message par ligne). Configuration par variables d'environnement :
//   TOLOBA_API_KEY   la cle tlb_... creee dans le studio (formule Pro)   [obligatoire]
//   TOLOBA_API_URL   https://api.lobinayo.com/api par defaut
//   TOLOBA_DOSSIER   ou ecrire les MP3 (par defaut : ./toloba-audios)
//
// La cle n'est jamais ecrite dans une reponse ni dans le journal. Les fichiers
// ne sont ecrits que dans TOLOBA_DOSSIER, sous un nom derive de l'identifiant.

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline';

const VERSION = '1.0.0';
const PROTOCOLES = ['2025-06-18', '2025-03-26', '2024-11-05'];
const CLE = String(process.env.TOLOBA_API_KEY || '').trim();
const API = String(process.env.TOLOBA_API_URL || 'https://api.lobinayo.com/api').replace(/\/+$/, '');
const DOSSIER = path.resolve(process.env.TOLOBA_DOSSIER || 'toloba-audios');

const LANGUES = ['francais', 'lingala', 'kiswahili', 'kikongo', 'tshiluba'];
const VOIX = [
  'jeune-femme', 'jeune-homme', 'vieille-femme', 'vieil-homme',
  'fillette', 'garconnet', 'adolescente', 'adolescent', 'animatrice', 'animateur', 'conseillere', 'conseiller',
  'presentatrice', 'presentateur', 'voix-grave', 'conteuse', 'conteur', 'murmure',
];
const EMOTIONS = ['neutre', 'joie', 'tristesse', 'colere', 'peur', 'surprise', 'tendresse', 'enthousiasme'];

const journal = (...a) => process.stderr.write(`[toloba-mcp] ${a.join(' ')}\n`);

// ------------------------------------------------------------ appels a l'API
async function appeler(methode, chemin, corps, { brut = false } = {}) {
  if (!CLE.startsWith('tlb_')) throw new Error('TOLOBA_API_KEY manquante ou invalide : créez une clé dans le studio Toloba (formule Pro).');
  const r = await fetch(`${API}${chemin}`, {
    method: methode,
    headers: { Authorization: `Bearer ${CLE}`, ...(corps ? { 'Content-Type': 'application/json' } : {}), 'User-Agent': `toloba-mcp/${VERSION}` },
    body: corps ? JSON.stringify(corps) : undefined,
    signal: AbortSignal.timeout(60_000),
  });
  if (brut && r.ok) return r;
  const texte = await r.text();
  let json = null;
  try { json = texte ? JSON.parse(texte) : null; } catch { /* reponse non JSON */ }
  if (!r.ok) throw new Error(`${r.status} : ${json?.error || texte.slice(0, 200) || 'erreur'}`);
  return json;
}

const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));
const idSur = (id) => /^[A-Za-z0-9_-]{6,40}$/.test(String(id || ''));

async function telecharger(id) {
  if (!idSur(id)) throw new Error('Identifiant de génération invalide.');
  const r = await appeler('GET', `/tts/generations/${id}/audio`, null, { brut: true });
  const octets = Buffer.from(await r.arrayBuffer());
  await mkdir(DOSSIER, { recursive: true });
  const fichier = path.join(DOSSIER, `toloba-${id}.mp3`);
  await writeFile(fichier, octets);
  return { fichier, octets: octets.length };
}

async function attendre(id, secondes) {
  const fin = Date.now() + secondes * 1000;
  let g = await appeler('GET', `/tts/generations/${id}`);
  while (['EN_ATTENTE', 'EN_COURS'].includes(g.statut) && Date.now() < fin) {
    await pause(3000);
    g = await appeler('GET', `/tts/generations/${id}`);
  }
  return g;
}

// ------------------------------------------------------------ les outils
const OUTILS = [
  {
    name: 'traduire',
    title: 'Traduire',
    description: 'Traduit un texte entre le français, le lingala, le kiswahili (orthographe scolaire congolaise), le kikongo ya leta et le tshiluba. Rend la traduction, des variantes et un niveau de confiance. Décompté au caractère sur le solde Toloba.',
    inputSchema: {
      type: 'object',
      properties: {
        de: { type: 'string', enum: LANGUES, description: 'Langue du texte.' },
        vers: { type: 'string', enum: LANGUES, description: 'Langue voulue.' },
        texte: { type: 'string', minLength: 1, maxLength: 2000 },
      },
      required: ['de', 'vers', 'texte'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
    async lancer({ de, vers, texte }) {
      const { data } = await appeler('POST', '/tts/traduire', { de, vers, texte });
      return data;
    },
  },
  {
    name: 'repondre',
    title: 'Répondre comme un chatbot',
    description: 'Fait répondre un assistant dans la langue du client (lingala, kiswahili, kikongo, tshiluba ou français), avec les consignes de l’entreprise. Rend la réponse, sa version française et, si une voix est demandée, l’identifiant de la génération audio. Pour la suite de la conversation, renvoyer l’historique en français (messageFr, reponseFr).',
    inputSchema: {
      type: 'object',
      properties: {
        langue: { type: 'string', enum: LANGUES },
        message: { type: 'string', minLength: 1, maxLength: 1000, description: 'Ce que le client a écrit, dans sa langue.' },
        consignes: { type: 'string', maxLength: 4000, description: 'Qui vous êtes, ce que l’assistant sait, ce qu’il ne doit pas dire.' },
        historique: {
          type: 'array', maxItems: 10,
          items: { type: 'object', properties: { role: { type: 'string', enum: ['client', 'assistant'] }, texte: { type: 'string' } }, required: ['role', 'texte'], additionalProperties: false },
        },
        voix: { type: 'string', enum: VOIX, description: 'Facultatif : la réponse est aussi mise en voix.' },
        emotion: { type: 'string', enum: EMOTIONS },
      },
      required: ['langue', 'message'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, openWorldHint: true },
    async lancer(a) {
      const { data } = await appeler('POST', '/tts/repondre', a);
      return data;
    },
  },
  {
    name: 'generer_voix',
    title: 'Mettre un texte en voix',
    description: 'Transforme un texte en MP3 avec une des 18 voix et 8 émotions de Toloba. Attend le fichier (60 s au plus par défaut), l’enregistre dans le dossier configuré et rend son chemin. Décompté au caractère.',
    inputSchema: {
      type: 'object',
      properties: {
        langue: { type: 'string', enum: LANGUES },
        voix: { type: 'string', enum: VOIX },
        emotion: { type: 'string', enum: EMOTIONS },
        texte: { type: 'string', minLength: 2, maxLength: 5000 },
        attendre_secondes: { type: 'integer', minimum: 0, maximum: 300, description: '0 pour rendre seulement l’identifiant.' },
      },
      required: ['langue', 'voix', 'texte'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, openWorldHint: true },
    async lancer({ langue, voix, emotion = 'neutre', texte, attendre_secondes: s = 60 }) {
      const g = await appeler('POST', '/tts/generations', { langue, voix, emotion, texte });
      if (!s) return g;
      const fin = await attendre(g.id, s);
      if (fin.statut !== 'PRETE') return fin;
      return { ...fin, ...(await telecharger(fin.id)) };
    },
  },
  {
    name: 'etat_generation',
    title: 'Où en est une voix',
    description: 'Donne l’état d’une génération audio ; si elle est prête et que telecharger vaut vrai, enregistre le MP3.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string', pattern: '^[A-Za-z0-9_-]{6,40}$' }, telecharger: { type: 'boolean' } },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
    async lancer({ id, telecharger: t = false }) {
      if (!idSur(id)) throw new Error('Identifiant de génération invalide.');
      const g = await appeler('GET', `/tts/generations/${id}`);
      return t && g.statut === 'PRETE' ? { ...g, ...(await telecharger(id)) } : g;
    },
  },
  {
    name: 'mon_solde',
    title: 'Mon solde',
    description: 'Formule en cours, date de fin et caractères disponibles du compte Toloba.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: true },
    async lancer() {
      const { compte, machine } = await appeler('GET', '/tts/moi');
      return { formule: compte.formule, periodeFin: compte.periodeFin, disponible: compte.disponible, essaiRestant: compte.essaiRestant, machineEnLigne: machine };
    },
  },
  {
    name: 'lister_voix',
    title: 'Voix, émotions et langues',
    description: 'La liste des voix, des émotions et des langues acceptées.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
    async lancer() { return { langues: LANGUES, voix: VOIX, emotions: EMOTIONS }; },
  },
];

// ------------------------------------------------------------ JSON-RPC sur stdio
const envoyer = (m) => process.stdout.write(`${JSON.stringify(m)}\n`);
const reponse = (id, result) => envoyer({ jsonrpc: '2.0', id, result });
const echec = (id, code, message) => envoyer({ jsonrpc: '2.0', id, error: { code, message } });

async function traiter(m) {
  const { id, method, params = {} } = m;
  const notification = id === undefined || id === null;
  switch (method) {
    case 'initialize': {
      const demande = params.protocolVersion;
      return reponse(id, {
        protocolVersion: PROTOCOLES.includes(demande) ? demande : PROTOCOLES[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'toloba', title: 'Toloba', version: VERSION },
        instructions: 'Toloba traduit et fait parler les quatre langues nationales de la RD Congo (lingala, kiswahili, kikongo ya leta, tshiluba) et le français. Chaque appel est décompté au caractère sur le solde du compte.',
      });
    }
    case 'notifications/initialized':
    case 'notifications/cancelled':
      return undefined;
    case 'ping':
      return reponse(id, {});
    case 'tools/list':
      return reponse(id, { tools: OUTILS.map(({ lancer, ...o }) => o) });
    case 'tools/call': {
      const outil = OUTILS.find((o) => o.name === params.name);
      if (!outil) return echec(id, -32602, `Outil inconnu : ${params.name}`);
      try {
        const r = await outil.lancer(params.arguments || {});
        return reponse(id, { content: [{ type: 'text', text: JSON.stringify(r, null, 2) }], structuredContent: r && typeof r === 'object' && !Array.isArray(r) ? r : { resultat: r }, isError: false });
      } catch (e) {
        return reponse(id, { content: [{ type: 'text', text: String(e.message || e) }], isError: true });
      }
    }
    default:
      if (!notification) echec(id, -32601, `Méthode inconnue : ${method}`);
      return undefined;
  }
}

// Les appels en cours se terminent avant la sortie, meme si l'entree se ferme.
const enCours = new Set();
const suivre = (m) => {
  const p = traiter(m).catch((e) => journal('erreur', e.message)).finally(() => enCours.delete(p));
  enCours.add(p);
};
const lignes = readline.createInterface({ input: process.stdin });
lignes.on('line', (ligne) => {
  if (!ligne.trim()) return;
  if (ligne.length > 1_000_000) return echec(null, -32600, 'Message trop long.');
  let m;
  try { m = JSON.parse(ligne); } catch { return echec(null, -32700, 'JSON illisible.'); }
  if (Array.isArray(m)) m.forEach(suivre); else suivre(m);
  return undefined;
});
lignes.on('close', async () => { await Promise.allSettled([...enCours]); process.exit(0); });
if (!CLE) journal('TOLOBA_API_KEY absente : les outils renverront une erreur tant qu’elle manque.');
