/* ============================================================
   Oni Abiodun Ebenezer — Portfolio
   Vanilla JavaScript (replaces React + Framer Motion logic)
   ============================================================ */
(function () {
  'use strict';

  /* ----- 1. Navigation data (must match the <data-nav> list in HTML) ----- */
  var NAV_ITEMS = [
    { id: 'about', label: 'About' },
    { id: 'journey', label: 'Journey' },
    { id: 'specialties', label: 'Music' },
    { id: 'credits', label: 'Credits' },
    { id: 'productions', label: 'Productions' },
    { id: 'band', label: 'Band' },
    { id: 'tour', label: 'UK Tour' },
    { id: 'contact', label: 'Contact' }
  ];

  /* ----- 2. Smooth scroll helper ----- */
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ----- 3. Navbar: scrolled state + section spy ----- */
  var navbar = document.getElementById('navbar');
  var navLinks = document.querySelectorAll('[data-nav]');
  var mobileLinks = document.querySelectorAll('[data-nav-mobile]');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    // Scrolled style
    if (y > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Section spy — find the section whose top is closest to (but <=) 140px
    var current = 'about';
    var bestTop = -Infinity;
    for (var i = 0; i < NAV_ITEMS.length; i++) {
      var el = document.getElementById(NAV_ITEMS[i].id);
      if (!el) continue;
      var top = el.getBoundingClientRect().top;
      if (top <= 140 && top > bestTop) {
        bestTop = top;
        current = NAV_ITEMS[i].id;
      }
    }

    for (var j = 0; j < navLinks.length; j++) {
      if (navLinks[j].getAttribute('data-nav') === current) {
        navLinks[j].classList.add('active');
      } else {
        navLinks[j].classList.remove('active');
      }
    }
    for (var k = 0; k < mobileLinks.length; k++) {
      if (mobileLinks[k].getAttribute('data-nav-mobile') === current) {
        mobileLinks[k].classList.add('active');
      } else {
        mobileLinks[k].classList.remove('active');
      }
    }

    // Hero parallax — move background slightly slower than scroll
    var heroBg = document.getElementById('hero-bg');
    if (heroBg && y < window.innerHeight) {
      heroBg.style.transform = 'translateY(' + (y * 0.4) + 'px) scale(1.05)';
    }
  }

  /* ----- 4. Mobile menu toggle ----- */
  var toggle = document.getElementById('navbar-toggle');
  var mobileMenu = document.getElementById('navbar-mobile');

  function closeMobileMenu() {
    toggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function toggleMobileMenu() {
    var isOpen = toggle.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  if (toggle) {
    toggle.addEventListener('click', toggleMobileMenu);
  }

  /* ----- 5. Wire up every nav button (desktop + mobile + brand) ----- */
  function wireNavButtons() {
    // Brand → scroll to top
    var brand = document.getElementById('navbar-brand');
    if (brand) brand.addEventListener('click', scrollTop);

    // Desktop nav buttons
    var navBtns = document.querySelectorAll('[data-nav]');
    for (var i = 0; i < navBtns.length; i++) {
      navBtns[i].addEventListener('click', function () {
        closeMobileMenu();
        scrollToId(this.getAttribute('data-nav'));
      });
    }

    // Mobile nav buttons
    var mobileBtns = document.querySelectorAll('[data-nav-mobile]');
    for (var j = 0; j < mobileBtns.length; j++) {
      mobileBtns[j].addEventListener('click', function () {
        closeMobileMenu();
        scrollToId(this.getAttribute('data-nav-mobile'));
      });
    }

    // Hero CTAs
    var heroTour = document.getElementById('hero-cta-tour');
    if (heroTour) heroTour.addEventListener('click', function () { scrollToId('tour'); });
    var heroCredits = document.getElementById('hero-cta-credits');
    if (heroCredits) heroCredits.addEventListener('click', function () { scrollToId('credits'); });
    var heroScroll = document.getElementById('hero-scroll');
    if (heroScroll) heroScroll.addEventListener('click', function () { scrollToId('about'); });

    // Footer / contact CTAs
    var bookNowBtns = document.querySelectorAll('[data-action="book-now"]');
    for (var k = 0; k < bookNowBtns.length; k++) {
      bookNowBtns[k].addEventListener('click', function () { scrollToId('contact'); });
    }
  }

  /* ----- 6. Scroll reveal (replaces Framer Motion whileInView) ----- */
  function initReveal() {
    var reveals = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      // Fallback: just show everything
      for (var i = 0; i < reveals.length; i++) {
        reveals[i].classList.add('is-visible');
      }
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          observer.unobserve(entries[i].target);
        }
      }
    }, {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.05
    });
    for (var j = 0; j < reveals.length; j++) {
      observer.observe(reveals[j]);
    }
  }

  /* ----- 7. Update footer year ----- */
  function updateYear() {
    var els = document.querySelectorAll('[data-year]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = String(new Date().getFullYear());
    }
  }

  /* ----- 8. Boot ----- */
  function init() {
    wireNavButtons();
    initReveal();
    updateYear();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Close mobile menu on resize past the breakpoint
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) closeMobileMenu();
    });

    // Close mobile menu on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
