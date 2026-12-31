/**
 * Srushti Paryatan: contact details used on every page.
 */
window.SITE = {
  name: "Srushti Paryatan",
  phone: "+91 90828 89331",
  email: "srushtiparyatan.panvel@gmail.com",
  address: "New Panvel, Maharashtra 410206",
  whatsappNumber: "919082889331", // digits only, with country code
  whatsappMessage: {
    en: "Hello Srushti Paryatan, I would like to enquire about a tour.",
    mr: "नमस्कार सृष्टी पर्यटन, मला सहलीबद्दल माहिती हवी आहे."
  }
};

window.whatsappUrl = function (message) {
  return "https://wa.me/" + window.SITE.whatsappNumber + "?text=" + encodeURIComponent(message);
};
window.mailUrl = function (subject, body) {
  return "mailto:" + window.SITE.email + "?subject=" + encodeURIComponent(subject) +
    (body ? "&body=" + encodeURIComponent(body.replace(/\n/g, "\r\n")) : "");
};
