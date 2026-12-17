// Pages other than the landing page: no scroll choreography, just the nav.
const nav = document.querySelector('[data-nav]');
if (nav) {
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}
