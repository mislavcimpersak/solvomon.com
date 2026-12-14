// Contact form validation: shows a message under each invalid field and
// blocks the submit until the form is valid. A valid form posts to Formspree.
(function() {
  "use strict";

  var form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var EMAIL_MESSAGE = "Not a valid email address";
  var fields = Array.prototype.slice.call(form.querySelectorAll("input[required], textarea[required], input[type=email]"));

  var showError = function(field, message) {
    var helpBlock = field.closest(".form-group").querySelector(".help-block");
    helpBlock.textContent = "";
    if (message) {
      var list = document.createElement("ul");
      var item = document.createElement("li");
      list.setAttribute("role", "alert");
      item.textContent = message;
      list.appendChild(item);
      helpBlock.appendChild(list);
    }
    field.setAttribute("aria-invalid", message ? "true" : "false");
  };

  // Required fields are only reported on submit; the email format as it is typed.
  var validate = function(field, submitting) {
    var value = field.value;
    var message = "";
    if (field.required && value.length === 0) {
      message = submitting ? field.getAttribute("data-validation-required-message") : "";
    } else if (field.type === "email" && value.length > 0 && !EMAIL.test(value)) {
      message = EMAIL_MESSAGE;
    }
    showError(field, message);
    return !message;
  };

  fields.forEach(function(field) {
    ["input", "blur"].forEach(function(type) {
      field.addEventListener(type, function() {
        validate(field, false);
      });
    });
  });

  form.addEventListener("submit", function(event) {
    var valid = fields.map(function(field) {
      return validate(field, true);
    }).every(Boolean);
    if (!valid) {
      event.preventDefault();
    }
  });
})();
