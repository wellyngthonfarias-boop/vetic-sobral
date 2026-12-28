(() => {
  const track = document.querySelector('.carousel-track');
  const slides = [...document.querySelectorAll('.service-slide')];
  const dots = [...document.querySelectorAll('[data-slide]')];
  const status = document.querySelector('.carousel-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  function goTo(index) {
    const next = (index + slides.length) % slides.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
  function sync() {
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (index === active) return;
    active = index;
    dots.forEach((dot, i) => i === active ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
    status.textContent = `${slides[active].querySelector('h3').textContent} — ${active + 1} de ${slides.length}`;
  }
  document.querySelector('[data-carousel-prev]').addEventListener('click', () => goTo(active - 1));
  document.querySelector('[data-carousel-next]').addEventListener('click', () => goTo(active + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => goTo(index)));
  track.addEventListener('scroll', sync, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(active + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(active - 1); }
    if (event.key === 'Home') { event.preventDefault(); goTo(0); }
    if (event.key === 'End') { event.preventDefault(); goTo(slides.length - 1); }
  });
  new ResizeObserver(() => {
    track.scrollTo({ left: active * track.clientWidth, behavior: 'instant' });
  }).observe(track);
  const heroBooking = document.querySelector('.hero-copy .button');
  const stickyBooking = document.querySelector('#sticky-booking');
  new IntersectionObserver(entries => {
    stickyBooking.hidden = entries[0].boundingClientRect.bottom >= 0;
  }).observe(heroBooking);
})();
