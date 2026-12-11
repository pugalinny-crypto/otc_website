/* =============================================
   OTC TRAINING — MAIN JS v2
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    

/* ==========================================
   CLIENT REVIEWS SLIDER
========================================== */

const reviewTrack = document.getElementById('review-track');
const reviewWindow = document.querySelector('.review-window');
const reviewPrev = document.getElementById('review-prev');
const reviewNext = document.getElementById('review-next');
const reviewDots = document.getElementById('review-dots');
const reviewCount = document.getElementById('review-count');

if (
    reviewTrack &&
    reviewWindow &&
    reviewPrev &&
    reviewNext &&
    reviewDots &&
    reviewCount
) {
    const reviewSlides = Array.from(
        reviewTrack.querySelectorAll('.review-slide')
    );

    let reviewIndex = 0;
    let reviewsPerPage = 3;
    let reviewPageCount = 1;
    let reviewResizeTimer;

    function getReviewsPerPage() {
        if (window.innerWidth <= 560) {
            return 1;
        }

        if (window.innerWidth <= 850) {
            return 2;
        }

        return 3;
    }

    function buildReviewDots() {
        reviewDots.innerHTML = '';

        for (let page = 0; page < reviewPageCount; page++) {
            const dot = document.createElement('button');

            dot.type = 'button';
            dot.className = 'review-dot';
            dot.setAttribute(
                'aria-label',
                `Show review ${page * reviewsPerPage + 1}`
            );

            dot.addEventListener('click', () => {
                reviewIndex = page;
                updateReviewSlider();
            });

            reviewDots.appendChild(dot);
        }
    }

    function updateReviewSlider() {
        const gap = parseFloat(
            window.getComputedStyle(reviewTrack).gap
        ) || 0;

        const slideWidth = reviewSlides[0]
            ? reviewSlides[0].getBoundingClientRect().width
            : 0;

        const offset = reviewIndex *
            reviewsPerPage *
            (slideWidth + gap);

        reviewTrack.style.transform =
            `translateX(-${offset}px)`;

        const dots = reviewDots.querySelectorAll('.review-dot');

        dots.forEach((dot, index) => {
            const isActive = index === reviewIndex;

            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-current', isActive ? 'true' : 'false');
        });

        const firstReview = reviewIndex * reviewsPerPage + 1;
        const lastReview = Math.min(
            firstReview + reviewsPerPage - 1,
            reviewSlides.length
        );

        reviewCount.textContent =
            `${String(firstReview).padStart(2, '0')}–${String(lastReview).padStart(2, '0')} / ${String(reviewSlides.length).padStart(2, '0')}`;

        reviewPrev.disabled = reviewIndex === 0;
        reviewNext.disabled = reviewIndex === reviewPageCount - 1;
    }

    function initialiseReviewSlider() {
        const previousPage = reviewIndex;

        reviewsPerPage = getReviewsPerPage();
        reviewPageCount = Math.ceil(
            reviewSlides.length / reviewsPerPage
        );

        reviewIndex = Math.min(
            Math.floor((previousPage * reviewsPerPage) / reviewsPerPage),
            reviewPageCount - 1
        );

        buildReviewDots();
        updateReviewSlider();
    }

    reviewPrev.addEventListener('click', () => {
        if (reviewIndex > 0) {
            reviewIndex--;
            updateReviewSlider();
        }
    });

    reviewNext.addEventListener('click', () => {
        if (reviewIndex < reviewPageCount - 1) {
            reviewIndex++;
            updateReviewSlider();
        }
    });

    window.addEventListener('resize', () => {
        clearTimeout(reviewResizeTimer);

        reviewResizeTimer = setTimeout(() => {
            initialiseReviewSlider();
        }, 150);
    });

    initialiseReviewSlider();
}

/* ==========================================
   HERO IMAGE SLIDER
========================================== */

const heroSlider = document.getElementById('hero-slider');

