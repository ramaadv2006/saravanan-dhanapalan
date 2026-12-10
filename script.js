/**
 * Saravanan Dhanapalan Portfolio
 * Next-Next Sequential Scroll Reveal Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. SEQUENTIAL SCROLL REVEAL OBSERVER
  // Elements with .reveal-item appear one after another as you scroll into their section
  const revealElements = document.querySelectorAll('.reveal-item');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -35px 0px',
    threshold: 0.08
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, keep in place smoothly
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Initial trigger for top items in viewport on initial load
  setTimeout(() => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 30) {
        el.classList.add('revealed');
      }
    });
  }, 120);

  // 2. SCROLL PROGRESS BAR, HEADER COMPACTING & CACHED SCROLLSPY (rAF-Throttled)
  const progressBar = document.getElementById('progressBar');
  const navbar = document.getElementById('navbar');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  let sectionBounds = [];
  let maxScroll = 1;
  let scrollTicking = false;

  function cacheLayoutMetrics() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - document.documentElement.clientHeight);
    sectionBounds = sections.map(sec => ({
      id: sec.getAttribute('id'),
      top: sec.offsetTop,
      bottom: sec.offsetTop + sec.offsetHeight
    }));
  }

  function onScrollFrame() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 35);
    }

    const scrollPos = scrollTop + 130;
    for (let i = 0; i < sectionBounds.length; i++) {
      const s = sectionBounds[i];
      if (scrollPos >= s.top && scrollPos < s.bottom) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${s.id}`);
        });
        break;
      }
    }

    scrollTicking = false;
  }

  cacheLayoutMetrics();
  window.addEventListener('resize', cacheLayoutMetrics, { passive: true });
  window.addEventListener('load', cacheLayoutMetrics, { passive: true });

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });

  // 4. MOBILE HAMBURGER MENU TOGGLE
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        mobileDrawer.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.add('open');
        menuToggle.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
      }
    });

    // Close mobile drawer when link clicked
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (navbar && !navbar.contains(e.target)) {
        mobileDrawer.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 5. SMOOTH SCROLL WITH HEADER OFFSET
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 75;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Reveal target section items immediately on anchor navigation
        targetElement.querySelectorAll('.reveal-item').forEach(el => {
          el.classList.add('revealed');
          revealObserver.unobserve(el);
        });
      }
    });
  });

  // 6. PERMANENT BACKGROUND CANVAS ANIMATION (Fast Pre-Rendered Particle Sprites)
  const canvas = document.getElementById('ambientCanvas');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (canvas && !reducedMotionQuery.matches) {
    const ctx = canvas.getContext('2d', { alpha: true });
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    const colors = [
      '254, 214, 159', // Peach Yellow
      '255, 223, 186', // Luminous Light Peach
      '244, 190, 120', // Warm Amber
      '230, 160, 80'   // Golden Honey
    ];

    // Pre-render radial sprites once (avoids per-frame gradient allocation)
    const spriteSize = 24;
    const halfSprite = spriteSize / 2;
    const sprites = colors.map(rgb => {
      const off = document.createElement('canvas');
      off.width = spriteSize;
      off.height = spriteSize;
      const octx = off.getContext('2d');
      const grad = octx.createRadialGradient(halfSprite, halfSprite, 0, halfSprite, halfSprite, halfSprite);
      grad.addColorStop(0, `rgba(${rgb}, 0.9)`);
      grad.addColorStop(0.38, `rgba(${rgb}, 0.4)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, spriteSize, spriteSize);
      return off;
    });

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 18 : 32;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: (Math.random() * 6 + 7),
        baseAlpha: Math.random() * 0.38 + 0.16,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(Math.random() * 0.34 + 0.14),
        sprite: sprites[i % sprites.length]
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (hasFinePointer) {
      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      }, { passive: true });
    }

    let lastFrameTime = 0;
    const minFrameMs = isMobile ? 33 : 20; // Cap ~30fps mobile / ~50fps desktop for ultra-smooth scrolling

    function animateParticles(now) {
      if (!document.hidden && now - lastFrameTime >= minFrameMs) {
        lastFrameTime = now;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.pulse += p.pulseSpeed;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.pulse) * 0.18;

          if (hasFinePointer) {
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            const distSq = dx * dx + dy * dy;
            if (distSq < 11000 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (105 - dist) / 105;
              p.x += (dx / dist) * force * 1.1;
              p.y += (dy / dist) * force * 1.1;
            }
          }

          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          ctx.globalAlpha = Math.max(0.08, Math.min(0.75, p.baseAlpha + Math.sin(p.pulse) * 0.14));
          ctx.drawImage(p.sprite, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        }
        ctx.globalAlpha = 1;
      }

      requestAnimationFrame(animateParticles);
    }

    requestAnimationFrame(animateParticles);
  }

  // 7. SHARED CONTACT INQUIRY FORM HANDLER -> WHATSAPP 9444054299 & EMAIL
  function bindInquiryForm(formId, statusId, fieldPrefix) {
    const form = document.getElementById(formId);
    const statusBox = document.getElementById(statusId);
    if (!form || !statusBox) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById(`${fieldPrefix}Name`).value.trim();
      const email = document.getElementById(`${fieldPrefix}Email`).value.trim();
      const phone = document.getElementById(`${fieldPrefix}Phone`).value.trim();
      const purpose = document.getElementById(`${fieldPrefix}Purpose`).value.trim();

      if (!name || !email || !phone || !purpose) return;

      const message =
        `New Inquiry - Saravanan Dhanapalan Official Website\n\n` +
        `Name: ${name}\n` +
        `Email Address: ${email}\n` +
        `Phone Number: ${phone}\n` +
        `Purpose of Contact: ${purpose}`;

      const waUrl = `https://wa.me/919444054299?text=${encodeURIComponent(message)}`;
      const mailSubject = encodeURIComponent(`Website Inquiry from ${name}`);
      const mailBody = encodeURIComponent(message);
      const mailUrl = `mailto:office@saravanandhanapalan.com?subject=${mailSubject}&body=${mailBody}`;

      statusBox.textContent = '';
      const msgText = document.createTextNode(
        `Thank you, ${name}. Your inquiry is ready to send:`
      );
      const actions = document.createElement('div');
      actions.className = 'status-actions';

      const waLink = document.createElement('a');
      waLink.href = waUrl;
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.textContent = 'Send via WhatsApp (+91 9444054299)';

      const mailLink = document.createElement('a');
      mailLink.href = mailUrl;
      mailLink.textContent = 'Send via Email (office@saravanandhanapalan.com)';

      actions.appendChild(waLink);
      actions.appendChild(mailLink);
      statusBox.appendChild(msgText);
      statusBox.appendChild(actions);
      statusBox.classList.add('show');

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }

  bindInquiryForm('contactInquiryForm', 'formStatus', 'contact');
  bindInquiryForm('modalInquiryForm', 'modalFormStatus', 'modal');

  // 8. INTERACTIVE 3D TILT & PEACH SPOTLIGHT ON CARDS
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${px}%`);
        card.style.setProperty('--mouse-y', `${py}%`);

        const rotateY = ((x / rect.width) - 0.5) * 4;
        const rotateX = (0.5 - (y / rect.height)) * 4;
        card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 9. POP-UP MODALS (QUICK INQUIRY POP-UP & PORTRAIT LIGHTBOX POP-UP)
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  const openInquiryBtn = document.getElementById('openInquiryModal');
  if (openInquiryBtn) {
    openInquiryBtn.addEventListener('click', () => openModal('inquiryModal'));

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const fabObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          openInquiryBtn.classList.toggle('fab-hidden', entry.isIntersecting);
        });
      }, { threshold: 0.12 });
      fabObserver.observe(contactSection);
    }
  }

  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  document.querySelectorAll('.zoomable-portrait').forEach(frame => {
    frame.addEventListener('click', () => {
      const img = frame.querySelector('img');
      if (img && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Saravanan Dhanapalan';
        if (lightboxCaption) {
          lightboxCaption.textContent = frame.dataset.caption || 'Saravanan Dhanapalan';
        }
        openModal('lightboxModal');
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(document.getElementById(btn.getAttribute('data-close-modal')));
    });
  });

  document.querySelectorAll('.luxury-modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.luxury-modal-overlay.open').forEach(closeModal);
    }
  });
});
