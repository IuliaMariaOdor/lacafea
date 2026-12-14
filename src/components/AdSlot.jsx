import { useEffect, useRef } from 'react';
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
 * slot: top | inArticle | sidebar | feed  (vezi src/config/site.js)
 */
export default function AdSlot({ slot, variant = 'default' }) {
  const { pathname } = useLocation();
  const client = SITE.adsense.client;
  const slotId = SITE.adsense.slots[slot];
  const active = Boolean(client && slotId);
  const ref = useRef(null);

  useEffect(() => {
    if (!active) return;
    loadAdsenseScript(client);
    // Locurile ascunse (de ex. coloana din dreapta pe telefon) au lățimea 0: nu cerem reclamă pentru ele.
    if (!ref.current || ref.current.offsetWidth === 0) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* anunțul nu s-a putut încărca – nu blocăm pagina */
    }
  }, [active, client, pathname]);

  if (!active) {
    return import.meta.env.DEV ? (
      <div className={`ad ad-${variant} ad-placeholder`}>Spațiu publicitar · {slot}</div>
    ) : null;
  }

  return (
    <div className={`ad ad-${variant}`}>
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
