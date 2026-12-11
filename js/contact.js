/* =================================================================
   CONTACT.JS — OTC Training Centre Contact Us Page Interactivity
   ================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------
     1. FAQ ACCORDION INTERACTION
     ------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.ct-faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.ct-faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close other FAQs if you want single-item accordion (or leave open)
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('open')) {
          otherItem.classList.remove('open');
          const otherBtn = otherItem.querySelector('.ct-faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('open');
        questionBtn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* -------------------------------------------------------------
     2. FAQ CATEGORY TABS FILTER
     ------------------------------------------------------------- */
  const tabs = document.querySelectorAll('.ct-faq-tab');
  const searchInput = document.getElementById('faq-search-input');
  const noResults = document.getElementById('faq-no-results');

  function filterFAQs() {
    const activeTab = document.querySelector('.ct-faq-tab.active');
    const category = activeTab ? activeTab.getAttribute('data-category') : 'all';
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    let visibleCount = 0;

    faqItems.forEach(item => {
      const itemCategory = item.getAttribute('data-category');
      const questionText = item.querySelector('.ct-faq-q-text')?.textContent.toLowerCase() || '';
      const answerText = item.querySelector('.ct-faq-answer-inner')?.textContent.toLowerCase() || '';

      const matchesCategory = category === 'all' || itemCategory === category;
      const matchesQuery = query === '' || questionText.includes(query) || answerText.includes(query);

      if (matchesCategory && matchesQuery) {
        item.style.display = 'block';
        visibleCount++;
      } else {
        item.style.display = 'none';
        item.classList.remove('open');
        const btn = item.querySelector('.ct-faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterFAQs();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterFAQs();
    });
  }

  /* -------------------------------------------------------------
     3. SCROLL REVEAL OBSERVER FOR .ab-reveal
     ------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.ab-reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ab-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('ab-visible'));
  }

  /* -------------------------------------------------------------
     4. COPY EMAIL TO CLIPBOARD WITH TOAST
     ------------------------------------------------------------- */
  const copyBtns = document.querySelectorAll('.ct-copy-email');
  const toast = document.getElementById('ct-toast');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'info@otc.com.my';

      navigator.clipboard.writeText(email).then(() => {
        showToast(`Copied ${email} to clipboard!`);
      }).catch(() => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied ${email} to clipboard!`);
      });
    });
  });

  function showToast(msg) {
    if (!toast) return;
    const toastMsg = toast.querySelector('.ct-toast-msg');
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

});
