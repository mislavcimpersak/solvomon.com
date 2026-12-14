// Google Analytics 4. Loaded from a file, not inline, so the CSP needs no 'unsafe-inline' for scripts.
(function() {
  "use strict";

  var measurementId = "G-PJ2H6HB3WY";

  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(tag);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
})();
