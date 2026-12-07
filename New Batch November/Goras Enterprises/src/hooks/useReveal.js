import { useEffect, useRef, useState } from 'react';

/**
 * Adds an `.is-visible` class to every `[data-reveal]` element inside the host
 * when it scrolls into view, which drives the fade-in / slide-up animations.
 * Elements that are already on screen reveal immediately; reduced-motion users
 * get everything shown without animation.
 */
export default function useReveal(options = {}) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const nodes = Array.from(root.querySelectorAll('[data-reveal]'));
    if (nodes.length === 0) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ready, options.rootMargin, options.threshold]);

  return ref;
}
