/**
 * Smoothly scroll to a page section and keep the URL hash in sync
 * without triggering the browser's default jump.
 */
export function scrollToSection(id) {
  const section = document.getElementById(id)
  if (!section) return

  section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  if (window.history?.replaceState) {
    window.history.replaceState(null, '', `#${id}`)
  }
}
