/* ==========================================
   BIZCELL - Main JavaScript
   ========================================== */

window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    loader.classList.add('fade-out');
  }
});

document.addEventListener('DOMContentLoaded', () => {


  /* ---- NAVBAR: Sticky + Scroll class ---- */
  const navbar = document.getElementById('navbar');
  const scrollThreshold = 60;

  function handleNavScroll() {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ---- HAMBURGER / MOBILE NAV ---- */
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function openMobileNav() {
    hamburger.classList.add('active');
    mobileNav.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav();
  });
  mobileOverlay.addEventListener('click', closeMobileNav);
  document.querySelectorAll('.mobile-nav a').forEach(a => a.addEventListener('click', closeMobileNav));

  /* ---- HERO SLIDER ---- */
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  let current  = 0;
  let heroInterval;

  function goToSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startHeroSlider() {
    heroInterval = setInterval(() => { goToSlide(current + 1); }, 4500);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(heroInterval);
      goToSlide(i);
      startHeroSlider();
    });
  });

  // Init first slide
  slides[0].classList.add('active');
  dots[0].classList.add('active');
  startHeroSlider();

  /* ---- TESTIMONIALS SLIDER (Enhanced UX) ---- */
  const testiSlider = document.querySelector('.testi-slider');
  const testiCards  = document.querySelectorAll('.testi-card');
  const testiDots   = document.querySelectorAll('.testi-dot');
  const prevBtn     = document.getElementById('testiPrev');
  const nextBtn     = document.getElementById('testiNext');

  let testiIndex    = 0; // Current first visible card index
  let testiInterval;

  function getTestiPerView() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 992) return 2;
    return 3;
  }

  function goToTesti(index) {
    const perView = getTestiPerView();
    const maxIndex = testiCards.length - perView;

    // Use boundary checks
    if (index < 0) index = 0;
    if (index > maxIndex) index = maxIndex;

    testiIndex = index;
    const cardWidth = 100 / perView;
    testiSlider.style.transform = `translateX(-${testiIndex * cardWidth}%)`;

    // Update Dots (approximate page mapping)
    const totalPages = Math.ceil(testiCards.length / perView);
    const currentPage = Math.floor(testiIndex / perView);
    testiDots.forEach((d, i) => d.classList.toggle('active', i === currentPage));
  }

  prevBtn.addEventListener('click', () => {
    clearInterval(testiInterval);
    if (testiIndex > 0) {
      goToTesti(testiIndex - 1);
    } else {
      // Loop or just stay (Stay is usually more professional)
      goToTesti(testiCards.length - getTestiPerView());
    }
    startTestiSlider();
  });

  nextBtn.addEventListener('click', () => {
    clearInterval(testiInterval);
    const perView = getTestiPerView();
    if (testiIndex < testiCards.length - perView) {
      goToTesti(testiIndex + 1);
    } else {
      goToTesti(0);
    }
    startTestiSlider();
  });

  testiDots.forEach((d, i) => {
    d.addEventListener('click', () => {
      clearInterval(testiInterval);
      const perView = getTestiPerView();
      goToTesti(i * perView);
      startTestiSlider();
    });
  });

  function startTestiSlider() {
    testiInterval = setInterval(() => {
      const perView = getTestiPerView();
      if (testiIndex < testiCards.length - perView) {
        goToTesti(testiIndex + 1);
      } else {
        goToTesti(0);
      }
    }, 5000);
  }


  // Set card widths dynamically
  function resizeTestiCards() {
    const perView = getTestiPerView();
    testiCards.forEach(c => { c.style.minWidth = `${100 / perView}%`; });
    goToTesti(0);
  }

  window.addEventListener('resize', resizeTestiCards);
  resizeTestiCards();
  goToTesti(0);
  startTestiSlider();

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- SMOOTH SCROLL for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--navbar-height')) || 70;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  /* ---- ACTIVE NAV LINK on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-menu a[href^="#"], .mobile-nav a[href^="#"]');

  function highlightNav() {
    let scrollPos = window.scrollY + 100;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(a => a.classList.remove('active-link'));
        document.querySelectorAll(`[href="#${sec.id}"]`).forEach(a => a.classList.add('active-link'));
      }
    });
  }
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ---- CONTACT FORM HANDLING ---- */
  const contactForm = document.getElementById('mainContactForm');
  const formResponse = document.getElementById('formResponse');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      // Simulate loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Sending...';
      
      // Basic validation
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      
      if (!name || !email) {
        showResponse('Please fill in all required fields.', 'error');
        resetBtn();
        return;
      }

      // Simulate API call
      setTimeout(() => {
        showResponse('Thank you! Your message has been sent successfully.', 'success');
        contactForm.reset();
        resetBtn();
      }, 1500);

      function resetBtn() {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }

      function showResponse(msg, type) {
        formResponse.textContent = msg;
        formResponse.className = `form-response ${type}`;
        
        // Clear message after 5 seconds
        setTimeout(() => {
          formResponse.textContent = '';
          formResponse.className = 'form-response';
        }, 5000);
      }
    });
  }

});
