import { SITE } from '../config/site.js';

// Google Analytics 4, doar cu acordul vizitatorului (GDPR + Legea 506/2004).
// Până când vizitatorul apasă „Accept”, scriptul Google NU se încarcă deloc:
// nu se trimite nimic la Google și nu se salvează niciun cookie.
// Dacă vizitatorul își retrage acordul, măsurarea se oprește și cookie-urile _ga se șterg.

const CONSENT_KEY = 'cookie-consent'; // 'granted' | 'denied'
const id = SITE.analytics.measurementId;
export const analyticsEnabled = Boolean(id) && (!import.meta.env.DEV || SITE.analytics.trackInDev);

let loaded = false;

export function getConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

const hasConsent = () => getConsent() === 'granted';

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

function loadAnalytics() {
  if (loaded) return;
  loaded = true;
  window[`ga-disable-${id}`] = false;
  window.gtag = gtag;
  gtag('consent', 'default', consentState('granted'));
  gtag('js', new Date());
  // page_view se trimite manual la fiecare schimbare de pagină (site-ul nu reîncarcă pagina)
  gtag('config', id, { send_page_view: false });

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
}

// Șterge cookie-urile Google Analytics (_ga, _ga_XXXX) de pe domeniul site-ului.
function deleteAnalyticsCookies() {
  const parts = window.location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join('.')}`);
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_')) {
      domains.forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
      });
    }
  });
}

export function setConsent(granted) {
  try { localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied'); } catch { /* mod privat */ }
  if (!analyticsEnabled) return;

  if (granted) {
    if (loaded) {
      // Acord dat din nou, după o retragere în aceeași vizită
      window[`ga-disable-${id}`] = false;
      gtag('consent', 'update', consentState('granted'));
    }
    loadAnalytics();
    trackPageView(window.location.pathname);
  } else if (loaded) {
    // Acord retras: oprim complet trimiterea datelor și ștergem cookie-urile
    gtag('consent', 'update', consentState('denied'));
    window[`ga-disable-${id}`] = true;
    deleteAnalyticsCookies();
  } else {
    deleteAnalyticsCookies();
  }
}

// ---- Mesajul de consimțământ al Google (AdSense → Confidențialitate și mesaje) ----
// Când e publicat, Google afișează propriul banner (certificat IAB TCF) și pune pe pagină
// funcția window.__tcfapi. Atunci nu mai arătăm bannerul nostru: preluăm alegerea făcută
// în mesajul Google și pornim sau oprim Google Analytics în funcție de ea.
const GOOGLE_VENDOR_ID = 755; // „Google Advertising Products” în lista IAB

let googleCmpPromise = null;

export function detectGoogleConsent(timeoutMs = 4000) {
  if (googleCmpPromise) return googleCmpPromise;
  // Rezultat: true = de consimțământ se ocupă mesajul Google; false = afișăm bannerul nostru.
  // Sistemul Google poate fi încărcat fără să arate mesajul (de ex. înainte de aprobarea
  // contului AdSense). Îl folosim doar dacă mesajul e vizibil sau dacă vizitatorul a răspuns deja la el.
  googleCmpPromise = new Promise((resolve) => {
    const start = Date.now();
    let done = false;
    const finish = (v) => { if (!done) { done = true; resolve(v); } };

    const onTcData = (tcData, success) => {
      if (!success || !tcData) return;
      const decided = tcData.gdprApplies === false
        || (Boolean(tcData.tcString) && (tcData.eventStatus === 'tcloaded' || tcData.eventStatus === 'useractioncomplete'));
      if (!decided) return;
      const granted = tcData.gdprApplies === false
        || Boolean(tcData.purpose?.consents?.[1] && tcData.vendor?.consents?.[GOOGLE_VENDOR_ID]);
      if (granted !== hasConsent()) setConsent(granted);
      finish(true);
    };

    const waitForCmp = () => {
      window.__tcfapi('ping', 2, (p) => {
        if (done) return;
        if (p && p.displayStatus === 'visible') return finish(true);
        if (Date.now() - start > timeoutMs) return finish(false);
        setTimeout(waitForCmp, 250);
      });
    };

    const check = () => {
      if (typeof window.__tcfapi === 'function') {
        window.__tcfapi('addEventListener', 2, onTcData);
        waitForCmp();
      } else if (Date.now() - start > timeoutMs) {
        finish(false);
      } else {
        setTimeout(check, 250);
      }
    };
    check();
  });
  return googleCmpPromise;
}

// Redeschide mesajul Google, ca vizitatorul să își schimbe alegerea.
export function openGoogleConsent() {
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  window.googlefc.callbackQueue.push(() => window.googlefc.showRevocationMessage());
}

export function initAnalytics() {
  if (analyticsEnabled && hasConsent()) loadAnalytics();
}

export function trackPageView(path) {
  if (!analyticsEnabled || !loaded || !hasConsent()) return;
  gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name, params = {}) {
  if (!analyticsEnabled || !loaded || !hasConsent()) return;
  gtag('event', name, params);
}
