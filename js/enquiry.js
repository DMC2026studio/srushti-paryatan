/* Enquiry form: WhatsApp, email and a PDF copy without personal details. */
(function () {
  var form = document.getElementById("inquiry-form");
  if (!form) return;
  var L = window.LANG, t = L.pick, f = form.elements;
  var status = document.getElementById("form-status");
  var PRIVATE = ["name", "phone", "email"]; // never printed in the PDF

  var LABELS = {
    name: ["Name", "नाव"], phone: ["Mobile", "मोबाईल"], email: ["Email", "ई-मेल"],
    tourType: ["Tour type", "सहलीचा प्रकार"], destination: ["Destination", "ठिकाण"],
    dateFrom: ["Travel from", "प्रवास सुरू"], dateTo: ["Travel to", "प्रवास समाप्त"],
    travellers: ["Travellers", "प्रवासी संख्या"], stay: ["Preferred stay*", "निवासाची पसंती*"],
    budget: ["Approximate budget", "अंदाजे बजेट"], message: ["Requirements", "आवश्यकता"]
  };
  var STAY_NOTE = ["* Type of preferred stay may differ as per location due to limited availability.",
                   "* मर्यादित उपलब्धतेमुळे ठिकाणानुसार निवासाचा प्रकार बदलू शकतो."];
  var TEMPLATE = [
    "Type of vehicle: \nCategory of room: \nNo. of rooms: \nEnroute additional places: \nAny special instruction: ",
    "वाहनाचा प्रकार: \nखोलीचा प्रकार: \nखोल्यांची संख्या: \nमार्गातील अतिरिक्त ठिकाणे: \nविशेष सूचना: "
  ];

  /* ---------- Dates: DD-MM-YYYY whatever the visitor's device locale ---------- */
  function toDate(v) {
    var m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(v);
    if (!m) return null;
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 && d.getFullYear() === +m[3] ? d : null;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }

  ["dateFrom", "dateTo"].forEach(function (name) {
    var input = f[name], box = input.parentNode, picker = box.querySelector('input[type="date"]');
    input.addEventListener("input", function (e) {
      if (e.inputType && e.inputType.indexOf("delete") === 0) return;
      var d = input.value.replace(/\D/g, "").slice(0, 8);
      input.value = d.slice(0, 2) + (d.length >= 2 ? "-" : "") + d.slice(2, 4) + (d.length >= 4 ? "-" : "") + d.slice(4);
    });
    input.addEventListener("blur", function () { if (input.value) checkDates(); });
    box.querySelector("button").addEventListener("click", function () {
      var from = name === "dateTo" && toDate(f.dateFrom.value), now = toDate(input.value);
      picker.min = iso(from || today());
      picker.value = now ? iso(now) : "";
      try { picker.showPicker(); } catch (e) { input.focus(); }
    });
    picker.addEventListener("change", function () {
      if (!picker.value) return;
      input.value = picker.value.split("-").reverse().join("-");
      checkDates();
    });
  });

  /* ---------- Validation ---------- */
  function setError(input, pair) {
    var out = document.getElementById(input.name + "-error");
    out.textContent = pair ? t(pair) : "";
    if (pair) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !pair;
  }
  function checkDates() {
    var from = toDate(f.dateFrom.value), to = toDate(f.dateTo.value);
    var bad = ["Enter a valid date as DD-MM-YYYY.", "योग्य तारीख DD-MM-YYYY स्वरूपात लिहा."];
    var past = ["Choose today or a later date.", "आजची किंवा पुढची तारीख निवडा."];
    var a = setError(f.dateFrom, f.dateFrom.value && !from ? bad : from && from < today() ? past : null);
    var b = setError(f.dateTo, f.dateTo.value && !to ? bad : to && to < today() ? past :
      from && to && to < from ? ["The To date must be on or after the From date.", "'पर्यंत' तारीख 'पासून' तारखेच्या आधीची नसावी."] : null);
    return a && b;
  }
  function checkTravellers() {
    return setError(f.travellers, f.travellers.checkValidity() ? null : ["Enter a whole number, 1 or more.", "१ किंवा त्याहून मोठी पूर्ण संख्या लिहा."]);
  }
  function checkPerson() {
    var ok = setError(f.name, f.name.value.trim() ? null : ["Enter your name.", "तुमचे नाव लिहा."]);
    var digits = f.phone.value.replace(/\D/g, "").length;
    ok = setError(f.phone, digits >= 10 && digits <= 15 ? null : ["Enter a mobile number with at least 10 digits.", "किमान १० अंकी मोबाईल क्रमांक लिहा."]) && ok;
    ok = setError(f.email, f.email.value.trim() && f.email.checkValidity() ? null : ["Enter an email address like name@example.com.", "name@example.com असा ई-मेल पत्ता लिहा."]) && ok;
    return setError(f.tourType, f.tourType.value ? null : ["Select a tour type.", "सहलीचा प्रकार निवडा."]) && ok;
  }
  function valid(withPerson) {
    var ok = [checkDates(), checkTravellers(), withPerson ? checkPerson() : true].every(Boolean);
    if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  }

  form.addEventListener("input", function (e) {
    if (e.target.name && e.target.hasAttribute("aria-invalid")) setError(e.target, null);
  });

  /* ---------- Collect ---------- */
  function value(name) {
    var el = f[name];
    if (el.tagName === "SELECT") return el.value ? el.options[el.selectedIndex].text : "";
    if (name !== "message") return el.value.trim();
    // drop reference lines the visitor left blank
    return el.value.split("\n").filter(function (line) { return line.trim() && !/:\s*$/.test(line); }).join("\n");
  }
  function rows(skip) {
    return Object.keys(LABELS).filter(function (k) { return skip.indexOf(k) < 0 && value(k); })
      .map(function (k) { return [t(LABELS[k]), value(k)]; });
  }
  function asText() {
    return t(["Travel enquiry: Srushti Paryatan", "सहलीची चौकशी: सृष्टी पर्यटन"]) + "\n\n" +
      rows([]).map(function (r) { return r[0] + (r[1].indexOf("\n") > -1 ? ":\n" : ": ") + r[1]; }).join("\n") +
      (value("stay") ? "\n\n" + t(STAY_NOTE) : "");
  }

  /* ---------- Send ---------- */
  function subject() { return t(["Tour enquiry", "सहलीची चौकशी"]) + (value("destination") ? ": " + value("destination") : ""); }
  var sent = {};
  function send(channel) {
    if (!valid(true)) return;
    if (channel === "whatsapp") window.open(window.whatsappUrl(asText()), "_blank", "noopener");
    else location.href = window.mailUrl(subject(), asText());
    sent[channel] = true;
    showStatus(channel);
    status.focus();
  }
  function showStatus(channel) {
    var both = sent.whatsapp && sent.email;
    status.hidden = false;
    status.dataset.channel = channel;
    status.querySelector("h3").textContent = channel === "whatsapp"
      ? t(["Press send in WhatsApp", "WhatsApp मध्ये सेंड दाबा"]) : t(["Press send in your email app", "तुमच्या ई-मेल अ‍ॅपमध्ये सेंड दाबा"]);
    status.querySelector("p").textContent = both
      ? t(["Your enquiry is ready in both WhatsApp and email. It reaches us once you press send in each.", "तुमची चौकशी WhatsApp आणि ई-मेल दोन्हीमध्ये तयार आहे. दोन्हीकडे सेंड दाबल्यावर ती आमच्यापर्यंत पोहोचेल."])
      : t(["Your enquiry is filled in and reaches us once you press send. Please send it the other way too, so we have it in both places.", "तुमची चौकशी भरलेली आहे. सेंड दाबल्यावर ती आमच्यापर्यंत पोहोचेल. कृपया दुसऱ्या मार्गानेही पाठवा."]);
    status.querySelector('[data-send="whatsapp"]').hidden = !!sent.whatsapp;
    status.querySelector('[data-send="email"]').hidden = !!sent.email;
    var gmail = status.querySelector("[data-gmail]");
    gmail.hidden = !sent.email;
    gmail.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(window.SITE.email) +
      "&su=" + encodeURIComponent(subject()) + "&body=" + encodeURIComponent(asText());
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); send("whatsapp"); });
  document.querySelectorAll("[data-send]").forEach(function (b) {
    b.addEventListener("click", function () { send(b.dataset.send); });
  });

  /* ---------- PDF (browser print, so Marathi renders correctly) ---------- */
  document.getElementById("save-pdf").addEventListener("click", function () {
    if (!valid(false)) return;
    var sheet = document.getElementById("print-sheet"), body = sheet.querySelector("tbody");
    var list = rows(PRIVATE);
    if (!list.length) {
      setError(f.destination, ["Fill in some trip details first, then save the PDF.", "आधी सहलीची माहिती भरा, मग PDF जतन करा."]);
      f.destination.focus();
      return;
    }
    setError(f.destination, null);
    body.textContent = "";
    list.forEach(function (r) {
      var tr = body.insertRow(), th = document.createElement("th");
      th.scope = "row"; th.textContent = r[0]; tr.appendChild(th);
      tr.insertCell().textContent = r[1];
    });
    sheet.querySelector(".print-note").textContent = value("stay") ? t(STAY_NOTE) : "";
    var now = new Date();
    sheet.querySelector(".print-date").textContent = pad(now.getDate()) + "-" + pad(now.getMonth() + 1) + "-" + now.getFullYear();
    var title = document.title;
    document.title = "Srushti-Paryatan-enquiry";
    window.addEventListener("afterprint", function () { document.title = title; }, { once: true });
    window.print();
  });

  /* ---------- Prefill from the Tours page, then language ---------- */
  var q = new URLSearchParams(location.search), nights = parseInt(q.get("nights"), 10);
  if (q.get("destination")) {
    f.destination.value = q.get("destination").slice(0, 80) + (nights > 0 && nights < 30 ? " (" + t([nights + " Nights " + (nights + 1) + " Days", nights + " रात्री " + (nights + 1) + " दिवस"]) + ")" : "");
  }
  if (q.get("type")) Array.prototype.forEach.call(f.tourType.options, function (o) { if (o.value === q.get("type")) o.selected = true; });
  L.onChange(function () {
    var v = f.message.value;
    if (!v || TEMPLATE.indexOf(v) > -1) f.message.value = t(TEMPLATE);
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (el) { setError(el, null); });
    if (!status.hidden) showStatus(status.dataset.channel);
  });
})();
