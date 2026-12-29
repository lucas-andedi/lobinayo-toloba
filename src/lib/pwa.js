// TOLOBA. Le service worker (public/sw.js) et les rappels par notification.
import { api } from './api';

export async function enregistrerSW() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null;
  try {
    return await navigator.serviceWorker.register('/sw.js', { scope: '/' });
  } catch {
    return null;
  }
}

export const rappelsPossibles = () => typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

const versOctets = (b64) => {
  const s = atob((b64 + '='.repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
};

export async function abonnementActuel() {
  if (!rappelsPossibles()) return null;
  const reg = await navigator.serviceWorker.getRegistration('/');
  return reg ? reg.pushManager.getSubscription() : null;
}

/** Active (ou met a jour) le rappel quotidien a l'heure locale `heure`. */
export async function activerRappel({ langue, heure, token }) {
  if (!rappelsPossibles()) throw new Error('Ce navigateur ne sait pas afficher de rappels.');
  if ((await Notification.requestPermission()) !== 'granted') throw new Error('Les notifications sont refusées pour ce site. Autorise-les dans les réglages du navigateur.');
  const reg = (await navigator.serviceWorker.getRegistration('/')) || (await enregistrerSW());
  await navigator.serviceWorker.ready;
  let ab = await reg.pushManager.getSubscription();
  if (!ab) {
    const { data } = await api('/langues/rappels/cle');
    ab = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: versOctets(data.cle) });
  }
  await api('/langues/rappels', { method: 'POST', token, body: { endpoint: ab.endpoint, langue, heure, decalage: -new Date().getTimezoneOffset() } });
  localStorage.setItem('toloba:rappel', JSON.stringify({ langue, heure }));
  return ab;
}

export async function couperRappel() {
  const ab = await abonnementActuel();
  if (ab) {
    await api('/langues/rappels', { method: 'DELETE', body: { endpoint: ab.endpoint } }).catch(() => {});
    await ab.unsubscribe().catch(() => {});
  }
  localStorage.removeItem('toloba:rappel');
}

export function rappelEnregistre() {
  try { return JSON.parse(localStorage.getItem('toloba:rappel')); } catch { return null; }
}
