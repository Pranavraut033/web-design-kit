(function () {
  "use strict";

  var form = document.getElementById("start");
  var input = document.getElementById("email");
  var button = form.querySelector("button");
  var msg = document.getElementById("msg");

  // Connect the real signup here: create the trial on your server and return
  // that request's promise. Until then nothing is sent or saved.
  function startTrial(email) {
    return Promise.resolve({ connected: false });
  }

  function say(text, isError) {
    msg.textContent = text;
    msg.classList.toggle("error", Boolean(isError));
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var email = input.value.trim();
    input.value = email;

    if (!email || !input.checkValidity()) {
      input.setAttribute("aria-invalid", "true");
      say("Enter a valid email address to start your trial.", true);
      input.focus();
      return;
    }

    input.removeAttribute("aria-invalid");
    button.disabled = true;
    say("Starting your trial...");

    startTrial(email)
      .then(function (result) {
        say(result.connected
          ? "Your 14 day trial has started."
          : "Preview only: signup is not connected yet, so no trial was started and your email was not sent.");
      })
      .catch(function () {
        say("The trial could not be started. Please try again.", true);
      })
      .then(function () {
        button.disabled = false;
      });
  });

  input.addEventListener("input", function () {
    if (input.hasAttribute("aria-invalid")) {
      input.removeAttribute("aria-invalid");
      say("");
    }
  });

  // The other trial buttons lead to the form and put the cursor in it.
  document.querySelectorAll("[data-trial]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      form.scrollIntoView({ block: "center" });
      input.focus({ preventScroll: true });
    });
  });
})();
