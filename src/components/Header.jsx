import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../config/categories.js';
import { SITE } from '../config/site.js';
import Logo from './Logo.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="container header-inner">
        <button
          className="menu-btn"
          aria-label="Meniu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <Link to="/" className="logo">
          <Logo />
        </Link>
        <a className="fb-btn" href={SITE.facebookPage} target="_blank" rel="noopener noreferrer">
          Urmărește-ne pe Facebook
        </a>
      </div>
      <nav className={`nav ${open ? 'open' : ''}`}>
        <div className="container nav-inner">
          {CATEGORIES.map((c) => (
            <NavLink key={c.slug} to={`/${c.slug}`} style={{ '--accent': c.color }}>
              {c.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
