import React from 'react';

export default function Preloader({ phase = 'hidden' }) {
  const isHidden = phase === 'hidden';
  const isSplitting = phase === 'splitting';

  return (
    <section
      className={`component component-loading-screen -text ${
        isHidden ? 'is-hidden' : 'is-active'
      } ${isSplitting ? 'is-splitting' : ''}`}
      aria-hidden={isHidden}
    >
      <div className="background">
        <div className="top" />
        <div className="bottom" />
      </div>
      <div className="inner">
        <p className="intro-text" />
        <div className="minale-logo">
          <svg
            viewBox="0 0 269 141.8"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Aakar + Form"
          >
            <polygon
              fill="#1b1b1e"
              points="269,94.5 237.4,0 221.6,0 197.8,71 174,0 158.3,0 134.5,71 110.7,0 95,0 71.2,71 47.4,0 31.7,0 0,94.5 15.7,94.5 39.5,23.4 63.3,94.5 79.1,94.5 102.9,23.4 126.7,94.5 142.4,94.5 166.2,23.4 190,94.5 205.7,94.5 229.5,23.4 253.3,94.5"
            />
            <text
              x="134.5"
              y="130"
              textAnchor="middle"
              fill="#1b1b1e"
              fontSize="16"
              letterSpacing="6"
              fontWeight="300"
            >
              AAKAR + FORM
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
