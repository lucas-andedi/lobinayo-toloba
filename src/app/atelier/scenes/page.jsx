// Toloba. L'ATELIER DES SCENES : la page de controle de la boite a dessins
// (src/components/scenes). Elle montre tout ce que les cours peuvent
// demander : chaque decor aux quatre moments, chaque paysage, les
// personnages dans toutes leurs poses, tenues, ages, coiffures et peaux, les
// bulles, l'imagier complet avec ses cles, et des scenes completes.
// Page de travail : jamais indexee, absente du plan du site.

import { Scene } from '@/components/scenes/Scene';
import { Dessin } from '@/components/scenes/Dessin';
import { Personnage, POSES } from '@/components/scenes/Personnage';
import { TENUES, AGES } from '@/components/scenes/corps';
import { CLES_DECORS } from '@/components/scenes/decors';
import { PAYSAGES, Paysage } from '@/components/scenes/decors/paysages';
import { Ciel, DefsCiel, MOMENTS } from '@/components/scenes/decors/ciel';
import { FAMILLES, CLES_IMAGIER } from '@/components/scenes/imagier';
import { PEAUX } from '@/components/scenes/avatar/apparence';
import { CLES_COIFFURES } from '@/components/scenes/avatar/cheveux';

export const metadata = {
  title: 'Atelier des scènes',
  robots: { index: false, follow: false },
};

const MOMENTS_CLES = Object.keys(MOMENTS);

/** Les scenes completes d'exemple. */
const EXEMPLES = [
  {
    titre: 'Une voisine salue un voisin dans la parcelle, le matin',
    scene: {
      decor: 'parcelle',
      moment: 'matin',
      paysage: 'fleuve',
      personnages: [
        { nom: 'Christelle', age: 'ado', genre: 'f', tenue: 'pagne', peau: 'brun', coiffure: 'tresses', pose: 'salue', regard: 'droite', tient: 'balai', bulle: 'Mbote, tata!' },
        { nom: 'Papa Matondo', age: 'aine', genre: 'm', tenue: 'chemise', peau: 'cacao', coiffure: 'gris', pose: 'parle', regard: 'gauche', tient: null, bulle: 'Mbote, mwana na ngai.' },
      ],
      objets: ['seau', 'mbabula'],
      recit: 'Sept heures du matin à Lemba. Christelle balaie la cour quand Papa Matondo, le voisin, passe le portail.',
    },
  },
  {
    titre: 'La rentrée dans la cour de l’école',
    scene: {
      decor: 'cour-ecole',
      moment: 'matin',
      paysage: 'collines-lac',
      personnages: [
        { nom: 'Mwalimu Bahati', age: 'adulte', genre: 'm', tenue: 'costume', peau: 'cacao', coiffure: 'courts', pose: 'parle', regard: 'droite', bulle: 'Karibuni shuleni!' },
        { nom: 'Neema', age: 'enfant', genre: 'f', tenue: 'uniforme', peau: 'brun', coiffure: 'nattes', pose: 'salue', regard: 'gauche', bulle: 'Shikamoo, mwalimu!' },
        { nom: 'Baraka', age: 'enfant', genre: 'm', tenue: 'uniforme', peau: 'ebene', coiffure: 'ras', pose: 'porte', regard: 'gauche', tient: 'cartable' },
      ],
      objets: [],
      recit: 'Le premier lundi de septembre à Bukavu. Le maître accueille Neema et Baraka dans la cour.',
    },
  },
  {
    titre: 'Une maman marchande des tomates au marché',
    scene: {
      decor: 'marche',
      moment: 'midi',
      paysage: 'immeubles',
      personnages: [
        { nom: 'Maman Nsimba', age: 'adulte', genre: 'f', tenue: 'robe', peau: 'cannelle', coiffure: 'chignon', pose: 'montre', regard: 'droite', tient: null, bulle: 'Ntalo boni, mama?' },
        { nom: 'Mama Ntoto', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'ebene', coiffure: 'foulard', pose: 'parle', regard: 'gauche', tient: 'tomate', bulle: 'Nkoto moko, mama.' },
      ],
      objets: ['tomate', 'oignon', 'piment'],
      recit: 'Midi au marché de la Liberté. Maman Nsimba demande le prix des tomates.',
    },
  },
  {
    titre: 'Au centre de santé',
    scene: {
      decor: 'centre-de-sante',
      moment: 'matin',
      paysage: 'volcan',
      personnages: [
        { nom: 'Mama Furaha', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'brun', coiffure: 'foulard', pose: 'porte', regard: 'droite', tient: 'bebe' },
        { nom: 'Muuguzi Esther', age: 'adulte', genre: 'f', tenue: 'blouse', peau: 'cannelle', coiffure: 'chignon', pose: 'parle', regard: 'gauche', bulle: 'Mtoto anaumwa wapi?' },
        { nom: 'Furaha', age: 'enfant', genre: 'm', tenue: 'tshirt', peau: 'noisette', coiffure: 'courts', pose: 'ecoute', regard: 'gauche', bulle: 'Kichwa kinauma.' },
      ],
      objets: [],
      recit: 'Huit heures à Goma. Mama Furaha amène son fils au centre de santé ; l’infirmière l’interroge.',
    },
  },
  {
    titre: 'Un taxi-bus à l’arrêt, le soir',
    scene: {
      decor: 'arret-bus',
      moment: 'soir',
      paysage: 'immeubles',
      personnages: [
        { nom: 'Maman Bijou', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'brun', coiffure: 'tresses', pose: 'parle', regard: 'droite', tient: 'telephone', bulle: 'Okei Matete?' },
        { nom: 'Receveur', age: 'ado', genre: 'm', tenue: 'tshirt', peau: 'ebene', coiffure: 'casquette', pose: 'montre', regard: 'gauche', bulle: 'Victoire! Victoire!' },
      ],
      objets: ['argent'],
      recit: 'Dix-huit heures sur le boulevard Lumumba. Maman Bijou cherche un taxi-bus pour rentrer à Matete.',
    },
  },
  {
    titre: 'Deux voisins se serrent la main, la nuit',
    scene: {
      decor: 'rue',
      moment: 'nuit',
      paysage: 'terre-rouge',
      personnages: [
        { nom: 'Tshibola', age: 'adulte', genre: 'm', tenue: 'boubou', peau: 'cacao', coiffure: 'ras', pose: 'serre-main', bulle: 'Moyo, tatu!' },
        { nom: 'Tatu Mukendi', age: 'aine', genre: 'm', tenue: 'costume', peau: 'brun', coiffure: 'gris', pose: 'serre-main', bulle: 'Moyo webe!' },
        { nom: 'Ngalula', age: 'enfant', genre: 'f', tenue: 'robe', peau: 'cannelle', coiffure: 'afro', pose: 'rit', regard: 'gauche' },
      ],
      objets: ['lampe'],
      recit: 'Vingt heures à Kananga. Tshibola croise Tatu Mukendi devant la pharmacie.',
    },
  },
];

