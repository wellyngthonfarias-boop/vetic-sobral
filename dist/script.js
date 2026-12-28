(() => {
  const track = document.querySelector('.carousel-track');
  const slides = [...document.querySelectorAll('.service-slide')];
  const dots = [...document.querySelectorAll('[data-slide]')];
  const status = document.querySelector('.carousel-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  function goTo(index, manual = true) {
    const next = (index + slides.length) % slides.length;
    status.setAttribute('aria-live', manual ? 'polite' : 'off');
    const wraps = index < 0 || index >= slides.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: reducedMotion.matches || wraps ? 'instant' : 'smooth' });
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
  const serviceCarousel = document.querySelector('.service-carousel');
  const serviceToggle = document.querySelector('[data-service-toggle]');
  let servicePaused = reducedMotion.matches;
  let serviceInView = false;
  let serviceHovered = false;
  let serviceTouching = false;
  let serviceTimer;
  function updateServiceTimer() {
    clearInterval(serviceTimer);
    if (!servicePaused && serviceInView && !serviceHovered && !serviceTouching && !document.hidden && !document.querySelector('dialog[open]') && !serviceCarousel.contains(document.activeElement)) {
      serviceTimer = setInterval(() => goTo(active + 1, false), 5000);
    }
    serviceToggle.textContent = servicePaused ? 'Retomar carrossel' : 'Pausar carrossel';
    serviceToggle.setAttribute('aria-pressed', String(servicePaused));
  }
  serviceToggle.addEventListener('click', () => { servicePaused = !servicePaused; updateServiceTimer(); });
  serviceCarousel.addEventListener('mouseenter', () => { serviceHovered = true; updateServiceTimer(); });
  serviceCarousel.addEventListener('mouseleave', () => { serviceHovered = false; updateServiceTimer(); });
  serviceCarousel.addEventListener('focusin', updateServiceTimer);
  serviceCarousel.addEventListener('focusout', () => setTimeout(updateServiceTimer, 0));
  serviceCarousel.addEventListener('touchstart', () => { serviceTouching = true; updateServiceTimer(); }, { passive: true });
  for (const eventName of ['touchend', 'touchcancel']) serviceCarousel.addEventListener(eventName, () => { serviceTouching = false; updateServiceTimer(); }, { passive: true });
  document.addEventListener('visibilitychange', updateServiceTimer);
  document.addEventListener('vetic:dialogchange', updateServiceTimer);
  reducedMotion.addEventListener('change', () => { servicePaused = reducedMotion.matches; updateServiceTimer(); });
  new IntersectionObserver(entries => { serviceInView = entries[0].isIntersecting; updateServiceTimer(); }, { threshold: 0.25 }).observe(serviceCarousel);
  updateServiceTimer();
  const heroBooking = document.querySelector('.hero-copy .button');
  const stickyBooking = document.querySelector('#sticky-booking');
  new IntersectionObserver(entries => {
    stickyBooking.hidden = entries[0].boundingClientRect.bottom >= 0;
  }).observe(heroBooking);
})();

(() => {
  const carousel = document.querySelector('.review-carousel');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.review-slide')];
  const dots = [...carousel.querySelectorAll('[data-review-dot]')];
  const toggle = carousel.querySelector('[data-review-toggle]');
  const status = carousel.querySelector('.review-status');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let userPaused = motion.matches;
  let inView = false;
  let hovered = false;
  let timer;
  function updateTimer() {
    clearInterval(timer);
    const paused = userPaused || hovered || carousel.contains(document.activeElement) || !inView || document.hidden || !!document.querySelector('dialog[open]');
    if (!paused) timer = setInterval(() => show(current + 1), 6500);
    toggle.textContent = userPaused ? 'Retomar carrossel' : 'Pausar carrossel';
    toggle.setAttribute('aria-pressed', String(userPaused));
  }
  function show(index, manual = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    dots.forEach((dot, i) => i === current ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
    carousel.querySelector('.review-counter').textContent = `${current + 1} de ${slides.length}`;
    if (manual) status.textContent = `Avaliação de ${slides[current].querySelector('strong').textContent}, ${current + 1} de ${slides.length}`;
  }
  carousel.querySelector('[data-review-prev]').addEventListener('click', () => { show(current - 1, true); updateTimer(); });
  carousel.querySelector('[data-review-next]').addEventListener('click', () => { show(current + 1, true); updateTimer(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i, true); updateTimer(); }));
  toggle.addEventListener('click', () => { userPaused = !userPaused; updateTimer(); });
  carousel.addEventListener('mouseenter', () => { hovered = true; updateTimer(); });
  carousel.addEventListener('mouseleave', () => { hovered = false; updateTimer(); });
  carousel.addEventListener('focusin', updateTimer);
  carousel.addEventListener('focusout', () => setTimeout(updateTimer, 0));
  document.addEventListener('visibilitychange', updateTimer);
  document.addEventListener('vetic:dialogchange', updateTimer);
  motion.addEventListener('change', () => { userPaused = motion.matches; updateTimer(); });
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; updateTimer(); }, { threshold: 0.15 }).observe(carousel);
  let touchStart;
  carousel.addEventListener('touchstart', event => { touchStart = event.changedTouches[0]; clearInterval(timer); }, { passive: true });
  carousel.addEventListener('touchend', event => {
    if (!touchStart) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touchStart.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - touchStart.clientY)) show(current + (dx < 0 ? 1 : -1), true);
    touchStart = undefined;
    updateTimer();
  }, { passive: true });
  carousel.addEventListener('touchcancel', () => { touchStart = undefined; updateTimer(); }, { passive: true });
  updateTimer();
})();

