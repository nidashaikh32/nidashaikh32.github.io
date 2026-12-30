/* =========================================================
   Nida Shaikh – Portfolio  |  script.js
   ========================================================= */

(() => {
  'use strict';

  // Tell the CSS that JavaScript is running
  document.documentElement.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- MOBILE MENU ---------- */
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-links');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- NAVBAR STATE + ACTIVE LINK ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion) {
    revealEls.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; });

    const revealer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => revealer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- HERO PANEL PARALLAX ---------- */
  const holo = document.getElementById('holo');
  const canHover = window.matchMedia('(hover: hover)').matches;

  if (holo && canHover && !reduceMotion) {
    const hero = document.getElementById('home');
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      holo.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2);
      holo.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    hero.addEventListener('mouseleave', () => {
      holo.style.setProperty('--mx', 0);
      holo.style.setProperty('--my', 0);
    });
  }

  /* ---------- PERFORMANCE: pause hero animations when off-screen ---------- */
  const hero = document.getElementById('home');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      hero.classList.toggle('is-offscreen', !e.isIntersecting);
    }).observe(hero);
  }

  // Clear stagger delay after reveal so hover feels instant
  document.querySelectorAll('.reveal').forEach(el => {
    el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
  });

  /* ---------- FOOTER YEAR ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
