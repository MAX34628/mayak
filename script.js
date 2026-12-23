(function () {
  "use strict";

  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var form = document.getElementById("lead-form");
  if (!form) return;

  var success = document.getElementById("formSuccess");

  function fieldOf(input) {
    return input.closest(".field") || input.closest("label");
  }

  function setError(input, message) {
    var box = form.querySelector('[data-error-for="' + input.id + '"]');
    var wrap = fieldOf(input);
    if (box) {
      box.textContent = message || "";
      box.classList.toggle("show", Boolean(message));
    }
    if (wrap && wrap.classList.contains("field")) {
      wrap.classList.toggle("invalid", Boolean(message));
    }
  }

  function validate() {
    var name = form.elements.name;
    var phone = form.elements.phone;
    var email = form.elements.email;
    var consent = form.elements.consent;
    var digits = phone.value.replace(/\D/g, "");
    var ok = true;

    setError(name, name.value.trim().length < 2 ? "Укажите имя" : "");
    if (name.value.trim().length < 2) ok = false;

    setError(phone, digits.length < 10 ? "Укажите телефон из 10–11 цифр" : "");
    if (digits.length < 10) ok = false;

    var emailBad = email.value.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    setError(email, emailBad ? "Проверьте адрес почты" : "");
    if (emailBad) ok = false;

    setError(consent, consent.checked ? "" : "Нужно согласие на обработку данных");
    if (!consent.checked) ok = false;

    return ok;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validate()) {
      success.hidden = true;
      var firstBad = form.querySelector(".field.invalid input, .field.invalid select, .field.invalid textarea");
      if (firstBad) firstBad.focus();
      return;
    }
    success.hidden = false;
    form.reset();
    form.querySelectorAll(".error").forEach(function (box) {
      box.textContent = "";
      box.classList.remove("show");
    });
    form.querySelectorAll(".field").forEach(function (wrap) {
      wrap.classList.remove("invalid");
    });
    success.scrollIntoView({ block: "nearest" });
  });

  form.addEventListener("input", function (event) {
    if (event.target.id) setError(event.target, "");
  });
})();
