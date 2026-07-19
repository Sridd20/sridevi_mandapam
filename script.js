// ============================================================
//  Sri Devi Community Hall — Website JavaScript
//  Animations, Interactions, Form Handling
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Hero BG Parallax Load ──────────────────────────────
  const heroBg = document.getElementById('hero-bg');
  if (heroBg) {
    heroBg.style.backgroundImage = "url('hero.png')";
    setTimeout(() => heroBg.classList.add('loaded'), 100);
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      heroBg.style.transform = `translateY(${scrollY * 0.35}px) scale(1)`;
    }, { passive: true });
  }

  // ── Navbar Scroll Effect ───────────────────────────────
  const navbar = document.getElementById('navbar');
  const scrollHandler = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', scrollHandler, { passive: true });
  scrollHandler();

  // ── Hamburger / Mobile Nav ─────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    hamburger.setAttribute('aria-expanded', menuOpen);
    if (menuOpen) {
      mobileNav.classList.add('open');
      mobileNav.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    } else {
      closeMobileNav();
    }
  });

  const mobileNavLinks = mobileNav.querySelectorAll('a');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => closeMobileNav());
  });

  function closeMobileNav() {
    menuOpen = false;
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!mobileNav.classList.contains('open')) {
        mobileNav.style.display = 'none';
      }
    }, 400);
  }

  // ── Smooth Scroll for anchor links ────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Scroll Reveal (Intersection Observer) ─────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  // Stagger animation for grid children
  const staggerParents = [
    '.amenities-grid',
    '.packages-grid',
    '.testimonials-grid',
    '.gallery-grid'
  ];

  staggerParents.forEach(selector => {
    const parent = document.querySelector(selector);
    if (!parent) return;
    parent.querySelectorAll('.reveal, .amenity-card, .package-card, .testimonial-card, .gallery-item').forEach((child, i) => {
      child.dataset.delay = i * 100;
    });
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Gallery Lightbox ───────────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(item => {
    const openLightbox = () => {
      const src = item.dataset.src;
      const alt = item.querySelector('img').alt;
      if (src) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    };

    item.addEventListener('click', openLightbox);
    item.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox();
      }
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxClose.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') closeLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ── Counter Animation (Hero Stats) ────────────────────
  const counters = document.querySelectorAll('.hero-stat .num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const raw = el.textContent.trim();
    const isPlus = raw.endsWith('+');
    const numStr = raw.replace(/[^0-9]/g, '');
    const target = parseInt(numStr, 10);
    if (isNaN(target)) return;

    let current = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString('en-IN') + (isPlus ? '+' : '');
    }, 16);
  }

  // ── Booking Form ───────────────────────────────────────
  const bookingForm = document.getElementById('booking-form');
  const formSuccess = document.getElementById('form-success');
  const successPhoneDisplay = document.getElementById('success-phone-display');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const eventDate = document.getElementById('event-date').value;
      const eventType = document.getElementById('event-type').value;

      if (!name || !phone || !eventDate || !eventType) {
        shakeForm();
        return;
      }

      // Show success
      const submitBtn = document.getElementById('form-submit-btn');
      submitBtn.textContent = '⏳ Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        bookingForm.style.display = 'none';
        successPhoneDisplay.textContent = phone;
        formSuccess.classList.add('show');

        // Also build WhatsApp message
        const waMessage = encodeURIComponent(
          `Hello Sri Devi Community Hall! 🙏\n\nI would like to enquire about booking the hall.\n\nName: ${name}\nPhone: ${phone}\nEvent Date: ${eventDate}\nEvent Type: ${eventType}\n\nPlease contact me.`
        );
        const waLink = `https://wa.me/919847992189?text=${waMessage}`;

        const waBtn = document.createElement('a');
        waBtn.href = waLink;
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        waBtn.id = 'form-whatsapp-btn';
        waBtn.style.cssText = 'display:inline-block;margin-top:20px;background:linear-gradient(135deg,#25D366,#128C7E);color:white;padding:14px 32px;border-radius:50px;font-weight:600;font-size:0.9rem;text-decoration:none;transition:transform 0.3s,box-shadow 0.3s;';
        waBtn.innerHTML = '💬 Continue on WhatsApp';
        waBtn.addEventListener('mouseenter', () => { waBtn.style.transform = 'translateY(-3px)'; waBtn.style.boxShadow = '0 8px 25px rgba(37,211,102,0.4)'; });
        waBtn.addEventListener('mouseleave', () => { waBtn.style.transform = ''; waBtn.style.boxShadow = ''; });
        formSuccess.appendChild(waBtn);
      }, 1200);
    });
  }

  function shakeForm() {
    const formWrap = document.querySelector('.contact-form-wrap');
    formWrap.style.animation = 'none';
    formWrap.style.transform = 'translateX(-8px)';
    setTimeout(() => {
      formWrap.style.transform = 'translateX(8px)';
      setTimeout(() => {
        formWrap.style.transform = 'translateX(-5px)';
        setTimeout(() => {
          formWrap.style.transform = 'translateX(0)';
          formWrap.style.transition = 'transform 0.3s ease';
        }, 100);
      }, 100);
    }, 100);
  }

  // ── Active Nav Link Highlight ──────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--gold-light)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => sectionObserver.observe(section));

  // ── Package Button scroll to booking form ─────────────
  document.querySelectorAll('.package-btn').forEach(btn => {
    if (btn.tagName === 'A' && !btn.href.startsWith('tel:')) return;
  });

  // ── Floating phone pulse on hover ─────────────────────
  const floatingBtn = document.getElementById('floating-whatsapp');
  if (floatingBtn) {
    floatingBtn.addEventListener('mouseenter', () => {
      floatingBtn.style.animation = 'none';
    });
    floatingBtn.addEventListener('mouseleave', () => {
      floatingBtn.style.animation = 'float-phone 3s ease-in-out infinite';
    });
  }

  // ── Set min date for event date picker ─────────────────
  const dateInput = document.getElementById('event-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  console.log('🪷 Sri Devi Community Hall website loaded successfully.');
});