const exemple = { nom: 'Modele', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'brun', coiffure: 'tresses', pose: 'debout', regard: 'face' };

/** Une bande de personnages dans un SVG (pieds alignes, fond clair). */
function Bande({ items, largeur = 120, hauteur = 280, titre, fond = '#F3E9D2' }) {
  const ls = items.map((it) => (it.p.pose === 'allonge' ? 250 : largeur));
  const xs = ls.map((l, i) => ls.slice(0, i).reduce((s, v) => s + v, 0) + l / 2);
  const w = ls.reduce((s, v) => s + v, 0);
  return (
    <figure className="overflow-x-auto rounded-2xl bg-paper p-3 ring-1 ring-nuit-900/10">
      <svg viewBox={`0 0 ${w} ${hauteur + 34}`} className="h-auto min-w-[640px]" style={{ width: `${Math.max(100, (w / 1200) * 100)}%` }} role="img" aria-label={titre}>
        <rect width={w} height={hauteur} rx="12" fill={fond} />
        {items.map((it, i) => (
          <g key={i}>
            <ellipse cx={xs[i]} cy={hauteur - 22} rx="26" ry="6" fill="#1a0c06" opacity="0.15" />
            <Personnage p={it.p} x={xs[i]} y={hauteur - 24} id={`${titre.replace(/\W/g, '')}${i}`} />
            <text x={xs[i]} y={hauteur + 24} textAnchor="middle" fontSize="15" fontWeight="600" fill="#0C2A3A">
              {it.cle}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 text-sm font-semibold text-ardoise">{titre}</figcaption>
    </figure>
  );
}

function PanneauPaysage({ cle, moment = 'midi' }) {
  const m = MOMENTS[moment];
  const ids = `pay${cle.replace(/\W/g, '')}${moment}`;
  return (
    <figure>
      <svg viewBox="0 0 800 330" className="w-full rounded-xl" role="img" aria-label={`Paysage ${cle}`}>
        <defs>
          <DefsCiel ids={ids} m={m} />
        </defs>
        <Ciel ids={ids} m={m} h={330} />
        <Paysage cle={cle} m={m} y={270} />
        <rect y="300" width="800" height="30" fill="#DDBF8E" />
      </svg>
      <figcaption className="mt-1 text-sm font-semibold text-nuit-800">{cle}</figcaption>
    </figure>
  );
}

const Titre = ({ id, children, sous }) => (
  <header className="mb-4 mt-14" id={id}>
    <h2 className="font-display text-2xl font-bold text-nuit-900">{children}</h2>
    {sous ? <p className="mt-1 text-ardoise">{sous}</p> : null}
  </header>
);

export default function AtelierScenes() {
  const total = CLES_IMAGIER.length;
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-brique-500">Atelier · page de contrôle</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-nuit-900 sm:text-4xl">La boîte à dessins de Toloba</h1>
      <p className="mt-3 max-w-3xl text-lg text-ardoise">
        Tout ce que le contrat des scènes permet de demander : {CLES_DECORS.length} décors, {MOMENTS_CLES.length} moments, {PAYSAGES.length} paysages, {POSES.length} poses, {TENUES.length} tenues, {CLES_COIFFURES.length} coiffures, {PEAUX.length} peaux et les {total} objets de l’imagier.
      </p>
      <nav className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
        {[['exemples', 'Scènes complètes'], ['decors', 'Décors'], ['paysages', 'Paysages'], ['personnages', 'Personnages'], ['bulles', 'Bulles'], ['imagier', 'Imagier']].map(([id, nom]) => (
          <a key={id} href={`#${id}`} className="rounded-full bg-paper px-3 py-1.5 text-nuit-800 ring-1 ring-nuit-900/10 hover:bg-white">
            {nom}
          </a>
        ))}
      </nav>

      <Titre id="exemples" sous="Des scènes telles qu’une leçon les décrit (champ « scene » de cours.json).">Scènes complètes</Titre>
      <div className="grid gap-6 lg:grid-cols-2">
        {EXEMPLES.map(({ titre, scene }) => (
          <figure key={titre} className="rounded-2xl bg-paper p-3 ring-1 ring-nuit-900/10">
            <Scene scene={scene} className="h-auto w-full rounded-xl" />
            <figcaption className="mt-2">
              <span className="block font-display font-bold text-nuit-900">{titre}</span>
              <span className="block text-sm text-ardoise">{scene.recit}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <Titre id="decors" sous="Chaque décor aux quatre moments : matin doré, midi clair, soir orangé, nuit bleue avec ses lampes.">Décors</Titre>
      <div className="space-y-8">
        {CLES_DECORS.map((d) => (
          <section key={d}>
            <h3 className="mb-2 font-display text-lg font-bold text-nuit-800">{d}</h3>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {MOMENTS_CLES.map((mo) => (
                <figure key={mo}>
                  <Scene scene={{ decor: d, moment: mo, paysage: d === 'champ' ? 'savane' : d === 'fleuve' ? 'collines-lac' : 'fleuve', personnages: [] }} titre={`${d}, ${mo}`} className="h-auto w-full rounded-lg" />
                  <figcaption className="text-xs font-semibold text-ardoise">{mo}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Titre id="paysages" sous="Ce qu’on voit au loin, derrière le décor (et par la fenêtre des intérieurs).">Paysages</Titre>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PAYSAGES.map((p) => (
          <PanneauPaysage key={p} cle={p} />
        ))}
        <PanneauPaysage cle="volcan" moment="nuit" />
        <PanneauPaysage cle="fleuve" moment="soir" />
      </div>

      <Titre id="personnages" sous="Le même modèle dans chaque pose, puis les tenues, les âges, les coiffures et les peaux.">Personnages</Titre>
      <div className="space-y-4">
        <Bande titre="Poses (femme)" items={POSES.map((pose) => ({ cle: pose, p: { ...exemple, nom: `F ${pose}`, pose, regard: 'droite', tient: pose === 'porte' ? 'bassine' : pose === 'mange' ? 'assiette' : pose === 'debout' ? 'telephone' : null } }))} largeur={130} />
        <Bande titre="Poses (homme)" items={POSES.map((pose) => ({ cle: pose, p: { ...exemple, nom: `M ${pose}`, genre: 'm', tenue: 'chemise', peau: 'ebene', coiffure: 'courts', pose, regard: 'gauche', tient: pose === 'porte' ? 'cartable' : pose === 'salue' ? 'livre' : null } }))} largeur={130} />
        <Bande titre="Tenues (femmes)" items={TENUES.map((tenue, i) => ({ cle: tenue, p: { ...exemple, nom: `TF ${tenue}`, tenue, peau: PEAUX[i % 6], coiffure: ['foulard', 'tresses', 'chignon', 'afro', 'nattes', 'chignon', 'courts', 'tresses', 'foulard'][i] } }))} />
        <Bande titre="Tenues (hommes)" items={TENUES.map((tenue, i) => ({ cle: tenue, p: { ...exemple, nom: `TM ${tenue}`, genre: 'm', tenue, peau: PEAUX[(i + 3) % 6], coiffure: ['courts', 'ras', 'courts', 'casquette', 'ras', 'courts', 'courts', 'afro', 'ras'][i] } }))} />
        <Bande titre="Âges" items={AGES.flatMap((age, i) => ['f', 'm'].map((genre) => ({ cle: `${age} ${genre}`, p: { ...exemple, nom: `A ${age}${genre}`, age, genre, tenue: age === 'enfant' ? 'uniforme' : genre === 'f' ? 'pagne' : 'chemise', peau: PEAUX[(i * 2 + (genre === 'm' ? 1 : 0)) % 6], coiffure: age === 'aine' ? (genre === 'f' ? 'foulard' : 'gris') : genre === 'f' ? 'nattes' : 'courts' } })))} />
        <Bande titre="Coiffures" items={CLES_COIFFURES.map((coiffure, i) => ({ cle: coiffure, p: { ...exemple, nom: `C ${coiffure}`, genre: ['casquette', 'ras', 'courts'].includes(coiffure) ? 'm' : 'f', age: coiffure === 'gris' ? 'aine' : 'ado', tenue: 'tshirt', peau: PEAUX[i % 6], coiffure } }))} />
        <Bande titre="Peaux" items={PEAUX.map((peau, i) => ({ cle: peau, p: { ...exemple, nom: `P ${peau}`, genre: i % 2 ? 'm' : 'f', tenue: i % 2 ? 'chemise' : 'robe', peau, coiffure: i % 2 ? 'courts' : 'chignon', pose: 'salue', regard: 'face' } }))} />
        <Bande titre="Regards : gauche, face, droite" items={['gauche', 'face', 'droite'].map((regard) => ({ cle: regard, p: { ...exemple, nom: 'R', regard, coiffure: 'casquette', genre: 'm', tenue: 'sport' } }))} />
      </div>

      <Titre id="bulles" sous="Texte de 20 unités au moins, retour à la ligne, pointe vers celui qui parle ; jamais deux bulles l’une sur l’autre.">Bulles</Titre>
      <div className="grid gap-6 lg:grid-cols-2">
        <Scene
          className="h-auto w-full rounded-xl"
          scene={{
            decor: 'malewa',
            moment: 'midi',
            paysage: 'fleuve',
            personnages: [
              { nom: 'Ya Fifi', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'cacao', coiffure: 'foulard', pose: 'parle', regard: 'droite', bulle: 'Bolingi nini lelo?' },
              { nom: 'Didi', age: 'ado', genre: 'm', tenue: 'tshirt', peau: 'brun', coiffure: 'afro', pose: 'assis', regard: 'gauche', bulle: 'Fufu na pondu, mama!' },
              { nom: 'Junior', age: 'enfant', genre: 'm', tenue: 'sport', peau: 'noisette', coiffure: 'ras', pose: 'mange', regard: 'gauche', bulle: 'Ezali elengi mingi!' },
              { nom: 'Papa Lukusa', age: 'aine', genre: 'm', tenue: 'boubou', peau: 'ebene', coiffure: 'gris', pose: 'rit', regard: 'gauche', bulle: 'Ha! Ha! Ha!' },
            ],
            objets: [],
          }}
        />
        <Scene
          className="h-auto w-full rounded-xl"
          scene={{
            decor: 'salle-de-classe',
            moment: 'matin',
            paysage: 'savane',
            personnages: [
              { nom: 'Mwalimu Amani', age: 'adulte', genre: 'm', tenue: 'chemise', peau: 'cacao', coiffure: 'courts', pose: 'montre', regard: 'gauche', bulle: 'Andikeni majina yenu.' },
              { nom: 'Zawadi', age: 'enfant', genre: 'f', tenue: 'uniforme', peau: 'brun', coiffure: 'tresses', pose: 'ecrit', regard: 'face', bulle: 'Ndiyo, mwalimu!' },
            ],
            objets: ['craie'],
          }}
        />
      </div>

      <Titre id="limites" sous="Ce qui ne doit jamais planter : clés inconnues, champs manquants, quatre personnages serrés, un personnage allongé qui parle.">Cas limites</Titre>
      <div className="grid gap-6 lg:grid-cols-2">
        <Scene
          className="h-auto w-full rounded-xl"
          scene={{
            decor: 'chambre',
            moment: 'nuit',
            paysage: 'collines-lac',
            personnages: [
              { nom: 'Bébé Amani', age: 'enfant', genre: 'm', tenue: 'tshirt', peau: 'miel', coiffure: 'ras', pose: 'allonge', bulle: 'Mama, nalali te.' },
              { nom: 'Tantine', age: 'adulte', genre: 'f', tenue: 'pagne', peau: 'ebene', coiffure: 'foulard', pose: 'serre-main', bulle: 'Lala!' },
              { nom: 'Tonton', age: 'adulte', genre: 'm', tenue: 'boubou', peau: 'cannelle', coiffure: 'afro', pose: 'serre-main', bulle: 'Kende malamu.' },
              { nom: 'Kiki', age: 'enfant', genre: 'f', tenue: 'robe', peau: 'noisette', coiffure: 'chignon', pose: 'court', regard: 'gauche', tient: 'ballon' },
            ],
            objets: ['moustiquaire', 'lampe', 'livre', 'chat'],
          }}
        />
        <Scene
          className="h-auto w-full rounded-xl"
          titre="Clés inconnues"
          scene={{
            decor: 'aeroport',
            moment: 'aube',
            paysage: 'banquise',
            personnages: [{ nom: 'X', age: 'bebe', genre: 'x', tenue: 'scaphandre', peau: 'vert', coiffure: 'crete', pose: 'vole', regard: 'haut', tient: 'licorne', bulle: 'Une bulle bien trop longue pour tenir sur une seule ligne' }, null, { pose: 'porte' }],
            objets: ['soucoupe', 'taxi-bus'],
          }}
        />
      </div>

      <Titre id="imagier" sous={`Les ${total} objets du contrat, tels que les voit l’exercice « choisis l’image » (cartes de 110 px).`}>Imagier</Titre>
      <div className="space-y-8">
        {FAMILLES.map((f) => (
          <section key={f.cle}>
            <h3 className="mb-2 font-display text-lg font-bold text-nuit-800">
              {f.nom} <span className="text-sm font-semibold text-ardoise">({Object.keys(f.objets).length})</span>
            </h3>
            <ul className="flex flex-wrap gap-2">
              {Object.keys(f.objets).map((cle) => (
                <li key={cle} className="w-[110px] rounded-2xl bg-paper p-1 text-center ring-1 ring-nuit-900/10">
                  <Dessin cle={cle} className="h-[100px] w-[100px]" />
                  <code className="block pb-1 text-xs font-semibold text-nuit-700">{cle}</code>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h3 className="mb-2 font-display text-lg font-bold text-nuit-800">Clé inconnue</h3>
          <div className="w-[110px] rounded-2xl bg-paper p-1 text-center ring-1 ring-nuit-900/10">
            <Dessin cle="licorne" className="h-[100px] w-[100px]" />
            <code className="block pb-1 text-xs font-semibold text-nuit-700">licorne</code>
          </div>
        </section>
      </div>
    </main>
  );
}
