import { useEffect } from 'react';

/**
 * Adds a `.reveal` observer: any element carrying [data-reveal] fades/slides in
 * once it enters the viewport. Respects prefers-reduced-motion.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));

    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    nodes.forEach((n) => io.observe(n));

    // Observe nodes added later (e.g. modal content) is unnecessary for this page.
    return () => io.disconnect();
  }, []);
}

export default useRevealOnScroll;
