import { SITE } from '../config/site.js';
import { useSeo } from '../lib/useSeo.js';
import { privacyPolicy } from './privacyPolicy.js';

// Paginile "Despre", "Contact" și "Confidențialitate" sunt cerute de Google AdSense la aprobare.
// Textele de mai jos sunt un punct de pornire – adaptează-le la situația ta reală.
const PAGES = {
  despre: {
    title: 'Despre noi',
    body: [
      `${SITE.name} este o revistă online cu articole utile și ușor de citit despre fashion, casă și grădină, horoscop, tehnologie, rețete, actualitate și monden.`,
      'Ne dorim să oferim informații verificate, sfaturi practice și idei care să îți facă ziua mai ușoară. Fiecare articol este scris cu grijă pentru cititorii noștri.',
    ],
  },
  contact: {
    title: 'Contact',
    body: [
      `Pentru sugestii, colaborări sau publicitate ne poți scrie la adresa: ${SITE.contactEmail}.`,
      'Ne poți găsi și pe pagina noastră de Facebook, unde publicăm zilnic cele mai noi articole.',
      `Site-ul ${SITE.name} este administrat de ${SITE.owner.name}, cu adresa ${SITE.owner.address}, România. E-mail: ${SITE.contactEmail}.`,
    ],
  },
  confidentialitate: {
    title: 'Politica de confidențialitate',
    // Textul complet e în privacyPolicy.js
    body: privacyPolicy(),
  },
};

// Un bloc poate fi: text (paragraf), { h: 'subtitlu' } sau { list: ['...', '...'] }
function Block({ b }) {
  if (typeof b === 'string') return <p>{b}</p>;
  if (b.h) return <h2>{b.h}</h2>;
  if (b.list) return <ul>{b.list.map((li, i) => <li key={i}>{li}</li>)}</ul>;
  return null;
}

export default function StaticPage({ page }) {
  const p = PAGES[page];
  useSeo({ title: p.title });
  return (
    <div className="static-page">
      <h1>{p.title}</h1>
      {p.body.map((b, i) => <Block key={i} b={b} />)}
    </div>
  );
}
