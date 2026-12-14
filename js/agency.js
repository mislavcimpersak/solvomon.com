/*!
 * Start Bootstrap - Agency v5.2.1 (https://startbootstrap.com/template-overviews/agency)
 * Copyright 2013-2020 Start Bootstrap
 * Licensed under MIT (https://github.com/BlackrockDigital/startbootstrap-agency/blob/master/LICENSE)
 */
(function() {
  "use strict"; // Start of use strict

  var mainNav = document.getElementById("mainNav");
  var navbarCollapse = document.getElementById("navbarResponsive");
  var navOffset = 54;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Smooth scrolling to page sections, leaving room for the fixed navbar
  document.querySelectorAll('a.js-scroll-trigger[href^="#"]:not([href="#"])').forEach(function(link) {
    link.addEventListener("click", function(event) {
      var target = document.getElementById(link.hash.slice(1));
      if (!target) {
        return;
      }
      event.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navOffset,
        behavior: reducedMotion.matches ? "auto" : "smooth"
      });
      // Closes responsive menu when a scroll trigger link is clicked
      if (navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }).hide();
      }
    });
  });

  // Scrollspy: highlight the menu item of the section in view
  var spyOffset = 56;
  var spyLinks = Array.prototype.slice.call(navbarCollapse.querySelectorAll(".nav-link"));
  var spySections = spyLinks.map(function(link) {
    return document.getElementById(link.hash.slice(1));
  });
  var scrollspy = function() {
    var scrollTop = window.scrollY + spyOffset;
    var maxScroll = spyOffset + document.documentElement.scrollHeight - window.innerHeight;
    var active = -1;
    if (scrollTop >= maxScroll) {
      active = spySections.length - 1;
    } else {
      spySections.forEach(function(section, i) {
        if (scrollTop >= section.getBoundingClientRect().top + window.scrollY) {
          active = i;
        }
      });
    }
    spyLinks.forEach(function(link, i) {
      link.classList.toggle("active", i === active);
    });
  };

  // Collapse Navbar
  var navbarShrink = function() {
    mainNav.classList.toggle("navbar-shrink", window.scrollY > 100);
  };

  var onScroll = function() {
    navbarShrink();
    scrollspy();
  };
  // Collapse now if page is not at top
  onScroll();
  // Collapse the navbar when page is scrolled
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", scrollspy, { passive: true });

})(); // End of use strict
