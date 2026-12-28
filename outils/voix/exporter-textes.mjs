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

import { idTexte, PRIORITES, textesAEnregistrer } from '../../src/lib/langues/voix.js';
// Seulement ce que le site publie : on n'enregistre pas une phrase cachee.
import { coursPublie, conversationsPubliees, lecturePubliee } from '../../src/lib/langues/publication.js';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SORTIE = process.argv[2] || join(homedir(), 'Desktop', 'Toloba-voix');
const LANGUES = { lingala: 'Lingala', kiswahili: 'Kiswahili', kikongo: 'Kikongo ya leta', tshiluba: 'Tshiluba' };
const PAR_SEANCE = 120; // environ une heure d'enregistrement, reprises comprises


const conversationsPubliees2 = (c) => (c ? { ...c, conversations: conversationsPubliees(c.conversations) } : c);
const lire = (langue, nom) => {
  const f = join(RACINE, 'src/lib/langues', langue, nom);
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
};

const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const html = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');

let bilan = [];
for (const [langue, nom] of Object.entries(LANGUES)) {
  if (!lire(langue, 'cours.json')) continue;
  const dossier = join(SORTIE, langue);
  mkdirSync(dossier, { recursive: true });
  // Ce qui est deja enregistre (manifeste du site) : marque « oui ».
  const deja = new Set(Object.keys(lire(langue, 'audios.json') ?? {}).map((t) => idTexte(langue, t)));
  const liste = textesAEnregistrer(langue, coursPublie(lire(langue, 'cours.json')), conversationsPubliees2(lire(langue, 'conversations.json')), lecturePubliee(lire(langue, 'lecture.json')), lire(langue, 'dictionnaire.json')).map((x, i) => ({ ...x, seance: Math.floor(i / PAR_SEANCE) + 1, deja: deja.has(x.id) ? 'oui' : '' }));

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
