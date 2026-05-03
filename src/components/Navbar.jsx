import { useState, useEffect } from 'react';
import useActiveSection from '../hooks/useActiveSection';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About me' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'work', label: 'My Work' },
  { id: 'contact', label: 'Contact me' },
];

export default function Navbar({ dark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(['home', 'about', 'expertise', 'work', 'contact']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuOpen && !e.target.closest('.mobile-drawer') && !e.target.closest('.hamburger-btn')) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${dark ? 'navbar--dark' : ''}`}>
        <a href="#home" className="navbar__logo">
          Arun<span className="navbar__logo-dot">.</span>
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`navbar__link ${active === id ? 'navbar__link--active' : ''}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__right">
          <button className="navbar__dark-toggle" onClick={toggleDark} title="Toggle dark mode">
            {dark ? '☀️' : '🌙'}
          </button>
          <a href="#contact" className="navbar__contact-btn">
            Contact →
          </a>
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? 'mobile-overlay--open' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile drawer */}
      <ul className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''} ${dark ? 'mobile-drawer--dark' : ''}`}>
        <button className="mobile-drawer__close" onClick={() => setMenuOpen(false)}>✕</button>
        {NAV_LINKS.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className="mobile-drawer__link" onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