if (heroSlider) {
    const heroSlides = Array.from(
        heroSlider.querySelectorAll('.hero-slide')
    );

    const heroDots = Array.from(
        document.querySelectorAll('.hero-slider-dot')
    );

    if (heroSlides.length > 0) {
        let heroIndex = 0;
        let heroInterval;

        function showHeroSlide(index) {
            heroIndex = index;

            heroSlides.forEach((slide, i) => {
                const isActive = i === index;
                const offset = i - index;

                slide.classList.toggle('active', isActive);
                slide.setAttribute('aria-hidden', String(!isActive));
                slide.style.transform = `translateX(${offset * 100}%)`;
            });

            heroDots.forEach((dot, i) => {
                const isActive = i === index;

                dot.classList.toggle('active', isActive);
                dot.setAttribute(
                    'aria-pressed',
                    String(isActive)
                );
            });
        }

        function startHeroSlider() {
            clearInterval(heroInterval);

            heroInterval = setInterval(() => {
                const nextIndex =
                    (heroIndex + 1) % heroSlides.length;

                showHeroSlide(nextIndex);
            }, 4000);
        }

        // Click the dots to select an image
        heroDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                if (index < heroSlides.length) {
                    showHeroSlide(index);
                    startHeroSlider();
                }
            });
        });

        // Pause while the browser tab is hidden
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                clearInterval(heroInterval);
            } else {
                startHeroSlider();
            }
        });

        // Start the slider
        showHeroSlide(0);
        startHeroSlider();
    }
}


/* ---- LOADER ---- */
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('done'), 1600);
});

// Fallback in case load doesn't fire
setTimeout(() => loader && loader.classList.add('done'), 2200);

/* ---- NAV SCROLL ---- */
const nav = document.getElementById('nav');
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 40;
    nav.classList.toggle('scrolled', scrolled);
    btt.classList.toggle('visible', window.scrollY > 300);
}, { passive: true });
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---- HAMBURGER ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
});
navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
    });
});

/* ---- TICKER (duplicate for seamless loop) ---- */
const track = document.getElementById('ticker-track');
if (track) {
    // Already duplicated in HTML; pure CSS animation handles it
}

/* ---- SCROLL REVEAL ---- */
const revealSelectors = [
    '.offer-card', '.bento-item', '.num-item',
    '.pstep', '.sch-row:not(.sch-head)',
    '.award-card', '.review-card', '.eq-info',
    '.eq-form-box', '.ft-brand', '.ft-col',
    '.offer-head', '.cat-header', '.awards-head',
    '.reviews-head', '.sch-header', '.cat-item',
    '.process-left', '.eq-contact',
    // Section-level reveals
    '.about-overview-sec', '.about-overview-img-col', '.about-overview-text-col',
    '.offer', '.categories', '.bento-section', '.process', '.schedule',
    '.awards', '.reviews', '.enquiry', '.footer-main',
    '.oc-heading', '.oc-content', '.oc-image'
];
const allRevealEls = document.querySelectorAll(revealSelectors.join(','));

allRevealEls.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger siblings in the same parent
    const parent = el.parentElement;
    if (parent) {
        const sameClass = [...parent.children].filter(c => c.classList.contains(el.classList[1] || el.classList[0]));
        const idx = sameClass.indexOf(el);
        if (idx >= 0 && idx < 5) el.classList.add(`rd${idx + 1}`);
    }
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ---- NUMBER COUNTER (Hero Trust Bar & Stats Section) ---- */
const numVals = document.querySelectorAll('.num-val, .ht-num, .card-glass-value');
const numObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        if (isNaN(target)) return;
        const suffix = el.dataset.suffix || '';
        let start = 0;
        const duration = 1800;
        const startTime = performance.now();

        function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.floor(start + (target - start) * eased)}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        }

        requestAnimationFrame(tick);
        numObserver.unobserve(el);
    });
}, { threshold: 0.2 });

numVals.forEach(el => numObserver.observe(el));

/* ---- SMOOTH SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = nav.offsetHeight + 16;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - offset,
                behavior: 'smooth'
            });
        }
    });
});

/* ---- ENQUIRY FORM ---- */
const form = document.getElementById('eq-form');
const success = document.getElementById('eq-success');
const submit = document.getElementById('eq-submit');

