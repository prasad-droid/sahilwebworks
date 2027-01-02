/** Dispatch an enquiry intent: preselects the contact form category/product and scrolls to it. */
export function goToEnquiry(category, product) {
  window.dispatchEvent(
    new CustomEvent('arbab:enquire', { detail: { category: category || '', product: product || '' } })
  );
  const el = document.getElementById('contact');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
