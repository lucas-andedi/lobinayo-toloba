#!/usr/bin/env node
// LOBINAYO Toloba. La liste de ce que les locuteurs doivent ENREGISTRER.
//
//   node outils/voix/exporter-textes.mjs [dossier de sortie]   (defaut : ~/Desktop/Toloba-voix)
//
// Pour chaque langue : tout texte du site qui merite une voix (mots, exemples,
// phrases, scenes, dialogues, situations, conversations, proverbes, sons…),
// une seule fois, avec un IDENTIFIANT tire du texte lui-meme (empreinte). Le
// meme texte garde le meme identifiant d'une liste a l'autre : ce qui a deja
// ete enregistre reste valable quand le cours grandit, et une nouvelle liste ne
// montre que ce qui manque (colonne « deja »).
//
// Sorties, par langue :
//   <langue>/a-enregistrer.csv   pour un tableur (Excel, Google Sheets) : id, seance, priorite, genre, texte, traduction, ton, ou
//   <langue>/script.html         a imprimer ou ouvrir sur une tablette : les seances, en gros caracteres
//   <langue>/ids.json            l'index id -> texte (sert a remettre chaque fichier a sa place)

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SORTIE = process.argv[2] || join(homedir(), 'Desktop', 'Toloba-voix');
const LANGUES = { lingala: 'Lingala', kiswahili: 'Kiswahili', kikongo: 'Kikongo ya leta', tshiluba: 'Tshiluba' };
const PAR_SEANCE = 120; // environ une heure d'enregistrement, reprises comprises

/** L'identifiant d'un texte : 10 signes, les memes que le site retrouvera. */
export const idTexte = (langue, texte) => createHash('sha1').update(`${langue}|${String(texte).trim()}`).digest('hex').slice(0, 10);

const lire = (langue, nom) => {
  const f = join(RACINE, 'src/lib/langues', langue, nom);
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
};

// Le ton a donner, devine a la ponctuation : la voix d'une question monte.
function ton(texte, genre) {
  if (genre === 'mot') return 'mot seul, clair, comme dans un dictionnaire';
  if (/\?\s*$/.test(texte)) return 'question';
  if (/!\s*$/.test(texte)) return 'exclamation, vivant';
  return 'naturel, comme on parle';
}

function collecter(langue) {
  const cours = lire(langue, 'cours.json');
  const conv = lire(langue, 'conversations.json');
  const textes = new Map();
  const ajouter = (texte, fr, genre, priorite, ou) => {
    const t = String(texte ?? '').trim();
    if (!t || t.includes('___')) return;
    const id = idTexte(langue, t);
    const avant = textes.get(id);
    if (avant && avant.priorite <= priorite) return;
    textes.set(id, { id, priorite, genre, texte: t, traduction: String(fr ?? '').trim(), ton: ton(t, genre), ou });
  };

  // Ou chaque mot est enseigne (pour la priorite : niveau 1 d'abord).
  const niveauDe = new Map();
  for (const u of cours.unites) for (const l of u.lecons) for (const id of l.nouveaux ?? []) niveauDe.set(id, { niveau: Number(u.id.slice(1)) <= 10 ? 1 : 2, ou: l.id });
  for (const m of cours.lexique) {
    const n = niveauDe.get(m.id) ?? { niveau: 2, ou: '' };
    ajouter(m.mot, m.fr, 'mot', n.niveau === 1 ? 1 : 3, n.ou);
    if (m.exemple) ajouter(m.exemple.texte, m.exemple.fr, 'exemple', n.niveau === 1 ? 2 : 4, n.ou);
  }
  for (const u of cours.unites) {
    const n1 = Number(u.id.slice(1)) <= 10;
    for (const l of u.lecons) {
      for (const p of l.phrases ?? []) ajouter(p.texte, p.fr, 'phrase', n1 ? 1 : 3, l.id);
      for (const r of l.scene?.echange ?? []) ajouter(r.texte, r.fr, 'replique', n1 ? 1 : 3, l.id);
      for (const r of l.dialogue?.repliques ?? []) ajouter(r.texte, r.fr, 'replique', n1 ? 1 : 3, l.id);
      for (const x of l.situations ?? []) for (const o of x.options) ajouter(o, '', 'phrase', n1 ? 2 : 4, l.id);
      for (const m of l.plusLoin ?? []) ajouter(m.mot, m.fr, 'mot', 5, l.id);
    }
  }
  for (const s of cours.prononciation?.sons ?? []) ajouter(s.exemple, s.fr, 'mot', 1, 'sons');
  for (const f of cours.grammaire) for (const b of f.blocs) if (b.type === 'exemples') for (const x of b.exemples) ajouter(x.texte, x.fr, 'exemple', 4, f.id);
  for (const p of cours.proverbes ?? []) if (!p.aVerifier) ajouter(p.texte, p.fr, 'proverbe', 4, 'proverbes');
  for (const c of conv?.conversations ?? []) {
    for (const t of c.tours) {
      ajouter(t.texte, t.fr, 'replique', 2, c.id);
      for (const r of t.reponses) ajouter(r.texte, r.fr, 'replique', 2, c.id);
    }
    if (c.fin) ajouter(c.fin.texte, c.fin.fr, 'replique', 2, c.id);
  }
  return [...textes.values()].sort((a, b) => a.priorite - b.priorite || a.ou.localeCompare(b.ou) || a.genre.localeCompare(b.genre));
}

