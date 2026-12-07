(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  if (!toggle) return;

  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    var stored = root.getAttribute("data-theme");
    if (stored === "light" || stored === "dark") return stored;
    return media.matches ? "dark" : "light";
  }

  function syncLabel() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " theme";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  toggle.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      /* The choice still applies for this page view. */
    }
    syncLabel();
  });

  var onChange = function () {
    if (!root.getAttribute("data-theme")) syncLabel();
  };

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onChange);
  } else if (typeof media.addListener === "function") {
    media.addListener(onChange);
  }

  syncLabel();
})();
