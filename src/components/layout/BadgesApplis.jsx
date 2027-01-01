import { APPLIS } from '@/lib/applis';

// Badges officiels (Apple, Google), non retouchés comme le demandent leurs chartes.
const BADGES = [
  { cle: 'appStore', src: '/badges/appstore-fr.svg', alt: 'Télécharger dans l’App Store', largeur: 126, hauteur: 40 },
  { cle: 'googlePlay', src: '/badges/googleplay-fr.png', alt: 'Disponible sur Google Play', largeur: 135, hauteur: 40 },
];

export function BadgesApplis({ titre = 'L’application Toloba', clair = false, className = '' }) {
  const bientot = BADGES.some((b) => !APPLIS[b.cle]);
  return (
    <div className={className}>
      {titre ? <p className={`text-sm font-semibold ${clair ? 'text-creme/80' : 'text-nuit-700'}`}>{titre}{bientot ? <span className={clair ? 'text-creme/55' : 'text-ardoise'}> · bientôt</span> : null}</p> : null}
      <div className="mt-2 flex flex-wrap items-center gap-3">
        {BADGES.map((b) => {
          const img = <img src={b.src} alt={b.alt} width={b.largeur} height={b.hauteur} className="h-10 w-auto" loading="lazy" />;
          return APPLIS[b.cle] ? (
            <a key={b.cle} href={APPLIS[b.cle]} target="_blank" rel="noopener noreferrer" className="transition hover:-translate-y-0.5 motion-reduce:transition-none">{img}</a>
          ) : (
            <span key={b.cle} title="Bientôt disponible" className="opacity-90">{img}</span>
          );
        })}
      </div>
    </div>
  );
}

export default BadgesApplis;
