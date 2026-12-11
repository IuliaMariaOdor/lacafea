import { SITE } from '../config/site.js';
import { useSeo } from '../lib/useSeo.js';

// Paginile "Despre", "Contact" și "Confidențialitate" sunt cerute de Google AdSense la aprobare.
// Textele de mai jos sunt un punct de pornire – adaptează-le la situația ta reală.
const PAGES = {
  despre: {
    title: 'Despre noi',
    body: [
      `${SITE.name} este o revistă online cu articole utile și ușor de citit despre fashion, casă și grădină, horoscop, tehnologie, rețete și actualitate.`,
      'Ne dorim să oferim informații verificate, sfaturi practice și idei care să îți facă ziua mai ușoară. Fiecare articol este scris cu grijă pentru cititorii noștri.',
    ],
  },
  contact: {
    title: 'Contact',
    body: [
      `Pentru sugestii, colaborări sau publicitate ne poți scrie la adresa: ${SITE.contactEmail}.`,
      'Ne poți găsi și pe pagina noastră de Facebook, unde publicăm zilnic cele mai noi articole.',
    ],
  },
  confidentialitate: {
    title: 'Politica de confidențialitate',
    body: [
      `Această pagină descrie modul în care ${SITE.name} colectează și folosește datele vizitatorilor.`,
      'Cookie-uri și publicitate: site-ul afișează reclame furnizate de terți, inclusiv Google. Google și partenerii săi folosesc cookie-uri pentru a afișa reclame pe baza vizitelor anterioare pe acest site sau pe alte site-uri. Poți dezactiva reclamele personalizate din Setările pentru anunțuri Google (adssettings.google.com).',
      'Statistici: putem folosi instrumente de analiză a traficului (de exemplu Google Analytics) pentru a înțelege ce articole sunt citite. Datele sunt agregate și anonime.',
      'Drepturile tale (GDPR): ai dreptul de acces, rectificare, ștergere și opoziție privind datele tale. Pentru orice solicitare, scrie-ne la ' + SITE.contactEmail + '.',
    ],
  },
};

export default function StaticPage({ page }) {
  const p = PAGES[page];
  useSeo({ title: p.title });
  return (
    <div className="static-page">
      <h1>{p.title}</h1>
      {p.body.map((t, i) => <p key={i}>{t}</p>)}
    </div>
  );
}
