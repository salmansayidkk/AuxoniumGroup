import './styles/main.css';
import './styles/digital.css';
import { initDigital } from './digital.js';
import { initI18n } from './i18n.js';
import { initForms } from './forms.js';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- header: services dropdown + mobile sheet ----------
function initNav() {
  const trigger = document.querySelector('.nav__trigger');
  const panel = document.getElementById('svc-panel');
  if (trigger && panel) {
    const set = (open) => { trigger.setAttribute('aria-expanded', String(open)); panel.dataset.open = String(open); };
    trigger.addEventListener('click', () => set(trigger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav__drop')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.dataset.open === 'true') { set(false); trigger.focus(); } });
    panel.addEventListener('focusout', (e) => { if (!e.relatedTarget || !e.relatedTarget.closest('.nav__drop')) set(false); });
  }
  const btn = document.querySelector('.menu-btn');
  const sheet = document.getElementById('menu-sheet');
  if (btn && sheet) {
    sheet.inert = true;
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      btn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
      sheet.dataset.open = String(open);
      sheet.inert = !open;
      document.body.style.overflow = open ? 'hidden' : '';
      document.body.dataset.menu = String(open);
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    sheet.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.dataset.open === 'true') { set(false); btn.focus(); } });
    matchMedia('(min-width: 1080px)').addEventListener('change', (e) => { if (e.matches) set(false); });
  }
}

// ---------- WhatsApp quick chat ----------
function initDock() {
  const btn = document.querySelector('.dock__btn');
  const panel = document.getElementById('dock-panel');
  if (!btn || !panel) return;
  const set = (open) => { btn.setAttribute('aria-expanded', String(open)); panel.dataset.open = String(open); };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => { if (!e.target.closest('.dock')) set(false); });
  // on the home page the hero already carries the WhatsApp action, so the dock waits until it scrolls away
  const hero = document.querySelector('.hero');
  const dock = btn.closest('.dock');
  if (hero && dock) {
    new IntersectionObserver(([e]) => {
      dock.dataset.away = String(!e.isIntersecting);
      if (e.isIntersecting) set(false);
    }, { threshold: 0.15 }).observe(hero);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.dataset.open === 'true') { set(false); btn.focus(); } });
}

// ---------- service page sub-navigation highlight ----------
function initSubnav() {
  const links = [...document.querySelectorAll('.subnav a')];
  if (!links.length) return;
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      map.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// ---------- motion: one authored entrance, then quiet reveals ----------
async function initMotion() {
  if (reduceMotion.matches) return;
  const reveal = document.querySelectorAll('[data-reveal]');
  const hero = document.querySelector('.hero__copy, .svc-hero__grid > div:first-child');
  if (!reveal.length && !hero) return;
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);

  if (hero) {
    const parts = hero.querySelectorAll(':scope > *');
    gsap.from(parts, { y: 18, filter: 'blur(4px)', duration: 0.9, ease: 'expo.out', stagger: 0.07, clearProps: 'filter' });
  }
  const tiles = document.querySelectorAll('.mosaic__tile');
  if (tiles.length) {
    // tiles settle in after the headline; transform only, so the photos are visible (and count for LCP) from the first paint
    gsap.from(tiles, { y: 28, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.1 });
    // the right-hand column drifts slightly slower than the page on scroll
    gsap.to('.mosaic', { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
  // only elements still below the fold are hidden, so nothing visible ever blinks out
  const below = [...reveal].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.92);
  gsap.set(below, { y: 24, opacity: 0 });
  ScrollTrigger.batch(below, {
    start: 'top 92%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.06, overwrite: true }),
  });
}

// ---------- boot ----------
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
initDigital();
initNav();
initDock();
initSubnav();
initI18n();
initForms();
initMotion();
if (document.getElementById('estimate') || document.getElementById('booking')) {
  import('./tools.js').then((m) => m.initTools());
}

// The approved illustration stays visible; pointer movement adds only a subtle tilt.
const portrait = document.querySelector('[data-office-portrait] .office-portrait__stage');
if (portrait) {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const resetPortrait = () => { portrait.style.transform = ''; };
  portrait.addEventListener('pointermove', (event) => {
    if (reduceMotion.matches || !finePointer.matches) return;
    const bounds = portrait.getBoundingClientRect();
    const x = Math.max(-.5, Math.min(.5, (event.clientX - bounds.left) / bounds.width - .5));
    const y = Math.max(-.5, Math.min(.5, (event.clientY - bounds.top) / bounds.height - .5));
    portrait.style.transform = `perspective(1100px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg)`;
  });
  portrait.addEventListener('pointerleave', resetPortrait);
  portrait.addEventListener('pointercancel', resetPortrait);
  reduceMotion.addEventListener('change', resetPortrait);
  finePointer.addEventListener('change', resetPortrait);
}

import('./office-explorer.js').then(({ initOfficeExplorer }) => initOfficeExplorer());
