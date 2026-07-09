/* ============================================================
   DIGITAL PEACOCK — script.js
   EmailJS auto-email + hand-drawn UI interactions
============================================================ */

/* ──────────────────────────────────────────
   EMAILJS CONFIGURATION
   ─────────────────────────────────────────
   SETUP (5 min, FREE):
   1. Go to https://www.emailjs.com → Sign up
   2. Add Email Service → connect Gmail/Outlook → note SERVICE_ID
   3. Create Email Template with variables:
        {{name}}, {{phone}}, {{email}},
        {{business}}, {{budget}}, {{message}}
      Set "To Email" = hello@digitalpeacock.co.in
      Set "Subject"  = New Audit Request from {{name}}
   4. Copy Template ID → EMAILJS_TEMPLATE_ID
   5. Account → API Keys → Copy Public Key → EMAILJS_PUBLIC_KEY
   ────────────────────────────────────────── */

const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← replace
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← replace
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← replace

const EMAILJS_CONFIGURED =
  EMAILJS_PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY'  &&
  EMAILJS_SERVICE_ID  !== 'YOUR_SERVICE_ID'  &&
  EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID';

/* ── Init EmailJS ── */
if (typeof emailjs !== 'undefined' && EMAILJS_CONFIGURED) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  const notice = document.getElementById('emailjs-setup-notice');
  if (notice) notice.classList.add('hidden');
}

/* ──────────────────────────────────────────
   CONTACT FORM — EmailJS submission
────────────────────────────────────────── */
const form      = document.getElementById('contact-form');
const submitBtn = document.getElementById('contact-submit-btn');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name     = document.getElementById('cf-name').value.trim();
    const phone    = document.getElementById('cf-phone').value.trim();
    const email    = document.getElementById('cf-email').value.trim();
    const business = document.getElementById('cf-business').value;
    const budget   = document.getElementById('cf-budget').value;
    const message  = document.getElementById('cf-message').value.trim();

    /* Validation */
    if (!name || !phone || !business) {
      setBtn('⚠️ Fill required fields!', '#ff4d4d', '#fff');
      resetBtn(3000);
      return;
    }

    setBtn('⏳ Sending…', '#2d5da1', '#fff', true);

    if (EMAILJS_CONFIGURED && typeof emailjs !== 'undefined') {
      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          name,
          phone,
          email:    email    || 'Not provided',
          business,
          budget:   budget   || 'Not specified',
          message:  message  || 'No additional message.',
          to_email: 'hello@digitalpeacock.co.in',
          sent_at:  new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        });

        setBtn('✅ Sent! We\'ll call you soon! 🎉', '#22aa55', '#fff');
        form.reset();
        confettiFlash();
        resetBtn(6000);

      } catch (err) {
        console.error('EmailJS error:', err);
        setBtn('❌ Failed — please call us!', '#ff4d4d', '#fff');
        resetBtn(5000);
      }
    } else {
      /* Fallback: mailto */
      const body = encodeURIComponent(
        `New Free Audit Request\n` +
        `========================\n` +
        `Name:     ${name}\n` +
        `Phone:    ${phone}\n` +
        `Email:    ${email || 'Not provided'}\n` +
        `Business: ${business}\n` +
        `Budget:   ${budget || 'Not specified'}\n` +
        `Goals:    ${message || 'Not provided'}\n`
      );
      const subject = encodeURIComponent(`Free Audit Request from ${name}`);
      window.open(
        `mailto:hello@digitalpeacock.co.in?subject=${subject}&body=${body}`,
        '_blank'
      );
      setBtn('📧 Email client opened!', '#22aa55', '#fff');
      form.reset();
      resetBtn(4000);
    }
  });
}

function setBtn(text, bg, color, disabled = false) {
  if (!submitBtn) return;
  submitBtn.textContent    = text;
  submitBtn.style.background = bg;
  submitBtn.style.color    = color;
  submitBtn.disabled       = disabled;
}

function resetBtn(delay) {
  setTimeout(() => {
    if (!submitBtn) return;
    submitBtn.textContent    = '🚀 Send + Claim Free Audit!';
    submitBtn.style.background = '';
    submitBtn.style.color    = '';
    submitBtn.disabled       = false;
  }, delay);
}

function confettiFlash() {
  /* Simple border flash to celebrate */
  const form = document.querySelector('.contact-form-wrap');
  if (!form) return;
  const original = form.style.boxShadow;
  form.style.boxShadow = '0 0 0 4px #22aa55, 8px 8px 0 0 #2d2d2d';
  setTimeout(() => { form.style.boxShadow = original; }, 1400);
}

/* ──────────────────────────────────────────
   HAMBURGER MOBILE MENU
────────────────────────────────────────── */
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu   = document.getElementById('mobile-menu');

if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    mobileMenu.setAttribute('aria-hidden', !open);
    hamburgerBtn.setAttribute('aria-expanded', open);
  });

  /* Close on nav link click */
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}

/* ──────────────────────────────────────────
   SMOOTH SCROLL
────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ──────────────────────────────────────────
   FADE-UP SCROLL ANIMATIONS
────────────────────────────────────────── */
const observeEls = document.querySelectorAll('.card, .stat-bubble, .case-card, .why-card, .speech-bubble');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = e.target.classList.contains('tilt-pos')
          ? 'rotate(1deg) translateY(0)'
          : 'rotate(-1.5deg) translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  observeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = el.classList.contains('tilt-pos')
      ? 'rotate(1deg) translateY(20px)'
      : 'rotate(-1.5deg) translateY(20px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
    io.observe(el);
  });
}

/* ──────────────────────────────────────────
   NAV ACTIVE ON SCROLL
────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(l => {
    l.style.color = l.getAttribute('href') === `#${current}` ? '#ff4d4d' : '';
  });
}, { passive: true });
