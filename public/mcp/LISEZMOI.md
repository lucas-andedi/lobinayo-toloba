# Toloba MCP

Branchez Toloba sur un agent IA compatible MCP (Claude Desktop, Claude Code, ou votre propre agent) : il traduit, répond comme un chatbot et parle en **lingala, kiswahili, kikongo ya leta, tshiluba** et en français.

## Ce qu'il faut

- Node.js 18 ou plus récent, et le fichier `toloba-mcp.mjs` : <https://toloba.lobinayo.com/mcp/toloba-mcp.mjs>.
- Une formule **Pro** en cours (ou des crédits sur mesure) et une clé d'API `tlb_…`, créée dans le studio : <https://toloba.lobinayo.com/voix-de-synthese/studio>.

## Installation dans Claude Desktop

Dans `claude_desktop_config.json` :

```json
{
  "mcpServers": {
    "toloba": {
      "command": "node",
      "args": ["/chemin/vers/toloba-mcp.mjs"],
      "env": {
        "TOLOBA_API_KEY": "tlb_VOTRE_CLE",
        "TOLOBA_DOSSIER": "/Users/vous/Musique/toloba"
      }
    }
  }
}
```

Avec Claude Code : `claude mcp add toloba -e TOLOBA_API_KEY=tlb_VOTRE_CLE -- node /chemin/vers/toloba-mcp.mjs`

## Les outils

| Outil | Ce qu'il fait |
|---|---|
| `traduire` | traduit entre le français et les quatre langues, avec un niveau de confiance |
| `repondre` | fait répondre un assistant dans la langue du client, avec vos consignes, et en voix si vous le voulez |
| `generer_voix` | met un texte en voix (18 voix, 8 émotions) et enregistre le MP3 |
| `etat_generation` | dit où en est une voix et la télécharge quand elle est prête |
| `mon_solde` | formule, date de fin, caractères disponibles |
| `lister_voix` | les voix, émotions et langues acceptées |

Chaque appel est décompté au caractère sur le solde du compte, comme dans le studio. Une demande qui échoue est rendue.

## Variables

| Variable | Rôle | Par défaut |
|---|---|---|
| `TOLOBA_API_KEY` | votre clé `tlb_…` (obligatoire) | aucune |
| `TOLOBA_API_URL` | adresse de l'API | `https://api.lobinayo.com/api` |
| `TOLOBA_DOSSIER` | dossier des MP3 | `./toloba-audios` |

Gardez votre clé secrète : elle dépense votre solde. Si elle fuit, supprimez-la dans le studio et créez-en une autre.

Une question, une offre pour votre entreprise : contact@idolo.com.
