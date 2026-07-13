(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Mobile navigation ---------------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var mainNav = document.querySelector(".main-nav");
  var scrim = document.querySelector(".nav-scrim");

  function closeNav() {
    if (!mainNav) return;
    mainNav.classList.remove("is-open");
    if (scrim) scrim.classList.remove("is-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  function openNav() {
    if (!mainNav) return;
    mainNav.classList.add("is-open");
    if (scrim) scrim.classList.add("is-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.contains("is-open");
      if (isOpen) { closeNav(); } else { openNav(); }
    });
  }
  if (scrim) scrim.addEventListener("click", closeNav);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 780) closeNav();
  });

  /* ---------------- Hero slideshow ---------------- */
  var slides = document.querySelectorAll(".hero-slide");
  var dotsWrap = document.querySelector(".hero-dots");
  if (slides.length > 1) {
    var current = 0;
    var timer = null;
    var dots = [];

    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", (i + 1) + "枚目の写真を表示");
        b.addEventListener("click", function () { show(i); restart(); });
        dotsWrap.appendChild(b);
        dots.push(b);
      });
    }

    function show(index) {
      slides[current].classList.remove("is-active");
      if (dots[current]) dots[current].removeAttribute("aria-current");
      current = index;
      slides[current].classList.add("is-active");
      if (dots[current]) dots[current].setAttribute("aria-current", "true");
    }

    function next() { show((current + 1) % slides.length); }

    function restart() {
      if (timer) clearInterval(timer);
      if (!reduceMotion) timer = setInterval(next, 5500);
    }

    show(0);
    restart();

    var heroEl = document.querySelector(".hero");
    if (heroEl) {
      heroEl.addEventListener("mouseenter", function () { if (timer) clearInterval(timer); });
      heroEl.addEventListener("mouseleave", restart);
    }
  }

  /* ---------------- Dandelion seed field (decorative) ---------------- */
  if (!reduceMotion) {
    var canvas = document.querySelector(".seed-field");
    if (canvas && canvas.getContext) {
      var ctx = canvas.getContext("2d");
      var seeds = [];
      var dpr = Math.min(window.devicePixelRatio || 1, 2);

      function resize() {
        var rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + "px";
        canvas.style.height = rect.height + "px";
      }

      function makeSeed() {
        return {
          x: Math.random() * canvas.width,
          y: canvas.height + Math.random() * 100,
          r: (Math.random() * 1.6 + 1.0) * dpr,
          speed: (Math.random() * 0.35 + 0.15) * dpr,
          drift: Math.random() * 0.6 - 0.3,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: Math.random() * 0.02 + 0.008
        };
      }

      resize();
      var seedCount = 26;
      for (var i = 0; i < seedCount; i++) {
        var s = makeSeed();
        s.y = Math.random() * canvas.height;
        seeds.push(s);
      }

      window.addEventListener("resize", resize);

      function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(250, 246, 234, 0.9)";
        for (var i = 0; i < seeds.length; i++) {
          var s = seeds[i];
          s.sway += s.swaySpeed;
          s.y -= s.speed;
          s.x += Math.sin(s.sway) * s.drift;
          if (s.y < -20) {
            s.y = canvas.height + 20;
            s.x = Math.random() * canvas.width;
          }
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }
})();
