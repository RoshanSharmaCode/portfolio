import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data';
import ResumeAction from './ResumeAction';

type SiteHeaderProps = {
  activeId: string;
};

export default function SiteHeader({ activeId }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-shell site-header__inner mx-auto max-w-[1200px] px-5 md:px-8">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Roshan Sharma, home">
          <span className="brand__mark" aria-hidden="true">RS</span>
          <span className="brand__text">
            <strong>Roshan Sharma</strong>
            <small>Backend-focused full stack developer</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>

        <nav
          className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeId === item.id ? 'primary-nav__link is-active' : 'primary-nav__link'}
              aria-current={activeId === item.id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <div className="primary-nav__resume"><ResumeAction compact /></div>
        </nav>
      </div>
    </header>
  );
}
