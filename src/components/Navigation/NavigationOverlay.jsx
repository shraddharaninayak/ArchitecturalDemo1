import React, { useState, useEffect } from 'react';

const SERVICES_FIRST_LEVEL = [
  { label: 'Architectural Design', trigger: 'arch' },
  { label: 'Planning Applications', slideIndex: 3 },
  { label: 'Interior Design', trigger: 'interior' },
  { label: 'Conservation & Heritage Design', slideIndex: 6 },
  { label: 'Create & Construct', trigger: 'construct' },
];

const PORTFOLIO_FIRST_LEVEL = [
  { label: 'Residential', slideIndex: 1 },
  { label: 'Commercial', slideIndex: 2 },
  { label: 'Conservation & Heritage', slideIndex: 6 },
];

const SECOND_LEVEL = {
  arch: [
    { label: 'Residential', slideIndex: 1 },
    { label: 'Commercial', slideIndex: 2 },
  ],
  interior: [
    { label: 'Residential', slideIndex: 4 },
    { label: 'Commercial', slideIndex: 5 },
  ],
  construct: [
    { label: 'Residential', slideIndex: 7 },
    { label: 'Commercial', slideIndex: 8 },
  ],
};

export default function NavigationOverlay({ isOpen, onClose, onSelectSection }) {
  const [firstLevel, setFirstLevel] = useState(null);
  const [secondLevel, setSecondLevel] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setFirstLevel(null);
        setSecondLevel(null);
      }, 350);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleSelect = (slideIndex) => {
    onClose();
    if (onSelectSection) onSelectSection(slideIndex);
  };

  const mainClass = firstLevel === null ? 'is-active' : 'is-shifted-left';

  const firstClass =
    firstLevel !== null && secondLevel === null
      ? 'is-active'
      : firstLevel !== null && secondLevel !== null
      ? 'is-shifted-left'
      : 'is-hidden-right';

  const secondClass = secondLevel !== null ? 'is-active' : 'is-hidden-right';

  return (
    <div className={`overlay-menu ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
      <div className="side-menu-veil pnp-toggle-mob-nav" id="side-menu-veil" onClick={onClose} />

      <div className="side-menu-container" id="side-menu-container">
        {/* Main Menu */}
        <div className={`main menu-wrapper ${mainClass}`}>
          <ul className="text-menu">
            <li>
              <div className="parent has-children">
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    setFirstLevel('services');
                    setSecondLevel(null);
                  }}
                >
                  Services
                </a>
              </div>
            </li>
            <li>
              <div className="parent has-children">
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    setFirstLevel('portfolio');
                    setSecondLevel(null);
                  }}
                >
                  Portfolio
                </a>
              </div>
            </li>
            <li>
              <div className="parent">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(9);
                  }}
                >
                  About
                </a>
              </div>
            </li>
            <li>
              <div className="parent">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(10);
                  }}
                >
                  Contact
                </a>
              </div>
            </li>
          </ul>
        </div>

        {/* First Level Submenu */}
        <div className={`submenu menu-wrapper first ${firstClass}`}>
          <div className="inner">
            <div className="line" />
            <ul className="text-menu first-level">
              <li>
                <div
                  className="back"
                  role="button"
                  aria-label="Back"
                  tabIndex={0}
                  onClick={() => {
                    setFirstLevel(null);
                    setSecondLevel(null);
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && setFirstLevel(null)}
                >
                  <div className="label">Back</div>
                </div>
              </li>
              {(firstLevel === 'services' ? SERVICES_FIRST_LEVEL : PORTFOLIO_FIRST_LEVEL).map(
                (item) => (
                  <li key={item.label}>
                    <div className={item.trigger ? 'has-children' : ''}>
                      <a
                        className="sub-link first-tier"
                        href={`#${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (item.trigger) {
                            setSecondLevel(item.trigger);
                          } else if (typeof item.slideIndex === 'number') {
                            handleSelect(item.slideIndex);
                          }
                        }}
                      >
                        {item.label}
                      </a>
                    </div>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Second Level Submenu */}
        <div className={`submenu menu-wrapper second ${secondClass}`}>
          <div className="inner">
            <div className="line" />
            <ul className="text-menu second-level">
              <li>
                <div
                  className="back"
                  role="button"
                  aria-label="Back"
                  tabIndex={0}
                  onClick={() => setSecondLevel(null)}
                  onKeyDown={(e) => e.key === 'Enter' && setSecondLevel(null)}
                >
                  <div className="label">Back</div>
                </div>
              </li>
              {(SECOND_LEVEL[secondLevel] || []).map((item) => (
                <li key={item.label}>
                  <div>
                    <a
                      className="sub-link second-tier"
                      href={`#${item.label.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelect(item.slideIndex);
                      }}
                    >
                      {item.label}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="logos" aria-hidden="true" />
      <button type="button" className="mobile-close" onClick={onClose} aria-label="Close navigation" />
    </div>
  );
}
