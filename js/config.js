/**
 * Shrushti Prayatan — central business configuration
 * Replace placeholder contact values before going live.
 */
window.SITE = {
  name: "Shrushti Prayatan",
  tagline: "एक अनुभव... सृष्टी विविधतेचा...",
  taglineEn: "Travel planned around you",
  category: "Travel & Tourism",
  city: "Navi Mumbai",
  state: "Maharashtra",
  country: "India",
  address: "[Add street address], Navi Mumbai, Maharashtra, India",
  phone: "[Add phone number]",
  email: "[Add email address]",
  hours: "[Add business hours]",
  whatsappNumber: "91XXXXXXXXXX",
  whatsappMessage:
    "Hello Shrushti Prayatan, I would like to inquire about your tour packages.",
  instagram: "#",
  facebook: "#",
  youtube: "#",
  mapEmbed:
    "https://maps.google.com/maps?q=Navi%20Mumbai%20Maharashtra&t=&z=12&ie=UTF8&iwloc=&output=embed",
  stats: [
    { value: "4+", label: "Years experience" },
    { value: "100+", label: "Group trips" },
    { value: "Multiple", label: "Budget options" },
    { value: "Domestic + International", label: "Tours" }
  ]
};

window.whatsappUrl = function (message) {
  var text = message || window.SITE.whatsappMessage;
  return (
    "https://wa.me/" +
    window.SITE.whatsappNumber +
    "?text=" +
    encodeURIComponent(text)
  );
};
