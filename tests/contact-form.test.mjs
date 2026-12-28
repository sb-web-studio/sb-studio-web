import assert from "node:assert/strict";
import test from "node:test";
import { buildMailtoUrl, validateContactData } from "../contact-form.mjs";

const validData = {
  name: "Camille Martin",
  email: "camille@example.fr",
  phone: "+33 6 12 34 56 78",
  project: "Site vitrine",
  message: "Je souhaite présenter mon activité sur un site moderne.",
};

test("accepts valid contact details and an optional phone number", () => {
  assert.deepEqual(validateContactData(validData), {});
  assert.deepEqual(validateContactData({ ...validData, phone: "" }), {});
});

test("reports required, malformed, and out-of-range fields in French", () => {
  const errors = validateContactData({
    ...validData,
    name: " ",
    email: "not-an-email",
    phone: "letters-only",
    message: "Court",
    project: "injected subject",
  });

  assert.match(errors.name, /nom/u);
  assert.match(errors.email, /adresse e-mail valide/u);
  assert.match(errors.phone, /téléphone valide/u);
  assert.match(errors.message, /10 caractères/u);
  assert.match(errors.project, /type de projet/u);
});

test("requires a name, valid email, project type, and useful project details", () => {
  const errors = validateContactData({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });

  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.project);
  assert.ok(errors.message);
  assert.equal(errors.phone, undefined);
});

test("builds a properly encoded mailto with the complete structured message", () => {
  const url = new URL(
    buildMailtoUrl({
      ...validData,
      name: "Zoé <Martin>",
      message: "Première ligne\nDeuxième ligne & détails.",
    }),
  );

  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, "sbeldjoudi859@gmail.com");
  assert.equal(url.searchParams.get("subject"), "Demande de devis — Site vitrine");
  assert.match(url.searchParams.get("body"), /Nom : Zoé <Martin>/u);
  assert.match(url.searchParams.get("body"), /Téléphone : \+33 6 12 34 56 78/u);
  assert.match(url.searchParams.get("body"), /Première ligne\nDeuxième ligne & détails\./u);
});

test("includes a clear phone fallback when the visitor leaves it blank", () => {
  const url = new URL(buildMailtoUrl({ ...validData, phone: "" }));

  assert.match(url.searchParams.get("body"), /Téléphone : Non renseigné/u);
});
