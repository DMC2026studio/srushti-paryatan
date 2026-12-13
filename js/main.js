(function () {
  document.documentElement.classList.add("js");
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var year = document.getElementById("year");
  var form = document.getElementById("inquiry-form");
  var success = document.getElementById("form-success");

  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", window.whatsappUrl(el.getAttribute("data-message")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  var site = window.SITE || {};
  document.querySelectorAll("[data-phone]").forEach(function (el) {
    el.textContent = site.phone || "";
  });
  document.querySelectorAll("[data-email]").forEach(function (el) {
    el.textContent = site.email || "";
  });
  document.querySelectorAll("[data-address]").forEach(function (el) {
    el.textContent = site.address || "";
  });
  document.querySelectorAll("[data-hours]").forEach(function (el) {
    el.textContent = site.hours || "";
  });
  document.querySelectorAll("[data-whatsapp-number]").forEach(function (el) {
    el.textContent = site.whatsappNumber || "";
  });

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      if (header) header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function syncHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  if (year) year.textContent = new Date().getFullYear();

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
  });

  if (form && success) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });
  }
})();
