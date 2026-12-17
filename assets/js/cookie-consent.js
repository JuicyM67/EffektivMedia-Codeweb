/* Cookiebanner och samtycke.
   Valet sparas i localStorage: "all" = godkänner marknadsföringscookies (Meta Pixel), "necessary" = bara nödvändiga.
   När valet ändras skickas händelsen "cookieconsentchange" på window, så att meta-pixel.js kan starta.
   Nyckeln bytte namn när Meta Pixel infördes: tidigare "Jag förstår" gällde en banner utan marknadsföringscookies
   och räknas inte som samtycke, så alla får frågan igen. */
(function () {
    "use strict";

    var KEY = "effektivmedia_cookie_consent_v2";
    var OLD_KEY = "effektivmedia_cookie_consent";

    function read() {
        try {
            return localStorage.getItem(KEY);
        } catch (e) {
            return null;
        }
    }

    function store(value) {
        try {
            localStorage.setItem(KEY, value);
            localStorage.removeItem(OLD_KEY);
        } catch (e) {}
    }

    window.getCookieConsent = read;
    window.hasMarketingConsent = function () {
        return read() === "all";
    };

    var banner = document.getElementById("cookieBanner");
    if (!banner) return;

    function open() {
        banner.hidden = false;
        window.requestAnimationFrame(function () {
            banner.classList.add("is-visible");
        });
    }

    function close() {
        banner.classList.remove("is-visible");
        window.setTimeout(function () {
            banner.hidden = true;
        }, 500);
    }

    function choose(value) {
        var previous = read();
        store(value);
        close();
        if (previous !== value) {
            var event;
            try {
                event = new CustomEvent("cookieconsentchange", { detail: { consent: value } });
            } catch (e) {
                event = document.createEvent("CustomEvent");
                event.initCustomEvent("cookieconsentchange", false, false, { consent: value });
            }
            window.dispatchEvent(event);
        }
    }

    window.openCookieBanner = open;

    var accept = banner.querySelector(".cookie-banner-accept");
    var necessary = banner.querySelector(".cookie-banner-necessary");
    if (accept) accept.addEventListener("click", function () { choose("all"); });
    if (necessary) necessary.addEventListener("click", function () { choose("necessary"); });

    document.querySelectorAll("[data-open-cookie-settings]").forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            open();
        });
    });

    if (!read()) window.setTimeout(open, 900);
})();
