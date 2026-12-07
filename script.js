/* SPEED FORMULA — SF 16 interactions:
   loader, nav state, scroll reveal, hero parallax, race-line draw. */
(function () {
  "use strict";

  /* Loader: fade out shortly after the page loads. */
  var loader = document.getElementById("loader");
  function hideLoader() {
    if (loader) loader.classList.add("done");
  }
  window.addEventListener("load", function () {
    window.setTimeout(hideLoader, 900);
  });
  /* Safety: never trap the user behind the loader. */
  window.setTimeout(hideLoader, 3500);

  /* Nav: solid background once scrolled. */
  var nav = document.getElementById("nav");
  function onScrollNav() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* Scroll reveal. */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Hero parallax: image drifts down slightly as you scroll. */
  var heroImg = document.getElementById("hero-img");
  var hero = document.getElementById("hero");
  function onScrollHero() {
    if (!heroImg || !hero) return;
    var y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      heroImg.style.transform = "scale(1.04) translateY(" + y * 0.18 + "px)";
    }
  }
  window.addEventListener("scroll", onScrollHero, { passive: true });

  /* Subtle mouse parallax on the hero title. */
  var heroTitle = document.querySelector(".hero-title");
  if (hero && heroTitle) {
    hero.addEventListener("mousemove", function (e) {
      var dx = (e.clientX / window.innerWidth - 0.5) * 10;
      var dy = (e.clientY / window.innerHeight - 0.5) * 6;
      heroTitle.style.translate = dx + "px " + dy + "px";
    });
  }

  /* Race line: draw it when the track section scrolls into view. */
  var raceLine = document.querySelector(".race-line");
  var racePath = document.getElementById("race-path");
  if (raceLine && racePath && "IntersectionObserver" in window) {
    try {
      var len = racePath.getTotalLength();
      racePath.style.strokeDasharray = String(len);
      racePath.style.strokeDashoffset = String(len);
    } catch (err) {
      /* getTotalLength unavailable: CSS fallback dasharray applies. */
    }
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          raceLine.classList.add("drawn");
          rio.disconnect();
        }
      });
    }, { threshold: 0.4 });
    rio.observe(raceLine);
  } else if (raceLine) {
    raceLine.classList.add("drawn");
  }
})();
