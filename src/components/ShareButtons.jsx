import { useState } from 'react';
import { trackEvent } from '../lib/analytics.js';

export default function ShareButtons({ title }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const u = encodeURIComponent(url);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      trackEvent('share', { method: 'copy_link', item_id: location.pathname });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard indisponibil */ }
  };

  return (
    <div className="share">
      <span>Distribuie:</span>
      <a className="share-fb" href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('share', { method: 'facebook', item_id: location.pathname })}>
        Facebook
      </a>
      <a className="share-wa" href={`https://wa.me/?text=${encodeURIComponent(title + ' ')}${u}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('share', { method: 'whatsapp', item_id: location.pathname })}>
        WhatsApp
      </a>
      <button className="share-copy" onClick={copy}>{copied ? 'Copiat!' : 'Copiază link'}</button>
    </div>
  );
}
