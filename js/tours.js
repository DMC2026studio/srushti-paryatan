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
  function bullets(heading, cls, items) {
    return '<div class="' + cls + '"><h4>' + esc(t(heading)) + "</h4><ul>" + items.map(function (x) { return "<li>" + esc(t(x)) + "</li>"; }).join("") + "</ul></div>";
  }
  function fullTitle(i) { // adds the state's name unless the title already has it
    var place = t(find(T.states.concat(T.countries), i.place).name), title = t(i.title);
    return title.indexOf(place) > -1 ? title : place + ": " + title;
  }
  function packageList(list, withPlace) {
    return '<div class="packages">' + list.map(function (i) {
      var terms = T.terms[i.terms];
      return '<details class="itinerary"><summary><span class="pkg-title">' +
        esc(withPlace ? fullTitle(i) : t(i.title)) + '</span><span class="pkg-meta">' +
        esc(duration(i.nights) + " · " + i.stays.map(t).join(", ")) + '</span></summary><div class="pkg-body"><ol>' +
        i.days.map(function (d, k) {
          return "<li><h4>" + esc(t(["Day " + (k + 1), "दिवस " + (k + 1)]) + ": " + t(d[0])) + "</h4><p>" + esc(t(d[1])) + "</p></li>";
        }).join("") + "</ol>" + (i.note ? '<p class="tour-note">' + esc(t(i.note)) + "</p>" : "") +
        (terms ? '<div class="pkg-terms">' + bullets(["Included", "समाविष्ट"], "inc", terms.inc) + bullets(["Not included", "समाविष्ट नाही"], "exc", terms.exc) + "</div>"
          : '<p class="tour-note">' + esc(t(["Ask us what is included in this package.", "या पॅकेजमध्ये काय समाविष्ट आहे ते आम्हाला विचारा."])) + "</p>") +
        '<p class="tour-note">' + esc(t(["Rooms, rates and timings depend on availability. The day plan may change with weather, closures or local rules.", "खोल्या, दर आणि वेळा उपलब्धतेवर अवलंबून आहेत. हवामान, सुट्ट्या किंवा स्थानिक नियमांमुळे कार्यक्रम बदलू शकतो."])) +
        '</p><a class="btn btn-primary" href="' + enquire({ destination: fullTitle(i), nights: i.nights }) + '">' +
        esc(t(["Enquire about this package", "या पॅकेजची चौकशी करा"])) + "</a></div></details>";
    }).join("") + "</div>";
  }
  var pending = ["Detailed itineraries are being prepared. Tell us your dates and we will plan the route with you.",
                 "सविस्तर कार्यक्रम तयार होत आहे. तुमच्या तारखा सांगा, आपण मिळून मार्ग ठरवू."];

  function placePanel(p) {
    var list = T.itineraries.filter(function (i) { return i.place === p.id; });
    return '<div role="tabpanel" id="panel-place" aria-labelledby="tab-region-' + p.id + '"><div class="tour-panel">' +
      '<img src="' + p.img + '" alt="' + esc(t(p.alt)) + '" onerror="this.parentNode.classList.add(\'no-photo\');this.remove()">' +
      '<div class="tour-panel-body"><h3>' + esc(t(p.name)) + "</h3><p>" +
      esc(t(["Places travellers often include. The final route is decided with you.", "प्रवासी सहसा निवडतात ती ठिकाणे. अंतिम मार्ग तुमच्याशी बोलून ठरतो."])) +
      '</p><ul class="chips">' + p.places.map(function (x) { return "<li>" + esc(t(x)) + "</li>"; }).join("") + "</ul>" +
      (list.length ? "" : "<h4>" + esc(t(["Itineraries", "सहलीचे कार्यक्रम"])) + '</h4><p class="tour-note">' + esc(t(pending)) + "</p>") +
      '<a class="btn btn-primary" href="' + enquire({ destination: t(p.name) }) + '">' + esc(t(["Enquire about " + p.name[0], "चौकशी करा"])) + "</a></div></div>" +
      (list.length ? '<h3 class="pkg-heading">' + esc(t([p.name[0] + " packages", p.name[1] + " पॅकेजेस"])) + "</h3>" + packageList(list) : "") + "</div>";
  }
  function daysPanel(n) {
    var list = T.itineraries.filter(function (i) { return i.nights === n && find(T.states, i.place); });
    return '<div role="tabpanel" id="panel-place" aria-labelledby="tab-region-' + n + '">' +
      (list.length ? '<h3 class="pkg-heading">' + esc(duration(n)) + "</h3>" + packageList(list, true) : "") +
      '<div class="tour-panel no-photo"><div class="tour-panel-body">' + (list.length ? "" : "<h3>" + esc(duration(n)) + "</h3><p>" + esc(t(pending)) + "</p>") +
      "<h4>" + esc(t(["Choose a destination to enquire for this duration", "या कालावधीसाठी चौकशी करायला ठिकाण निवडा"])) + '</h4><ul class="chips">' +
      T.states.map(function (s) { return '<li><a href="' + enquire({ destination: t(s.name), nights: n }) + '">' + esc(t(s.name)) + "</a></li>"; }).join("") +
      "</ul></div></div></div>";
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
