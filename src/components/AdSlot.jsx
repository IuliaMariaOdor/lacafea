import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../config/site.js';

function loadAdsenseScript(client) {
  if (document.querySelector('script[data-adsense]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  s.crossOrigin = 'anonymous';
  s.dataset.adsense = '1';
  document.head.appendChild(s);
}

/**
 * Spațiu pentru o reclamă. Are înălțime rezervată, ca pagina să nu "sară"
 * când se încarcă anunțul (contează pentru Google și pentru cititori).
 * Dacă Google nu trimite nicio reclamă (cont neaprobat sau spațiu neumplut), spațiul se strânge
 * după câteva secunde, ca să nu rămână un gol mare; dacă reclama vine mai târziu, reapare.
 * slot: top | inArticle | sidebar | feed  (vezi src/config/site.js)
 */
export default function AdSlot({ slot, variant = 'default' }) {
  const { pathname } = useLocation();
  const client = SITE.adsense.client;
  const slotId = SITE.adsense.slots[slot];
  const active = Boolean(client && slotId);
  const ref = useRef(null);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    if (!active) return;
    loadAdsenseScript(client);
    // Locurile ascunse (de ex. coloana din dreapta pe telefon) au lățimea 0: nu cerem reclamă pentru ele.
    if (!ref.current || ref.current.offsetWidth === 0) return;
    const ins = ref.current;
    try {
      // (în modul dev, React rulează efectul de două ori: nu cerem a doua reclamă pentru același loc)
      if (!ins.dataset.cerut) {
        ins.dataset.cerut = '1';
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {
      /* anunțul nu s-a putut încărca – nu blocăm pagina */
    }

    // A venit reclama? Google pune un iframe în <ins> și, dacă n-are ce afișa, data-ad-status="unfilled".
    const filled = () => ins.dataset.adStatus !== 'unfilled' && Boolean(ins.querySelector('iframe'));
    let timedOut = false;
    const update = () => {
      if (filled()) setEmpty(false);
      else if (timedOut || ins.dataset.adStatus === 'unfilled') setEmpty(true);
    };
    setEmpty(false);
    const observer = new MutationObserver(update);
    observer.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'], childList: true, subtree: true });
    const timer = setTimeout(() => { timedOut = true; update(); }, 5000);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, [active, client, pathname]);

  if (!active) {
    return import.meta.env.DEV ? (
      <div className={`ad ad-${variant} ad-placeholder`}>Spațiu publicitar · {slot}</div>
    ) : null;
  }

  return (
    <div className={`ad ad-${variant}${empty ? ' ad-empty' : ''}`} aria-hidden={empty || undefined}>
      <span className="ad-label">Publicitate</span>
      <ins
        ref={ref}
        key={pathname}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format={slot === 'inArticle' ? 'fluid' : 'auto'}
        data-ad-layout={slot === 'inArticle' ? 'in-article' : undefined}
        data-full-width-responsive="true"
      />
    </div>
  );
}
