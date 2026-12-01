import { useEffect, useRef } from 'react';

/**
 * Marks [data-reveal] descendants that start below the fold as pending, then reveals
 * each one as it enters view. Content stays visible without JavaScript, during
 * prerendering and for reduced motion.
 */
export const useReveal = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || '__UNTOLD_PRERENDER__' in window || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    for (const item of root.querySelectorAll<HTMLElement>('[data-reveal]')) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      item.classList.add('is-pending');
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, []);
  return ref;
};

/**
 * Arms a one-shot drawing when the element starts below the fold, then adds .is-live
 * once its top passes the lower third of the viewport, or when it receives focus.
 * Unarmed elements render in their finished state.
 */
export const useLive = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || '__UNTOLD_PRERENDER__' in window || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.75) return;
    element.classList.add('is-armed');
    const reveal = () => { element.classList.add('is-live'); observer.disconnect(); };
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) reveal(); }, { rootMargin: '0px 0px -30% 0px' });
    observer.observe(element);
    element.addEventListener('focusin', reveal, { once: true });
    return () => { observer.disconnect(); element.removeEventListener('focusin', reveal); };
  }, []);
  return ref;
};
