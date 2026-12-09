/*
  lead-capture.js — drop-in lead capture for any landing page.

  How to use on ANY page:
    1. Add a form with the attribute  data-lead-form  and fields named  name, email, phone.
    2. Include this file:  <script src="lead-capture.js" defer></script>
    3. Set the Google Apps Script URL in the form:  data-endpoint="https://script.google.com/macros/s/.../exec"

  What happens on submit:
    - fields are checked (required, valid e-mail, valid phone);
    - the lead is sent to Google Apps Script, which saves it in a Google Sheet and e-mails you;
    - the visitor sees a thank-you message (or is redirected, if data-redirect is set).

  Without data-endpoint the form runs in DEMO mode: nothing leaves the browser.
*/
(function () {
  "use strict";

  // Messages follow the page language (site.js switches <html lang> to "en" for English visitors).
  const EN = () => document.documentElement.lang.toLowerCase().startsWith("en");

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Keeps digits and a leading "+". Accepts 8 to 15 digits (international format).
  function cleanPhone(value) {
    const trimmed = String(value || "").trim();
    const plus = trimmed.startsWith("+") ? "+" : "";
    return plus + trimmed.replace(/\D/g, "");
  }

  function validate(data) {
    const errors = {};
    if (data.name.trim().length < 2) errors.name = (EN() ? "Please enter your name." : "Escreva o seu nome.");
    if (!EMAIL_RE.test(data.email.trim())) errors.email = (EN() ? "Please enter a valid email." : "Escreva um e-mail válido.");
    const digits = cleanPhone(data.phone).replace("+", "");
    if (digits.length < 8 || digits.length > 15) errors.phone = (EN() ? "Please enter a phone number with area code." : "Escreva um telefone com DDD.");
    return errors;
  }

  function showErrors(form, errors) {
    form.querySelectorAll("[data-error-for]").forEach((box) => {
      const message = errors[box.dataset.errorFor] || "";
      box.textContent = message;
      const input = form.elements[box.dataset.errorFor];
      if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
    });
    const first = Object.keys(errors)[0];
    if (first && form.elements[first]) form.elements[first].focus();
  }

  async function send(endpoint, lead) {
    const body = new URLSearchParams(lead);
    // Apps Script web apps do not send CORS headers, so the response cannot be read ("no-cors").
    // A network failure still throws, which is what we need to show an error.
    await fetch(endpoint, { method: "POST", mode: "no-cors", body });
  }

  function init(form) {
    const success = document.querySelector(form.dataset.success || "[data-lead-success]");
    const status = form.querySelector("[data-lead-status]");
    const button = form.querySelector('[type="submit"]');

    form.noValidate = true;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      // Honeypot: real people never fill this hidden field; bots usually do.
      if (form.elements.website && form.elements.website.value) return;

      const data = {
        name: form.elements.name.value,
        email: form.elements.email.value,
        phone: form.elements.phone.value
      };
      const errors = validate(data);
      // Outros campos obrigatórios do formulário (ex.: mensagem)
      form.querySelectorAll("[required]").forEach((el) => {
        if (!["name", "email", "phone"].includes(el.name) && !el.value.trim()) errors[el.name] = (EN() ? "This field is required." : "Este campo é obrigatório.");
      });
      showErrors(form, errors);
      if (Object.keys(errors).length) return;

      const lead = {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: cleanPhone(data.phone),
        page: location.href.split("?")[0],
        source: new URLSearchParams(location.search).get("utm_source") || document.referrer || "direct"
      };
      // Campos extras do formulário (tipo, mensagem, orçamento, prazo…) vão juntos
      [...form.elements].forEach((el) => {
        if (el.name && !(el.name in lead) && !["name", "email", "phone", "website"].includes(el.name)) lead[el.name] = el.value.trim();
      });

      const endpoint = form.dataset.endpoint || "";
      button.disabled = true;
      const label = button.textContent;
      button.textContent = "enviando…";
      if (status) status.textContent = "";

      try {
        if (endpoint) {
          await send(endpoint, lead);
        } else {
          console.info("[lead-capture] DEMO mode — lead not sent:", lead);
        }
        if (form.dataset.redirect) {
          location.href = form.dataset.redirect;
          return;
        }
        form.hidden = true;
        if (success) {
          success.hidden = false;
          const nameSlot = success.querySelector("[data-lead-name]");
          if (nameSlot) nameSlot.textContent = lead.name.split(" ")[0];
          success.focus();
        }
        form.dispatchEvent(new CustomEvent("lead:sent", { detail: lead, bubbles: true }));
      } catch (err) {
        if (status) status.textContent = (EN() ? "Couldn't send it. Check your connection and try again." : "Não consegui enviar. Confira a sua internet e tente de novo.");
        button.disabled = false;
        button.textContent = label;
      }
    });

    // Clear the error of a field as soon as the visitor fixes it.
    form.addEventListener("input", (event) => {
      const box = form.querySelector(`[data-error-for="${event.target.name}"]`);
      if (box && box.textContent) {
        const errors = validate({
          name: form.elements.name.value,
          email: form.elements.email.value,
          phone: form.elements.phone.value
        });
        if (!errors[event.target.name]) {
          box.textContent = "";
          event.target.setAttribute("aria-invalid", "false");
        }
      }
    });
  }

  document.querySelectorAll("[data-lead-form]").forEach(init);

  // Exposed for tests and for reuse.
  window.LeadCapture = { validate, cleanPhone };
})();
