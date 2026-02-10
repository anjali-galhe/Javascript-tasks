// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  const shown = navLinks.style.display === 'flex';
  navLinks.style.display = shown ? '' : 'flex';
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // hide mobile menu after click
    if (window.innerWidth < 720) navLinks.style.display = '';
  });
});

// Contact form validation and demo submit
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // simple validation
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMsg.style.color = 'crimson';
    formMsg.textContent = 'Please fill all fields.';
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    formMsg.style.color = 'crimson';
    formMsg.textContent = 'Please enter a valid email.';
    return;
  }

  // simulate sending...
  formMsg.style.color = 'green';
  formMsg.textContent = 'Sending…';

  // simulate network delay (demo only)
  setTimeout(() => {
    formMsg.textContent = 'Thanks! We received your message. We will reach out soon.';
    form.reset();
  }, 800);
});

// auto year in footer
document.getElementById('year').textContent = new Date().getFullYear();