const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const html = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const PRIORITES = { 1: 'niveau 1 : mots et phrases', 2: 'niveau 1 : exemples, situations, conversations', 3: 'niveau 2 : mots et phrases', 4: 'niveau 2 et grammaire', 5: 'mots en plus' };

let bilan = [];
for (const [langue, nom] of Object.entries(LANGUES)) {
  if (!lire(langue, 'cours.json')) continue;
  const dossier = join(SORTIE, langue);
  mkdirSync(dossier, { recursive: true });
  // Ce qui est deja enregistre (manifeste du site) : marque « oui ».
  const deja = new Set(Object.keys(lire(langue, 'audios.json') ?? {}).map((t) => idTexte(langue, t)));
  const liste = collecter(langue).map((x, i) => ({ ...x, seance: Math.floor(i / PAR_SEANCE) + 1, deja: deja.has(x.id) ? 'oui' : '' }));

  const lignes = [['id', 'seance', 'priorite', 'genre', 'texte', 'traduction', 'ton', 'ou', 'deja'].join(';')];
  for (const x of liste) lignes.push([x.id, x.seance, x.priorite, x.genre, x.texte, x.traduction, x.ton, x.ou, x.deja].map(csv).join(';'));
  writeFileSync(join(dossier, 'a-enregistrer.csv'), `﻿${lignes.join('\n')}\n`);
  writeFileSync(join(dossier, 'ids.json'), JSON.stringify(Object.fromEntries(liste.map((x) => [x.id, x.texte])), null, 1));

  const seances = Math.max(...liste.map((x) => x.seance));
  const corps = [];
  for (let s = 1; s <= seances; s += 1) {
    const items = liste.filter((x) => x.seance === s);
    corps.push(`<section><h2>Séance ${s} <small>(${items.length} enregistrements · ${PRIORITES[items[0].priorite]})</small></h2><ol>${items
      .map((x) => `<li><span class="id">${x.id}</span><span class="t">${html(x.texte)}</span><span class="fr">${html(x.traduction)}</span><span class="ton">${html(x.ton)}</span></li>`)
      .join('')}</ol></section>`);
  }
  writeFileSync(join(dossier, 'script.html'), `<!doctype html><meta charset="utf-8"><title>Toloba · ${nom} · textes à enregistrer</title>
<style>body{font:18px/1.5 system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem;color:#0C2A3A}h1{font-size:1.8rem}h2{margin-top:2.5rem;border-top:2px solid #ddd;padding-top:1rem}small{font-weight:400;color:#667}
ol{list-style:none;padding:0}li{display:grid;grid-template-columns:7.5rem 1fr;gap:.1rem 1rem;padding:.7rem 0;border-bottom:1px solid #eee;break-inside:avoid}
.id{font-family:ui-monospace,monospace;color:#888;grid-row:span 3}.t{font-size:1.5rem;font-weight:700}.fr{color:#556}.ton{font-size:.85rem;color:#a06a00}</style>
<h1>Toloba · ${nom} : les textes à enregistrer</h1>
<p>${liste.length} enregistrements, en ${seances} séances. Un fichier par ligne, nommé par son identifiant (la colonne grise) : <b>${liste[0]?.id}.wav</b>. Dire le texte une seule fois, naturellement, puis un silence d'une seconde.</p>
${corps.join('\n')}`);
  bilan.push(`${nom} : ${liste.length} enregistrements (${liste.filter((x) => x.priorite <= 2).length} pour le niveau 1), ${seances} séances${deja.size ? `, ${liste.filter((x) => x.deja).length} déjà faits` : ''}`);
}
console.log(`Listes écrites dans ${SORTIE}\n${bilan.join('\n')}`);
