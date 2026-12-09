// DISABILITY VOICES
// Navigation, resource filters, contact form, and copyright year.

document.addEventListener("DOMContentLoaded", function () {

  // 1. COLOR THEME
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = getSavedTheme();
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;

    if (themeToggle) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      const icon = themeToggle.querySelector("span");

      themeToggle.setAttribute("aria-label", "Switch to " + nextTheme + " mode");
      themeToggle.setAttribute("title", "Switch to " + nextTheme + " mode");
      icon.textContent = theme === "dark" ? "☀" : "☾";
    }
  }

  function getSavedTheme() {
    try {
      const theme = localStorage.getItem("disabilityVoicesTheme");
      return theme === "dark" || theme === "light" ? theme : null;
    } catch (error) {
      return null;
    }
  }

  applyTheme(savedTheme || preferredTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const nextTheme = document.documentElement.dataset.theme === "dark"
        ? "light"
        : "dark";

      applyTheme(nextTheme);

      try {
        localStorage.setItem("disabilityVoicesTheme", nextTheme);
      } catch (error) {
        // The selected theme still applies for this page view.
      }
    });
  }

  // 2. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
      });
    });
  }

  // 3. AUTOMATIC COPYRIGHT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // 4. CONTACT FORM
  // Opens the visitor's email application.
  // Messages are not stored on a server.

  const PUBLIC_EMAIL = "martharaphael05@gmail.com";

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const emailFallback = document.getElementById("emailFallback");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (emailFallback) {
        emailFallback.hidden = true;
      }

      const data = new FormData(contactForm);

      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const topic = String(
        data.get("topic") || "General enquiry"
      ).trim();
      const message = String(data.get("message") || "").trim();

      // Validate required fields.
      if (!name || !email || !message) {
        if (formStatus) {
          formStatus.textContent =
            "Please complete your name, email, and message.";
        }
        return;
      }

      // Validate the visitor's email address.
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        if (formStatus) {
          formStatus.textContent =
            "Please enter a valid email address.";
        }
        return;
      }

      // Prepare the email subject.
      const subject = encodeURIComponent(
        "Disability Voices: " + topic
      );

      // Prepare the email body.
      const body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Topic: " + topic + "\n\n" +
        "Message:\n" + message
      );

      // Inform the visitor.
      if (formStatus) {
        formStatus.textContent =
          "Your email app should open with the draft. Review it, then press Send.";
      }

      // Open the visitor's default email application.
      const mailtoLink =
        "mailto:" + PUBLIC_EMAIL +
        "?subject=" + subject +
        "&body=" + body;

      if (emailFallback) {
        emailFallback.href = mailtoLink;
        emailFallback.hidden = false;
      }

      window.location.href = mailtoLink;
    });
  }

});