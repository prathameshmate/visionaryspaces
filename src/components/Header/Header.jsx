import { useEffect, useState } from 'react';
import { CLIENT_DATA } from '../../data/clientData';
import { CloseIcon, MenuIcon } from '../common/Icons';
import './Header.css';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container-editorial header-inner">
          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#hero" className="brand-wordmark">
              {CLIENT_DATA.clientName}
            </a>

            <ul className="desktop-nav-list">
              {CLIENT_DATA.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="editorial-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <MenuIcon />
            </button>
          </nav>
        </div>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mobile-menu-top">
            <a
              href="#hero"
              className="brand-wordmark"
              onClick={handleLinkClick}
            >
              {CLIENT_DATA.clientName}
            </a>
            <button
              type="button"
              className="mobile-menu-close"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="mobile-menu-body" aria-label="Mobile links">
            <ul className="mobile-menu-links">
              {CLIENT_DATA.navigation.map((item, index) => (
                <li
                  key={item.href}
                  className="mobile-menu-item"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <a
                    href={item.href}
                    className="mobile-menu-link"
                    onClick={handleLinkClick}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu-footer">
            <a
              href={CLIENT_DATA.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-link"
            >
              Instagram
            </a>
            <a
              href={CLIENT_DATA.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-link"
            >
              LinkedIn
            </a>
            <a
              href={CLIENT_DATA.social.email}
              className="mobile-social-link"
            >
              Email
            </a>
          </div>
        </div>
      )}
    </>
  );
}
