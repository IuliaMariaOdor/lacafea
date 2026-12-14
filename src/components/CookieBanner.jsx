import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../config/site.js';
import { analyticsEnabled, getConsent, setConsent } from '../lib/analytics.js';

// Banner de acord pentru cookie-uri. Poate fi redeschis din footer ("Setări cookie-uri").
export default function CookieBanner() {
  // Reclamele contează abia când există blocuri de anunțuri, nu doar ID-ul de editor (pus la verificarea contului).
  const adsActive = Boolean(SITE.adsense.client) && Object.values(SITE.adsense.slots).some(Boolean);
  const needed = SITE.ownCookieBanner && (analyticsEnabled || adsActive);
  const [open, setOpen] = useState(() => needed && !getConsent());

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener('open-cookie-banner', reopen);
    return () => window.removeEventListener('open-cookie-banner', reopen);
  }, []);

  if (!needed || !open) return null;

  const choose = (granted) => {
    setConsent(granted);
    setOpen(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-label="Acord cookie-uri">
      <p>
        {adsActive
          ? (analyticsEnabled
            ? 'Folosim cookie-uri pentru statistici și pentru afișarea reclamelor, ca să putem oferi conținut gratuit.'
            : 'Folosim cookie-uri pentru afișarea reclamelor, ca să putem oferi conținut gratuit.')
          : 'Folosim cookie-uri pentru statistici, ca să aflăm ce articole vă plac. Se activează doar dacă apăsați „Accept”.'}
        {' '}Detalii în <Link to="/confidentialitate">Politica de confidențialitate</Link>.
      </p>
      <div className="cookie-actions">
        <button className="cookie-deny" onClick={() => choose(false)}>Refuz</button>
        <button className="cookie-accept" onClick={() => choose(true)}>Accept</button>
      </div>
    </div>
  );
}
