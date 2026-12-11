/**
 * CAREER.JS — OTC Training Centre | Careers & Talent Portal (V3)
 * Handles: Click-to-reveal track selection, staff sub-tabs, application auto-fill,
 * email modal & WhatsApp fast apply.
 */

(function () {
  'use strict';

  /* ----------------------------------------------------------------
     1. LOADER
  ---------------------------------------------------------------- */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      loader.classList.add('loaded');
      setTimeout(() => { loader.style.display = 'none'; }, 600);
    });
  }

  /* ----------------------------------------------------------------
     2. NAV SCROLL SHADOW
  ---------------------------------------------------------------- */
  const nav = document.getElementById('nav');
  function onNavScroll() {
    if (!nav) return;
    nav.classList.toggle('nav-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onNavScroll, { passive: true });
  onNavScroll();

  /* ----------------------------------------------------------------
     3. HAMBURGER MOBILE MENU
  ---------------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      }
    });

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
     4. BACK TO TOP BUTTON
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
     5. CLICK-TO-REVEAL TRACK SELECTOR (Staff / Trainer / Interns)
  ---------------------------------------------------------------- */
  const trackCards   = document.querySelectorAll('.cr-track-card');
  const detailPanes  = document.querySelectorAll('.cr-panel-pane');
  const detailsSec   = document.getElementById('details-section');
  const trackPrompt  = document.getElementById('track-prompt');

  trackCards.forEach(card => {
    card.addEventListener('click', () => {
      const targetPaneId = card.getAttribute('data-pane');

      // Update active cards
      trackCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      // Show details container
      if (detailsSec) {
        detailsSec.classList.add('show');
      }

      // Hide prompt placeholder
      if (trackPrompt) {
        trackPrompt.style.display = 'none';
      }

      // Show matching pane
      detailPanes.forEach(pane => {
        if (pane.id === targetPaneId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });

      // Smooth scroll to the details container
      if (detailsSec) {
        const yOffset = -70;
        const y = detailsSec.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  /* ----------------------------------------------------------------
     6. STAFF SUB-TABS (Customer Service vs Sales Consultant)
  ---------------------------------------------------------------- */
  const subtabBtns = document.querySelectorAll('.cr-subtab-btn');
  const subpanes   = document.querySelectorAll('.cr-subpane');

  subtabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSubId = btn.getAttribute('data-sub');

      subtabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      subpanes.forEach(pane => {
        if (pane.id === targetSubId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
    });
  });

  /* ----------------------------------------------------------------
     7. APPLY BUTTON AUTO-FILL & SMOOTH SCROLL
  ---------------------------------------------------------------- */
  const applyBtns    = document.querySelectorAll('.js-apply-trigger');
  const jobSelect    = document.getElementById('apply-role');
  const nameInput    = document.getElementById('apply-name');
  const applySection = document.getElementById('apply');

  applyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const role = btn.getAttribute('data-role');
      if (jobSelect && role) {
        jobSelect.value = role;
      }
      if (applySection) {
        applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
          if (nameInput) nameInput.focus();
        }, 600);
      }
    });
  });

  /* ----------------------------------------------------------------
     8. APPLICATION FORM & EMAIL MODAL
  ---------------------------------------------------------------- */
  const applyForm   = document.getElementById('career-form');
  const emailModal  = document.getElementById('email-modal');
  const modalClose  = document.getElementById('email-modal-close');
  const toast       = document.getElementById('ct-toast');
  const toastMsg    = toast ? toast.querySelector('.ct-toast-msg') : null;

  function showToast(message) {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  function openEmailModal(role, name, email, phone, location, qualification, message) {
    if (!emailModal) return;

    const hrEmail = 'info@otc.com.my';
    const subject = encodeURIComponent(`Job Application: ${role} - ${name}`);
    const bodyContent = encodeURIComponent(
      `Dear OTC Training Centre HR Team,\n\n` +
      `I would like to submit my application for "${role}".\n\n` +
      `Applicant Particulars:\n` +
      `- Full Name: ${name}\n` +
      `- Email Address: ${email}\n` +
      `- Phone/WhatsApp: ${phone}\n` +
      `- Preferred Office Location: ${location}\n` +
      `- Qualification / Background: ${qualification}\n\n` +
      `Brief Message:\n${message}\n\n` +
      `I have attached my updated Resume / CV for your review.\n\n` +
      `Sincerely,\n${name}`
    );

    const gmailBtn = document.getElementById('modal-opt-gmail');
    if (gmailBtn) {
      gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${hrEmail}&su=${subject}&body=${bodyContent}`;
    }

    const mailtoBtn = document.getElementById('modal-opt-app');
    if (mailtoBtn) {
      mailtoBtn.href = `mailto:${hrEmail}?subject=${subject}&body=${bodyContent}`;
    }

    const outlookBtn = document.getElementById('modal-opt-outlook');
    if (outlookBtn) {
      outlookBtn.href = `https://outlook.live.com/mail/0/deeplink/compose?to=${hrEmail}&subject=${subject}&body=${bodyContent}`;
    }

    emailModal.setAttribute('aria-hidden', 'false');
    emailModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeEmailModal() {
    if (!emailModal) return;
    emailModal.setAttribute('aria-hidden', 'true');
    emailModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeEmailModal);
  }

  if (emailModal) {
    emailModal.addEventListener('click', (e) => {
      if (e.target === emailModal) {
        closeEmailModal();
      }
    });
  }

  const copyBtns = document.querySelectorAll('.ct-copy-email');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const emailToCopy = btn.getAttribute('data-email') || 'info@otc.com.my';
      navigator.clipboard.writeText(emailToCopy).then(() => {
        showToast('Email address copied to clipboard!');
      }).catch(() => {
        showToast('info@otc.com.my');
      });
    });
  });

  if (applyForm) {
    applyForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal  = document.getElementById('apply-name').value.trim();
      const emailVal = document.getElementById('apply-email').value.trim();
      const phoneVal = document.getElementById('apply-phone').value.trim();
      const roleVal  = document.getElementById('apply-role').value;
      const locVal   = document.getElementById('apply-loc').value;
      const qualVal  = document.getElementById('apply-qual').value.trim();
      const msgVal   = document.getElementById('apply-msg').value.trim();

      if (!nameVal || !emailVal || !phoneVal || !roleVal) {
        showToast('Please fill in all required fields.');
        return;
      }

      openEmailModal(roleVal, nameVal, emailVal, phoneVal, locVal, qualVal, msgVal);
    });
  }

  /* ----------------------------------------------------------------
     9. FAST WHATSAPP APPLICATION BUTTON
  ---------------------------------------------------------------- */
  const waFastBtn = document.getElementById('apply-wa-fast');
  if (waFastBtn) {
    waFastBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const roleVal = document.getElementById('apply-role') ? document.getElementById('apply-role').value : 'Career Opportunity';
      const nameVal = document.getElementById('apply-name') ? document.getElementById('apply-name').value.trim() : '';

      let text = `Hi OTC Careers Team, I would like to apply for the position of "${roleVal}".`;
      if (nameVal) {
        text += ` My name is ${nameVal}.`;
      }
      text += ` Could you please advise on the interview process? Thank you!`;

      const waUrl = `https://api.whatsapp.com/send?phone=60125882263&text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
    });
  }

})();
