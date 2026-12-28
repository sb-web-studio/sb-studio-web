// Sb studio web — interactions
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Ouvrir le menu');
    });
  });
}

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Keep the copyright year current.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// The static GitHub Pages site has no backend. Prepare an email for the visitor.
const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const project = String(data.get('project') || '').trim();
    const message = String(data.get('message') || '').trim();

    const subject = encodeURIComponent(`Demande de devis — ${project}`);
    const body = encodeURIComponent(
      `Bonjour Sb studio web,\n\n` +
      `Nom : ${name}\n` +
      `E-mail : ${email}\n` +
      `Projet : ${project}\n\n` +
      `Message :\n${message}\n\n` +
      `Envoyé depuis le site Sb studio web.`
    );

    if (feedback) feedback.textContent = "Votre application e-mail va s'ouvrir avec votre demande préremplie.";
    window.location.href = `mailto:sbeldjoudi869@gmail.com?subject=${subject}&body=${body}`;
  });
}
