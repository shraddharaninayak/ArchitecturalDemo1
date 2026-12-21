import React, { useState, useEffect, useRef, useCallback } from 'react';
import Preloader from './components/Preloader/Preloader';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/Home/HomePage';

export default function App() {
  const [preloaderPhase, setPreloaderPhase] = useState('active'); // 'active' | 'splitting' | 'hidden'
  const [homeZoomed, setHomeZoomed] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const scrollToSlideRef = useRef(null);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const runIntroSequence = useCallback((withReset = false) => {
    clearTimers();
    setPreloaderPhase('active');

    const t1 = setTimeout(() => {
      if (withReset) {
        setHomeZoomed(false);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setResetSignal((n) => n + 1);
      }
      setPreloaderPhase('splitting');
    }, 500);

    const t2 = setTimeout(() => {
      setPreloaderPhase('hidden');
    }, 1200);

    timersRef.current = [t1, t2];
  }, []);

  useEffect(() => {
    runIntroSequence(false);
    return clearTimers;
  }, [runIntroSequence]);

  const handleLogoClick = useCallback(() => {
    runIntroSequence(true);
  }, [runIntroSequence]);

  const handleSelectSection = useCallback((slideIndex) => {
    if (scrollToSlideRef.current) {
      scrollToSlideRef.current(slideIndex);
    }
  }, []);

  const handleRegisterScrollTo = useCallback((fn) => {
    scrollToSlideRef.current = fn;
  }, []);

  return (
    <>
      <Preloader phase={preloaderPhase} />
      <Navbar
        isZoomed={homeZoomed}
        onToggleZoom={() => setHomeZoomed((z) => !z)}
        onLogoClick={handleLogoClick}
        onSelectSection={handleSelectSection}
      />
      <HomePage
        isZoomed={homeZoomed}
        isReady={preloaderPhase === 'hidden'}
        resetSignal={resetSignal}
        onRegisterScrollTo={handleRegisterScrollTo}
      />
    </>
  );
}
