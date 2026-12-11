import { Link } from 'react-router-dom';
import { CATEGORIES } from '../config/categories.js';
import { SITE } from '../config/site.js';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="logo logo-footer"><Logo showTagline={false} /></div>
          <p>{SITE.description}</p>
        </div>
        <div>
          <h4>Categorii</h4>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/${c.slug}`}>{c.name}</Link>
          ))}
        </div>
        <div>
          <h4>Informații</h4>
          <Link to="/despre">Despre noi</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/confidentialitate">Politica de confidențialitate</Link>
          <button className="link-btn" onClick={() => window.dispatchEvent(new Event('open-cookie-banner'))}>
            Setări cookie-uri
          </button>
          <a href={SITE.facebookPage} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </div>
      <div className="container copyright">
        © {new Date().getFullYear()} {SITE.name}. Toate drepturile rezervate.
      </div>
    </footer>
  );
}
