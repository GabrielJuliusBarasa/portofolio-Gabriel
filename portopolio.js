
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

// ─── THEME TOGGLE ───
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const body        = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
body.classList.add(savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const isLight = body.classList.contains('light');
  body.classList.toggle('light', !isLight);
  body.classList.toggle('dark', isLight);
  const newTheme = isLight ? 'dark' : 'light';
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

// ─── NAVBAR SCROLL ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ─── ACTIVE NAV LINK ON SCROLL ───
const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      allLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { threshold: 0.4, rootMargin: `-${68}px 0px 0px 0px` });

sections.forEach(s => sectionObserver.observe(s));

// ─── SCROLL REVEAL ANIMATIONS ───
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children in grids
      const delay = entry.target.dataset.delay || 0;
      entry.target.style.transitionDelay = delay + 'ms';
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

// Stagger grid children
function staggerChildren(parentSelector, childSelector, delayStep = 80) {
  document.querySelectorAll(parentSelector).forEach(parent => {
    parent.querySelectorAll(childSelector).forEach((child, i) => {
      child.dataset.delay = i * delayStep;
    });
  });
}

staggerChildren('.skills-grid', '.skill-category', 100);
staggerChildren('.projects-grid', '.project-card', 100);
staggerChildren('.edu-timeline', '.edu-item', 80);

document.querySelectorAll('[data-anim], .skill-category, .project-card, .edu-item').forEach(el => {
  revealObserver.observe(el);
});

// ─── SKILL BARS ANIMATION ───
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const w = bar.dataset.width;
        setTimeout(() => { bar.style.width = w + '%'; }, 300);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

// ─── CONTACT FORM (mailto fallback) ───
const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');
const submitBtn   = document.getElementById('submitBtn');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formNote.textContent = 'Mohon isi semua kolom.';
    formNote.className = 'form-note error';
    return;
  }

  if (!isValidEmail(email)) {
    formNote.textContent = 'Format email tidak valid.';
    formNote.className = 'form-note error';
    return;
  }

  // Build mailto link
  const subject  = encodeURIComponent(`Pesan dari ${name} via Portfolio`);
  const body     = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
  const mailto   = `mailto:barasaaku@gmail.com?subject=${subject}&body=${body}`;

  window.location.href = mailto;

  formNote.textContent = 'Membuka aplikasi email kamu... Terima kasih!';
  formNote.className = 'form-note';

  submitBtn.textContent = 'Terkirim ✓';
  submitBtn.disabled = true;

  setTimeout(() => {
    contactForm.reset();
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Kirim Pesan';
    submitBtn.disabled = false;
    formNote.textContent = '';
  }, 4000);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ─── BACK TO TOP ───
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.style.opacity = window.scrollY > 400 ? '1' : '0';
  backToTop.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── SMOOTH SCROLL for anchor links ───
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 68;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── INIT: trigger visible for already-in-view elements ───
window.addEventListener('load', () => {
  document.querySelectorAll('[data-anim]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('visible');
  });
});