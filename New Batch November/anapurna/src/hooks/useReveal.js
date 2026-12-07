import { useEffect, useRef, useState } from 'react';

/**
 * Adds `.is-visible` to the element once it enters the viewport,
 * producing the scroll-triggered fade-in animation.
 * Respects the user's reduced-motion preference via CSS.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px', ...options }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

/** Convenience wrapper that returns class names for reveal elements. */
export function useRevealClass(delay = 0) {
  const [ref, visible] = useReveal();
  const cls = `reveal${visible ? ' is-visible' : ''}`;
  return [ref, delay ? `${cls} reveal-delay-${delay}` : cls];
}

/** Tracks whether the page has been scrolled past `threshold` pixels. */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}