// Native dialog retains keyboard focus, supports Escape, and restores the trigger.
(() => {
  const dialog = document.querySelector('#contact-dialog');
  const notifyDialogChange = () => document.dispatchEvent(new Event('vetic:dialogchange'));
  document.querySelectorAll('[data-open-contact]').forEach(trigger => trigger.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    notifyDialogChange();
  }));
  dialog.querySelector('[data-close-contact]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', notifyDialogChange);
  const toast = document.querySelector('#feedback-toast');
  const message = document.querySelector('#toast-message');
  let toastTimer;
  const hideToast = () => { clearTimeout(toastTimer); toast.hidden = true; message.textContent = ''; };
  const scheduleDismiss = () => { clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 6000); };
  function showToast(text) {
    message.textContent = '';
    toast.hidden = false;
    // A dialog is in the browser top layer; attach its feedback inside that layer.
    (dialog.open ? dialog : document.body).append(toast);
    requestAnimationFrame(() => { message.textContent = text; });
    scheduleDismiss();
  }
  toast.querySelector('[data-dismiss-toast]').addEventListener('click', hideToast);
  toast.addEventListener('mouseenter', () => clearTimeout(toastTimer));
  toast.addEventListener('mouseleave', scheduleDismiss);
  toast.addEventListener('focusin', () => clearTimeout(toastTimer));
  toast.addEventListener('focusout', scheduleDismiss);
  dialog.addEventListener('close', () => { if (!toast.hidden) document.body.append(toast); });
  const values = { address: 'R. Jorn. Deolindo Barreto, 458 - Centro, Sobral - CE, 62011-170', phone: '+55 88 99303-3406' };
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(values[button.dataset.copy]);
      showToast(button.dataset.copy === 'phone' ? 'Telefone copiado!' : 'Endereço copiado!');
    } catch {
      showToast('Não foi possível copiar. Selecione o texto e copie manualmente.');
    }
  }));
})();

// No artificial wait: cached images skip the skeleton, failed ones show a message.
(() => {
  document.querySelectorAll('[data-image-loader]').forEach(frame => {
    const image = frame.querySelector('img');
    const skeleton = frame.querySelector('.image-skeleton');
    function finish(failed = false) {
      frame.classList.remove('is-loading');
      frame.setAttribute('aria-busy', 'false');
      skeleton.hidden = true;
      if (failed && !frame.querySelector('.image-error')) {
        frame.classList.add('is-error');
        const error = document.createElement('p');
        error.className = 'image-error';
        error.textContent = 'Foto indisponível no momento.';
        frame.append(error);
      }
    }
    image.addEventListener('load', () => finish(), { once: true });
    image.addEventListener('error', () => finish(true), { once: true });
    if (image.complete) finish(!image.naturalWidth);
    else {
      frame.classList.add('is-loading');
      frame.setAttribute('aria-busy', 'true');
      skeleton.hidden = false;
    }
  });
})();

// Hoverable hints also work with keyboard focus and dismiss with Escape.
(() => {
  const tooltip = document.querySelector('#site-tooltip');
  const buttons = document.querySelectorAll('.carousel-button, .carousel-dot, [data-service-toggle], [data-review-toggle], [data-copy]');
  let owner;
  let dismissTimer;
  function hide() {
    clearTimeout(dismissTimer);
    if (owner) {
      const ids = (owner.getAttribute('aria-describedby') || '').split(' ').filter(id => id && id !== tooltip.id);
      ids.length ? owner.setAttribute('aria-describedby', ids.join(' ')) : owner.removeAttribute('aria-describedby');
    }
    tooltip.hidden = true;
    owner = undefined;
  }
  function show(button) {
    hide();
    owner = button;
    tooltip.textContent = button.matches('[data-service-toggle], [data-review-toggle]') ? button.textContent : button.dataset.copy ? (button.dataset.copy === 'phone' ? 'Copiar o número para a área de transferência' : 'Copiar o endereço para a área de transferência') : button.getAttribute('aria-label') || button.textContent;
    (button.closest('dialog[open]') || document.body).append(tooltip);
    tooltip.hidden = false;
    const describedBy = button.getAttribute('aria-describedby');
    button.setAttribute('aria-describedby', [describedBy, tooltip.id].filter(Boolean).join(' '));
    const box = button.getBoundingClientRect();
    const tip = tooltip.getBoundingClientRect();
    const left = Math.max(12, Math.min(document.documentElement.clientWidth - tip.width - 12, box.left + (box.width - tip.width) / 2));
    const top = box.top > tip.height + 16 ? box.top - tip.height - 10 : box.bottom + 10;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(8, Math.min(window.innerHeight - tip.height - 8, top))}px`;
  }
  function delayedHide() {
    clearTimeout(dismissTimer);
    dismissTimer = setTimeout(() => { if (document.activeElement !== owner) hide(); }, 150);
  }
  buttons.forEach(button => {
    button.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(button); });
    button.addEventListener('pointerleave', delayedHide);
    button.addEventListener('focus', () => show(button));
    button.addEventListener('blur', hide);
    button.addEventListener('click', hide);
  });
  tooltip.addEventListener('pointerenter', () => clearTimeout(dismissTimer));
  tooltip.addEventListener('pointerleave', delayedHide);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  document.addEventListener('scroll', hide, { passive: true, capture: true });
  window.addEventListener('resize', hide, { passive: true });
  document.querySelector('#contact-dialog').addEventListener('close', hide);
})();
