(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    setActiveNavLink();
    enableSmoothScroll();
    enableScholarshipSearch();
    enableRegisterPasswordValidation();
    enableContactFormFallback();
  });

  function setActiveNavLink() {
    var navLinks = document.querySelectorAll(".navbar a");

    if (!navLinks.length) {
      return;
    }

    var currentFile = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");

      if (!href || href.charAt(0) === "#") {
        return;
      }

      var linkFile = href.split("#")[0].split("/").pop();

      if (linkFile === currentFile) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function enableSmoothScroll() {
    var samePageLinks = document.querySelectorAll('a[href^="#"]');

    samePageLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        var targetId = link.getAttribute("href");

        if (!targetId || targetId.length <= 1) {
          return;
        }

        var targetElement = document.querySelector(targetId);

        if (!targetElement) {
          return;
        }

        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function enableScholarshipSearch() {
    var searchInput = document.getElementById("scholarship-search");
    var cards = document.querySelectorAll("[data-search]");

    if (!searchInput || !cards.length) {
      return;
    }

    searchInput.addEventListener("input", function () {
      var keyword = searchInput.value.toLowerCase().trim();

      cards.forEach(function (card) {
        var text = (card.getAttribute("data-search") || "").toLowerCase();
        var shouldShow = text.indexOf(keyword) !== -1;

        card.style.display = shouldShow ? "" : "none";
      });
    });
  }

  function enableRegisterPasswordValidation() {
    var password = document.getElementById("register-password");
    var confirmPassword = document.getElementById("confirm-password");

    if (!password || !confirmPassword) {
      return;
    }

    var form = password.closest("form");

    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      if (password.value !== confirmPassword.value) {
        event.preventDefault();
        alert("Password and confirm password must be the same.");
        confirmPassword.focus();
      }
    });
  }

  function enableContactFormFallback() {
    var contactForm = document.querySelector(".contact-form");

    if (!contactForm) {
      return;
    }

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Your message has been recorded. We will contact you soon.");
      contactForm.reset();
    });
  }
})();
