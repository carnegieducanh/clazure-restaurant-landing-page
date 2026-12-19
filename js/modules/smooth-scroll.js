// Smooth mouse-wheel scrolling with Lenis (loaded from the CDN before main.js).
// Touch, keyboard and scrollbar dragging stay native; Lenis keeps its position in sync.
const SMOOTH_OPTIONS = {
  duration: 0.7, // the page comes to rest 0.7 s after the last wheel notch instead of drifting on
  easing: (t) => 1 - Math.pow(1 - t, 3), // ease-out cubic: gentle start, no sudden jump
  smoothWheel: true,
  wheelMultiplier: 0.6, // 60 px per notch (native Windows scrolling ≈ 100 px)
  respectReducedMotion: false, // otherwise Lenis turns itself off whenever Windows animation effects are off
  autoRaf: true,
};

const ANCHOR_SCROLL_DURATION = 1.2;

let lenis = null;

function onAnchorClick(event) {
  // Modified or middle clicks open a new tab. Keyboard activation (detail 0) keeps the native
  // jump, which also moves keyboard focus to the section (skip link, screen readers).
  if (event.defaultPrevented || event.button !== 0 || event.detail === 0) return;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  const hash = link.getAttribute('href');
  if (hash !== '#' && !document.getElementById(hash.slice(1))) return;

  event.preventDefault();
  // Links inside a [data-jump-links] area (header, footer) jump straight to the section;
  // other in-page links glide there. `immediate` also cancels any wheel glide still running,
  // so it cannot pull the page off target.
  // The header offset comes from `scroll-padding-top` on <html>, which Lenis reads.
  const jump = link.closest('[data-jump-links]') !== null;
  lenis.scrollTo(hash, jump ? { immediate: true } : { duration: ANCHOR_SCROLL_DURATION });
}

export function initSmoothScroll() {
  // Without the library (blocked CDN…) the page simply scrolls natively
  if (typeof window.Lenis !== 'function') return;

  lenis = new window.Lenis(SMOOTH_OPTIONS);
  document.addEventListener('click', onAnchorClick);
}

// Called by the mobile menu, which locks page scrolling while it is open
export function setSmoothScrollPaused(paused) {
  if (!lenis) return;

  if (paused) {
    lenis.stop();
  } else {
    lenis.start();
  }
}
