import { buildMailtoUrl, validateContactData } from "./contact-form.mjs";

document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  if (!menuButton || !navLinks) return;
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Ouvrir le menu");
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
      menuButton.focus();
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (contactForm) {
  const fieldNames = ["name", "email", "phone", "project", "message"];
  const fields = Object.fromEntries(
    fieldNames.map((name) => [name, contactForm.elements.namedItem(name)]),
  );
  const errors = Object.fromEntries(
    fieldNames.map((name) => [name, document.getElementById(`${name}-error`)]),
  );
  const submitButton = contactForm.querySelector(".form-submit");
  const submitLabel = contactForm.querySelector(".form-submit-label");
  let hasAttemptedSubmit = false;
  let resetTimer;

  function readFormData() {
    return Object.fromEntries(
      fieldNames.map((name) => [name, fields[name].value]),
    );
  }

  function renderErrors(validationErrors) {
    fieldNames.forEach((name) => {
      const message = validationErrors[name] || "";
      fields[name].setAttribute("aria-invalid", String(Boolean(message)));
      errors[name].textContent = message;
    });
  }

  function restoreSubmitButton() {
    contactForm.removeAttribute("aria-busy");
    submitButton.disabled = false;
    submitLabel.textContent = "Préparer mon message";
  }

  function refreshValidation() {
    if (hasAttemptedSubmit) renderErrors(validateContactData(readFormData()));
    if (feedback) feedback.textContent = "";
  }

  fieldNames.forEach((name) => {
    fields[name].addEventListener("input", refreshValidation);
    fields[name].addEventListener("change", refreshValidation);
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hasAttemptedSubmit = true;

    const data = readFormData();
    const validationErrors = validateContactData(data);
    renderErrors(validationErrors);

    const firstInvalidField = fieldNames.find((name) => validationErrors[name]);
    if (firstInvalidField) {
      if (feedback) feedback.textContent = "Vérifiez les champs indiqués avant de continuer.";
      fields[firstInvalidField].focus();
      return;
    }

    feedback.textContent = "Préparation de votre message dans votre application de messagerie…";
    submitButton.disabled = true;
    submitLabel.textContent = "Préparation…";
    contactForm.setAttribute("aria-busy", "true");

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(restoreSubmitButton, 2500);
    window.location.href = buildMailtoUrl(data);
  });
}
