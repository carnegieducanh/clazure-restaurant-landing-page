import { setSmoothScrollPaused } from './smooth-scroll.js';

const SCROLL_THRESHOLD = 24;
const desktopQuery = window.matchMedia('(min-width: 1024px)');

function initScrollState(header) {
  const update = () => {
    header.classList.toggle('header--scrolled', window.scrollY > SCROLL_THRESHOLD);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initMobileNav(header) {
  const toggle = header.querySelector('[data-nav-toggle]');
  const nav = header.querySelector('[data-nav]');
  const pageContent = document.querySelectorAll('main, footer');

  if (!toggle || !nav) return;

  // The button is hidden in the HTML because it cannot work without JavaScript
  toggle.hidden = false;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open) => {
    header.classList.toggle('header--open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    // Lenis scrolls the page from JavaScript, so it has to be paused too.
    // Closing runs before the anchor scroll (this listener is closer to the link than the document one).
    setSmoothScrollPaused(open);
    // Keeps keyboard focus inside the menu while it covers the page
    pageContent.forEach((element) => {
      element.inert = open;
    });
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  desktopQuery.addEventListener('change', () => setOpen(false));
}

export function initHeader() {
  const header = document.querySelector('[data-header]');

  if (!header) return;

  initScrollState(header);
  initMobileNav(header);
}