if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('f-name').value.trim();
        const phone = document.getElementById('f-phone').value.trim();
        const email = document.getElementById('f-email').value.trim();
        const type = document.getElementById('f-type').value;

        const required = [
            ['f-name', name],
            ['f-phone', phone],
            ['f-email', email],
            ['f-type', type]
        ];

        let valid = true;
        required.forEach(([id, val]) => {
            const el = document.getElementById(id);
            if (!val) {
                el.style.borderColor = '#FF4444';
                el.addEventListener('input', () => {
                    el.style.borderColor = '';
                }, { once: true });
                valid = false;
            }
        });

        if (!valid) return;

        submit.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending...';
        submit.disabled = true;

        setTimeout(() => {
            form.reset();
            submit.innerHTML = 'Send Enquiry <i class="fa fa-paper-plane"></i>';
            submit.disabled = false;
            if (success) {
                success.style.display = 'flex';
                setTimeout(() => {
                    success.style.display = 'none';
                }, 5000);
            }
        }, 1800);
    });
}

/* ---- FOOTER NEWSLETTER ---- */
const ftSub = document.getElementById('ft-sub');
if (ftSub) {
    ftSub.addEventListener('submit', e => {
        e.preventDefault();
        const btn = ftSub.querySelector('button');
        const inp = document.getElementById('ft-email');
        if (inp.value.trim()) {
            inp.value = '';
            btn.textContent = '✓ Done!';
            setTimeout(() => {
                btn.textContent = 'Go';
            }, 3000);
        }
    });
}

