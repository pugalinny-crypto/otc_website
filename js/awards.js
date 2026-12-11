/**
 * awards.js — OTC Training Centre | Awards & Recognition Page
 * Handles: loader, nav scroll, hamburger, back-to-top, scroll reveal, counters
 */

(function () {
  'use strict';

  /* ----------------------------------------------------------------
     LOADER
  ---------------------------------------------------------------- */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      loader.classList.add('loaded');
      setTimeout(() => { loader.style.display = 'none'; }, 600);
    });
  }

  /* ----------------------------------------------------------------
     NAV — scroll behaviour (shrink on scroll)
  ---------------------------------------------------------------- */
  const nav = document.getElementById('nav');
  function onNavScroll() {
    if (!nav) return;
    nav.classList.toggle('nav-scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', onNavScroll, { passive: true });
  onNavScroll();

  /* ----------------------------------------------------------------
     HAMBURGER — mobile menu toggle
  ---------------------------------------------------------------- */
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      }
    });

    // Dropdown sub-menus on mobile
    const drops = navLinks.querySelectorAll('.nl-drop > a');
    drops.forEach((link) => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth < 900) {
          e.preventDefault();
          link.parentElement.classList.toggle('sub-open');
        }
      });
    });
  }

  /* ----------------------------------------------------------------
     BACK TO TOP
  ---------------------------------------------------------------- */
  const btt = document.getElementById('btt');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------------
     SCROLL REVEAL — .aw-reveal / .ab-reveal
  ---------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.aw-reveal, .ab-reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aw-visible', 'ab-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    // Fallback: show all immediately
    revealEls.forEach((el) => el.classList.add('aw-visible', 'ab-visible'));
  }

  /* ----------------------------------------------------------------
     COUNTER ANIMATION — stats bar numbers
  ---------------------------------------------------------------- */
  const statNums = document.querySelectorAll('.aw-stat-num[data-count]');
  if ('IntersectionObserver' in window && statNums.length) {
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNums.forEach((el) => counterObs.observe(el));
  }

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1800;
    const step     = 16;
    const steps    = Math.ceil(duration / step);
    let   current  = 0;
    const suffix   = target >= 1000 ? ',000+' : '+';
    const display  = target >= 1000 ? target / 1000 : target;

    const interval = setInterval(() => {
      current++;
      const progress = current / steps;
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value    = Math.round(eased * display);
      el.textContent = (target >= 1000 ? value + ',000+' : value + '+');
      if (current >= steps) {
        clearInterval(interval);
        el.textContent = (target >= 1000 ? '1,000+' : target + '+');
      }
    }, step);
  }

  /* ----------------------------------------------------------------
     CARD TILT — subtle 3D tilt on award cards (desktop only)
  ---------------------------------------------------------------- */
  if (window.matchMedia('(pointer: fine)').matches) {
    const cards = document.querySelectorAll('.aw-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect  = card.getBoundingClientRect();
        const x     = e.clientX - rect.left - rect.width  / 2;
        const y     = e.clientY - rect.top  - rect.height / 2;
        const rotY  = (x / rect.width)  * 6;  // max 6deg
        const rotX  = -(y / rect.height) * 6;
        card.style.transform = `translateY(-10px) perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

})();
