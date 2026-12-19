const REVEAL_OPTIONS = {
  distance: '24px',
  duration: 900,
  easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
  interval: 120,
  viewFactor: 0.15,
  cleanup: true, // removes inline styles after the animation so hover transitions keep working
};

export function initReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Without the library (blocked CDN…) or with reduced motion, content simply stays visible
  if (typeof window.ScrollReveal !== 'function' || prefersReducedMotion) return;

  window.ScrollReveal().reveal('[data-reveal]', REVEAL_OPTIONS);
}
