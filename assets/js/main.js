/* INAYSHA — interactions */
(function () {
  "use strict";

  /* Year */
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* Mobile nav */
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { navLinks.classList.remove("open"); });
    });
  }

  /* Gallery filtering */
  var filters = document.getElementById("filters");
  var figs = Array.prototype.slice.call(document.querySelectorAll("#gallery figure"));
  if (filters) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      filters.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-f");
      figs.forEach(function (fig) {
        var show = f === "all" || fig.getAttribute("data-cat") === f;
        fig.classList.toggle("hide", !show);
      });
    });
  }

  /* Collection cards jump to a filtered lookbook */
  document.querySelectorAll(".col-card").forEach(function (card) {
    card.addEventListener("click", function () {
      var t = card.getAttribute("data-target");
      var btn = filters && filters.querySelector('[data-f="' + t + '"]');
      if (btn) btn.click();
      document.getElementById("lookbook").scrollIntoView({ behavior: "smooth" });
    });
  });

  /* Lightbox */
  var lb = document.getElementById("lb");
  var lbImg = document.getElementById("lbImg");
  var visible = function () { return figs.filter(function (f) { return !f.classList.contains("hide"); }); };
  var idx = 0;

  function open(fig) {
    var list = visible();
    idx = list.indexOf(fig);
    show();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function show() {
    var list = visible();
    if (!list.length) return;
    if (idx < 0) idx = list.length - 1;
    if (idx >= list.length) idx = 0;
    var img = list[idx].querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
  }
  function close() { lb.classList.remove("open"); document.body.style.overflow = ""; }

  figs.forEach(function (fig) {
    fig.addEventListener("click", function () { open(fig); });
  });
  document.getElementById("lbClose").addEventListener("click", close);
  document.getElementById("lbNext").addEventListener("click", function () { idx++; show(); });
  document.getElementById("lbPrev").addEventListener("click", function () { idx--; show(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") { idx++; show(); }
    if (e.key === "ArrowLeft") { idx--; show(); }
  });

  /* Scroll reveal */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* Back to top + nav shadow */
  var toTop = document.getElementById("toTop");
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    toTop.classList.toggle("show", y > 600);
    if (nav) nav.style.boxShadow = y > 40 ? "0 8px 30px -16px rgba(40,12,20,.4)" : "none";
  });
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
})();
