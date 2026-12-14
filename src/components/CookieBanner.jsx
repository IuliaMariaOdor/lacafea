import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../config/site.js';
import { analyticsEnabled, detectGoogleConsent, getConsent, openGoogleConsent, setConsent } from '../lib/analytics.js';

// Banner de acord pentru cookie-uri. Poate fi redeschis din footer ("Setări cookie-uri").
// Dacă pe site e publicat mesajul de consimțământ al Google (din AdSense), acela îl înlocuiește
// pe al nostru: așteptăm câteva secunde să vedem dacă apare și abia apoi, doar dacă lipsește,
// afișăm bannerul propriu (care se ocupă doar de Google Analytics).
export default function CookieBanner() {
  const needed = SITE.ownCookieBanner && analyticsEnabled;
  const [googleCmp, setGoogleCmp] = useState(null); // null = încă verificăm
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!needed) return;
    let cancelled = false;
    detectGoogleConsent().then((found) => {
      if (cancelled) return;
      setGoogleCmp(found);
      if (!found && !getConsent()) setOpen(true);
    });
    return () => { cancelled = true; };
  }, [needed]);

  useEffect(() => {
    const reopen = () => {
      if (googleCmp) openGoogleConsent();
      else setOpen(true);
    };
    window.addEventListener('open-cookie-banner', reopen);
    return () => window.removeEventListener('open-cookie-banner', reopen);
  }, [googleCmp]);

  if (!needed || googleCmp !== false || !open) return null;

  const choose = (granted) => {
    setConsent(granted);
    setOpen(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-label="Acord cookie-uri">
      <p>
        Folosim cookie-uri pentru statistici, ca să aflăm ce articole vă plac. Se activează doar dacă apăsați „Accept”.
        {' '}Detalii în <Link to="/confidentialitate">Politica de confidențialitate</Link>.
      </p>
      <div className="cookie-actions">
        <button className="cookie-deny" onClick={() => choose(false)}>Refuz</button>
        <button className="cookie-accept" onClick={() => choose(true)}>Accept</button>
      </div>
    </div>
  );
}
