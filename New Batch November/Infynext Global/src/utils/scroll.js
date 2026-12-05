/** Shared smooth-scroll helper used by navigation links and buttons. */

export function scrollToId(id, offset = 76) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/** Keeps the browser address bar in sync while still scrolling smoothly. */
export function navigateTo(id, offset = 76) {
  scrollToId(id, offset);
  if (window.history.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }
}
