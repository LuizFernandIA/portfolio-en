// Luiz Fernando Ferreira – Portfolio (no frameworks)
(function () {
  "use strict";

  // ---------- Mobile menu ----------
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // ---------- Footer year ----------
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---------- Pricing buttons pre-fill the message ----------
  var messageField = document.getElementById("message");
  document.querySelectorAll("[data-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (messageField && !messageField.value.trim()) {
        messageField.value = "Hi Luiz, I'm interested in: " + btn.dataset.package + ".\n\n";
      }
    });
  });

  // ---------- Contact form (Formspree) ----------
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  if (!form) return;

  var MESSAGES = {
    sending: "Sending…",
    success: "Thanks! Your message was sent. I'll get back to you soon.",
    error: "Something went wrong. Please try again or email me at luizfwebdesign@gmail.com.",
    invalid: "Please fill in the required fields."
  };

  function setStatus(text, type) {
    statusEl.textContent = text;
    statusEl.className = "form-status" + (type ? " is-" + type : "");
  }

  function validate() {
    var firstInvalid = null;
    form.querySelectorAll("[required]").forEach(function (field) {
      var ok = field.checkValidity();
      field.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) {
      setStatus(MESSAGES.invalid, "error");
      return;
    }

    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    setStatus(MESSAGES.sending);

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        form.querySelectorAll("[aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); });
        setStatus(MESSAGES.success, "success");
      })
      .catch(function () {
        setStatus(MESSAGES.error, "error");
      })
      .finally(function () {
        button.disabled = false;
      });
  });
})();
