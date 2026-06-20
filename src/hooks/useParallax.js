import { useRef, useEffect, useCallback } from 'react';

export const useParallax = (speed = 0.5) => {
  const ref = useRef(null);

  const handleScroll = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const scrolled = window.scrollY;
    const rate = scrolled * speed;

    if (rect.top < window.innerHeight && rect.bottom > 0) {
      ref.current.style.transform = `translateY(${rate}px)`;
    }
  }, [speed]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return ref;
};
