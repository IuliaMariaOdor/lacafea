import { useEffect } from 'react';
import { SITE } from '../config/site.js';

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

// Actualizează titlul paginii și descrierea când cititorul navighează în site.
// (Pentru Google/Facebook, aceleași informații sunt scrise în HTML la build de scripts/prerender.js.)
export function useSeo({ title, description, image }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} – ${SITE.tagline}`;
    const desc = description || SITE.description;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title || SITE.name);
    setMeta('property', 'og:description', desc);
    const img = image || '/og-image.png';
    setMeta('property', 'og:image', /^https?:\/\//.test(img) ? img : SITE.url + img);
  }, [title, description, image]);
}
