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

  // 2. SCROLL PROGRESS BAR & STICKY HEADER COMPACTING
  const progressBar = document.getElementById('progressBar');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Live Peach-Yellow Progress Bar
    if (docHeight > 0 && progressBar) {
      const progress = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${progress}%`;
    }

    // Header compaction on scroll
    if (navbar) {
      if (scrollTop > 35) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // ScrollSpy active link update
    updateActiveNavLink();
  }, { passive: true });

  // 3. SCROLLSPY (Highlight active section in top navbar)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 130;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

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
      }
    });
  });

  // 6. PERMANENT BACKGROUND CANVAS ANIMATION (Floating Peach & Amber Particles)
  // "website background la etha animation permanent ahh run agura mari panni kudu"
  const canvas = document.getElementById('ambientCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    const particleCount = Math.min(55, Math.floor(window.innerWidth / 24));
    const particles = [];
    const colors = [
      '254, 214, 159', // Peach Yellow
      '255, 223, 186', // Luminous Light Peach
      '244, 190, 120', // Warm Amber
      '230, 160, 80'   // Golden Honey
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 1.2,
        baseAlpha: Math.random() * 0.45 + 0.18,
        alpha: 0.3,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.025 + 0.012,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -(Math.random() * 0.38 + 0.16),
        rgb: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.pulse += p.pulseSpeed;
        p.alpha = p.baseAlpha + Math.sin(p.pulse) * 0.16;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.pulse) * 0.22;

        // Gentle reaction to cursor
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          const force = (110 - dist) / 110;
          p.x += (dx / dist) * force * 1.2;
          p.y += (dy / dist) * force * 1.2;
        }

        // Seamless boundary wrap
        if (p.y < -15) {
          p.y = height + 15;
          p.x = Math.random() * width;
        }
        if (p.x < -15) p.x = width + 15;
        if (p.x > width + 15) p.x = -15;

        // Render soft glowing particle
        const currentAlpha = Math.max(0.06, Math.min(0.85, p.alpha));
        const glowRad = p.radius * 3.2;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRad);
        grad.addColorStop(0, `rgba(${p.rgb}, ${currentAlpha})`);
        grad.addColorStop(0.35, `rgba(${p.rgb}, ${currentAlpha * 0.45})`);
        grad.addColorStop(1, `rgba(${p.rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRad, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animateParticles);
    }

    requestAnimationFrame(animateParticles);
  }

  // 7. SHARED CONTACT INQUIRY FORM HANDLER -> WHATSAPP 9444054299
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
        `New Inquiry - Saravanan Dhanapalan Portfolio\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone Number: ${phone}\n` +
        `Purpose: ${purpose}`;

      const waUrl = `https://wa.me/919444054299?text=${encodeURIComponent(message)}`;

      statusBox.textContent = '';
      const msgText = document.createTextNode(
        `Thank you, ${name}. Your inquiry is ready to send to +91 9444054299. `
      );
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Click here if WhatsApp did not open automatically';
      statusBox.appendChild(msgText);
      statusBox.appendChild(link);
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
