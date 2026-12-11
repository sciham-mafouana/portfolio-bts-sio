// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));

// Lien actif dans la navigation
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

// Apparition au défilement (le contenu reste visible si le JavaScript est désactivé)
document.documentElement.classList.add('js');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Formulaire de contact : ouvre la messagerie avec le message pré-rempli
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const nom = form.nom.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const subject = encodeURIComponent('Contact portfolio – ' + nom);
  const body = encodeURIComponent(message + '\n\n' + nom + ' (' + email + ')');
  location.href = 'mailto:sciham.mafouana@gmail.com?subject=' + subject + '&body=' + body;
});

// Année du footer
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
