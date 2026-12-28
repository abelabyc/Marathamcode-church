(function () {
  var C = window.CHURCH;
  var root = document.documentElement;
  var page = document.body.getAttribute("data-page");
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var tel = function (n) { return "tel:" + n.replace(/[^\d+]/g, ""); };
  var $ = function (id) { return document.getElementById(id); };
  /* Bilingual text: only the active language is visible (see .en / .ml in the CSS) */
  var bi = function (en, mlText) {
    if (!mlText) return esc(en);
    return '<span class="en">' + esc(en) + '</span><span class="ml" lang="ml">' + esc(mlText) + "</span>";
  };
  var TBC = "To be confirmed", TBC_ML = "പിന്നീട് അറിയിക്കും";

  var NAV = [
    ["home", "index.html", "Home", "പൂമുഖം"],
    ["about", "about.html", "About Church", "പള്ളിയെക്കുറിച്ച്"],
    ["diocese", "diocese.html", "Diocese", "ഭദ്രാസനം"],
    ["organisations", "organisations.html", "Spiritual Org.", "ആത്മീയ സംഘടനകൾ"],
    ["events", "events.html", "Perunnal", "പെരുന്നാൾ"],
    ["gallery", "gallery.html", "Gallery", "ചിത്രശാല"],
    ["contact", "contact.html", "Contact", "ബന്ധപ്പെടുക"]
  ];

  var crest =
    '<svg class="crest" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
    '<circle cx="32" cy="32" r="26.500" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="1.500 2.500"/>' +
    '<path d="M32 11c2 3 3 5 3 8v5h5c3 0 5-1 8-3-1 4-1 8 0 12-3-2-5-3-8-3h-5v15c0 3 1 5 3 8-4-1-8-1-12 0 2-3 3-5 3-8V30h-5c-3 0-5 1-8 3 1-4 1-8 0-12 3 2 5 3 8 3h5v-5c0-3-1-5-3-8 2 .6 4 .6 6 0z" fill="currentColor"/></svg>';

  /* Line drawing of a Kerala church facade, used behind the home page banner */
  var facade =
    '<svg class="hero-art" viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M8 292H392"/>' +
    '<path d="M130 292V150Q130 120 160 115Q165 80 200 70Q235 80 240 115Q270 120 270 150V292"/>' +
    '<path d="M200 70V32M187 45H213M130 150H270M130 214H178M222 214H270"/>' +
    '<path d="M180 292V232A20 20 0 0 1 220 232V292M188 292V236A12 12 0 0 1 212 236V292"/>' +
    '<circle cx="200" cy="132" r="15"/><path d="M200 117V147M185 132H215"/>' +
    '<path d="M148 200V178A8 8 0 0 1 164 178V200ZM236 200V178A8 8 0 0 1 252 178V200ZM148 270V246A8 8 0 0 1 164 246V270ZM236 270V246A8 8 0 0 1 252 246V270Z"/>' +
    '<path d="M130 190H62V292M54 192L130 164M270 190H338V292M346 192L270 164"/>' +
    '<path d="M86 262V236A10 10 0 0 1 106 236V262ZM294 262V236A10 10 0 0 1 314 236V262Z"/>' +
    '<path d="M30 292V118M30 118V104M24 110H36M30 132L44 138L30 144"/>' +
    '<path d="M368 292Q362 222 374 172M374 172Q348 166 338 184M374 172Q362 146 340 154M374 172Q388 148 404 160M374 172Q398 172 404 190M374 172Q380 152 370 142"/>' +
    "</svg>";

  var ORG_ICONS = {
    SS: "M5 4.500A1.500 1.500 0 0 1 6.500 3H19v15H6.500A1.500 1.500 0 0 0 5 19.500zM5 19.500A1.500 1.500 0 0 0 6.500 21H19M12 6.500v6M9.500 8.800h5",
    YM: "M12 3c2 3 5.500 5 5.500 9.500a5.500 5.500 0 0 1-11 0c0-2 1-3.300 2.200-4.300 0 2 .8 3 2 3.300C10.700 8.500 10 6 12 3z",
    MM: "M12 20.500s-7.500-4.600-7.500-10.300A4.200 4.200 0 0 1 12 7.600a4.200 4.200 0 0 1 7.500 2.600c0 5.700-7.500 10.300-7.500 10.300z",
    BS: "M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100-4.400-4.300 6.100-.9z",
    SG: "M10 11h4v9h-4zM12 11V8M12 3c1.600 1.500 1.600 3.200 0 4.500-1.600-1.300-1.600-3 0-4.500zM7 20h10",
    PY: "M4 11.500l8-7.500 8 7.500M6 10v10h12V10M12 12.500v5.500M9.800 14.800h4.400"
  };

  var socials = [
    ["facebook", "Facebook", "M14 9V7c0-1 .3-1.5 1.6-1.5H18V2h-3c-3.2 0-4.5 1.8-4.5 4.6V9H8v3.5h2.5V22H14v-9.5h3l.5-3.5z"],
    ["instagram", "Instagram", "M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21 8c-.1-1.5-.4-2.800-1.500-3.900S17.100 2.700 15.600 2.600C14 2.500 10 2.500 8.400 2.600 6.900 2.700 5.600 3 4.500 4.100S3 6.500 2.900 8c-.1 1.600-.1 6.400 0 8 .1 1.500.4 2.800 1.600 3.900s2.400 1.400 3.900 1.500c1.600.1 5.600.1 7.200 0 1.500-.1 2.800-.4 3.900-1.500s1.400-2.400 1.500-3.900c.1-1.600.1-6.400 0-8zm-2 9.600a3 3 0 0 1-1.700 1.700c-1.200.5-4 .4-5.300.4s-4.100.1-5.300-.4A3 3 0 0 1 5 17.600c-.5-1.200-.4-4-.4-5.300S4.500 8.200 5 7a3 3 0 0 1 1.700-1.700c1.200-.5 4-.4 5.300-.4s4.100-.1 5.300.4A3 3 0 0 1 19 7c.5 1.200.4 4 .4 5.300s.1 4.100-.4 5.300z"],
    ["youtube", "YouTube", "M21.6 7.2a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3-5.200 3z"]
  ];
  var socialHtml = socials.map(function (s) {
    return C[s[0]] ? '<a href="' + esc(C[s[0]]) + '" target="_blank" rel="noopener" aria-label="' + s[1] +
      '"><svg viewBox="0 0 24 24"><path fill="currentColor" d="' + s[2] + '"/></svg></a>' : "";
  }).join("");

  var navHtml = NAV.map(function (n) {
    return '<li><a href="' + n[1] + '"' + (n[0] === page ? ' class="active" aria-current="page"' : "") + ">" + bi(n[2], n[3]) + "</a></li>";
  }).join("");

  var addressHtml = function () {
    return '<address class="en">' + C.address.map(esc).join("<br>") + "</address>" +
      '<address class="ml" lang="ml">' + (C.addressMl || C.address).map(esc).join("<br>") + "</address>";
  };
  var phonesHtml = function () {
    return '<a href="' + tel(C.phone) + '">' + bi("Ph: ", "ഫോൺ: ") + esc(C.phone) + "</a><br>" +
      '<a href="' + tel(C.mobile) + '">' + bi("Mob: ", "മൊബൈൽ: ") + esc(C.mobile) + "</a>" +
      (C.email ? '<br><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>" : "");
  };

  /* ---------- Header ---------- */
  $("site-header").innerHTML =
    '<div class="topbar"><div class="wrap">' +
      '<div class="topbar-contact"><a href="' + tel(C.phone) + '">' + bi("Ph: ", "ഫോൺ: ") + esc(C.phone) + "</a>" +
      '<a href="' + tel(C.mobile) + '">' + bi("Mob: ", "മൊബൈൽ: ") + esc(C.mobile) + "</a>" +
      (C.email ? '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>" : "") + "</div>" +
      '<div class="topbar-right">' +
        '<div class="lang-switch" role="group" aria-label="Language">' +
          '<button type="button" data-set-lang="en">English</button>' +
          '<button type="button" data-set-lang="ml" lang="ml">മലയാളം</button></div>' +
        '<div class="social">' + socialHtml + "</div></div>" +
    "</div></div>" +
    '<nav class="mainnav" aria-label="Main"><div class="wrap">' +
      '<a class="brand" href="index.html"><img class="emblem" src="img/emblem.jpg" alt="Emblem of St. Gregorios Orthodox Syrian Church, Marathamcode">' +
        '<span><span class="brand-name">' + bi(C.name, C.nameMl) + "</span>" +
        '<span class="brand-place">' + bi(C.place, C.placeMl) + "</span></span></a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="nav-list">☰ ' + bi("Menu", "മെനു") + "</button>" +
      '<ul id="nav-list">' + navHtml + "</ul>" +
      (C.liveUrl ? '<a class="btn btn-live" href="' + esc(C.liveUrl) + '" target="_blank" rel="noopener">● ' + bi("Live Events", "തത്സമയം") + "</a>" : "") +
    "</div></nav>";

  var toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", function () {
    var open = $("nav-list").classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  /* ---------- Language switch ---------- */
  var setLang = function (lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang);
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  };
  Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
  });
  setLang(root.getAttribute("data-lang") === "ml" ? "ml" : "en");

  /* ---------- Footer ---------- */
  var acc = C.account;
  $("site-footer").innerHTML =
    '<footer class="footer"><div class="wrap footer-grid">' +
      "<div><h3>" + bi("Reach Us", "വിലാസം") + "</h3>" + addressHtml() + "</div>" +
      "<div><h3>" + bi("Contact", "ബന്ധപ്പെടുക") + "</h3><p>" + phonesHtml() + "</p>" +
        '<div class="social">' + socialHtml + "</div></div>" +
      "<div><h3>" + bi("Quick Links", "ലിങ്കുകൾ") + "</h3><ul>" + NAV.map(function (n) {
        return '<li><a href="' + n[1] + '">' + bi(n[2], n[3]) + "</a></li>";
      }).join("") + '<li><a href="https://mosc.in/" target="_blank" rel="noopener">' +
        bi("Malankara Orthodox Syrian Church (mosc.in)", "മലങ്കര ഓർത്തഡോക്സ് സുറിയാനി സഭ (mosc.in)") + "</a></li></ul></div>" +
      (acc.accountNo ? "<div><h3>" + bi("Account Info", "അക്കൗണ്ട് വിവരങ്ങൾ") + "</h3><p>" + esc(acc.name) + "<br>A/c No: " + esc(acc.accountNo) +
        "<br>IFSC: " + esc(acc.ifsc) + "<br>" + esc(acc.bank) + "</p></div>" : "") +
    "</div>" +
    '<div class="copyright">© ' + new Date().getFullYear() + " " + bi(C.name + ", " + C.place, C.nameMl + ", " + C.placeMl) +
      " — " + bi("All Rights Reserved", "എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം") + "</div></footer>";

  /* ---------- Shared data slots ---------- */
  var fill = function (id, html) { var el = $(id); if (el) el.innerHTML = html; };

  fill("timings", C.timings.map(function (t) {
    return "<li><span>" + bi(t.label, t.ml) + "</span><strong>" +
      bi(t.time, t.timeMl || (t.time === TBC ? TBC_ML : "")) + "</strong></li>";
  }).join(""));

  fill("notices", C.notices.map(function (n) {
    return "<li>" + (n.date ? "<time>" + esc(n.date) + "</time> " : '<time class="pin">✠</time> ') + "<p>" + bi(n.text, n.ml) + "</p></li>";
  }).join(""));

  var track = function (items, cls) {
    return '<span class="ticker-track ' + cls + '"' + (cls === "ml" ? ' lang="ml"' : "") + ">" +
      items.concat(items).concat(items).concat(items).map(function (n) { return "<span>✦ " + esc(n) + "</span>"; }).join("") + "</span>";
  };
  fill("ticker", track(C.news, "en") + track(C.newsMl && C.newsMl.length ? C.newsMl : C.news, "ml"));

  var hasVicar = C.vicar.name && C.vicar.name !== TBC;
  fill("vicar-message",
    '<div class="vm">' +
      (hasVicar && C.vicar.photo ? '<img class="vm-photo" src="' + esc(C.vicar.photo) + '" alt="' + esc(C.vicar.name) + '">' : "") +
      '<div class="vm-text">' +
        [].concat(C.vicar.message).map(function (t) { return '<p class="en">' + esc(t) + "</p>"; }).join("") +
        [].concat(C.vicar.messageMl || C.vicar.message).map(function (t) { return '<p class="ml" lang="ml">' + esc(t) + "</p>"; }).join("") +
        '<p class="sign">' + (hasVicar ? "<b>" + bi(C.vicar.name, C.vicar.nameMl || C.vicar.name) + "</b>" : "") +
          "<span>" + bi("Vicar", "വികാരി") + "</span></p>" +
      "</div></div>");

  fill("contact-details", addressHtml() + "<p>" + phonesHtml() + "</p>" +
    (hasVicar ? "<p><b>" + bi("Vicar: ", "വികാരി: ") + "</b>" + bi(C.vicar.name, C.vicar.nameMl) + "</p>" : ""));

  /* ---------- Managing committee (About page) ---------- */
  var com = C.committee;
  if (com && $("committee")) {
    fill("committee-title", bi("Managing Committee " + com.term, "ഭരണസമിതി " + com.term));
    var silhouette = '<svg viewBox="0 0 60 70" aria-hidden="true"><circle cx="30" cy="24" r="12.500" fill="currentColor"/>' +
      '<path d="M4 70c0-17 11-27 26-27s26 10 26 27z" fill="currentColor"/></svg>';
    var face = function (r) {
      return '<span class="mc-photo">' + (r.photo ? '<img loading="lazy" src="' + esc(r.photo) + '" alt="' + esc(r.name) + '">' : silhouette) + "</span>";
    };
    var phones = function (r) {
      return r.phones && r.phones.length ? '<span class="mc-tel">' + r.phones.map(function (n) {
        var d = n.replace(/\D/g, ""), land = d.charAt(0) === "0";
        return '<a href="tel:+91' + (land ? d.slice(1) : d) + '">' + (land ? n : d.slice(0, 5) + " " + d.slice(5)) + "</a>";
      }).join("") + "</span>" : "";
    };
    var split = function (t) { var m = /^(.*?)\s*\((.*)\)\s*$/.exec(t || ""); return m ? [m[1], m[2]] : [t || "", ""]; };
    var token = function (r) {
      return '<li class="mc-token">' + face(r) + "<b>" + bi(r.name, r.nameMl) + "</b>" + (r.role ? "<i>" + bi(r.role, r.roleMl) + "</i>" : "") + "</li>";
    };
    var lead = com.groups[0], wards = com.groups[1], others = com.groups.slice(2);
    var arches = '<svg class="mc-arcade" viewBox="0 0 900 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 V30 Q75 -20 150 30 Q225 -20 300 30 Q375 -20 450 30 Q525 -20 600 30 Q675 -20 750 30 Q825 -20 900 30 V60"/></svg>';
    fill("committee",
      '<div class="mc-altar"><p class="mc-label">' + bi(lead.title, lead.titleMl) + '</p><ul class="mc-niches">' + lead.rows.map(function (r, i) {
        return '<li class="mc-niche' + (i === 0 ? " main" : "") + '"><div class="mc-arch"><span class="mc-cross">✠</span>' + face(r) + "</div>" +
          '<div class="mc-plinth"><b>' + bi(r.name, r.nameMl) + "</b><i>" + bi(r.role, r.roleMl) + "</i>" + phones(r) + "</div></li>";
      }).join("") + "</ul></div>" +
      (wards ? '<div class="mc-wards"><h3 class="mc-title"><span>' + bi(wards.title, wards.titleMl) + '</span></h3><ol class="mc-ward-grid">' + wards.rows.map(function (r, i) {
        var en = split(r.role), ml = split(r.roleMl || r.role);
        return '<li class="mc-ward"><div class="mc-ward-top">' + arches + "<em>" + (i + 1) + "</em><strong>" + bi(en[0], ml[0]) + "</strong>" +
          (en[1] ? "<small>" + bi(en[1], ml[1] || en[1]) + "</small>" : "") + "</div>" + face(r) + "<b>" + bi(r.name, r.nameMl) + "</b>" + phones(r) + "</li>";
      }).join("") + "</ol></div>" : "") +
      '<div class="mc-others">' + others.map(function (g) {
        return '<div class="mc-band"><h3 class="mc-title"><span>' + bi(g.title, g.titleMl) + '</span></h3><ul class="mc-ward-grid mc-flex">' + g.rows.map(function (r) {
          return '<li class="mc-ward"><div class="mc-ward-top">' + arches + "<strong>" +
            (r.role ? bi(r.role, r.roleMl) : bi("General Member", "ജനറൽ അംഗം")) + "</strong></div>" + face(r) + "<b>" + bi(r.name, r.nameMl) + "</b>" + phones(r) + "</li>";
        }).join("") + "</ul></div>";
      }).join("") + "</div>");
  }

  /* ---------- Upcoming programme (Home and Perunnal pages) ---------- */
  var up = C.upcoming, upEl = $("upcoming");
  if (upEl && up && up.title) {
    upEl.innerHTML = '<div class="wrap"><div class="upcoming">' +
      (up.image ? '<a class="upcoming-poster" href="' + esc(up.image) + '" target="_blank" rel="noopener"><img loading="lazy" src="' +
        esc(up.image) + '" alt="' + esc(up.title) + '"></a>' : "") +
      '<div class="upcoming-text">' +
      (function () {
        if (!up.start) return '<p class="eyebrow">' + bi("Coming up", "വരാനിരിക്കുന്ന പരിപാടി") + "</p>";
        var day = 86400000, now = new Date(); now.setHours(0, 0, 0, 0);
        var s = new Date(up.start + "T00:00:00"), e = new Date((up.end || up.start) + "T00:00:00");
        var n = Math.round((s - now) / day), tail;
        if (now > e) tail = "";
        else if (n <= 0) tail = bi("Happening now", "ഇപ്പോൾ നടക്കുന്നു");
        else tail = bi(n + (n === 1 ? " day to go" : " days to go"), "ഇനി " + n + " ദിവസം");
        return '<p class="eyebrow">' + bi("Coming up", "വരാനിരിക്കുന്ന പരിപാടി") +
          (tail ? '<span class="upcoming-count">' + tail + "</span>" : "") + "</p>";
      })() +
      '<div class="upcoming-head">' +
        (up.days ? '<div class="upcoming-cal"><b>' + esc(up.days) + "</b><span>" + bi(up.month, up.monthMl) + "</span></div>" : "") +
        "<h2>" + bi(up.title, up.titleMl) + "</h2></div>" +
      (up.days ? "" : '<p class="upcoming-date">' + bi(up.date, up.dateMl) + "</p>") +
      (up.celebrant ? '<p class="upcoming-by"><span>' + bi("Chief celebrant", "പ്രധാന കാർമികൻ") + "</span><b>" +
        bi(up.celebrant, up.celebrantMl) + "</b>" + (up.celebrantOf ? "<i>" + bi(up.celebrantOf, up.celebrantOfMl) + "</i>" : "") + "</p>" : "") +
      "<p>" + bi(up.text, up.ml) + "</p>" +
      (up.schedule && up.schedule.length ? '<ul class="upcoming-days">' + up.schedule.map(function (d) {
        return "<li><b>" + esc(d.day) + "</b><span>" + bi(d.label, d.ml) + "</span></li>";
      }).join("") + "</ul>" : "") +
      (up.image ? '<a class="btn" href="' + esc(up.image) + '" target="_blank" rel="noopener">' + bi("View the poster", "പോസ്റ്റർ കാണുക") + "</a>" : "") +
      "</div></div></div>";
  } else if (upEl) { upEl.hidden = true; }

  /* ---------- Contact page tiles ---------- */
  fill("c-address", addressHtml());
  fill("c-phones", phonesHtml());
  fill("c-vicar", hasVicar
    ? bi(C.vicar.name, C.vicar.nameMl) +
      (C.vicar.mobile ? '<br><a href="' + tel(C.vicar.mobile) + '">' + bi("Mob: ", "മൊബൈൽ: ") + esc(C.vicar.mobile) + "</a>" : "")
    : bi("To be announced", "പിന്നീട് അറിയിക്കും"));
  Array.prototype.forEach.call(document.querySelectorAll("[data-directions]"), function (a) {
    a.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(C.mapQuery);
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-call]"), function (a) { a.href = tel(C.phone); });

  /* ---------- Kalpanas (Diocese page) ---------- */
  if (C.kalpanas && C.kalpanas.length && $("kalpanas")) {
    var kItem = function (k) {
      return '<a class="kalpana" href="' + esc(k.url) + '" target="_blank" rel="noopener"><span class="kno">' +
        bi("No.", "നമ്പർ") + " <b>" + esc(k.no) + '</b></span><span class="ktitle">' + bi(k.title, k.titleMl) +
        '</span><span class="kget">PDF ↓</span></a>';
    };
    fill("kalpanas",
      '<div class="kalpana-latest"><p class="eyebrow">' + bi("Latest Kalpana", "ഏറ്റവും പുതിയ കല്പന") + "</p>" + kItem(C.kalpanas[0]) + "</div>" +
      '<div class="kalpana-list">' + C.kalpanas.slice(1).map(kItem).join("") + "</div>" +
      '<p><a class="more" href="' + esc(C.kalpanasUrl) + '" target="_blank" rel="noopener">' +
        bi("All Kalpanas on mosc.in →", "എല്ലാ കല്പനകളും mosc.in-ൽ →") + "</a></p>");
  }

  var map = $("map");
  if (map) {
    map.innerHTML = '<iframe title="Map showing the church" loading="lazy" src="https://www.google.com/maps?q=' +
      encodeURIComponent(C.mapQuery) + '&output=embed"></iframe>';
  }

  /* ---------- Church calendar (Perunnal page) ---------- */
  var calEl = $("church-calendar");
  if (calEl) {
    var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var MON_ML = ["ജനുവരി", "ഫെബ്രുവരി", "മാർച്ച്", "ഏപ്രിൽ", "മേയ്", "ജൂൺ", "ജൂലൈ", "ഓഗസ്റ്റ്", "സെപ്റ്റംബർ", "ഒക്ടോബർ", "നവംബർ", "ഡിസംബർ"];
    var WD = ["S", "M", "T", "W", "T", "F", "S"], WD_ML = ["ഞാ", "തി", "ചൊ", "ബു", "വ്യാ", "വെ", "ശ"];
    /* Fixed days: [month, day, type, English, Malayalam]   type: f = feast, p = parish perunnal */
    var FIXED = [
      [1, 6, "f", "Denha – Baptism of our Lord", "ദനഹാ"],
      [2, 2, "f", "Mayaltho – Presentation in the Temple", "മായൽത്തോ"],
      [3, 25, "f", "Annunciation to St. Mary", "വചനിപ്പ് പെരുന്നാൾ"],
      [6, 29, "f", "Sts. Peter & Paul", "പത്രോസ്, പൗലോസ് ശ്ലീഹന്മാർ"],
      [7, 3, "f", "St. Thomas Day", "മാർത്തോമ്മാ ശ്ലീഹായുടെ ദുക്റോനോ"],
      [8, 6, "f", "Transfiguration", "കൂടാര പെരുന്നാൾ"],
      [8, 15, "f", "Shoonoyo – Dormition of St. Mary", "ശൂനോയോ"],
      [9, 8, "f", "Nativity of St. Mary", "മാതാവിന്റെ ജനനപ്പെരുന്നാൾ"],
      [9, 14, "f", "Sleeba – Feast of the Holy Cross", "സ്ലീബാ പെരുന്നാൾ"],
      [11, 1, "p", "Parumala Thirumeni Ormapperunnal", "പരുമല തിരുമേനിയുടെ ഓർമ്മപ്പെരുന്നാൾ"],
      [11, 2, "p", "Parumala Thirumeni Ormapperunnal", "പരുമല തിരുമേനിയുടെ ഓർമ്മപ്പെരുന്നാൾ"],
      [12, 25, "f", "Yeldo – Christmas", "യൽദോ – ക്രിസ്തുമസ്"]
    ];
    /* Fixed fasts: [startMonth, startDay, endMonth, endDay, English, Malayalam] */
    var FASTS = [
      [6, 16, 6, 28, "Apostles' Fast", "ശ്ലീഹാ നോമ്പ്"],
      [8, 1, 8, 14, "Fifteen-day Fast", "പതിനഞ്ചു നോമ്പ്"],
      [9, 1, 9, 7, "Eight-day Fast", "എട്ടു നോമ്പ്"],
      [12, 1, 12, 24, "Twenty-five-day Fast", "ഇരുപത്തഞ്ചു നോമ്പ്"]
    ];
    var easter = function (y) {   /* Gregorian Easter Sunday */
      var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
        g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
        l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
        mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
      return new Date(y, mo - 1, da);
    };
    var plus = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
    /* Kochu Thirumeni Ormapperunnal: the Sunday on or after 17 April; if that Sunday is in the Great Lent
       or is Easter itself, the Sunday after Easter. */
    var kochuFeast = function (y) {
      var d = new Date(y, 3, 17), E = easter(y);
      d = plus(d, (7 - d.getDay()) % 7);
      return d <= E ? plus(E, 7) : d;
    };
    var key = function (d) { return d.getMonth() + "-" + d.getDate(); };
    var today = new Date(), calY = today.getFullYear(), calM = today.getMonth(), cache = {};
    var build = function (y) {
      if (cache[y]) return cache[y];
      var E = easter(y), days = {}, lists = [], m;
      for (m = 0; m < 12; m++) lists.push([]);
      var mark = function (d, type, en, ml) { if (d.getFullYear() !== y) return; var k = key(d); if (!days[k] || type !== "fast") days[k] = { type: type, en: en, ml: ml }; };
      var range = function (s, e, en, ml) {
        for (var d = s; d <= e; d = plus(d, 1)) mark(d, "fast", en, ml);
        for (m = s.getMonth(); m <= e.getMonth(); m++) {      /* list it in every month it touches */
          var from = m === s.getMonth() ? s.getDate() : 1, to = m === e.getMonth() ? e.getDate() : new Date(y, m + 1, 0).getDate();
          lists[m].push({ sort: from, type: "fast", en: en, ml: ml, when: from + " – " + to });
        }
      };
      var day = function (d, type, en, ml) {
        mark(d, type, en, ml);
        var L = lists[d.getMonth()], last = L[L.length - 1];
        if (last && last.en === en && last.type === type && last.end === d.getDate() - 1) { last.end = d.getDate(); last.when = last.sort + " & " + last.end; return; }
        L.push({ sort: d.getDate(), end: d.getDate(), type: type, en: en, ml: ml, when: "" + d.getDate() });
      };
      range(plus(E, -69), plus(E, -67), "Nineveh Fast", "മൂന്നു നോമ്പ്");
      range(plus(E, -48), plus(E, -1), "Great Lent", "വലിയ നോമ്പ്");
      FASTS.forEach(function (f) { range(new Date(y, f[0] - 1, f[1]), new Date(y, f[2] - 1, f[3]), f[4], f[5]); });
      FIXED.forEach(function (f) { day(new Date(y, f[0] - 1, f[1]), f[2] === "p" ? "parish" : "feast", f[3], f[4]); });
      day(kochuFeast(y), "parish", "Kochu Thirumeni Ormapperunnal", "കൊച്ചു തിരുമേനിയുടെ ഓർമ്മപ്പെരുന്നാൾ");
      [[-7, "Hosanna Sunday", "ഓശാന ഞായർ"], [-3, "Pesaha Thursday", "പെസഹാ വ്യാഴം"], [-2, "Good Friday", "ദുഃഖവെള്ളി"], [0, "Easter – Feast of the Resurrection", "ഉയിർപ്പ് പെരുന്നാൾ"],
        [39, "Ascension", "സ്വർഗ്ഗാരോഹണം"], [49, "Pentecost", "പെന്തിക്കോസ്തി"]].forEach(function (f) { day(plus(E, f[0]), "feast", f[1], f[2]); });
      return (cache[y] = { days: days, lists: lists });
    };
    var drawCal = function (dir) {
      var y = calY, m = calM, data = build(y), i, cells = "";
      var first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
      for (i = 0; i < 7; i++) cells += "<i>" + bi(WD[i], WD_ML[i]) + "</i>";
      for (i = 0; i < first; i++) cells += "<span></span>";
      for (i = 1; i <= n; i++) {
        var d = data.days[m + "-" + i], isToday = today.getFullYear() === y && today.getMonth() === m && today.getDate() === i;
        cells += '<span class="' + (d ? d.type : "") + (isToday ? " today" : "") + '"' + (d ? ' title="' + esc(d.en) + '"' : "") + "><em>" + i + "</em></span>";
      }
      var L = data.lists[m].slice().sort(function (p, q) { return p.sort - q.sort; });
      var isNow = today.getFullYear() === y && today.getMonth() === m;
      calEl.innerHTML = '<div class="cal1' + (dir ? " slide-" + dir : "") + '"><div class="cal1-main">' +
        '<div class="cal1-bar"><button type="button" class="cal-nav" data-cal="-1" aria-label="Previous month">‹</button>' +
        '<h3 aria-live="polite">' + bi(MON[m], MON_ML[m]) + " <small>" + y + "</small></h3>" +
        '<button type="button" class="cal-nav" data-cal="1" aria-label="Next month">›</button></div>' +
        '<div class="cal-days cal1-days">' + cells + "</div>" +
        '<div class="cal1-foot"><ul class="cal-legend"><li class="feast">' + bi("Feast", "പെരുന്നാൾ") + '</li><li class="parish">' + bi("Parish feast", "ഇടവക പെരുന്നാൾ") +
        '</li><li class="fast">' + bi("Fast", "നോമ്പ്") + "</li></ul>" +
        (isNow ? "" : '<button type="button" class="cal-today" data-cal="0">' + bi("This month", "ഈ മാസം") + "</button>") + "</div></div>" +
        '<div class="cal1-side"><p class="cal1-label">' + bi("In " + MON[m], MON_ML[m] + " മാസത്തിൽ") + "</p>" +
        (L.length ? '<ul class="cal1-list">' + L.map(function (e) {
          return '<li class="' + e.type + '"><b>' + esc(e.when) + "</b><span>" + bi(e.en, e.ml) + "<small>" +
            (e.type === "fast" ? bi("Fast", "നോമ്പ്") : e.type === "parish" ? bi("Feast of our parish", "ഇടവക പെരുന്നാൾ") : bi("Feast", "പെരുന്നാൾ")) + "</small></span></li>";
        }).join("") + "</ul>" : '<p class="cal1-empty">' + bi("No major feast or fast falls in this month.", "ഈ മാസത്തിൽ പ്രധാന പെരുന്നാളോ നോമ്പോ ഇല്ല.") + "</p>") +
        "</div></div>";
    };
    drawCal();
    var ktEl = $("kt-next");
    if (ktEl) {
      var kt = kochuFeast(today.getFullYear());
      if (kt < new Date(today.getFullYear(), today.getMonth(), today.getDate())) kt = kochuFeast(today.getFullYear() + 1);
      ktEl.parentNode.innerHTML = "<span>" + bi(MON[kt.getMonth()], MON_ML[kt.getMonth()]) + "</span><b>" + kt.getDate() + "</b><i>" +
        bi(kt.getFullYear() + " · Sunday", kt.getFullYear() + " · ഞായർ") + "</i>";
    }
    calEl.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("[data-cal]") : null;
      if (!b) return;
      var step = Number(b.getAttribute("data-cal"));
      if (step === 0) { calY = today.getFullYear(); calM = today.getMonth(); }
      else { calM += step; if (calM < 0) { calM = 11; calY--; } if (calM > 11) { calM = 0; calY++; } }
      drawCal(step < 0 ? "prev" : "next");
      var f = calEl.querySelector('[data-cal="' + (step || 1) + '"]'); if (f) f.focus();
    });
  }

  /* ---------- Line drawings ---------- */
  var churchSvg = '<svg class="hero-church v3" viewBox="0 0 760 424" role="img" aria-label="Drawing of the church"><g class="stars"><circle cx="60" cy="70" r="1.6"/><circle cx="120" cy="130" r="1.2"/><circle cx="250" cy="60" r="1.4"/><circle cx="300" cy="120" r="1.1"/><circle cx="455" cy="70" r="1.3"/><circle cx="470" cy="150" r="1.2"/><circle cx="640" cy="90" r="1.6"/><circle cx="660" cy="170" r="1.2"/><circle cx="610" cy="40" r="1.1"/><circle cx="90" cy="190" r="1.1"/><circle cx="740" cy="120" r="1.3"/><circle cx="20" cy="140" r="1.2"/></g><path pathLength="1" class="shoot" d="M150 30 L96 62"/><path pathLength="1" class="sil" d="M110 410 V256 H103 V250 L126 229 H168 V216 C170 172 226 172 228 216 V236 H268 L272.5 222 L277 236 H294 A36 36 0 0 1 328 232 V192 L337 170 L343 192 V199 A29 29 0 0 1 409 199 H417 V192 L423 170 L432 192 V232 A36 36 0 0 1 466 236 H483 L487.5 222 L492 236 H516 V204 H519 V172 L531 140 L543 172 V204 H546 V229 H582 V220 C584 194 614 194 616 220 V229 H634 L657 250 V256 H650 V410 Z"/><g class="d1"><path pathLength="1" d="M0 410 H760"/><path pathLength="1" class="thin" d="M322 410 v-5 h116 v5 M328 405 v-5 h104 v5"/><path pathLength="1" d="M331 400 V292 M343 400 V298 M417 400 V298 M429 400 V292"/><path pathLength="1" class="thin" d="M327 292 H347 M413 292 H433 M329 386 H345 M415 386 H431"/><path pathLength="1" d="M322 294 L380 248 L438 294"/><path pathLength="1" class="thin" d="M336 294 L380 259 L424 294"/><circle pathLength="1" class="win" cx="380" cy="281" r="5.5"/><path pathLength="1" d="M349 400 V342 A31 31 0 0 1 411 342 V400"/><path pathLength="1" class="thin" d="M355 400 V342 A25 25 0 0 1 405 342 V400"/><path pathLength="1" class="win" d="M367 400 V371.5 Q367 357.85 380 352 Q393 357.85 393 371.5 V400 Z"/><path pathLength="1" class="thin" d="M380 354 V400 M367 372.5 H393 M367 371.5 Q377.4 359.8 380 355 M393 371.5 Q382.6 359.8 380 355"/><path pathLength="1" d="M351 270 V199 A29 29 0 0 1 409 199 V270"/><path pathLength="1" class="win" d="M361 246 V214 Q361 198 380 194 Q399 198 399 214 V246 Z"/><circle pathLength="1" class="thin" cx="380" cy="213" r="4"/><path pathLength="1" class="thin" d="M373 244 L375.5 221 H384.5 L387 244 M380 221 V244"/><path pathLength="1" d="M370 171 V161 H390 V171 M374 161 V152 H386 V152 V161"/><path pathLength="1" class="cross" d="M380 152 V118 M370 129 H390"/><path pathLength="1" d="M331 268 V192 M343 268 V192 M328 192 H346"/><path pathLength="1" d="M331 192 L337 170 L343 192"/><circle pathLength="1" class="thin" cx="337" cy="166" r="2"/><path pathLength="1" class="thin" d="M331 230 H343"/><path pathLength="1" d="M328 268 H292 A36 36 0 0 1 328 232"/><path pathLength="1" class="thin" d="M328 268 L294 258 M328 268 L300 247 M328 268 L310 238 M328 268 L319 233"/><path pathLength="1" d="M429 268 V192 M417 268 V192 M432 192 H414"/><path pathLength="1" d="M429 192 L423 170 L417 192"/><circle pathLength="1" class="thin" cx="423" cy="166" r="2"/><path pathLength="1" class="thin" d="M429 230 H417"/><path pathLength="1" d="M432 268 H468 A36 36 0 0 0 432 232"/><path pathLength="1" class="thin" d="M432 268 L466 258 M432 268 L460 247 M432 268 L450 238 M432 268 L441 233"/></g><g class="d2"><path pathLength="1" d="M212 236 H294"/><path pathLength="1" class="thin" d="M210 244 H293"/><path pathLength="1" d="M206 254 H296 M206 270 H331 M206 275 H331"/><path pathLength="1" d="M206 320 H331 M206 327 H331"/><path pathLength="1" class="thin" d="M206 396 H331"/><path pathLength="1" d="M268 275 V396 M277 275 V396"/><path pathLength="1" class="thin" d="M265 327 L272.5 318 L280 327"/><path pathLength="1" d="M268 254 V236 M277 254 V236 M268 236 L272.5 222 L277 236"/><path pathLength="1" class="thin" d="M212 268 V262 A3.5 3.5 0 0 1 219 262 V268 M221 268 V262 A3.5 3.5 0 0 1 228 262 V268 M230 268 V262 A3.5 3.5 0 0 1 237 262 V268 M239 268 V262 A3.5 3.5 0 0 1 246 262 V268 M248 268 V262 A3.5 3.5 0 0 1 255 262 V268 M257 268 V262 A3.5 3.5 0 0 1 264 262 V268"/><path pathLength="1" d="M548 236 H466"/><path pathLength="1" class="thin" d="M550 244 H467"/><path pathLength="1" d="M554 254 H464 M554 270 H429 M554 275 H429"/><path pathLength="1" d="M554 320 H429 M554 327 H429"/><path pathLength="1" class="thin" d="M554 396 H429"/><path pathLength="1" d="M492 275 V396 M483 275 V396"/><path pathLength="1" class="thin" d="M495 327 L487.5 318 L480 327"/><path pathLength="1" d="M492 254 V236 M483 254 V236 M492 236 L487.5 222 L483 236"/><path pathLength="1" class="thin" d="M548 268 V262 A3.5 3.5 0 0 0 541 262 V268 M539 268 V262 A3.5 3.5 0 0 0 532 262 V268 M530 268 V262 A3.5 3.5 0 0 0 523 262 V268 M521 268 V262 A3.5 3.5 0 0 0 514 262 V268 M512 268 V262 A3.5 3.5 0 0 0 505 262 V268 M503 268 V262 A3.5 3.5 0 0 0 496 262 V268"/></g><g class="d3"><path pathLength="1" d="M110 410 V256 M206 410 V256 M119 396 V256 M197 396 V256"/><path pathLength="1" d="M103 250 H213 L190 229 H126 Z"/><path pathLength="1" class="thin" d="M111 243 H205 M119 236 H197"/><path pathLength="1" d="M106 256 H210"/><circle pathLength="1" class="win" cx="158" cy="273" r="10"/><circle pathLength="1" class="thin" cx="158" cy="273" r="6"/><path pathLength="1" d="M110 290 H206 M110 296 H206"/><path pathLength="1" d="M126 330 L158 300 L190 330 Z"/><path pathLength="1" class="thin" d="M137 330 L158 309 L179 330"/><circle pathLength="1" class="win" cx="158" cy="321" r="4"/><path pathLength="1" class="win" d="M140 392 V352 A18 18 0 0 1 176 352 V392 Z"/><path pathLength="1" d="M134 392 V352 A24 24 0 0 1 182 352 V392"/><path pathLength="1" class="thin" d="M140 352 H176 M158 336 V392"/><path pathLength="1" d="M106 396 H210"/><path pathLength="1" d="M650 410 V256 M554 410 V256 M641 396 V256 M563 396 V256"/><path pathLength="1" d="M657 250 H547 L570 229 H634 Z"/><path pathLength="1" class="thin" d="M649 243 H555 M641 236 H563"/><path pathLength="1" d="M654 256 H550"/><circle pathLength="1" class="win" cx="602" cy="273" r="10"/><circle pathLength="1" class="thin" cx="602" cy="273" r="6"/><path pathLength="1" d="M650 290 H554 M650 296 H554"/><path pathLength="1" d="M634 330 L602 300 L570 330 Z"/><path pathLength="1" class="thin" d="M623 330 L602 309 L581 330"/><circle pathLength="1" class="win" cx="602" cy="321" r="4"/><path pathLength="1" class="win" d="M620 392 V352 A18 18 0 0 0 584 352 V392 Z"/><path pathLength="1" d="M626 392 V352 A24 24 0 0 0 578 352 V392"/><path pathLength="1" class="thin" d="M620 352 H584 M602 336 V392"/><path pathLength="1" d="M654 396 H550"/><path pathLength="1" d="M168 229 V216 H228 V236 M164 216 H232"/><path pathLength="1" d="M170 216 C170 172 226 172 226 216"/><path pathLength="1" class="thin" d="M198 183 V216 M184 188 Q178 202 180 216 M212 188 Q218 202 216 216"/><circle pathLength="1" class="thin" cx="189" cy="203" r="3.2"/><circle pathLength="1" class="thin" cx="207" cy="203" r="3.2"/><path pathLength="1" d="M192 183 V174 H204 V183 M191 174 Q198 162 205 174"/><path pathLength="1" class="cross" d="M198 166 V146 M192 153 H204"/><path pathLength="1" d="M516 236 V204 M546 236 V204 M512 204 H550 M519 204 V172 M543 204 V172 M515 172 H547"/><path pathLength="1" class="win" d="M525 200 V186 a6 6 0 0 1 12 0 V200"/><path pathLength="1" class="thin" d="M516 220 H546"/><path pathLength="1" d="M517 172 L531 140 L545 172"/><path pathLength="1" class="cross" d="M531 140 V114 M524 122 H538"/><path pathLength="1" d="M582 229 V220 H616 V229 M580 220 H618"/><path pathLength="1" d="M584 220 C584 194 614 194 614 220"/><path pathLength="1" d="M599 200 V188 M595 192 H603"/></g><g class="d4"><path pathLength="1" class="win" d="M229 316 V298 Q229 287.5 239 283 Q249 287.5 249 298 V316 Z"/><path pathLength="1" class="thin" d="M239 285 V316 M229 299 H249 M229 298 Q237 289 239 286 M249 298 Q241 289 239 286"/><path pathLength="1" class="win" d="M227 392 V356 Q227 343.4 239 338 Q251 343.4 251 356 V392 Z"/><path pathLength="1" class="thin" d="M239 340 V392 M227 357 H251 M227 356 Q236.6 345.2 239 341 M251 356 Q241.4 345.2 239 341"/><path pathLength="1" class="win" d="M294 316 V298 Q294 287.5 304 283 Q314 287.5 314 298 V316 Z"/><path pathLength="1" class="thin" d="M304 285 V316 M294 299 H314 M294 298 Q302 289 304 286 M314 298 Q306 289 304 286"/><path pathLength="1" class="win" d="M292 392 V356 Q292 343.4 304 338 Q316 343.4 316 356 V392 Z"/><path pathLength="1" class="thin" d="M304 340 V392 M292 357 H316 M292 356 Q301.6 345.2 304 341 M316 356 Q306.4 345.2 304 341"/><path pathLength="1" class="win" d="M446 316 V298 Q446 287.5 456 283 Q466 287.5 466 298 V316 Z"/><path pathLength="1" class="thin" d="M456 285 V316 M446 299 H466 M446 298 Q454 289 456 286 M466 298 Q458 289 456 286"/><path pathLength="1" class="win" d="M444 392 V356 Q444 343.4 456 338 Q468 343.4 468 356 V392 Z"/><path pathLength="1" class="thin" d="M456 340 V392 M444 357 H468 M444 356 Q453.6 345.2 456 341 M468 356 Q458.4 345.2 456 341"/><path pathLength="1" class="win" d="M511 316 V298 Q511 287.5 521 283 Q531 287.5 531 298 V316 Z"/><path pathLength="1" class="thin" d="M521 285 V316 M511 299 H531 M511 298 Q519 289 521 286 M531 298 Q523 289 521 286"/><path pathLength="1" class="win" d="M509 392 V356 Q509 343.4 521 338 Q533 343.4 533 356 V392 Z"/><path pathLength="1" class="thin" d="M521 340 V392 M509 357 H533 M509 356 Q518.6 345.2 521 341 M533 356 Q523.4 345.2 521 341"/></g><g class="d5"><path pathLength="1" d="M22 410 v-10 h52 v10 M30 400 v-12 h36 v12 M38 388 v-14 h20 v14"/><path pathLength="1" d="M44 374 V306 H30 V294 H44 V266 H52 V294 H66 V306 H52 V374"/><path pathLength="1" class="thin" d="M8 410 V392 H88 V410 M8 400 H22 M74 400 H88 M15 392 V410 M81 392 V410"/><path pathLength="1" d="M684 410 v-8 h44 v8 M690 402 v-12 h32 v12 M696 390 v-14 h20 v14 M700 376 q6 -10 12 0"/><path pathLength="1" d="M703 368 L704.5 40 M709 368 L707.5 40"/><path pathLength="1" class="cross" d="M706 40 V20 M700 27 H712"/></g><g class="bands"><rect class="band" x="700" y="342" width="12" height="14" rx="1.5"/><rect class="band" x="701" y="296" width="10" height="9" rx="1.5"/><rect class="band" x="701" y="250" width="10" height="9" rx="1.5"/><rect class="band" x="701.5" y="204" width="9" height="8" rx="1.5"/><rect class="band" x="701.5" y="158" width="9" height="8" rx="1.5"/><rect class="band" x="702" y="112" width="8" height="7" rx="1.5"/><rect class="band" x="702" y="70" width="8" height="7" rx="1.5"/><rect class="band" x="702.5" y="40" width="7" height="6" rx="1.5"/></g></svg>';
  var pageArt = {
    contact: '<svg class="ph-svg" viewBox="0 0 320 244" aria-hidden="true"><g class="p1"><path pathLength="1" d="M10 232 H310"/><path pathLength="1" d="M96 232 V118 A64 64 0 0 1 224 118 V232"/><path pathLength="1" class="thin" d="M108 232 V118 A52 52 0 0 1 212 118 V232"/><path pathLength="1" d="M78 116 L160 50 L242 116"/><path pathLength="1" class="thin" d="M94 116 L160 63 L226 116"/><path pathLength="1" class="thin" d="M84 232 h152 M90 224 h140"/><path pathLength="1" class="cross" d="M160 50 V20 M151 29 H169"/></g><g class="swing"><path pathLength="1" d="M160 78 V104"/><circle pathLength="1" cx="160" cy="106" r="3.5"/><path pathLength="1" class="win p2x" d="M160 110 C136 110 136 152 122 174 H198 C184 152 184 110 160 110 Z"/><path pathLength="1" class="thin" d="M130 164 H190"/><path pathLength="1" d="M160 174 V182"/><circle pathLength="1" class="win p2x" cx="160" cy="187" r="5"/></g><g class="waves"><path pathLength="1" d="M110 150 q-10 14 0 28"/><path pathLength="1" d="M96 142 q-16 22 0 44"/><path pathLength="1" d="M210 150 q10 14 0 28"/><path pathLength="1" d="M224 142 q16 22 0 44"/></g><g class="p3"><path pathLength="1" class="thin" d="M34 232 V186 l14 -12 l14 12 V232 M44 232 V210 h8 v22"/><path pathLength="1" class="thin" d="M258 232 V186 l14 -12 l14 12 V232 M268 232 V210 h8 v22"/></g></svg>',
    diocese: '<svg class="ph-svg" viewBox="0 0 320 244" aria-hidden="true"><g class="p1"><path pathLength="1" d="M10 232 H310"/><path pathLength="1" d="M84 232 V116 A76 76 0 0 1 236 116 V232"/><path pathLength="1" class="thin" d="M94 232 V116 A66 66 0 0 1 226 116 V232"/><path pathLength="1" d="M128 232 v-8 h64 v8 M138 224 v-8 h44 v8 M148 216 v-8 h24 v8"/></g><g class="p2"><path pathLength="1" class="cross" d="M154 208 V124 H120 V112 H154 V72 H166 V112 H200 V124 H166 V208"/><circle pathLength="1" class="win" cx="160" cy="64" r="5"/><circle pathLength="1" class="win" cx="112" cy="118" r="5"/><circle pathLength="1" class="win" cx="208" cy="118" r="5"/><circle pathLength="1" class="thin" cx="160" cy="118" r="30"/><circle pathLength="1" class="thin" cx="160" cy="118" r="5"/></g><g class="p3"><path pathLength="1" d="M44 232 V78"/><circle pathLength="1" cx="44" cy="74" r="3.5"/><path pathLength="1" d="M44 70 q-15 -3 -15 -18 q0 -11 10 -11 q7 0 7 7"/><path pathLength="1" d="M44 70 q15 -3 15 -18 q0 -11 -10 -11 q-7 0 -7 7"/><path pathLength="1" class="cross" d="M44 66 V36 M38 44 H50"/><path pathLength="1" class="thin" d="M39 150 h10 M39 190 h10"/><path pathLength="1" d="M276 232 V78"/><circle pathLength="1" cx="276" cy="74" r="3.5"/><path pathLength="1" d="M276 70 q-15 -3 -15 -18 q0 -11 10 -11 q7 0 7 7"/><path pathLength="1" d="M276 70 q15 -3 15 -18 q0 -11 -10 -11 q-7 0 -7 7"/><path pathLength="1" class="cross" d="M276 66 V36 M270 44 H282"/><path pathLength="1" class="thin" d="M271 150 h10 M271 190 h10"/></g></svg>',
    events: '<svg class="ph-svg" viewBox="0 0 320 244" aria-hidden="true"><g class="p1"><path pathLength="1" d="M10 232 H310"/><path pathLength="1" d="M128 232 h64 M134 232 q26 -18 52 0 M150 222 h20"/><path pathLength="1" d="M160 222 V140"/><path pathLength="1" d="M153 200 q7 -6 14 0 q-7 6 -14 0 M153 172 q7 -6 14 0 q-7 6 -14 0"/><path pathLength="1" d="M114 124 H206 Q196 142 160 142 Q124 142 114 124 Z"/><path pathLength="1" d="M160 124 V96"/><circle pathLength="1" cx="160" cy="92" r="4"/><path pathLength="1" class="cross" d="M160 88 V66 M153 74 H167"/></g><g class="p2"><path pathLength="1" class="flame" d="M120 122 C114.42 115.18 118.76 109.6 120 103.4 C121.24 109.6 125.58 115.18 120 122 Z"/><path pathLength="1" class="flame" d="M140 121 C134.42 114.18 138.76 108.6 140 102.4 C141.24 108.6 145.58 114.18 140 121 Z"/><path pathLength="1" class="flame" d="M180 121 C174.42 114.18 178.76 108.6 180 102.4 C181.24 108.6 185.58 114.18 180 121 Z"/><path pathLength="1" class="flame" d="M200 122 C194.42 115.18 198.76 109.6 200 103.4 C201.24 109.6 205.58 115.18 200 122 Z"/><circle pathLength="1" class="halo" cx="160" cy="112" r="52"/></g><g class="p3"><g class="sway a"><path pathLength="1" d="M52 232 V60"/><path pathLength="1" d="M13 98 Q52 40 91 98"/><path pathLength="1" d="M13 98 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0"/><path pathLength="1" class="thin" d="M52 60 Q36 78 39 98 M52 60 Q68 78 65 98 M52 60 V98"/><path pathLength="1" d="M52 60 V46"/><circle pathLength="1" class="win" cx="52" cy="42" r="4"/><path pathLength="1" class="thin" d="M26 104 v10 M39 104 v10 M65 104 v10 M78 104 v10"/></g><g class="sway b"><path pathLength="1" d="M268 232 V60"/><path pathLength="1" d="M229 98 Q268 40 307 98"/><path pathLength="1" d="M229 98 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0 q6.5 11 13 0"/><path pathLength="1" class="thin" d="M268 60 Q252 78 255 98 M268 60 Q284 78 281 98 M268 60 V98"/><path pathLength="1" d="M268 60 V46"/><circle pathLength="1" class="win" cx="268" cy="42" r="4"/><path pathLength="1" class="thin" d="M242 104 v10 M255 104 v10 M281 104 v10 M294 104 v10"/></g></g></svg>',
    gallery: '<svg class="ph-svg" viewBox="0 0 320 244" aria-hidden="true"><g class="p1"><path pathLength="1" d="M10 232 H310"/><path pathLength="1" class="win" d="M114 222 V76 A46 46 0 0 1 206 76 V222 Z"/><path pathLength="1" class="thin" d="M121 222 V76 A39 39 0 0 1 199 76 V222"/><path pathLength="1" class="win" d="M28 222 V120 A34 34 0 0 1 96 120 V222 Z"/><path pathLength="1" class="thin" d="M35 222 V120 A27 27 0 0 1 89 120 V222"/><path pathLength="1" class="win" d="M224 222 V120 A34 34 0 0 1 292 120 V222 Z"/><path pathLength="1" class="thin" d="M231 222 V120 A27 27 0 0 1 285 120 V222"/></g><g class="p2"><path pathLength="1" class="cross" d="M160 196 V106 M140 128 H180"/><path pathLength="1" class="thin" d="M124 214 Q160 180 196 214"/><circle pathLength="1" class="halo" cx="160" cy="128" r="22"/><path pathLength="1" d="M48 206 V170 M76 206 V170 M44 170 H80 M48 170 C48 140 76 140 76 170 M62 148 V134 M57 139 H67"/><path pathLength="1" d="M240 210 l12 -40 l8 22 l8 -14 l8 32"/><circle pathLength="1" class="win" cx="270" cy="150" r="7"/></g><g class="p3"><path pathLength="1" d="M160 30 V14 M154 20 H166"/><path pathLength="1" class="thin" d="M62 86 V76 M258 86 V76"/><circle pathLength="1" cx="62" cy="72" r="3"/><circle pathLength="1" cx="258" cy="72" r="3"/></g><g class="sparks"><circle pathLength="1" cx="110" cy="50" r="1.8"/><circle pathLength="1" cx="212" cy="44" r="1.6"/><circle pathLength="1" cx="20" cy="90" r="1.4"/><circle pathLength="1" cx="300" cy="80" r="1.6"/><circle pathLength="1" cx="110" cy="100" r="1.3"/><circle pathLength="1" cx="214" cy="112" r="1.3"/></g></svg>',
    organisations: '<svg class="ph-svg" viewBox="0 0 320 244" aria-hidden="true"><g class="p1"><path pathLength="1" d="M10 232 H310"/><path pathLength="1" d="M160 214 C128 198 86 198 46 210 V128 C86 116 128 116 160 132 Z"/><path pathLength="1" d="M160 214 C192 198 234 198 274 210 V128 C234 116 192 116 160 132 Z"/><path pathLength="1" d="M160 132 V214"/><path pathLength="1" class="thin" d="M38 216 C84 204 130 206 160 222 C190 206 236 204 282 216"/></g><g class="p2"><path pathLength="1" class="thin" d="M62 142 C90 134 120 135 146 146 M62 158 C90 150 120 151 146 162 M62 174 C90 166 120 167 146 178 M62 190 C90 182 120 183 146 194"/><path pathLength="1" class="thin" d="M174 146 C200 135 230 134 258 142 M174 162 C200 151 230 150 258 158 M174 178 C200 167 230 166 258 174 M174 194 C200 183 230 182 258 190"/></g><g class="p3"><path pathLength="1" d="M151 122 V72 H169 V122"/><path pathLength="1" class="thin" d="M151 82 q9 6 18 0"/><path pathLength="1" d="M160 72 V64"/><path pathLength="1" class="flame" d="M160 64 C149.65 51.35 157.7 41 160 29.5 C162.3 41 170.35 51.35 160 64 Z"/><circle pathLength="1" class="halo" cx="160" cy="46" r="30"/><circle pathLength="1" class="halo" cx="160" cy="46" r="44"/></g><g class="sparks"><circle pathLength="1" cx="70" cy="70" r="1.8"/><circle pathLength="1" cx="250" cy="60" r="1.6"/><circle pathLength="1" cx="104" cy="34" r="1.4"/><circle pathLength="1" cx="222" cy="96" r="1.4"/><circle pathLength="1" cx="278" cy="110" r="1.6"/><circle pathLength="1" cx="40" cy="108" r="1.4"/></g></svg>'
  };

  /* ---------- Inner page header ---------- */
  var ph = document.querySelector(".page-head");
  if (ph) {
    var art = page === "about" ? churchSvg : pageArt[page];
    var names = { about: ["About Church", "പള്ളിയെക്കുറിച്ച്"], diocese: ["Diocese", "ഭദ്രാസനം"], organisations: ["Spiritual Organisations", "ആത്മീയ സംഘടനകൾ"],
      events: ["Perunnal", "പെരുന്നാളുകൾ"], gallery: ["Gallery", "ചിത്രശാല"], contact: ["Contact", "ബന്ധപ്പെടുക"] };
    var nm = names[page];
    ph.className = "page-head ph ph-" + page;
    ph.innerHTML = '<div class="hero-dust"><i></i><i></i></div><div class="hero-rays"></div><div class="ph-body"><div class="ph-copy">' +
      (nm ? '<p class="ph-crumb"><a href="index.html">' + bi("Home", "ഹോം") + "</a><i>✠</i>" + bi(nm[0], nm[1]) + "</p>" : "") +
      ph.innerHTML + "</div>" + (art ? '<div class="ph-art">' + art + "</div>" : "") + "</div>";
  }

  /* ---------- Banner slider ---------- */
  var slider = $("slider");
  if (slider) {
    /* A single hero (no carousel): the first entry of C.slides supplies the words. */
    var hero = C.slides[0], verse = C.slides[2] || {};
    var copy =
      '<div class="hero-copy">' +
        '<p class="eyebrow">' + bi("Malankara Orthodox Syrian Church · Diocese of Kunnamkulam", "മലങ്കര ഓർത്തഡോക്സ് സുറിയാനി സഭ · കുന്നംകുളം ഭദ്രാസനം") + "</p>" +
        "<h1>" + bi(hero.title, hero.titleMl) + "</h1>" +
        '<p class="hero-place">' + bi(C.place, C.placeMl) + "</p>" +
        (verse.text ? '<p class="hero-verse">' + bi(verse.text, verse.ml) + "</p>" : "") +
        '<p class="hero-actions"><a class="btn" href="about.html">' + bi("About the Church", "പള്ളിയെക്കുറിച്ച്") + "</a>" +
        '<a class="btn btn-ghost" href="events.html">' + bi("Perunnal & Feasts", "പെരുന്നാളുകൾ") + "</a></p>" +
      "</div>";
    /* One hero: words on the left, an animated line drawing of the church on the right. */
    slider.className = "slider hero hero-v3";
    slider.innerHTML = '<div class="hero-dust"><i></i><i></i></div><div class="hero-rays"></div><div class="hero-body hero-split hero-3">' + copy +
      '<div class="hero-drawing">' + churchSvg + '</div></div>';
  }

  /* ---------- Gallery ---------- */
  var gal = $("gallery");
  if (gal) {
    if (C.gallery.length) {
      gal.innerHTML = C.gallery.map(function (g, i) {
        return '<button class="tile" data-i="' + i + '"><img loading="lazy" src="' + esc(g.src) + '" alt="' + esc(g.caption || "Church photo") +
          '">' + (g.caption ? '<span class="cap">' + bi(g.caption, g.captionMl) + "</span>" : "") + "</button>";
      }).join("");
      var box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = '<button aria-label="Close">×</button><img alt=""><p></p>';
      document.body.appendChild(box);
      var close = function () { box.classList.remove("open"); };
      gal.addEventListener("click", function (e) {
        var t = e.target.closest(".tile"); if (!t) return;
        var g = C.gallery[+t.getAttribute("data-i")];
        box.querySelector("img").src = g.src;
        box.querySelector("p").innerHTML = g.caption ? bi(g.caption, g.captionMl) : "";
        box.classList.add("open");
      });
      box.addEventListener("click", close);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    } else {
      gal.innerHTML = [["Church", "പള്ളി"], ["Madbaha", "മദ്ബഹാ"], ["Perunnal", "പെരുന്നാൾ"], ["Rasa", "റാസ"], ["Parish Day", "ഇടവക ദിനം"],
        ["Sunday School", "സൺഡേ സ്കൂൾ"], ["Youth Movement", "യുവജന പ്രസ്ഥാനം"], ["Denha", "ദനഹാ"]].map(function (t) {
        return '<div class="tile empty">' + crest + '<span class="cap">' + bi(t[0], t[1]) + "</span></div>";
      }).join("");
      fill("gallery-note", bi("Photos will be added here soon.", "ചിത്രങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്."));
    }
  }

  /* ---------- Organisation icons ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".org .icon"), function (el) {
    var d = ORG_ICONS[el.textContent.trim()];
    if (d) el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  });

  /* ---------- Reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll("main .card, main .section-title, main .intro, main .prose > h2, main .prose > p, main .tile, main .person, main .com-heading, main .reveal, main .pf, main .mc-altar, main .mc-ward, main .mc-band, main .mc-title, main .notice-cards li, main .cal1, main .sec-head"), function (el) {
      var sibs = el.parentNode.children, idx = Array.prototype.indexOf.call(sibs, el);
      if (el.classList.contains("card") || el.classList.contains("tile") || el.classList.contains("person")) el.style.setProperty("--d", (idx % 4) * 0.09 + "s");
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ---------- Forms (prayer request / contact) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("form[data-mail]"), function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var out = f.querySelector(".form-status");
      if (!C.email) {
        out.innerHTML = bi("Online submission is not set up yet. Please contact the parish office on " + C.phone + ".",
          "ഓൺലൈൻ സൗകര്യം ഇതുവരെ ഒരുക്കിയിട്ടില്ല. ദയവായി ഇടവക ഓഫീസുമായി ബന്ധപ്പെടുക: " + C.phone);
        return;
      }
      var d = new FormData(f), body = [];
      d.forEach(function (v, k) { body.push(k + ": " + v); });
      location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(f.getAttribute("data-mail")) +
        "&body=" + encodeURIComponent(body.join("\n"));
      out.innerHTML = bi("Your email app has been opened to send this message.", "സന്ദേശം അയയ്ക്കാൻ നിങ്ങളുടെ ഇമെയിൽ ആപ്പ് തുറന്നിട്ടുണ്ട്.");
    });
  });
})();
