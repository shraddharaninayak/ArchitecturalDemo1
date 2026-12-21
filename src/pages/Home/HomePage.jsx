import React, { useEffect } from 'react';
import homeSlides from '../../data/homeSlides.json';
import HeroSlider from '../../components/Hero/HeroSlider';

export default function HomePage({ isZoomed, isReady, resetSignal, onRegisterScrollTo }) {
  useEffect(() => {
    document.title = 'Architecture and Interior Design Studio India | Aakar + Form';
  }, []);

  return (
    <div id="wrapper" className="container-fluid" style={{ padding: 0 }}>
      <HeroSlider
        slides={homeSlides}
        isZoomed={isZoomed}
        isReady={isReady}
        resetSignal={resetSignal}
        onRegisterScrollTo={onRegisterScrollTo}
      />
    </div>
  );
}
