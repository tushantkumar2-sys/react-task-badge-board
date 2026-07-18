import { useEffect, useMemo, useState } from 'react';
import './Navbar.css';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mql) return;
    const update = () => setReduced(!!mql.matches);
    update();
    mql.addEventListener?.('change', update);
    return () => mql.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const items = useMemo(
    () => [
      { label: 'Home', href: '#' },
      { label: 'Tasks', href: '#tasks' },
      { label: 'About', href: '#about' },
      { label: 'GitHub', href: 'https://github.com/' }
    ],
    []
  );

  return (
    <header className="navHeader">
      <div className="navInner">
        <a className="brand" href="#">
          <div className="brandLogoFallback" aria-hidden="true" />
          <span className="brandText">Task Badge Board</span>
        </a>

        <nav className={`navLinks ${open ? 'open' : ''}`} aria-label="Primary" id="tasks">
          {items.map((it) => (
            <a
              key={it.label}
              className="navLink"
              href={it.href}
              onClick={() => setOpen(false)}
              target={it.href.startsWith('http') ? '_blank' : undefined}
              rel={it.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {it.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`hamburger ${open ? 'open' : ''} ${reducedMotion ? 'reduced' : ''}`}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

