// Smooth scroll for nav links
const navLinks = document.querySelectorAll('.nav-link');
const header = document.querySelector('.header');

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    const headerHeight = header.offsetHeight;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight + 4;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    });
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const updateActiveLink = () => {
  let currentId = '';
  const offset = header.offsetHeight + 40;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - offset;
    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
};

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

// Scroll-triggered animations for cards
const observerOptions = {
  threshold: 0.2,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : 0;
      setTimeout(() => {
        el.classList.add('visible');
      }, delay);
      revealObserver.unobserve(el);
    }
  });
}, observerOptions);

const cards = document.querySelectorAll('.skill-card, .project-card');
cards.forEach((card) => revealObserver.observe(card));

// Scroll-to-top button
const scrollTopBtn = document.querySelector('.scroll-top');

const toggleScrollTopBtn = () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
};

window.addEventListener('scroll', toggleScrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Fake contact form submit
const form = document.querySelector('.contact-form');
const statusEl = document.querySelector('.form-status');

form.addEventListener('submit', () => {
  statusEl.textContent = 'Message sent! (This is a demo interaction, connect it to your backend.)';
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navList.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
  });
});
