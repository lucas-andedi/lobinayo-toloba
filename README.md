# Toloba, par Lobinayo

Le site pour apprendre les quatre langues nationales de la RD Congo : lingala,
kiswahili, kikongo ya leta, tshiluba. Troisième site de la famille Lobinayo,
après lobinayo.com (orientation) et learning.lobinayo.com (encyclopédie).

- Next.js 14 (pages statiques), Tailwind, même charte que Learning.
- Les comptes et les signalements passent par l'API commune (lobinayo-backend,
  routes `/api/langues/*`).
- Le cours de chaque langue tient dans `src/lib/langues/<langue>/cours.json`
  (contrat : `src/lib/langues/CONTRAT-LANGUES.md`). Une langue sans ce fichier
  n'apparaît pas sur le site.

## Commandes

    npm run dev        # http://localhost:3200
    npm run verifier   # contrôle la forme des cours
    npm test           # le moteur d'exercices et la progression

## La voix

Aucune voix n'est publiée pour l'instant : le site montre l'écrit seul, et un
bouton « écouter » n'apparaît que pour un texte qui a son enregistrement
(`src/lib/langues/<langue>/audios.json`, `{ "texte": "chemin/fichier.mp3" }`).
