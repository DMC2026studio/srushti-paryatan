/* Tour finder: Domestic (State wise / Day wise) and International (country wise). */
(function () {
  var box = document.getElementById("tour-finder");
  if (!box || !window.TOURS) return;
  var T = window.TOURS, L = window.LANG, t = L.pick;
  var DAYWISE = "days-";
  var state = { scope: "domestic", mode: "state", place: T.states[0].id, nights: T.durations[0], country: T.countries[0].id };

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function duration(n) { return t([n + " Nights " + (n + 1) + " Days", n + " रात्री " + (n + 1) + " दिवस"]); }
  function enquire(params) { return esc("contact.html?" + new URLSearchParams(params).toString()); }

  function readHash() {
    var h = location.hash.slice(1);
    if (find(T.states, h)) { state.scope = "domestic"; state.mode = "state"; state.place = h; }
    else if (find(T.countries, h)) { state.scope = "international"; state.country = h; }
    else if (h === "international") state.scope = "international";
    else if (h.indexOf(DAYWISE) === 0 && T.durations.indexOf(+h.slice(5)) > -1) { state.scope = "domestic"; state.mode = "days"; state.nights = +h.slice(5); }
    else return false;
    return true;
  }

  function tabs(group, label, items, selected, panel) {
    return '<div role="tablist" class="tabs-' + group + '" aria-label="' + esc(label) + '">' + items.map(function (i) {
      var on = i[0] === selected;
      return '<button type="button" role="tab" id="tab-' + group + "-" + i[0] + '" data-group="' + group + '" data-value="' + i[0] +
        '" aria-selected="' + on + '" aria-controls="' + panel + '" tabindex="' + (on ? 0 : -1) + '">' + esc(i[1]) + "</button>";
    }).join("") + "</div>";
  }
  function itineraryList(list, withPlace) {
    return list.map(function (i) {
      var place = find(T.states.concat(T.countries), i.place);
      return '<details class="itinerary"><summary>' + esc((withPlace ? t(place.name) + ": " : "") + t(i.title) + " (" + duration(i.nights) + ")") +
        "</summary><ol>" + i.days.map(function (d) { return "<li>" + esc(t(d)) + "</li>"; }).join("") + "</ol></details>";
    }).join("");
  }
  var pending = ["Detailed itineraries are being prepared. Tell us your dates and we will plan the route with you.",
                 "सविस्तर कार्यक्रम तयार होत आहे. तुमच्या तारखा सांगा, आपण मिळून मार्ग ठरवू."];

  function placePanel(p) {
    var list = T.itineraries.filter(function (i) { return i.place === p.id; });
    return '<div class="tour-panel" role="tabpanel" id="panel-place" aria-labelledby="tab-region-' + p.id + '">' +
      '<img src="' + p.img + '" alt="' + esc(t(p.alt)) + '" onerror="this.parentNode.classList.add(\'no-photo\');this.remove()">' +
      '<div class="tour-panel-body"><h3>' + esc(t(p.name)) + "</h3><p>" +
      esc(t(["Places travellers often include. The final route is decided with you.", "प्रवासी सहसा निवडतात ती ठिकाणे. अंतिम मार्ग तुमच्याशी बोलून ठरतो."])) +
      '</p><ul class="chips">' + p.places.map(function (x) { return "<li>" + esc(t(x)) + "</li>"; }).join("") + "</ul>" +
      "<h4>" + esc(t(["Itineraries", "सहलीचे कार्यक्रम"])) + "</h4>" +
      (list.length ? itineraryList(list) : '<p class="tour-note">' + esc(t(pending)) + "</p>") +
      '<a class="btn btn-primary" href="' + enquire({ destination: t(p.name) }) + '">' + esc(t(["Enquire about " + p.name[0], "चौकशी करा"])) + "</a></div></div>";
  }
  function daysPanel(n) {
    var list = T.itineraries.filter(function (i) { return i.nights === n && find(T.states, i.place); });
    return '<div class="tour-panel no-photo" role="tabpanel" id="panel-place" aria-labelledby="tab-region-' + n + '"><div class="tour-panel-body"><h3>' +
      esc(duration(n)) + "</h3>" + (list.length ? itineraryList(list, true) : "<p>" + esc(t(pending)) + "</p>") +
      "<h4>" + esc(t(["Choose a destination to enquire for this duration", "या कालावधीसाठी चौकशी करायला ठिकाण निवडा"])) + '</h4><ul class="chips">' +
      T.states.map(function (s) { return '<li><a href="' + enquire({ destination: t(s.name), nights: n }) + '">' + esc(t(s.name)) + "</a></li>"; }).join("") +
      "</ul></div></div>";
  }

  function render() {
    var html = tabs("scope", t(["Tour region", "सहलीचा विभाग"]), [["domestic", t(["Domestic", "देशांतर्गत"])], ["international", t(["International", "आंतरराष्ट्रीय"])]], state.scope, "panel-scope");
    html += '<div role="tabpanel" id="panel-scope" aria-labelledby="tab-scope-' + state.scope + '">';
    var names = function (x) { return [x.id, t(x.name)]; };
    if (state.scope === "domestic") {
      html += tabs("mode", t(["Browse by", "यानुसार पहा"]), [["state", t(["State wise", "राज्यानुसार"])], ["days", t(["Day wise", "दिवसांनुसार"])]], state.mode, "panel-mode") +
        '<div role="tabpanel" id="panel-mode" aria-labelledby="tab-mode-' + state.mode + '">';
      html += state.mode === "state"
        ? tabs("region", t(["States", "राज्ये"]), T.states.map(names), state.place, "panel-place") + placePanel(find(T.states, state.place))
        : tabs("region", t(["Tour length", "सहलीचा कालावधी"]), T.durations.map(function (n) { return [n, duration(n)]; }), state.nights, "panel-place") + daysPanel(state.nights);
      html += "</div>";
    } else {
      html += '<div style="height:var(--s-4)"></div>' + tabs("region", t(["Countries", "देश"]), T.countries.map(names), state.country, "panel-place") + placePanel(find(T.countries, state.country));
    }
    var strip = box.querySelector(".tabs-region"), left = strip ? strip.scrollLeft : 0;
    box.innerHTML = html + "</div>";
    box.querySelector(".tabs-region").scrollLeft = left;
  }

  function select(group, value) {
    if (group === "scope") state.scope = value;
    else if (group === "mode") state.mode = value;
    else if (state.scope === "international") state.country = value;
    else if (state.mode === "state") state.place = value;
    else state.nights = +value;
    render();
    history.replaceState(null, "", "#" + (state.scope === "international" ? state.country : state.mode === "state" ? state.place : DAYWISE + state.nights));
    var tab = document.getElementById("tab-" + group + "-" + value);
    tab.focus({ preventScroll: true });
    if (group === "region") {
      var strip = tab.parentNode;
      strip.scrollLeft = Math.max(0, tab.offsetLeft - strip.offsetLeft - 20);
    }
  }
  box.addEventListener("click", function (e) {
    var tab = e.target.closest('[role="tab"]');
    if (tab) select(tab.dataset.group, tab.dataset.value);
  });
  box.addEventListener("keydown", function (e) {
    var tab = e.target.closest('[role="tab"]');
    if (!tab) return;
    var all = Array.prototype.slice.call(tab.parentNode.children), i = all.indexOf(tab), n = all.length;
    var to = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(all[to].dataset.group, all[to].dataset.value);
  });
  window.addEventListener("hashchange", function () { if (readHash()) { render(); box.scrollIntoView(); } });
  var deep = readHash();
  L.onChange(render);
  if (deep) box.scrollIntoView();
})();