/* ---- BENTO HOVER RIPPLE (subtle) ---- */
document.querySelectorAll('.bento-item').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x}%`);
        card.style.setProperty('--my', `${y}%`);
    });
});


/* ---- COMPOSE EMAIL MODAL (HOME & CONTACT PAGES) ---- */
const emailModal = document.getElementById('email-modal');
const emailModalClose = document.getElementById('email-modal-close');
const openModalTriggers = document.querySelectorAll('.ct-open-email-modal, #eq-email, #ct-send-email-btn');

function updateModalLinks() {
    const emailInput = document.getElementById('f-email');
    const userEmail = emailInput ? emailInput.value.trim() : '';
    const fromDisplay = document.getElementById('modal-from-val');

    if (fromDisplay) {
        fromDisplay.textContent = userEmail ? userEmail : 'Your email account';
    }

    const baseSubject = 'Training Enquiry - OTC Training Centre';
    let baseBody = 'Dear OTC Training Centre Team,\n\nI would like to enquire about your training programs.';
    if (userEmail) {
        baseBody += '\n\nSender Email: ' + userEmail;
    }
    baseBody += '\n\nThank you.';

    const gmailLink = document.getElementById('modal-opt-gmail');
    if (gmailLink) {
        gmailLink.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=info@otc.com.my&su=' + encodeURIComponent(baseSubject) + '&body=' + encodeURIComponent(baseBody);
    }

    const appLink = document.getElementById('modal-opt-app');
    if (appLink) {
        appLink.href = 'mailto:info@otc.com.my?subject=' + encodeURIComponent(baseSubject) + '&body=' + encodeURIComponent(baseBody);
    }

    const outlookLink = document.getElementById('modal-opt-outlook');
    if (outlookLink) {
        outlookLink.href = 'https://outlook.live.com/mail/0/deeplink/compose?to=info@otc.com.my&subject=' + encodeURIComponent(baseSubject) + '&body=' + encodeURIComponent(baseBody);
    }
}

function openEmailModal(e) {
    if (!emailModal) return;
    if (e) e.preventDefault();
    updateModalLinks();
    emailModal.classList.add('active');
    emailModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeEmailModal() {
    if (!emailModal) return;
    emailModal.classList.remove('active');
    emailModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

openModalTriggers.forEach(btn => {
    btn.addEventListener('click', openEmailModal);
});

if (emailModalClose) {
    emailModalClose.addEventListener('click', closeEmailModal);
}

if (emailModal) {
    emailModal.addEventListener('click', e => {
        if (e.target === emailModal) {
            closeEmailModal();
        }
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && emailModal.classList.contains('active')) {
            closeEmailModal();
        }
    });
}

// Copy email helper inside modal
document.querySelectorAll('.ct-copy-email').forEach(btn => {
    btn.addEventListener('click', e => {
        const email = btn.getAttribute('data-email') || 'info@otc.com.my';
        navigator.clipboard.writeText(email).then(() => {
            const toast = document.getElementById('ct-toast');
            if (toast) {
                const toastMsg = toast.querySelector('.ct-toast-msg');
                if (toastMsg) toastMsg.textContent = 'Copied ' + email + ' to clipboard!';
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 3000);
            } else {
                alert('Copied ' + email + ' to clipboard!');
            }
        });
    });
});

/* ==========================================
   FULLSCREEN HERO — BG SLIDESHOW + PARTICLES
========================================== */

// ---- Background image slideshow ----
(function () {
    const bgSlides = Array.from(document.querySelectorAll('.hero-bg-slide'));
    const bgDots   = Array.from(document.querySelectorAll('.hero-bg-dot'));
    if (!bgSlides.length) return;

    let bgIdx = 0;
    let bgTimer;

    function showBgSlide(idx) {
        bgSlides.forEach((s, i) => s.classList.toggle('active', i === idx));
        bgDots.forEach((d, i) => d.classList.toggle('active', i === idx));
        bgIdx = idx;
    }

    function nextBg() {
        showBgSlide((bgIdx + 1) % bgSlides.length);
    }

    function startBgAuto() {
        clearInterval(bgTimer);
        bgTimer = setInterval(nextBg, 5000);
    }

    bgDots.forEach((dot, i) => {
        dot.addEventListener('click', () => { showBgSlide(i); startBgAuto(); });
    });

    document.addEventListener('visibilitychange', () => {
        document.hidden ? clearInterval(bgTimer) : startBgAuto();
    });

    showBgSlide(0);
    startBgAuto();
}());

// ---- Canvas Particle System ----
(function () {
    const canvas = document.getElementById('heroParticles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let W, H, particles = [], animId;

    function resize() {
        const hero = canvas.closest('.hero');
        W = canvas.width  = hero ? hero.offsetWidth  : window.innerWidth;
        H = canvas.height = hero ? hero.offsetHeight : window.innerHeight;
    }

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function createParticle() {
        return {
            x: rand(0, W),
            y: rand(0, H),
            r: rand(0.8, 2.5),
            vx: rand(-0.3, 0.3),
            vy: rand(-0.5, -0.1),
            alpha: rand(0.15, 0.7),
            dAlpha: rand(0.001, 0.004) * (Math.random() > 0.5 ? 1 : -1),
            color: Math.random() > 0.6 ? '0,153,255' : '100,180,255',
        };
    }

    function init() {
        particles = [];
        const count = Math.min(Math.floor(W * H / 8000), 90);
        for (let i = 0; i < count; i++) particles.push(createParticle());
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
            p.x  += p.vx;
            p.y  += p.vy;
            p.alpha += p.dAlpha;
            if (p.alpha <= 0.08 || p.alpha >= 0.75) p.dAlpha *= -1;
            if (p.y < -5) { p.y = H + 5; p.x = rand(0, W); }
            if (p.x < -5 || p.x > W + 5) { p.x = rand(0, W); p.y = rand(0, H); }

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = `rgba(${p.color},1)`;
            ctx.shadowColor = `rgba(${p.color},0.6)`;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        animId = requestAnimationFrame(draw);
    }

    resize();
    init();
    draw();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => { resize(); init(); }, 200);
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) { cancelAnimationFrame(animId); }
        else { draw(); }
    });
}());

// ---- Video Modal Controller ----
(function () {
    const openBtn = document.getElementById('btn-open-video');
    const modal = document.getElementById('hero-video-modal');
    const closeBtn = document.getElementById('hero-video-close');
    const iframe = document.getElementById('hero-video-iframe');
    const videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'; // default corporate preview video

    if (!modal || !openBtn) return;

    function openModal() {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        if (iframe && !iframe.src) {
            iframe.src = videoUrl;
        }
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        if (iframe) {
            iframe.src = '';
        }
        document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}());

// ---- Scroll Down Smooth Anchor ----
(function () {
    const scrollBtn = document.getElementById('hero-scroll-down');
    if (!scrollBtn) return;
    scrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('about');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
}());

});
