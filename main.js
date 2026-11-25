(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.remove("no-js");
  var drawer = document.querySelector(".mob-drawer");
  var overlay = document.querySelector(".mob-overlay");
  var burger = document.querySelector(".burger");
  var closeBtn = document.querySelector(".mob-close");
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("open", open);
    if (overlay) overlay.classList.toggle("open", open);
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    root.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) closeBtn.focus();
    if (!open && burger) burger.focus();
  }
  if (burger) burger.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
  if (overlay) overlay.addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && drawer.classList.contains("open")) setDrawer(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && drawer && drawer.classList.contains("open")) setDrawer(false);
  });
  var triggers = document.querySelectorAll(".nav-links button[aria-haspopup]");
  Array.prototype.forEach.call(triggers, function (b) {
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });
  var qs = document.querySelectorAll(".faq-q");
  Array.prototype.forEach.call(qs, function (q) {
    q.addEventListener("click", function () {
      var a = document.getElementById(q.getAttribute("aria-controls"));
      var open = q.getAttribute("aria-expanded") === "true";
      q.setAttribute("aria-expanded", open ? "false" : "true");
      if (a) a.style.maxHeight = open ? "0px" : a.scrollHeight + "px";
    });
  });
  window.addEventListener("resize", function () {
    Array.prototype.forEach.call(qs, function (q) {
      if (q.getAttribute("aria-expanded") === "true") {
        var a = document.getElementById(q.getAttribute("aria-controls"));
        if (a) a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });
})();
