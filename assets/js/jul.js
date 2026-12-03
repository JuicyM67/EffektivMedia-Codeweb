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
    for (var i = 0; i < 40; i++) {
      var s = el("span");
      s.style.setProperty("--bulb", BULBS[i % BULBS.length]);
      s.style.animationDelay = (-((i * 0.4) % 2.4)).toFixed(1) + "s";
      w.appendChild(s);
    }
    return w;
  }

  function snow() {
    var w = el("div", "jul-snow");
    w.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 28; i++) {
      var s = el("span");
      var size = 2 + (i % 3);
      s.style.left = ((i * 37) % 100) + "%";
      s.style.width = s.style.height = size + "px";
      s.style.setProperty("--d", (10 + ((i * 7) % 9)) + "s");
      s.style.setProperty("--delay", -((i * 5) % 16) + "s");
      s.style.setProperty("--drift", (((i * 11) % 50) - 25) + "px");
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

  function sticker() {
    var cta = document.querySelector(".section-hero-photo .hero-cta-group");
    if (!cta) return;
    var s = el("span", "jul-sticker");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML =
      '<svg viewBox="0 0 100 100"><polygon points="50,0 57.5,7.6 67.1,3 71.5,12.8 82.1,11.7 82.9,22.4 93.3,25 90.4,35.3 99.2,41.3 93,50 99.2,58.7 90.4,64.7 93.3,75 82.9,77.6 82.1,88.3 71.5,87.2 67.1,97 57.5,92.4 50,100 42.5,92.4 32.9,97 28.5,87.2 17.9,88.3 17.1,77.6 6.7,75 9.6,64.7 .8,58.7 7,50 .8,41.3 9.6,35.3 6.7,25 17.1,22.4 17.9,11.7 28.5,12.8 32.9,3 42.5,7.6" fill="#d62839" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1" stroke-dasharray="2 3"/></svg>' +
      '<span class="jul-sticker-text"><small>God</small><b>jul!</b></span>';
    cta.appendChild(s);
  }

  function footer() {
    var copy = document.querySelector(".footer .bottom-footer > span");
    if (!copy) return;
    copy.appendChild(el("span", "jul-footer-greeting", "God jul och gott nytt år från oss på Effektiv Media."));
  }

  function init() {
    banner();
    decorateHero();
    sticker();
    footer();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
