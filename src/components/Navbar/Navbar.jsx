import React, { useState, useEffect } from 'react';
import NavigationOverlay from '../Navigation/NavigationOverlay';

export default function Navbar({ isZoomed, onToggleZoom, onLogoClick, onSelectSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLogo = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onLogoClick) onLogoClick();
  };

  const handleSectionSelect = (slideIndex) => {
    setMenuOpen(false);
    if (onSelectSection) onSelectSection(slideIndex);
  };

  return (
    <header id="page-header">
      <div className="desktop-slider_overlay mobile-slider_overlay">
        <nav className="nav-container nav-height display-table-xs transparent" id="desktop-nav">
          <div>
            <a className="image" href="#top" onClick={handleLogo}>
              <svg
                id="logo_svg"
                viewBox="0 0 269 95.6"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Aakar + Form Home"
              >
                <polygon
                  className="header-logo"
                  fill="#FFFFFF"
                  points="269,94.5 237.4,0 221.6,0 197.8,71 174,0 158.3,0 134.5,71 110.7,0 95,0 71.2,71 47.4,0 31.7,0 0,94.5 15.7,94.5 39.5,23.4 63.3,94.5 79.1,94.5 102.9,23.4 126.7,94.5 142.4,94.5 166.2,23.4 190,94.5 205.7,94.5 229.5,23.4 253.3,94.5"
                />
              </svg>
              <div className="project" style={{ opacity: 1 }}>
                <span className="case">design matters</span>
              </div>
            </a>

            <div className="burger-container">
              <button
                className={`navbar-toggle navbar-toggle-overlay burger ${menuOpen ? 'active' : ''}`}
                type="button"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span className="sr-only">Toggle navigation</span>
                <i />
              </button>

              <button
                type="button"
                className={`view-toggle mm-view-box ${isZoomed ? 'active' : ''}`}
                aria-label={isZoomed ? 'Full screen view' : 'Overview carousel view'}
                onClick={onToggleZoom}
              >
                <span className="mm-view-glyph" aria-hidden="true">
                  {isZoomed ? (
                    <span className="mm-glyph-full" />
                  ) : (
                    <span className="mm-glyph-strip">
                      <span />
                      <span />
                      <span />
                    </span>
                  )}
                </span>
              </button>
            </div>

            <NavigationOverlay
              isOpen={menuOpen}
              onClose={() => setMenuOpen(false)}
              onSelectSection={handleSectionSelect}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
