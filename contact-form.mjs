const allowedProjects = new Set([
  "Site vitrine",
  "Boutique en ligne",
  "Site pour restaurant",
  "Refonte / maintenance",
  "Autre projet",
]);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u;
const phonePattern = /^\+?[0-9][0-9().\s-]{5,28}[0-9]$/u;

export function validateContactData({ name, email, phone, project, message }) {
  const values = {
    name: String(name ?? "").trim(),
    email: String(email ?? "").trim(),
    phone: String(phone ?? "").trim(),
    project: String(project ?? "").trim(),
    message: String(message ?? "").trim(),
  };
  const errors = {};

  if (!values.name) {
    errors.name = "Veuillez indiquer votre nom.";
  } else if (values.name.length < 2 || values.name.length > 100) {
    errors.name = "Votre nom doit contenir entre 2 et 100 caractères.";
  }

  if (!values.email) {
    errors.email = "Veuillez saisir votre adresse e-mail.";
  } else if (values.email.length > 254 || !emailPattern.test(values.email)) {
    errors.email = "Veuillez saisir une adresse e-mail valide.";
  }

  if (values.phone && !phonePattern.test(values.phone)) {
    errors.phone = "Veuillez saisir un numéro de téléphone valide.";
  }

  if (!allowedProjects.has(values.project)) {
    errors.project = "Veuillez sélectionner un type de projet.";
  }

  if (!values.message) {
    errors.message = "Veuillez décrire votre projet.";
  } else if (values.message.length < 10) {
    errors.message = "Votre message doit contenir au moins 10 caractères.";
  } else if (values.message.length > 3000) {
    errors.message = "Votre message ne peut pas dépasser 3 000 caractères.";
  }

  return errors;
}

export function buildMailtoUrl({ name, email, phone, project, message }) {
  const subject = `Demande de devis — ${String(project).trim()}`;
  const body = [
    "Bonjour Sb studio web,",
    "",
    `Nom : ${String(name).trim()}`,
    `E-mail : ${String(email).trim()}`,
    `Téléphone : ${String(phone ?? "").trim() || "Non renseigné"}`,
    `Projet : ${String(project).trim()}`,
    "",
    "Détails du projet :",
    String(message).trim(),
    "",
    "Envoyé depuis le site Sb studio web.",
  ].join("\n");

  return `mailto:sbeldjoudi859@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
