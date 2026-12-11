import { SITE } from '../config/site.js';

// Google Analytics 4 cu "Consent Mode": până când vizitatorul acceptă cookie-urile,
// Google primește doar semnale anonime, fără cookie-uri (conform GDPR).

const CONSENT_KEY = 'cookie-consent'; // 'granted' | 'denied'
const id = SITE.analytics.measurementId;
export const analyticsEnabled = Boolean(id) && (!import.meta.env.DEV || SITE.analytics.trackInDev);

export function getConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

function gtag() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
}

const consentState = (v) => ({
  analytics_storage: v,
  ad_storage: v,
  ad_user_data: v,
  ad_personalization: v,
});

export function setConsent(granted) {
  const v = granted ? 'granted' : 'denied';
  try { localStorage.setItem(CONSENT_KEY, v); } catch { /* mod privat */ }
  gtag('consent', 'update', consentState(v));
}

export function initAnalytics() {
  if (!analyticsEnabled) return;
  window.gtag = gtag;
  gtag('consent', 'default', { ...consentState('denied'), wait_for_update: 500 });
  if (getConsent() === 'granted') gtag('consent', 'update', consentState('granted'));
  gtag('js', new Date());
  // page_view se trimite manual la fiecare schimbare de pagină (site-ul nu reîncarcă pagina)
  gtag('config', id, { send_page_view: false });

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
}

export function trackPageView(path) {
  if (!analyticsEnabled) return;
  gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name, params = {}) {
  if (!analyticsEnabled) return;
  gtag('event', name, params);
}
