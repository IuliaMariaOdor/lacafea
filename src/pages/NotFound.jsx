import { Link } from 'react-router-dom';
import { useSeo } from '../lib/useSeo.js';

export default function NotFound() {
  useSeo({ title: 'Pagina nu a fost găsită' });
  return (
    <div className="static-page">
      <h1>Pagina nu a fost găsită</h1>
      <p>Ne pare rău, articolul căutat nu există sau a fost mutat.</p>
      <p><Link to="/">← Înapoi la prima pagină</Link></p>
    </div>
  );
}
