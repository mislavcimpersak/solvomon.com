// Google Analytics 4, loaded only after the visitor accepts analytics cookies in the consent banner.
// Loaded from a file, not inline, so the CSP needs no 'unsafe-inline' for scripts.
(function() {
  "use strict";

  var measurementId = "G-PJ2H6HB3WY";
  var storageKey = "analytics-consent";
  var banner = document.getElementById("cookieConsent");
  var settingsButton = document.getElementById("cookieSettings");
  var loaded = false;

  var getChoice = function() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch (e) {
      return null;
    }
  };

  var saveChoice = function(choice) {
    try {
      window.localStorage.setItem(storageKey, choice);
    } catch (e) {
      // Storage blocked: the banner asks again on the next visit.
    }
  };

  var loadAnalytics = function() {
    window["ga-disable-" + measurementId] = false;
    if (loaded) {
      return;
    }
    loaded = true;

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
  };

  // Stops sending data and deletes the Google Analytics cookies (_ga, _ga_<id>).
  var stopAnalytics = function() {
    window["ga-disable-" + measurementId] = true;
    var parts = window.location.hostname.split(".");
    var domains = [""];
    for (var i = 0; i < parts.length - 1; i++) {
      domains.push("; domain=." + parts.slice(i).join("."));
    }
    document.cookie.split(";").forEach(function(cookie) {
      var name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0) {
        domains.forEach(function(domain) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + domain;
        });
      }
    });
  };

  var choose = function(choice) {
    saveChoice(choice);
    banner.hidden = true;
    if (choice === "granted") {
      loadAnalytics();
    } else {
      stopAnalytics();
    }
  };

  banner.querySelectorAll("[data-consent]").forEach(function(button) {
    button.addEventListener("click", function() {
      choose(button.getAttribute("data-consent"));
    });
  });

  settingsButton.addEventListener("click", function() {
    banner.hidden = false;
  });

  var choice = getChoice();
  if (choice === "granted") {
    loadAnalytics();
  } else if (choice !== "denied") {
    banner.hidden = false;
  }
})();
