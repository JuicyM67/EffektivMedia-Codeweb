/* Jultema 2026. Gör ingenting om inline-skriptet i <head> inte har satt .theme-jul
   (dvs. efter 2027-01-06). Se assets/css/jul.css. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains("theme-jul")) return;

  var BANNER_KEY = "em-jul-banner-dismissed-2026";
  var BULBS = ["#d62839", "#d9a21b", "#2f9e6b", "#ffffff"];

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }

  function banner() {
    if (root.classList.contains("jul-banner-off")) return;
    var b = el("div", "jul-banner");
    b.setAttribute("role", "region");
    b.setAttribute("aria-label", "Julhälsning");
    b.innerHTML =
      '<span class="jul-banner-text">' +
      '<span class="jul-long">God jul och gott nytt år från oss på Effektiv Media! Behöver du hjälp under helgerna? <a href="/arende">Skapa ett ärende</a></span>' +
      '<span class="jul-short">God jul från Effektiv Media! <a href="/arende">Skapa ärende</a></span>' +
      "</span>" +
      '<button type="button" class="jul-banner-close" aria-label="Stäng julhälsningen">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      "</button>";
    b.querySelector(".jul-banner-close").addEventListener("click", function () {
      root.classList.add("jul-banner-off");
      b.parentNode.removeChild(b);
      try { localStorage.setItem(BANNER_KEY, "1"); } catch (e) {}
    });
    document.body.insertBefore(b, document.body.firstChild);
  }

  function lights() {
    var w = el("div", "jul-lights");
    w.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 24; i++) {
      var seg = el("i", "jul-seg");
      seg.innerHTML = '<svg viewBox="0 0 100 22" preserveAspectRatio="none"><path d="M0 2 Q50 22 100 2"/></svg>';
      var b = el("span", "jul-bulb");
      b.style.setProperty("--bulb", BULBS[i % BULBS.length]);
      b.style.setProperty("--delay", (-((i * 0.7) % 3)).toFixed(1) + "s");
      b.style.setProperty("--tilt", (((i * 7) % 17) - 8) + "deg");
      seg.appendChild(b);
      w.appendChild(seg);
    }
    return w;
  }

  function snow() {
    var w = el("div", "jul-snow");
    w.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 44; i++) {
      var s = el("span");
      var big = i % 5 === 0;
      var size = big ? 5 + (i % 3) : 2 + (i % 3);
      s.style.left = ((i * 37) % 100) + "%";
      s.style.width = s.style.height = size + "px";
      s.style.setProperty("--d", (big ? 16 : 9) + ((i * 7) % 9) + "s");
      s.style.setProperty("--delay", -((i * 5) % 18) + "s");
      s.style.setProperty("--drift", (((i * 11) % 60) - 30) + "px");
      if (big) { s.style.setProperty("--blur", "1.2px"); s.style.setProperty("--o", ".7"); }
      w.appendChild(s);
    }
    return w;
  }

  function decorateHero() {
    var hero = document.querySelector(".section-hero-photo, .page-title");
    if (!hero) return;
    var media = hero.querySelector(".hero-photo-media, .page-title-media");
    if (media) media.appendChild(el("div", "jul-tint"));
    hero.appendChild(snow());
    hero.appendChild(lights());
  }

  function bauble(color, x, len, r, swing) {
    var b = el("span", "jul-bauble");
    b.style.left = x + "px";
    b.style.setProperty("--swing", swing + "s");
    var id = "jg" + x;
    var h = r * 2 + 10;
    b.innerHTML =
      '<i style="height:' + len + 'px"></i>' +
      '<svg width="' + r * 2 + '" height="' + h + '" viewBox="0 0 ' + r * 2 + " " + h + '">' +
      '<defs><radialGradient id="' + id + '" cx="35%" cy="35%" r="70%">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".2" stop-color="#fff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>' +
      '<rect x="' + (r - 6) + '" y="0" width="12" height="10" rx="2" fill="#d9a21b"/>' +
      '<circle cx="' + r + '" cy="' + (r + 9) + '" r="' + r + '" fill="' + color + '"/>' +
      '<circle cx="' + r + '" cy="' + (r + 9) + '" r="' + r + '" fill="url(#' + id + ')"/>' +
      "</svg>";
    return b;
  }

  function greeting() {
    var hero = document.querySelector(".section-hero-photo");
    if (!hero) return;
    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap";
    document.head.appendChild(font);

    var baubles = el("div", "jul-baubles");
    baubles.setAttribute("aria-hidden", "true");
    baubles.appendChild(bauble("#d62839", 30, 200, 28, 4.6));
    baubles.appendChild(bauble("#d9a21b", 140, 160, 20, 5.4));
    baubles.appendChild(bauble("#2f9e6b", 245, 250, 24, 5));
    baubles.appendChild(bauble("#d62839", 360, 175, 17, 6));
    hero.appendChild(baubles);

    var g = el("div", "jul-greeting");
    g.innerHTML =
      '<span class="jul-greeting-script">God jul</span>' +
      '<span class="jul-greeting-sub">&amp; gott nytt år</span>' +
      '<span class="jul-greeting-from">önskar alla vi på Effektiv Media</span>';
    var container = hero.querySelector(".container");
    var sub = hero.querySelector(".hero-photo-content .sub-title");
    var mq = window.matchMedia("(max-width: 1199px)");
    function place() {
      if (mq.matches && sub) sub.parentNode.insertBefore(g, sub);
      else container.appendChild(g);
    }
    place();
    if (mq.addEventListener) mq.addEventListener("change", place);
  }

  function footer() {
    var copy = document.querySelector(".footer .bottom-footer > span");
    if (!copy) return;
    copy.appendChild(el("span", "jul-footer-greeting", "God jul och gott nytt år från oss på Effektiv Media."));
  }

  function init() {
    banner();
    decorateHero();
    greeting();
    footer();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
