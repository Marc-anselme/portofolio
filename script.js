/* ── Hamburger menu ── */
const toggle = document.querySelector('.nav-toggle');
const drawer = document.querySelector('.nav-drawer');

toggle.addEventListener('click', () => {
  const isOpen = drawer.classList.toggle('open');
  toggle.classList.toggle('open', isOpen);
  toggle.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

drawer.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    drawer.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

document.addEventListener('click', e => {
  if (!drawer.contains(e.target) && !toggle.contains(e.target)) {
    drawer.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ── Scroll reveal ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.service-card, .portfolio-item').forEach(el => observer.observe(el));

/* ── Contact form ── */
function handleSubmit() {
  const fname   = document.getElementById('fname').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!fname || !email || !message) {
    alert('Veuillez remplir au minimum votre prénom, email et message.');
    return;
  }

  const btn = document.querySelector('.btn-submit');
  btn.textContent = 'Envoi en cours…';
  btn.disabled = true;

  setTimeout(() => {
    document.querySelectorAll('.contact-form-wrap input, .contact-form-wrap textarea')
      .forEach(el => el.value = '');
    document.getElementById('form-success').style.display = 'block';
    btn.textContent = 'Envoyer le message';
    btn.disabled = false;
  }, 1200);
}