import React, { useState, useEffect } from 'react';
import { useHorizontalScroll } from '../../hooks/useHorizontalScroll';

const AUTO_SLIDE_DURATION_MS = 9000;

function getGroupLabel(slide) {
  const sub = (slide.subtitle || '').toUpperCase();
  const head = (slide.heading || '').toUpperCase();
  if (slide.index === 0) return '';
  if (sub === 'ABOUT' || head.includes('AAKAR')) return 'ABOUT';
  if (sub === 'CONTACT' || head === 'CONTACT') return 'CONTACT';
  return 'SERVICES';
}

export default function HeroSlider({
  slides,
  isZoomed,
  isReady,
  resetSignal,
  onRegisterScrollTo,
}) {
  const {
    pinRef,
    trackRef,
    activeIndex,
    scrollProgress,
    isDraggingUI,
    scrollToSlide,
    pointerHandlers,
  } = useHorizontalScroll({
    total: slides.length,
    isZoomed,
  });

  const [autoProgress, setAutoProgress] = useState(0);

  useEffect(() => {
    if (onRegisterScrollTo) {
      onRegisterScrollTo(scrollToSlide);
    }
  }, [onRegisterScrollTo, scrollToSlide]);

  // Reset auto-advance progress when logo resets or mode changes
  useEffect(() => {
    setAutoProgress(0);
  }, [resetSignal, isZoomed, activeIndex]);

  // Automatic screen transitions in Fullscreen Hero mode (matches reference recording)
  useEffect(() => {
    if (isZoomed || !isReady || slides.length <= 1) {
      setAutoProgress(0);
      return;
    }

    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / AUTO_SLIDE_DURATION_MS) * 100);
      setAutoProgress(pct);

      if (elapsed >= AUTO_SLIDE_DURATION_MS) {
        const nextIdx = (activeIndex + 1) % slides.length;
        scrollToSlide(nextIdx);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isZoomed, isReady, activeIndex, slides.length, scrollToSlide, resetSignal]);

  const activeSlide = slides[activeIndex] || slides[0];

  return (
    <div
      ref={pinRef}
      id="sliderNav"
      className={`component slider-nav mm-hscroll-shell ${
        isZoomed ? 'is-horizontal-strip' : 'is-fullscreen'
      } ${isDraggingUI ? 'is-dragging' : ''}`}
      {...pointerHandlers}
    >
      <div className={`slider-wrapper ${isZoomed ? 'zoom zoomed-out' : 'ready'}`}>
        <ul ref={trackRef} className="mm-hscroll-track">
          {slides.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            const groupLabel = getGroupLabel(slide);
            const titleText = (slide.cardTitle || slide.heading || '').toUpperCase();
            const catText = (slide.cardSubtitle || slide.subtitle || '').toUpperCase();

            return (
              <li
                key={slide.index}
                className={`mm-hscroll-card ${isSelected ? 'is-selected' : ''}`}
              >
                {isZoomed ? (
                  <div className="mm-card-inner">
                    <div className={`mm-card-group ${isSelected && groupLabel ? 'is-visible' : ''}`}>
                      <span className="mm-card-hairline" />
                      <span className="mm-card-group-text">{groupLabel}</span>
                    </div>

                    <div className="mm-card-media">
                      <img src={slide.image} alt={titleText} draggable={false} />
                    </div>

                    <div className="mm-card-meta">
                      <h2 className="mm-card-title">{titleText}</h2>
                      <span className="mm-card-category">{catText}</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div
                      className="mm-slide-bg"
                      style={{ backgroundImage: `url("${slide.image}")` }}
                    />
                    <div className="mm-slide-scrim" />
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {!isZoomed && activeSlide && (
        <div className="mm-captions-overlay" key={activeSlide.index}>
          <div className="mm-caption-box">
            <div className="subtitle">
              <span>{activeSlide.subtitle}</span>
              {activeSlide.index === 0 ? (
                <h1 className="seo-title">{activeSlide.seoTitle}</h1>
              ) : (
                <div className="seo-title">{activeSlide.seoTitle}</div>
              )}
            </div>
            <h4>{activeSlide.heading}</h4>
            {activeSlide.description && <p>{activeSlide.description}</p>}
          </div>
        </div>
      )}

      <div
        className={`mm-hscroll-progress ${!isZoomed ? 'mm-progress-fullscreen' : ''}`}
        aria-hidden="true"
      >
        <div className="mm-hscroll-progress-track">
          {isZoomed ? (
            <div
              className="mm-hscroll-progress-thumb"
              style={{
                left: `${scrollProgress * 82}%`,
                width: '18%',
              }}
            />
          ) : (
            <div
              className="mm-hscroll-progress-thumb"
              style={{
                left: '0%',
                width: `${autoProgress}%`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
