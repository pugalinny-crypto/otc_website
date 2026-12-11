/* =====================================================
   OTC TRAINING — ABOUT PAGE JS
   Handles: scroll reveal, counters, loader, nav
===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- LOADER ---- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('done'), 1200);
  });
  setTimeout(() => loader && loader.classList.add('done'), 2000);

  /* ---- NAV SCROLL ---- */
  const nav = document.getElementById('nav');
  const btt = document.getElementById('btt');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
      btt && btt.classList.add('visible');
    } else {
      nav.classList.remove('scrolled');
      btt && btt.classList.remove('visible');
    }
  }, { passive: true });

  btt && btt.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  /* ---- HAMBURGER ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger && hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks && navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.ab-reveal');

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('ab-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- NUMBER COUNTER ---- */
  const counterEls = document.querySelectorAll('[data-target]');

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      if (isNaN(target)) return;

      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(target * eased);

        // Format with commas for large numbers
        el.textContent = current >= 1000
          ? current.toLocaleString() + suffix
          : current + suffix;

        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.3 });

  counterEls.forEach(el => counterObserver.observe(el));

  /* ---- SMOOTH SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = nav ? nav.offsetHeight + 16 : 80;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---- HERO PARALLAX ORBS ---- */
  window.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth - 0.5) * 2;
    const my = (e.clientY / window.innerHeight - 0.5) * 2;

    const glow = document.querySelector('.ab-hero-glow');
    if (glow) glow.style.transform = `translate(${mx * 16}px, ${my * 12}px)`;
  }, { passive: true });

  /* ---- VALUE CARD TILT ---- */
  document.querySelectorAll('.ab-value-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-5px) perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---- OBJECTIVE CARD TILT ---- */
  document.querySelectorAll('.ab-obj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) perspective(700px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---- HORIZONTAL TIMELINE SCROLL & CONTROLS ---- */
  const tlScroll = document.getElementById('ab-tl-scroll');
  const prevBtn = document.getElementById('tl-prev-btn');
  const nextBtn = document.getElementById('tl-next-btn');

  if (tlScroll) {
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        tlScroll.scrollBy({ left: -310, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        tlScroll.scrollBy({ left: 310, behavior: 'smooth' });
      });
    }

    function updateTlButtons() {
      if (!prevBtn || !nextBtn) return;
      const atStart = tlScroll.scrollLeft <= 5;
      const atEnd = tlScroll.scrollLeft >= tlScroll.scrollWidth - tlScroll.clientWidth - 5;
      prevBtn.disabled = atStart;
      nextBtn.disabled = atEnd;
    }

    tlScroll.addEventListener('scroll', updateTlButtons, { passive: true });
    window.addEventListener('resize', updateTlButtons, { passive: true });
    updateTlButtons();

    // Mouse drag-to-scroll for desktop
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;

    tlScroll.addEventListener('mousedown', (e) => {
      isDown = true;
      tlScroll.classList.add('dragging');
      startX = e.pageX - tlScroll.offsetLeft;
      scrollStart = tlScroll.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      tlScroll.classList.remove('dragging');
    });

    tlScroll.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - tlScroll.offsetLeft;
      const walk = (x - startX) * 1.5;
      tlScroll.scrollLeft = scrollStart - walk;
    });
  }

  /* ---- TIMELINE COLUMN STAGGER ---- */
  document.querySelectorAll('.ab-tl-col').forEach((col, i) => {
    col.style.setProperty('--d', `${i * 0.08}s`);
  });

  /* ---- VISION & MISSION INTERACTIVE SWITCHER ---- */
  const vmStage = document.getElementById('ab-vm-stage');
  const vmTabs = document.querySelectorAll('.ab-vm-tab');

  if (vmStage && vmTabs.length > 0) {
    vmTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const view = tab.dataset.view;

        vmTabs.forEach(t => {
          const isActive = t === tab;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });

        vmStage.classList.remove('view-vision', 'view-mission');
        if (view === 'vision') {
          vmStage.classList.add('view-vision');
        } else if (view === 'mission') {
          vmStage.classList.add('view-mission');
        }
      });
    });
  }

  /* ---- VISION & MISSION PANEL TILT & SPOTLIGHT ---- */
  document.querySelectorAll('.ab-vm-panel').forEach(panel => {
    panel.addEventListener('mousemove', e => {
      const rect = panel.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      panel.style.transform = `translateY(-4px) perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;

      const glow = panel.querySelector('.ab-vm-panel-glow');
      if (glow) {
        glow.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
      }
    });

    panel.addEventListener('mouseleave', () => {
      panel.style.transform = '';
      const glow = panel.querySelector('.ab-vm-panel-glow');
      if (glow) glow.style.transform = '';
    });
  });

});
