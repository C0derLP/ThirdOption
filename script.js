const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
if (menuIcon && navbar) {
  menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  };
}
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', () => {
    if (menuIcon) menuIcon.classList.remove('bx-x');
    if (navbar) navbar.classList.remove('active');
  });
});
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });
}
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');
if (sections.length && navLinks.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));
}
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Message sent!';
    btn.style.background = '#1F4D3A';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

// Scroll-reveal: add the "will-reveal" (hidden) class here in JS, then swap it
// for "revealed" once each element scrolls into view. If this script fails
// to run at all, elements never get will-reveal added and simply stay visible.
try {
  const revealEls = document.querySelectorAll(
    '.outcome-card, .speaker-card, .founder-card, .timeline-item, .ticket-card'
  );
  revealEls.forEach(el => el.classList.add('will-reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (i % 4) * 0.1 + 's';
        entry.target.classList.remove('will-reveal');
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));
} catch (err) {
  console.error('Reveal animation skipped:', err);
}

// Founder bio placeholders: select-all-on-focus so typing replaces the prompt text
document.querySelectorAll('.founder-name, .founder-title, .founder-bio').forEach(el => {
  el.addEventListener('focus', () => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  });
});