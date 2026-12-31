(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var site = window.SITE || {};
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  /* ---------- Language ----------
     Marathi sits beside the English in the HTML: data-mr holds the content,
     data-mr-<attribute> holds an attribute (placeholder, alt, aria-label...). */
  var ATTRS = ["placeholder", "alt", "aria-label", "content", "title"];
  var lang = "en";
  try { lang = localStorage.getItem("lang") === "mr" ? "mr" : "en"; } catch (e) {}
  var asked = new URLSearchParams(location.search);
  if (asked.get("lang") === "mr" || asked.get("lang") === "en") lang = asked.get("lang");
  var listeners = [];
  window.LANG = {
    get: function () { return lang; },
    pick: function (pair) { return pair[lang === "mr" ? 1 : 0]; },
    onChange: function (fn) { listeners.push(fn); fn(); }
  };

  function applyLanguage() {
    root.lang = lang;
    $$("[data-mr]").forEach(function (el) {
      if (el._en === undefined) el._en = el.innerHTML;
      el.innerHTML = lang === "mr" ? el.getAttribute("data-mr") : el._en;
    });
    ATTRS.forEach(function (name) {
      $$("[data-mr-" + name + "]").forEach(function (el) {
        var store = "_en_" + name;
        if (el[store] === undefined) el[store] = el.getAttribute(name);
        el.setAttribute(name, lang === "mr" ? el.getAttribute("data-mr-" + name) : el[store]);
      });
    });
    $$("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    fillContacts();
    listeners.forEach(function (fn) { fn(); });
  }
  $$("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lang", lang); } catch (e) {}
      applyLanguage();
      var on = $('[data-lang="' + lang + '"]');
      if (on && !b.offsetParent) on.focus();
    });
  });

  /* ---------- Contact details ---------- */
  function fillContacts() {
    $$("[data-whatsapp]").forEach(function (el) {
      el.href = window.whatsappUrl(site.whatsappMessage[lang]);
      el.target = "_blank";
      el.rel = "noopener";
    });
    $$("[data-mail]").forEach(function (el) {
      el.href = window.mailUrl(lang === "mr" ? "सहलीची चौकशी" : "Tour enquiry");
    });
    $$("[data-phone]").forEach(function (el) { el.textContent = site.phone; el.href = "tel:" + site.phone.replace(/\s/g, ""); });
    $$("[data-email]").forEach(function (el) { el.textContent = site.email; el.href = "mailto:" + site.email; });
  }

  /* ---------- Header ---------- */
  var header = $(".site-header"), toggle = $(".nav-toggle"), nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  function syncHeader() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();
  if ($("#year")) $("#year").textContent = new Date().getFullYear();

  applyLanguage();

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting) entry.target.classList.add("is-visible"); });
  }, { threshold: 0.08 });
  $$(".reveal").forEach(function (el) { observer.observe(el); });
})();
