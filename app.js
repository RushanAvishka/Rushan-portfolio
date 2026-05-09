/* ─── JS for Rushan Avishka Portfolio ─── */

// ── Theme Toggle
const html = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('ra-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('ra-theme', next);
});

// ── Custom Cursor
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
document.addEventListener('mousemove', e => {
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, .skill-item, .info-card, .creative-card').forEach(el => {
  el.addEventListener('mouseenter', () => ring.style.transform = 'translate(-50%,-50%) scale(1.6)');
  el.addEventListener('mouseleave', () => ring.style.transform = 'translate(-50%,-50%) scale(1)');
});

// ── Particles
(function createParticles() {
  const bg = document.getElementById('particles-bg');
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const delay = Math.random() * 8;
    const dur = Math.random() * 12 + 8;
    const opacity = Math.random() * 0.4 + 0.05;
    const colors = ['rgba(59,130,246,VAL)', 'rgba(96,165,250,VAL)', 'rgba(6,182,212,VAL)', 'rgba(255,255,255,VAL)'];
    const color = colors[Math.floor(Math.random() * colors.length)].replace('VAL', opacity);
    p.style.cssText = `position:absolute;width:${size}px;height:${size}px;background:${color};border-radius:50%;left:${x}%;bottom:-10px;animation:rise ${dur}s ${delay}s linear infinite`;
    bg.appendChild(p);
  }
  const style = document.createElement('style');
  style.textContent = `@keyframes rise{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-110vh) scale(0);opacity:0}}`;
  document.head.appendChild(style);
})();

// ── Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveNav();
});

// ── Hamburger
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '';
  spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// ── Active nav on scroll
function updateActiveNav() {
  const sections = ['home', 'about', 'skills', 'work', 'creative', 'contact'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === current);
  });
}

// ── Role Typing Animation
const roles = ['IT Specialist', 'Software Developer', 'Photographer', 'Videographer', 'Travel Creator', 'Entrepreneur'];
let rIdx = 0, cIdx = 0, deleting = false;
const roleEl = document.getElementById('role-dynamic');
function typeRole() {
  const current = roles[rIdx];
  if (!deleting) {
    roleEl.textContent = current.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === current.length) { deleting = true; setTimeout(typeRole, 1800); return; }
  } else {
    roleEl.textContent = current.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; }
  }
  setTimeout(typeRole, deleting ? 60 : 90);
}
setTimeout(typeRole, 1000);

// ── Intersection Observer for Reveals
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── Skill Bars
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
const skillsSection = document.getElementById('skills');
if (skillsSection) skillObs.observe(skillsSection);

// ── Counter Animation
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 35);
}
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num[data-count]').forEach(animateCounter);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const aboutSection = document.getElementById('about');
if (aboutSection) counterObs.observe(aboutSection);

// ── Contact Form
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-submit');
  const txt = document.getElementById('btn-submit-text');
  const ico = document.getElementById('btn-submit-icon');
  btn.disabled = true;
  txt.textContent = 'Sending...';
  ico.className = 'fas fa-spinner fa-spin';
  setTimeout(() => {
    document.getElementById('contact-form').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
  }, 1500);
}

// ── Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Hero parallax on mouse
const heroVisual = document.getElementById('hero-visual');
document.addEventListener('mousemove', e => {
  if (!heroVisual) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 16;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  heroVisual.style.transform = `translate(${x}px, ${y}px)`;
});
