import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Maps vertical scroll (via GSAP ScrollTrigger horizontal pinning),
 * horizontal trackpad gestures, and mouse/touch drag onto continuous horizontal
 * movement of the card track across desktop and mobile.
 */
export function useHorizontalScroll({ total, isZoomed }) {
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const dragState = useRef({
    dragging: false,
    hasDragged: false,
    pointerType: 'mouse',
    startX: 0,
    startY: 0,
    startScrollY: 0,
  });

  const getMetrics = useCallback(() => {
    const trackEl = trackRef.current;
    if (!trackEl || !trackEl.children.length) {
      return { startX: 0, step: window.innerWidth, maxScroll: 0 };
    }
    const firstCard = trackEl.children[0];
    const cardW = firstCard.getBoundingClientRect().width;
    const style = window.getComputedStyle(trackEl);
    const gap = parseFloat(style.columnGap || style.gap || '0') || 0;
    const step = isZoomed ? cardW + gap : window.innerWidth;
    const startX = isZoomed ? window.innerWidth / 2 - cardW / 2 : 0;
    const maxScroll = Math.max(0, (total - 1) * step);
    return { startX, step, maxScroll };
  }, [isZoomed, total]);

  // Hide browser vertical scrollbar cleanly while horizontal scroll is active
  useEffect(() => {
    document.documentElement.classList.add('mm-hide-scrollbar');
    document.body.classList.add('mm-hide-scrollbar');
    return () => {
      document.documentElement.classList.remove('mm-hide-scrollbar');
      document.body.classList.remove('mm-hide-scrollbar');
    };
  }, []);

  // Reset scroll to start on view mode change
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveIndex(0);
    setScrollProgress(0);
  }, [isZoomed]);

  // GSAP ScrollTrigger horizontal pinning + scrub
  useEffect(() => {
    const pinEl = pinRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !trackEl || total <= 1) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackEl,
        {
          x: () => getMetrics().startX,
        },
        {
          x: () => {
            const { startX, maxScroll } = getMetrics();
            return startX - maxScroll;
          },
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${Math.max(1, getMetrics().maxScroll)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = Math.max(0, Math.min(1, self.progress));
              setScrollProgress(p);
              const idx = Math.max(0, Math.min(total - 1, Math.round(p * (total - 1))));
              setActiveIndex((prev) => (prev !== idx ? idx : prev));
            },
          },
        }
      );
    }, pinEl);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, [total, isZoomed, getMetrics]);

  // Support horizontal trackpad gestures (deltaX) by forwarding to vertical scroll
  useEffect(() => {
    const el = pinRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaX, behavior: 'auto' });
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Smoothly scroll to a specific slide index (used by logo click & menu navigation)
  const scrollToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      const { step } = getMetrics();
      window.scrollTo({
        top: clamped * step,
        behavior: 'smooth',
      });
    },
    [total, getMetrics]
  );

  // Support mouse drag (horizontal) & touch swipe (both vertical pan-y native and horizontal dx)
  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragState.current = {
      dragging: true,
      hasDragged: false,
      pointerType: e.pointerType || 'mouse',
      startX: e.clientX,
      startY: e.clientY,
      startScrollY: window.scrollY,
    };
    if (e.pointerType === 'mouse') {
      setIsDraggingUI(true);
    }
  };

  const handlePointerMove = (e) => {
    const d = dragState.current;
    if (!d.dragging) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      d.hasDragged = true;
    }

    // For touch devices, vertical swipes use native touch-action: pan-y inertia;
    // only horizontal touch swipes map dx -> scrollY to avoid fighting native scroll.
    if (d.pointerType !== 'mouse' && Math.abs(dy) >= Math.abs(dx)) {
      return;
    }

    const { maxScroll } = getMetrics();
    window.scrollTo({
      top: Math.max(0, Math.min(maxScroll, d.startScrollY - dx * 1.2)),
      behavior: 'auto',
    });
  };

  const handlePointerUp = () => {
    if (!dragState.current.dragging) return;
    dragState.current.dragging = false;
    setIsDraggingUI(false);
  };

  return {
    pinRef,
    trackRef,
    activeIndex,
    scrollProgress,
    isDraggingUI,
    hasDraggedRef: dragState,
    scrollToSlide,
    pointerHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      onPointerLeave: handlePointerUp,
    },
  };
}
