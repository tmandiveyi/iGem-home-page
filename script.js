document.addEventListener('DOMContentLoaded', () => {

  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    const count = 30;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.bottom = '0';
      p.style.setProperty('--duration', (6 + Math.random() * 10) + 's');
      p.style.setProperty('--delay', (Math.random() * 8) + 's');
      p.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
      p.style.width = (2 + Math.random() * 4) + 'px';
      p.style.height = p.style.width;
      p.style.opacity = Math.random() * 0.5;
      if (Math.random() > 0.7) {
        p.style.background = 'var(--earth)';
      }
      particleContainer.appendChild(p);
    }
  }

  const revealTargets = document.querySelectorAll('.reveal, .reveal-child');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.classList.contains('reveal-child')) {
          const siblings = Array.from(el.parentElement.querySelectorAll('.reveal-child'));
          const idx = siblings.indexOf(el);
          setTimeout(() => {
            el.classList.add('visible');
          }, idx * 120);
        } else {
          el.classList.add('visible');
        }
        revealObserver.unobserve(el);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealTargets.forEach(el => revealObserver.observe(el));

  const heroCtaLink = document.querySelector('.hero__cta');
  if (heroCtaLink) {
    heroCtaLink.addEventListener('click', (e) => {
      const target = document.querySelector('#solution');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  const counters = document.querySelectorAll('.stat-card__number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el.closest('.stat-card')));

  const mobileDropdowns = document.querySelectorAll('.has-dropdown > a');
  mobileDropdowns.forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

});
