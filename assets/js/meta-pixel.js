/* Meta Pixel (1910459986972447). Laddas först när besökaren valt "Godkänn alla" i cookiebannern.
   Drar besökaren tillbaka sitt samtycke slutar pixeln skicka och sidan laddas om, så att skriptet försvinner.
   Ladda inte den här filen på /arende-sidorna: deras adresser innehåller hemliga länkar. */
(function () {
    "use strict";

    var PIXEL_ID = "1910459986972447";
    var started = false;

    function hasConsent() {
        return typeof window.hasMarketingConsent === "function"
            ? window.hasMarketingConsent()
            : false;
    }

    function start() {
        if (started) return;
        started = true;

        /* Metas standardkod, oförändrad. */
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ?
                n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

        window.fbq('init', PIXEL_ID);
        window.fbq('track', 'PageView');
    }

    /* Skickar en händelse till Meta om besökaren har godkänt, annars ingenting. */
    window.trackMetaEvent = function (name, params) {
        if (started && hasConsent() && typeof window.fbq === "function") window.fbq('track', name, params || {});
    };

    window.addEventListener("cookieconsentchange", function (event) {
        var consent = event.detail && event.detail.consent;
        if (consent === "all") {
            start();
        } else if (started) {
            if (typeof window.fbq === "function") window.fbq('consent', 'revoke');
            window.location.reload();
        }
    });

    if (hasConsent()) start();
})();
