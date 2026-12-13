/* =====================================================================
   Al-Shaoor Water Supply — SITE BEHAVIOUR (shared by every page)
   ---------------------------------------------------------------------
   You normally do NOT need to edit this file.
     - Contact details  -> assets/js/config.js
     - Text (EN + Urdu) -> assets/js/content.js

   What this file does:
     1. Adds the shared header, footer and floating WhatsApp button to
        every page (so the menu only has to be changed in ONE place: the
        PAGES list just below)
     2. Language switching (EN <-> Urdu) including RTL layout
     3. Builds WhatsApp order links, and the order bar that collects bottles
        into one WhatsApp message
     4. Fills each page's lists (products, FAQ, reviews...) from content.js
     5. Delivery-area checker, forms (contact, booking, distributor), mobile menu,
        light / dark switch
     6. Adds structured data for search engines
     7. Motion: scroll animations and the banner's moving layers
   ===================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG;
  var D = window.SITE_CONTENT;
  var LANGS = ["en", "ur"];
  var lang = "en";
  var PAGE = document.body.getAttribute("data-page") || "home";

  /* ---------- THE SITE'S PAGES ----------
     id    = matches <body data-page="..."> in that page's HTML file
     file  = the page's file name
     label = text key in content.js
     nav   = true shows it in the top menu (every page is listed in the footer) */
  var PAGES = [
    { id: "home",     file: "index.html",    label: "nav.home",     nav: true },
    { id: "about",    file: "about.html",    label: "nav.about",    nav: true },
    { id: "products", file: "products.html", label: "nav.products", nav: true },
    { id: "quality",  file: "quality.html",  label: "nav.quality",  nav: false },
    { id: "delivery", file: "delivery.html", label: "nav.delivery", nav: true },
    { id: "business", file: "business.html", label: "nav.business", nav: true },
    { id: "booking",  file: "booking.html",  label: "nav.booking",  nav: true },
    { id: "distributor", file: "distributor.html", label: "nav.distributor", nav: false },
    { id: "clients",  file: "clients.html",  label: "nav.clients",  nav: false },
    { id: "faq",      file: "faq.html",      label: "nav.faq",      nav: false },
    { id: "contact",  file: "contact.html",  label: "nav.contact",  nav: true },
    { id: "privacy",  file: "privacy.html",  label: "nav.privacy",  nav: false },
    { id: "terms",    file: "terms.html",    label: "nav.terms",    nav: false },
    { id: "refund",   file: "refund.html",   label: "nav.refund",   nav: false },
    { id: "security", file: "security.html", label: "nav.security", nav: false },
    { id: "disclaimer", file: "disclaimer.html", label: "nav.disclaimer", nav: false }
  ];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- helpers ---------- */

  // Look up a UI string in the current language (falls back to English).
  function s(key) {
    var v = D.strings[lang][key];
    return v !== undefined ? v : (D.strings.en[key] !== undefined ? D.strings.en[key] : key);
  }

  // Replace {placeholders} in a string.
  function fill(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; });
  }

  // Escape text before putting it inside HTML.
  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  // WhatsApp deep link with a pre-filled message.
  function waLink(message) {
    return "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(message);
  }

  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }
  var WA_ICON = icon("whatsapp");

  // A WhatsApp button. `msg` is the message type (see "wa.*" in content.js).
  function waButton(labelKey, msg, extraClass) {
    return '<a class="btn btn-wa ' + (extraClass || "") + '" data-wa="' + (msg || "general") +
      '" target="_blank" rel="noopener" href="contact.html">' + WA_ICON +
      '<span data-i18n="' + labelKey + '"></span></a>';
  }

  /* ---------- shared layout: icons, header, footer, bands ---------- */

  var SPRITE =
    '<svg xmlns="http://www.w3.org/2000/svg" class="sprite" aria-hidden="true" focusable="false">' +
    // water gradient used by the bottle drawings
    '<defs><linearGradient id="g-water" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#F4FAFC"/><stop offset=".55" stop-color="#C4E4EF"/><stop offset="1" stop-color="#8CCBE0"/>' +
    '</linearGradient></defs>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20c1-3.500 4-5 7.500-5s6.500 1.500 7.500 5"/></symbol>' +
    '<symbol id="i-whatsapp" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path fill="currentColor" d="M9.2 7.6c-.3 0-.8.1-1.1.6-.4.6-.9 1.6-.3 3 .7 1.6 2.3 3.7 5 4.8 1.6.6 2.5.3 3.1-.2.5-.4.7-1.1.6-1.4l-1.9-1-.9.9c-1.2-.5-2.3-1.6-2.9-2.8l.8-.9-.9-2.6c-.2-.4-.9-.4-1.5-.4z"/></symbol>' +
    '<symbol id="i-drop" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.5c4.7 6 6.8 9.4 6.8 12.3a6.8 6.8 0 0 1-13.6 0C5.2 11.900 7.3 8.5 12 2.5z"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 3v5.5c0 4.3-2.9 7.7-7 9.5-4.1-1.800-7-5.200-7-9.500V6l7-3zM8.800 12l2.300 2.300 4.200-4.400"/></symbol>' +
    '<symbol id="i-truck" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M2 6h11v10H2zM13 9h4.500L21 12.500V16h-8zM6.500 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></symbol>' +
    '<symbol id="i-box" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 4.200v9.600L12 21l-8-4.200V7.200L12 3zM4 7.200l8 4.300 8-4.300M12 11.500V21"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 5h16v11H10l-5 4v-4H4zM8 9.500h8M8 12.500h5"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 21c4.500-4.800 7-8.300 7-11.500a7 7 0 0 0-14 0C5 12.700 7.500 16.200 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 4h4l1.500 4.500-2.200 1.400a11 11 0 0 0 5.800 5.800l1.400-2.200L20 15v4a1.500 1.500 0 0 1-1.600 1.500C10.500 20 4 13.500 3.500 5.600A1.500 1.500 0 0 1 5 4z"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.500V12l3 2"/></symbol>' +
    // light / dark switch
    '<symbol id="i-sun" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></g></symbol>' +
    '<symbol id="i-moon" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.300A8.300 8.300 0 0 1 9.700 4a8.300 8.300 0 1 0 10.300 10.300z"/></g></symbol>' +
    // social media
    '<symbol id="i-facebook" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 3.5h-2.3A3.7 3.7 0 0 0 9.5 7.2V10H7v3.5h2.5v7h3.5v-7h2.6l.6-3.500H13V7.600c0-.6.400-1.100 1.100-1.100h1.400z"/></g></symbol>' +
    '<symbol id="i-instagram" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.200" cy="6.800" r="1.100" fill="currentColor"/></symbol>' +
    '<symbol id="i-tiktok" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13.500 3.500v11a3.500 3.500 0 1 1-3.500-3.500M13.500 3.500c.300 2.700 2.200 4.600 5 4.900"/></g></symbol>' +
    '<symbol id="i-youtube" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.500" y="5.500" width="19" height="13" rx="4"/></g><path fill="currentColor" d="M10 9.200v5.600l5-2.800z"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M5 12.500l4.500 4.500L19 7.500"/></symbol>' +
    "</svg>";

  // LOGO: placeholder mark + brand name.
  // When you have a logo file, replace the <svg ...>...</svg> part below with:
  //   <img class="logo-mark" src="assets/img/logo.png" alt="">
  function logo(extraClass) {
    return '<a class="logo ' + (extraClass || "") + '" href="index.html" aria-label="Al-Shaoor Water Supply">' +
      '<svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2c7 9 10 14 10 18a10 10 0 0 1-20 0c0-4 3-9 10-18z"/></svg>' +
      '<span class="logo-text" dir="ltr"><strong>Al-Shaoor</strong><span>Water Supply</span></span></a>';
  }

  // Light / dark switch: a moon while the page is light, a sun while it is dark.
  var THEME_BUTTON = '<button class="theme-toggle" type="button" data-i18n-attr="aria-label:a11y.theme;title:a11y.theme">' +
    '<svg class="icon when-light" aria-hidden="true"><use href="#i-moon"></use></svg>' +
    '<svg class="icon when-dark" aria-hidden="true"><use href="#i-sun"></use></svg></button>';

  function pageLinks(onlyNav) {
    return PAGES.filter(function (p) { return !onlyNav || p.nav; }).map(function (p) {
      return '<a href="' + p.file + '"' + (p.id === PAGE ? ' aria-current="page"' : "") +
        ' data-i18n="' + p.label + '"></a>';
    });
  }

  function buildLayout() {
    var header =
      '<a class="skip-link" href="#main" data-i18n="a11y.skip"></a>' +
      '<header class="site-header"><div class="container header-inner">' +
        logo() +
        '<nav id="site-nav" class="site-nav" aria-label="Main">' + pageLinks(true).join("") + "</nav>" +
        '<div class="header-actions">' +
          THEME_BUTTON +
          '<div class="lang-toggle" role="group" data-i18n-attr="aria-label:a11y.lang">' +
            '<button type="button" data-lang="en" lang="en">EN</button>' +
            '<button type="button" data-lang="ur" lang="ur" class="ur-text">اردو</button>' +
          "</div>" +
          waButton("cta.whatsapp", "general", "header-cta") +
          '<button id="menu-toggle" class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" data-i18n-attr="aria-label:a11y.menu">' +
            "<span></span><span></span><span></span></button>" +
        "</div>" +
      "</div></header>";

    // FOOTER LAYOUT
    //   top strip : short call to action + WhatsApp button
    //   columns   : brand | Company | Products & Service | Help | contact details
    //   bottom bar: copyright + legal pages (privacy, terms, refund, security, disclaimer)
    // To move a page to another column, move its id between the lists below.
    var FOOTER_GROUPS = [
      { title: "footer.company",  pages: ["about", "quality", "clients"] },
      { title: "footer.services", pages: ["products", "booking", "delivery", "business", "distributor"] },
      { title: "footer.help",     pages: ["faq", "contact", "security"] }
    ];
    var linkFor = function (id) {
      var p = PAGES.filter(function (x) { return x.id === id; })[0];
      return p ? '<li><a href="' + p.file + '"' + (p.id === PAGE ? ' aria-current="page"' : "") +
        ' data-i18n="' + p.label + '"></a></li>' : "";
    };
    var contactRow = function (iconName, inner) {
      return '<li><span class="footer-icon">' + icon(iconName) + "</span><span>" + inner + "</span></li>";
    };

    // Social icons: WhatsApp always, the rest only when a link is set in "social" (config.js)
    var SOCIAL = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" };
    var links = C.social || {};
    var social = '<ul class="social">' +
      '<li><a data-wa="general" target="_blank" rel="noopener" href="contact.html" aria-label="WhatsApp">' + WA_ICON + "</a></li>" +
      Object.keys(SOCIAL).filter(function (n) { return links[n]; }).map(function (n) {
        return '<li><a href="' + esc(links[n]) + '" target="_blank" rel="noopener" aria-label="' + SOCIAL[n] + '">' + icon(n) + "</a></li>";
      }).join("") + "</ul>";

    var footer =
      '<footer class="site-footer">' +
        '<div class="container footer-cta">' +
          '<div><h2 data-i18n="band.title"></h2><p data-i18n="band.sub"></p></div>' +
          '<div class="footer-cta-actions">' + waButton("cta.whatsapp", "general", "btn-lg") +
            '<a class="btn btn-white btn-lg" href="contact.html" data-i18n="band.contact"></a></div>' +
        "</div>" +
        '<div class="container footer-grid">' +
          '<div class="footer-brand">' + logo("logo-light") + '<p data-i18n="footer.about"></p>' + social + "</div>" +
          FOOTER_GROUPS.map(function (g) {
            return '<nav class="footer-col" data-i18n-attr="aria-label:' + g.title + '"><h3 data-i18n="' + g.title + '"></h3><ul>' +
              g.pages.map(linkFor).join("") + "</ul></nav>";
          }).join("") +
          '<div class="footer-col footer-contact"><h3 data-i18n="contact.quick"></h3><ul>' +
            contactRow("phone", '<a data-phone-link href="contact.html"><bdi dir="ltr" data-phone-text></bdi></a>') +
            contactRow("pin", "<span data-address></span>") +
            contactRow("clock", "<span data-hours></span>") +
          "</ul></div>" +
        "</div>" +
        '<div class="container footer-bottom">' +
          '<p>&copy; ' + new Date().getFullYear() + ' <span dir="ltr">Al-Shaoor Water Supply</span>. <span data-i18n="footer.rights"></span></p>' +
          // legal pages: listed along the bottom bar
          '<ul class="footer-legal">' + ["privacy", "terms", "refund", "security", "disclaimer"].map(linkFor).join("") + "</ul>" +
          THEME_BUTTON +   // phones are too narrow for the header's switch, so the footer always has one
        "</div>" +
      "</footer>" +
      // Floating WhatsApp button: always visible, the easiest action on mobile
      '<a class="wa-float" data-wa="general" target="_blank" rel="noopener" href="contact.html" data-i18n-attr="aria-label:cta.whatsapp">' +
        WA_ICON + '<span data-i18n="cta.whatsapp"></span></a>' +
      // Order bar: shown once the visitor adds a bottle; sends the whole order in one message
      '<div id="order-bar" class="order-bar" role="region" data-i18n-attr="aria-label:cart.title" hidden>' +
        '<div class="order-info"><span id="order-count" class="order-count" aria-hidden="true"></span>' +
          '<div class="order-text"><strong data-i18n="cart.title"></strong><span id="order-summary" aria-live="polite"></span></div></div>' +
        '<button id="order-clear" class="order-clear" type="button" data-i18n-attr="aria-label:cart.clear;title:cart.clear">&times;</button>' +
        '<a id="order-send" class="btn btn-wa" target="_blank" rel="noopener" href="contact.html">' + WA_ICON +
          '<span class="order-send-long" data-i18n="cart.send"></span><span class="order-send-short" data-i18n="cart.sendShort"></span></a>' +
      "</div>" +
      // Phones get a bottom bar instead: Call + WhatsApp, always within thumb reach
      '<div class="mobile-bar">' +
        '<a class="mb-call" data-phone-link href="contact.html">' + icon("phone") + '<span data-i18n="cta.call"></span></a>' +
        '<a class="mb-wa" data-wa="general" target="_blank" rel="noopener" href="contact.html">' + WA_ICON + '<span data-i18n="cta.whatsapp"></span></a>' +
      "</div>";

    document.body.insertAdjacentHTML("afterbegin", SPRITE + header);
    // pages that open with a dark banner get a light-coloured header until scrolled
    document.body.classList.toggle("on-dark", !!$(".hero, .page-hero"));
    // moving background layers of the dark banner: rising bubbles and three rolling waves
    $$(".hero, .page-hero").forEach(function (el) {
      el.insertAdjacentHTML("afterbegin", '<div class="fx" aria-hidden="true"><div class="bubbles">' +
        new Array(9).join("<span></span>") + '</div><div class="waves"><span></span><span></span><span></span></div></div>');
    });
    document.body.insertAdjacentHTML("beforeend", '<div class="scroll-progress" aria-hidden="true"></div>');
    document.body.insertAdjacentHTML("beforeend", footer);

    // Reusable bands: any page can include them with an empty tag.
    //   <section data-band></section>       -> "Ready for fresh water?" call to action
    //   <section data-area-band></section>  -> delivery-area checker
    $$("[data-band]").forEach(function (el) {
      // The footer's top panel shows this call to action on every page, so the
      // separate band stays switched off.
      el.hidden = true;
    });
    $$("[data-area-band]").forEach(function (el) {
      el.className = "area-band";
      el.setAttribute("aria-labelledby", "area-title");
      el.innerHTML = '<div class="container area-inner"><h2 id="area-title" data-i18n="area.title"></h2>' +
        '<div class="area-form"><label for="area-select" data-i18n="area.label"></label><select id="area-select"></select></div>' +
        '<div id="area-result" class="area-result" role="status" hidden></div></div>';
    });
  }

  /* ---------- bottle drawings (inline SVG, no image files needed) ---------- */

  function bottleSVG(shape) {
    var shapes = {
      small:
        '<rect class="b-cap" x="33" y="6" width="14" height="9" rx="2"/>' +
        '<path class="b-body" d="M34 15h12v10c0 6 8 9 8 20v78a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V45c0-11 8-14 8-20z"/>' +
        '<rect class="b-label" x="26" y="62" width="28" height="30"/>',
      jug:
        '<rect class="b-cap" x="30" y="8" width="20" height="10" rx="2"/>' +
        '<path class="b-body" d="M31 18h18v8c0 7 13 9 13 24v72a9 9 0 0 1-9 9H27a9 9 0 0 1-9-9V50c0-15 13-17 13-24z"/>' +
        '<rect class="b-label" x="18" y="68" width="44" height="30"/>',
      can:
        '<rect class="b-cap" x="31" y="6" width="18" height="10" rx="2"/>' +
        '<path class="b-body" d="M32 16h16v9c0 8 20 10 20 28v70a9 9 0 0 1-9 9H21a9 9 0 0 1-9-9V53c0-18 20-20 20-28z"/>' +
        '<path class="b-rib" d="M12 64h56M12 108h56"/>' +
        '<rect class="b-label" x="12" y="71" width="56" height="30"/>'
    };
    var labelY = shape === "small" ? 77 : shape === "jug" ? 83 : 86;
    var shineX = shape === "small" ? 30 : shape === "jug" ? 23 : 17;
    return '<svg class="bottle" viewBox="0 0 80 140" aria-hidden="true" focusable="false">' +
      (shapes[shape] || shapes.small) +
      '<rect class="b-shine" x="' + shineX + '" y="50" width="3.500" height="14" rx="1.750"/>' +
      '<rect class="b-shine" x="' + shineX + '" y="106" width="3.500" height="20" rx="1.750"/>' +
      '<path class="b-drop" transform="translate(40 ' + labelY + ')" d="M0-9c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>' +
      "</svg>";
  }

  /* ---------- renderers ----------
     Each one fills an element if the current page has it, and does nothing otherwise. */

  /* ---------- the order ----------
     Visitors add bottles on any page; the order bar then sends the whole list
     in one WhatsApp message. The order is kept until the browser tab is closed. */

  var order = (function () {
    var saved = [];
    try { saved = JSON.parse(sessionStorage.getItem("order") || "[]") || []; } catch (e) { /* ignore */ }
    return D.products.map(function (p, i) { return Math.min(99, Math.max(0, Math.floor(Number(saved[i]) || 0))); });
  })();

  function orderTotal() { return order.reduce(function (a, b) { return a + b; }, 0); }

  function orderItems() {
    return D.products.map(function (p, i) { return { qty: order[i], size: p.size[lang] }; })
      .filter(function (it) { return it.qty > 0; });
  }

  function orderMessage() {
    return s("wa.orderHead") + "\n" + orderItems().map(function (it) {
      return "• " + fill(s("wa.orderLine"), it);
    }).join("\n") + "\n" + s("wa.orderFoot");
  }

  function setQty(index, qty) {
    order[index] = Math.min(99, Math.max(0, qty));
    try { sessionStorage.setItem("order", JSON.stringify(order)); } catch (e) { /* private mode: ignore */ }
    updateOrder();
  }

  // Bring the product cards, the order bar and the WhatsApp buttons in line with the order.
  function updateOrder() {
    var total = orderTotal();
    $$(".product[data-product]").forEach(function (card) {
      var qty = order[Number(card.getAttribute("data-product"))];
      card.classList.toggle("in-order", qty > 0);
      $("[data-add]", card).hidden = qty > 0;
      $(".qty", card).hidden = qty === 0;
      $("[data-qty]", card).textContent = qty;
    });
    $("#order-bar").hidden = total === 0;
    var count = $("#order-count");
    if (count.textContent !== String(total)) {   // restart the little jump each time the number changes
      count.classList.remove("bump");
      void count.offsetWidth;
      count.classList.add("bump");
    }
    document.body.classList.toggle("has-order", total > 0);
    $("#order-count").textContent = total;
    $("#order-summary").textContent = orderItems().map(function (it) { return it.qty + " × " + it.size; })
      .join(lang === "ur" ? "، " : ", ");
    // with bottles in the order, every general "Order on WhatsApp" button sends that order
    var href = waLink(total ? orderMessage() : s("wa.general"));
    $("#order-send").href = href;
    $$('[data-wa="general"]').forEach(function (a) { a.href = href; });
  }

  function renderProducts() {
    var grid = $("#product-grid");
    if (!grid) return;
    grid.innerHTML = D.products.map(function (p, i) {
      return '' +
        '<article class="product' + (p.featured ? " featured" : "") + '" data-product="' + i + '">' +
          (p.featured ? '<span class="ribbon">' + esc(s("products.popular")) + "</span>" : "") +
          '<div class="product-art" style="--scale:' + p.scale + '">' +
            // a real photo if one is set for this product in content.js, otherwise the drawing
            (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.size[lang]) + '" loading="lazy">' : bottleSVG(p.shape)) +
          "</div>" +
          '<div class="product-body">' +
            "<h3>" + esc(p.size[lang]) + "</h3>" +
            '<p class="product-desc">' + esc(p.desc[lang]) + "</p>" +
            '<span class="badge-free">' + icon("truck") + esc(s("products.free")) + "</span>" +
            '<div class="product-action">' +
              '<button class="btn btn-add btn-block" type="button" data-add>+ ' + esc(s("products.add")) + "</button>" +
              '<div class="qty" role="group" aria-label="' + esc(s("products.qty") + ": " + p.size[lang]) + '" hidden>' +
                '<button type="button" data-step="-1" aria-label="' + esc(s("products.less")) + '">&minus;</button>' +
                '<output data-qty aria-live="polite">0</output>' +
                '<button type="button" data-step="1" aria-label="' + esc(s("products.more")) + '">+</button>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</article>";
    }).join("");
  }

  // Icon + title + text cards: "Why choose us", values, business segments.
  function renderIconCards(selector, list) {
    var el = $(selector);
    if (!el) return;
    el.innerHTML = list.map(function (w) {
      return '<li class="why-item"><span class="why-icon">' + icon(esc(w.icon)) + "</span>" +
        "<div><h3>" + esc(w.title[lang]) + "</h3><p>" + esc(w.text[lang]) + "</p></div></li>";
    }).join("");
  }

  // Numbered steps: "How to order", purification process.
  function renderSteps(selector, list) {
    var el = $(selector);
    if (!el) return;
    el.innerHTML = list.map(function (st, i) {
      return '<li class="step"><span class="step-num" aria-hidden="true">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
        "<div><h3>" + esc(st.title[lang]) + "</h3><p>" + esc(st.text[lang]) + "</p></div></li>";
    }).join("");
  }

  // Home page strip under the hero: four short promises taken from the "why" list.
  function renderTrustStrip() {
    var el = $("#trust-strip");
    if (!el) return;
    el.innerHTML = D.why.slice(2, 6).map(function (w) {
      return '<li><span class="why-icon">' + icon(esc(w.icon)) + "</span><span>" + esc(w.title[lang]) + "</span></li>";
    }).join("");
  }

  function renderFaqs() {
    // <details> gives an accessible accordion with no extra JavaScript.
    // data-limit="4" on the container shows only the first 4 questions.
    $$("[data-faqs]").forEach(function (el) {
      var limit = Number(el.getAttribute("data-limit")) || D.faqs.length;
      el.innerHTML = D.faqs.slice(0, limit).map(function (f, i) {
        return '<details class="faq"' + (i === 0 ? " open" : "") + "><summary>" + esc(f.q[lang]) +
          "</summary><p>" + esc(f.a[lang]) + "</p></details>";
      }).join("");
    });
  }

  function renderTestimonials() {
    var el = $("#testimonial-grid");
    if (!el) return;
    el.innerHTML = D.testimonials.map(function (t) {
      return '' +
        '<figure class="card testimonial">' +
          (t.sample ? '<span class="sample-tag">' + esc(s("clients.sample")) + "</span>" : "") +
          '<div class="stars" aria-hidden="true">★★★★★</div>' +
          "<blockquote>" + esc(t.quote[lang]) + "</blockquote>" +
          '<figcaption><span class="avatar">' + icon("user") + "</span><div><strong>" + esc(t.name[lang]) +
            "</strong><span>" + esc(t.role[lang]) + "</span></div></figcaption>" +
        "</figure>";
    }).join("");
  }

  // Line of large drifting words: <div class="marquee" data-marquee="TEXT KEY"></div>.
  // The text is repeated many times, in two equal halves, so it loops without a seam.
  function renderMarquee() {
    $$("[data-marquee]").forEach(function (el) {
      var item = "<span>" + esc(s(el.getAttribute("data-marquee"))) + "</span>";
      el.innerHTML = '<div class="marquee-track">' + new Array(13).join(item) + "</div>";
    });
  }

  function renderTips() {
    var el = $("#tips-list");
    if (!el) return;
    el.innerHTML = D.tips.map(function (t) {
      return "<li>" + icon("check") + "<span>" + esc(t[lang]) + "</span></li>";
    }).join("");
  }

  // Legal pages: <div data-prose="terms"> is filled from the list of that name in content.js.
  function renderProse() {
    $$("[data-prose]").forEach(function (el) {
      el.innerHTML = D[el.getAttribute("data-prose")].map(function (sec) {
        return "<h2>" + esc(sec.h[lang]) + "</h2><p>" + esc(sec.p[lang]) + "</p>";
      }).join("");
    });
  }

  /* ---------- real photos ----------
     Photos are optional. Each one is switched on by putting its file name in
     "images" (config.js). While a slot is empty the site shows its drawing. */

  // A photo used as a CSS background needs its full address, because the
  // stylesheet lives in a different folder from the pages.
  function cssUrl(src) {
    return 'url("' + new URL(src, document.baseURI).href + '")';
  }

  function applyPhotos() {
    var I = C.images || {};

    // Home hero: photo instead of the bottle drawing
    var heroBottle = $("#hero-bottle");
    if (heroBottle) {
      if (I.hero) {
        $(".hero-art").classList.add("has-photo");
        heroBottle.innerHTML = '<img src="' + esc(I.hero) + '" alt="" fetchpriority="high">';
      } else {
        heroBottle.innerHTML = bottleSVG("can");
      }
    }

    // Page photos: any <figure data-photo="NAME"> shows images.NAME from config.js.
    // The figure stays hidden while that slot is empty.
    $$("[data-photo]").forEach(function (fig) {
      var src = I[fig.getAttribute("data-photo")];
      if (!src) return;
      fig.innerHTML = '<img src="' + esc(src) + '" alt="" loading="lazy">';
      fig.hidden = false;
      if (fig.parentNode.classList.contains("split")) fig.parentNode.classList.add("has-photo");
    });

    // About page: photo above "Our story"
    var about = $("#about-photo");
    if (about && I.about) {
      about.innerHTML = '<img src="' + esc(I.about) + '" alt="" loading="lazy">';
      about.hidden = false;
    }

    // Footer call-to-action panel: photo behind the dark colour
    if (I.band) {
      $$(".footer-cta").forEach(function (el) {
        el.classList.add("has-photo");
        el.style.setProperty("--band", cssUrl(I.band));
      });
    }

    // Inner pages: photo behind the blue banner
    var banner = $(".page-hero");
    if (banner && I.banner) {
      banner.classList.add("has-photo");
      banner.style.setProperty("--banner", cssUrl(I.banner));
    }
  }

  // About page photo gallery: appears once photos are listed in "gallery" (config.js).
  function renderGallery() {
    var section = $("#gallery-section");
    if (!section) return;
    var list = C.gallery || [];
    section.hidden = list.length === 0;
    $("#gallery-grid").innerHTML = list.map(function (g) {
      return '<figure class="gallery-item"><img src="' + esc(g.image) + '" alt="' + esc(g.caption[lang]) +
        '" loading="lazy"><figcaption>' + esc(g.caption[lang]) + "</figcaption></figure>";
    }).join("");
  }

  // Certificates only appear once images are listed in config.js.
  function renderCertificates() {
    var section = $("#cert-section");
    if (!section) return;
    var list = C.certificates || [];
    section.hidden = list.length === 0;
    $("#cert-grid").innerHTML = list.map(function (c) {
      return '<figure class="card cert"><a href="' + esc(c.image) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(c.image) + '" alt="' + esc(c.title[lang]) + '" loading="lazy"></a>' +
        "<figcaption>" + esc(c.title[lang]) + "</figcaption></figure>";
    }).join("");
  }

  function renderAreas() {
    var list = $("#area-list");
    if (list) {
      list.innerHTML = C.deliveryAreas.map(function (a) {
        return "<li>" + icon("pin") + "<span>" + esc(a[lang]) + "</span></li>";
      }).join("");
    }
    var select = $("#area-select");
    if (!select) return;
    var html = '<option value="">' + esc(s("area.placeholder")) + "</option>";
    C.deliveryAreas.forEach(function (a, i) {
      html += '<option value="' + i + '">' + esc(a[lang]) + "</option>";
    });
    html += '<option value="other">' + esc(s("area.other")) + "</option>";
    select.innerHTML = html;
    $("#area-result").hidden = true;
  }

  // Form dropdowns filled from the lists: <select data-options="products"> or "areas".
  // The value sent is always the English name, so the email reads the same in both languages.
  function renderFormOptions() {
    $$("select[data-options]").forEach(function (sel) {
      var keep = sel.value;
      var areas = sel.getAttribute("data-options") === "areas";
      var list = areas ? C.deliveryAreas : D.products.map(function (p) { return p.size; });
      sel.innerHTML = '<option value="">' + esc(s("form.choose")) + "</option>" +
        list.map(function (o) { return '<option value="' + esc(o.en) + '">' + esc(o[lang]) + "</option>"; }).join("") +
        (areas ? '<option value="Other">' + esc(s("area.other")) + "</option>" : "");
      sel.value = keep;
    });
  }

  /* ---------- booking form extras ---------- */

  // A readable summary of a filled-in form, one "Label: value" line per field (used for the WhatsApp message).
  function formSummary(form) {
    return $$("input, select, textarea", form).filter(function (el) {
      return el.name && el.name !== "website" && el.type !== "checkbox" && el.value.trim();
    }).map(function (el) {
      var label = $('label[for="' + el.id + '"]', form);
      var value = el.tagName === "SELECT" ? el.options[el.selectedIndex].text : el.value.trim();
      return (label ? label.textContent : el.name) + ": " + value;
    }).join("\n");
  }

  // "Remember my details": name, phone, email, area and address are kept on the visitor's own device only.
  var REMEMBERED = ["name", "phone", "email", "area", "address"];
  function saveDetails(form) {
    try {
      if (!form.elements.remember.checked) { localStorage.removeItem("booking-details"); return; }
      var data = {};
      REMEMBERED.forEach(function (n) { data[n] = form.elements[n].value; });
      localStorage.setItem("booking-details", JSON.stringify(data));
    } catch (e) { /* private mode: ignore */ }
  }
  function restoreDetails() {
    $$("form[data-form]").forEach(function (form) {
      if (!form.elements.remember) return;
      try {
        var data = JSON.parse(localStorage.getItem("booking-details")) || {};
        REMEMBERED.forEach(function (n) { if (typeof data[n] === "string") form.elements[n].value = data[n]; });
      } catch (e) { /* nothing saved, or unreadable: leave the form empty */ }
    });
  }

  function showAreaResult() {
    var value = $("#area-select").value;
    var box = $("#area-result");
    if (!value) { box.hidden = true; return; }
    var text, href, label;
    if (value === "other") {
      text = s("area.ask");
      href = waLink(s("wa.areaAsk"));
      label = s("area.askBtn");
    } else {
      var area = C.deliveryAreas[Number(value)][lang];
      text = fill(s("area.yes"), { area: area });
      href = waLink(fill(s("wa.areaYes"), { area: area }));
      label = s("cta.whatsapp");
    }
    box.innerHTML = "<p>" + esc(text) + '</p><a class="btn btn-wa" target="_blank" rel="noopener" href="' +
      esc(href) + '">' + WA_ICON + "<span>" + esc(label) + "</span></a>";
    box.hidden = false;
  }

  /* ---------- contact details from config.js ---------- */

  function applyConfig() {
    // data-wa="bulk" uses the "wa.bulk" message, data-wa="feedback" uses "wa.feedback", etc.
    $$("[data-wa]").forEach(function (a) { a.href = waLink(s("wa." + (a.getAttribute("data-wa") || "general"))); });
    $$("[data-phone-link]").forEach(function (a) { a.href = "tel:" + C.phoneLink; });
    $$("[data-phone-text]").forEach(function (el) { el.textContent = C.phoneDisplay; });
    $$("[data-address]").forEach(function (el) { el.textContent = C.address[lang]; });
    $$("[data-hours]").forEach(function (el) { el.textContent = C.hours[lang]; });
    $$("[data-map-link]").forEach(function (a) { a.href = C.mapUrl; });
  }

  /* ---------- language switching ---------- */

  var urduFontLoaded = false;
  function loadUrduFont() {
    // The Nastaliq font is large, so it is only downloaded when Urdu is used.
    if (urduFontLoaded) return;
    urduFontLoaded = true;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap";
    document.head.appendChild(link);
  }

  function setLang(next, remember) {
    lang = LANGS.indexOf(next) > -1 ? next : "en";
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";
    if (lang === "ur") loadUrduFont();

    // Static text: any element with data-i18n="key"
    $$("[data-i18n]").forEach(function (el) { el.textContent = s(el.getAttribute("data-i18n")); });
    // Attributes: data-i18n-attr="placeholder:key;aria-label:key"
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) el.setAttribute(parts[0].trim(), s(parts[1].trim()));
      });
    });

    // Banner headline: wrap each word so the words can rise in one at a time
    if (canAnimate) {
      $$(".hero h1, .page-hero h1").forEach(function (h) {
        h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w, i) {
          return '<span class="word" style="--i:' + i + '">' + esc(w) + "</span>";
        }).join(" ");
      });
    }

    // Page title + description: "meta.<page>.title", or the home page's "meta.title".
    var titleKey = "meta." + PAGE + ".title", descKey = "meta." + PAGE + ".desc";
    document.title = D.strings.en[titleKey] ? s(titleKey) : s("meta.title");
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", D.strings.en[descKey] ? s(descKey) : s("meta.desc"));

    $$("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    renderProducts();
    renderTrustStrip();
    renderIconCards("#why-grid", D.why);
    renderIconCards("#values-grid", D.values);
    renderIconCards("#segments-grid", D.segments);
    renderSteps("#order-steps", D.orderSteps);
    renderSteps("#process-steps", D.process);
    renderFaqs();
    renderTestimonials();
    renderMarquee();
    renderTips();
    renderProse();
    renderCertificates();
    renderGallery();
    renderAreas();
    renderFormOptions();
    applyConfig();
    updateOrder();
    revealOnScroll();

    if (remember) {
      try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: ignore */ }
    }
  }

  function initialLang() {
    // ?lang=ur in the address bar wins, then the visitor's last choice, then English.
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) > -1) return fromUrl;
    try {
      var saved = localStorage.getItem("lang");
      if (LANGS.indexOf(saved) > -1) return saved;
    } catch (e) { /* ignore */ }
    return "en";
  }

  /* ---------- structured data for Google ---------- */

  function addJsonLd(data) {
    var tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(data);
    document.head.appendChild(tag);
  }

  function addSchema() {
    addJsonLd({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Al-Shaoor Water Supply",
      "description": D.strings.en["meta.desc"],
      "@id": C.siteUrl + "#business",
      "url": C.siteUrl,
      "image": C.siteUrl + "assets/img/hero.jpg",
      "telephone": C.phoneLink,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": C.address.en,
        "addressLocality": "Rawalpindi",
        "addressRegion": "Punjab",
        "addressCountry": "PK"
      },
      "areaServed": [
        { "@type": "City", "name": "Rawalpindi" },
        { "@type": "City", "name": "Islamabad" }
      ]
    });
    // Inner pages: "Home > This page" trail for search results
    var here = PAGES.filter(function (p) { return p.id === PAGE; })[0];
    if (here && PAGE !== "home") {
      addJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": D.strings.en["nav.home"], "item": C.siteUrl },
          { "@type": "ListItem", "position": 2, "name": D.strings.en[here.label], "item": C.siteUrl + here.file }
        ]
      });
    }
    if (PAGE === "faq") {
      addJsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": D.faqs.map(function (f) {
          return { "@type": "Question", "name": f.q.en, "acceptedAnswer": { "@type": "Answer", "text": f.a.en } };
        })
      });
    }
  }

  /* ---------- scroll animations ----------
     Elements fade up as they scroll into view. Skipped when the visitor's
     device asks for reduced motion, or the browser is too old. */

  var REVEAL = ".section-head, .marquee, .card, .product, .gallery-item, .about-photo, .why-item, .step, .faq, .area-list li, .trust-strip, " +
    ".two-col > div, .mission, .split-photo, .split-body, .photo-wide, .area-inner, .prose h2, .prose p";
  var canAnimate = "IntersectionObserver" in window &&
    !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var observer = canAnimate ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      observer.unobserve(el);
      el.classList.add("in");
      // once shown, drop the stagger delay so hover effects respond instantly
      setTimeout(function () { el.style.transitionDelay = ""; el.classList.add("done"); }, 900);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }) : null;

  function revealOnScroll() {
    if (!observer) return;
    $$(REVEAL).forEach(function (el) {
      if (el.classList.contains("reveal")) return;
      // stagger items that sit side by side
      var index = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = (index % 6) * 70 + "ms";
      el.style.setProperty("--d", (index % 6) * 70 + "ms");   // the same delay, for the parts inside (icons, photos)
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ---------- events ---------- */

  function bindEvents() {
    // Header gets a solid background + shadow once the page is scrolled
    var header = $(".site-header");
    var banner = $(".hero, .page-hero");
    var progress = $(".scroll-progress");
    function onScroll() {
      var y = window.scrollY;
      header.classList.toggle("scrolled", y > 12);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--progress", max > 0 ? Math.min(1, y / max) : 0);
      // the banner's layers drift apart as the page scrolls
      if (banner && canAnimate && y < 1400) banner.style.setProperty("--sy", y);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // The banner's layers lean towards the pointer, each by a different amount (see "motion layers" in styles.css)
    if (banner && canAnimate && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      var target = { x: 0, y: 0 }, now = { x: 0, y: 0 }, moving = false;
      var ease = function () {
        now.x += (target.x - now.x) * 0.08;
        now.y += (target.y - now.y) * 0.08;
        banner.style.setProperty("--px", now.x.toFixed(3));
        banner.style.setProperty("--py", now.y.toFixed(3));
        moving = Math.abs(target.x - now.x) > 0.002 || Math.abs(target.y - now.y) > 0.002;
        if (moving) requestAnimationFrame(ease);
      };
      var aim = function (x, y) { target.x = x; target.y = y; if (!moving) { moving = true; requestAnimationFrame(ease); } };
      banner.addEventListener("pointermove", function (e) {
        var r = banner.getBoundingClientRect();
        aim((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1);
      });
      banner.addEventListener("pointerleave", function () { aim(0, 0); });
    }

    // Light / dark switch (theme.js has already applied the saved or device setting)
    $$(".theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var root = document.documentElement;
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) { /* private mode: ignore */ }
      });
    });

    // Language buttons
    $$("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang"), true); });
    });

    // Mobile menu
    var toggle = $("#menu-toggle");
    var nav = $("#site-nav");
    function closeMenu() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    document.addEventListener("click", function (e) {
      if (!e.target.closest("#site-nav, #menu-toggle")) closeMenu();
    });

    // Product cards: "Add to order" and the quantity steppers (one listener for the whole grid)
    var grid = $("#product-grid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-add], [data-step]");
        if (!btn) return;
        var card = btn.closest(".product");
        var index = Number(card.getAttribute("data-product"));
        setQty(index, btn.hasAttribute("data-add") ? 1 : order[index] + Number(btn.getAttribute("data-step")));
        // the pressed button may have just been swapped out: keep the keyboard focus on the card
        if (btn.hidden || btn.parentNode.hidden) {
          $(order[index] > 0 ? '[data-step="1"]' : "[data-add]", card).focus();
        }
      });
    }
    $("#order-clear").addEventListener("click", function () {
      order = order.map(function () { return 0; });
      setQty(0, 0);
    });

    // Delivery-area checker
    var areaSelect = $("#area-select");
    if (areaSelect) areaSelect.addEventListener("change", showAreaResult);

    // Forms (contact, booking, distributor): static hosting cannot run PHP, so Web3Forms
    // relays every <form data-form> to the inbox behind formAccessKey in config.js.
    $$('input[type="date"]').forEach(function (el) {
      var d = new Date();   // bookings cannot be made for a past day
      el.min = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    });
    $$("form[data-form]").forEach(function (form) {
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        var status = $(".form-note", form);
        var submit = $('button[type="submit"]', form);
        var data = { access_key: C.formAccessKey, subject: form.getAttribute("data-subject") };
        new FormData(form).forEach(function (value, key) {
          data[key === "website" ? "botcheck" : key] = String(value).trim();   // "website" is the hidden spam trap
        });
        var after = $(".form-after", form);            // booking form: WhatsApp follow-up button
        var summary = after ? formSummary(form) : "";   // read now, before the form is cleared
        if (after) after.hidden = true;
        submit.disabled = true;
        status.textContent = s("contact.sending");
        status.removeAttribute("data-error");

        try {
          var response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(data)
          });
          var result = await response.json();
          if (!response.ok || !result.success) throw new Error("Form submission failed");
          status.textContent = s(form.getAttribute("data-success") || "contact.success");
          if (form.elements.remember) saveDetails(form);
          form.reset();
          restoreDetails();
          if (after) {
            $("a", after).href = waLink(s("wa.bookingHead") + "\n\n" + summary);
            after.hidden = false;
          }
        } catch (error) {
          status.textContent = s("contact.error");
          status.setAttribute("data-error", "true");
        } finally {
          submit.disabled = false;
        }
      });
    });
  }

  /* ---------- start ---------- */

  buildLayout();
  applyPhotos();
  addSchema();
  bindEvents();
  setLang(initialLang(), false);
  restoreDetails();   // after setLang, which fills the area dropdown
})();
