# La boîte à dessins de Toloba

Dessine en SVG la scène qui ouvre chaque leçon et l'imagier (les objets de
l'exercice « choisis l'image »). Le vocabulaire est fixé par
`src/lib/langues/SCENES.md` : on dessine ces clés-là, toutes, ni plus ni moins.
Page de contrôle : `/atelier/scenes` (non indexée).

Composants sans état, sans `'use client'` : rendus côté serveur, pages
statiques. Une clé inconnue ne plante jamais (valeur par défaut, ou point
d'interrogation dans l'imagier).

## API

```jsx
import { Scene } from '@/components/scenes/Scene';
import { Dessin } from '@/components/scenes/Dessin';

<Scene scene={lecon.scene} className="w-full h-auto rounded-2xl" titre="…" />
<Dessin cle="mbabula" className="h-[110px] w-[110px]" titre="mbabula" />
```

- `Scene({ scene, className, titre })` : `<svg viewBox="0 0 800 450" role="img">`,
  `aria-label` = `titre`, sinon `scene.recit`. Lit `decor`, `moment`,
  `paysage`, `personnages` (1 à 4, de gauche à droite : `nom`, `age`,
  `genre`, `tenue`, `peau`, `coiffure`, `pose`, `regard`, `tient`, `bulle`),
  `objets` (0 à 4).
- `Dessin({ cle, className, titre })` : un objet seul, `viewBox="0 0 120 120"`.
  Les personnes (`pere`, `medecin`…) sont des portraits en buste.
- Pour composer soi-même : `Personnage({ p, x, y, id, sens, cible, echelle })`
  (pieds en `x, y`), `Objet({ cle, x, y, taille, ancre })` (depuis
  `imagier/`), `geometrie(p)`.

Le prénom choisit la tenue (couleurs, pagne) : le même personnage garde les
mêmes habits d'une leçon à l'autre.

## Organisation

| fichier | rôle |
|---|---|
| `Scene.jsx` | place les personnages (serre-main : les mains se rejoignent), les objets, la lumière du moment, les bulles |
| `Personnage.jsx` | le corps, les 13 poses (bras calculés à partir de la main) |
| `corps.jsx` | gabarits par âge, tenues, tête, mains, chaussures (partagé avec les bustes) |
| `Bulle.jsx` | bulles : texte de 20 unités, retour à la ligne, jamais sur un visage ni sur une autre bulle |
| `avatar/` | visages, cheveux, carnations, motifs de pagne, repris de Lobinayo Learning (Magellan) |
| `decors/` | `ciel.jsx` (moments), `paysages.jsx`, `elements.jsx` (pièces communes, figurants), un fichier par famille de décors, `index.js` |
| `imagier/` | un fichier par famille, `index.js` (registre, `Objet`, `infoObjet`) |

## Ajouter un objet à l'imagier

1. D'abord l'ajouter au contrat `SCENES.md` (§ 6), sinon le vérificateur des
   cours le refuse. Une clé n'existe que si elle y figure.
2. Le dessiner dans le fichier de sa famille (`imagier/nourriture.jsx`…) :

   ```jsx
   // Le pain de manioc, enveloppé de feuilles.
   function Chikwangue() {
     return <g>{/* cadre 120 × 120, centré en x 60, posé sur y 106 */}</g>;
   }

   export const NOURRITURE = {
     // …
     chikwangue: { dessin: Chikwangue, taille: 30, sol: 40 },
   };
   ```

   - `taille` : sa taille quand un personnage le tient (unités du viewBox
     800 × 450 ; un adulte mesure environ 250) ; `sol` : posé dans le décor
     (défaut : `taille × 1,3`) ; `prise: 'anse'` s'il se tient par le haut ;
     `ombre: false` s'il ne repose pas sur le sol (soleil, nuage).
   - Style : aplats francs et chauds, 2 ou 3 tons (base, ombre, reflet), pas
     de contour noir, pas de dégradé ni de filtre, pas de texte. Lisible à
     110 px. Environ 1 Ko.
   - Pas d'`id` en dur : si un motif ou un `clipPath` est indispensable,
     utiliser le prop `id` reçu (unique dans la page).
3. Le vérifier sur `/atelier/scenes` (section Imagier), à 1280 et 390 px.

Un décor se déclare de même dans `decors/` :
`{ Fond, interieur?, lampes: [[x, y]], fenetres: [[x, y, w, h]] }` (les
lampes s'allument et les fenêtres s'éclairent la nuit). Les pieds des
personnages sont sur y 420 : garder le milieu du sol dégagé, mettre les
figurants (`Figurant`, silhouette légère) sur les bords.

## Poids

Une scène complète pèse de 22 à 34 Ko de SVG (le décor 5 à 13 Ko, un
personnage environ 4 Ko). Pour rester léger : arrondir les coordonnées,
réutiliser une forme répétée avec `<use>`, préférer `Figurant` à
`Personnage` pour le second plan.
