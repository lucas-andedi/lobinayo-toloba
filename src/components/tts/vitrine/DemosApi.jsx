'use client';

// Deux illustrations de l'accueil a la place du code : on montre ce que voit le client
// (une conversation avec une boutique, un texte qui devient un message vocal), et on peut
// l'ecouter. Le code d'exemple, avec la cle, reste dans le studio.
// Aucun son ne part sans un geste : seul le bouton lance la voix.

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, CheckCheck, FileAudio } from 'lucide-react';
import { BoutonLecture, Onde } from './Lecteur';

const SON_CHATBOT = '/tts/demos/chatbot-lingala.mp3';
const SON_API = '/tts/demos/api-kiswahili.mp3';

/** Apparition en sequence quand le bloc entre a l'ecran (une seule fois). */
function useEtapes(n, pas = 900) {
  const ref = useRef(null);
  const [etape, setEtape] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setEtape(n);
      return undefined;
    }
    let minuteurs = [];
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      minuteurs = Array.from({ length: n }, (_, i) => setTimeout(() => setEtape(i + 1), 300 + i * pas));
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => { obs.disconnect(); minuteurs.forEach(clearTimeout); };
  }, [n, pas]);
  return [ref, etape];
}

const apparait = (visible) =>
  `transition duration-500 motion-reduce:transition-none ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`;

/** La boutique de Mama Ida repond a une cliente, en lingala, par ecrit et a voix haute. */
export function DemoChatbot() {
  const [ref, etape] = useEtapes(3, 1100);
  return (
    <div ref={ref} className="mx-auto w-full max-w-sm">
      <div className="overflow-hidden rounded-[2.25rem] bg-nuit-900 p-2 shadow-2xl shadow-nuit-900/30">
        <div className="overflow-hidden rounded-[1.8rem] bg-creme">
          <div className="flex items-center gap-3 bg-teal-800 px-4 py-3 text-creme">
            <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-or-300 font-display text-lg text-nuit-900">I</span>
            <div className="min-w-0">
              <p className="truncate font-bold leading-tight">Boutique Mama Ida</p>
              <p className="text-xs text-creme/75">Gombe · répond avec Toloba</p>
            </div>
          </div>
          <div className="grid min-h-[22rem] content-start gap-3 bg-sable/50 p-4" aria-live="polite">
            <div className={`ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-or-100 px-4 py-3 text-nuit-900 ${apparait(etape >= 1)}`}>
              <p className="font-semibold">Nalingi koyeba ntango nini boutique efungwamaka?</p>
              <p className="mt-1 text-xs text-nuit-700">Je voudrais savoir à quelle heure la boutique ouvre.</p>
              <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-nuit-600">9:41 <CheckCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden /></p>
            </div>
            {etape === 2 ? (
              <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-creme px-3 py-3" aria-label="La boutique écrit">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-nuit-900/40 motion-reduce:animate-none" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </div>
            ) : null}
            <div className={`max-w-[90%] rounded-2xl rounded-bl-md bg-creme px-4 py-3 text-nuit-900 ${apparait(etape >= 3)}`}>
              <p className="font-semibold">Mbote, mama! Tofungolaka na ntongo na ngonga ya mwambe, tokangaka na mpokwa na ngonga ya motoba. Eyenga, magazini ekangami.</p>
              <p className="mt-1 text-xs text-nuit-700">Bonjour, madame ! Nous ouvrons à huit heures du matin et fermons à six heures du soir. Le dimanche, la boutique est fermée.</p>
              <div className="mt-3 flex items-center gap-3 rounded-full bg-sable/70 py-1.5 pl-1.5 pr-4">
                <BoutonLecture src={SON_CHATBOT} libelle="la réponse de la boutique, en lingala" taille="sm" />
                <Onde src={SON_CHATBOT} />
                <span className="ml-auto text-xs font-semibold text-nuit-700">lingala</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-ardoise">Illustration : la cliente écrit, l’assistant de la boutique répond avec Toloba. Écoutez la réponse.</p>
    </div>
  );
}

/** Un texte entre, un message vocal sort. */
export function DemoApi() {
  const [ref, etape] = useEtapes(3, 800);
  return (
    <div ref={ref} className="grid gap-3">
      <div className={`rounded-[1.5rem] bg-paper p-5 ${apparait(etape >= 1)}`}>
        <p className="text-xs font-bold uppercase tracking-wider text-brique-600">Votre texte</p>
        <p className="mt-2 font-display text-2xl leading-snug text-nuit-900">Mulale cini ya candarua kila usiku.</p>
        <p className="mt-1 text-sm text-nuit-700">Dormez sous la moustiquaire chaque nuit.</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          {['Kiswahili', 'Présentatrice', 'Tendre'].map((t) => (
            <span key={t} className="rounded-full bg-creme px-3 py-1 text-nuit-800 ring-1 ring-nuit-900/10">{t}</span>
          ))}
        </div>
      </div>
      <div className={`flex items-center justify-center gap-2 text-sm font-bold text-teal-800 ${apparait(etape >= 2)}`}>
        <ArrowDown className="h-4 w-4" aria-hidden /> Toloba TTS
      </div>
      <div className={`flex items-center gap-4 rounded-[1.5rem] bg-nuit-900 p-5 text-creme ${apparait(etape >= 3)}`}>
        <BoutonLecture src={SON_API} libelle="le message vocal produit par l’API, en kiswahili" clair />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-bold"><FileAudio className="h-4 w-4 text-or-300" aria-hidden /> message.mp3</p>
          <div className="mt-1"><Onde src={SON_API} clair /></div>
        </div>
      </div>
    </div>
  );
}
