// Dynamic year in footer
(function setFooterYear() {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
})();

// Smooth scroll for links with .js-scroll
(function enableSmoothScroll() {
  const links = document.querySelectorAll('a.js-scroll[href^="#"], .js-scroll[data-scroll-target]');
  if (!links.length) return;

  links.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();

      let targetSelector = link.getAttribute('href');
      const explicitTarget = link.getAttribute('data-scroll-target');
      if (explicitTarget) targetSelector = explicitTarget;

      if (!targetSelector || targetSelector === '#') return;

      const target = document.querySelector(targetSelector);
      if (!target) return;

      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      const header = document.querySelector('.site-header');
      const toggle = document.querySelector('.nav-toggle');

      if (header && header.classList.contains('nav-open')) {
        header.classList.remove('nav-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
})();

// Mobile navigation toggle
(function setupMobileNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('primary-nav');

  if (!header || !toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
})();

// Scroll reveal
(function setupScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('reveal--visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach(el => observer.observe(el));
})();

// Fake contact form submission (demo only)
(function setupContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const statusEl = form.querySelector('.form-status');

  form.addEventListener('submit', event => {
    event.preventDefault();

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    const missing =
      !name?.value.trim() || !email?.value.trim() || !message?.value.trim();

    if (missing) {
      if (statusEl) {
        statusEl.textContent =
          'Please fill in your name, work email, and a short note about where automation might help.';
        statusEl.classList.remove('form-status--success');
        statusEl.classList.add('form-status--error');
      }
      return;
    }

    if (statusEl) {
      statusEl.textContent =
        'Thanks for your message. For this demo page nothing is sent anywhere — in a real project this would go to a shared inbox or CRM.';
      statusEl.classList.remove('form-status--error');
      statusEl.classList.add('form-status--success');
    }

    form.reset();
  });
})();
