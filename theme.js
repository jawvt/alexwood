// The initial theme is set by the inline script in each page's <head>,
// before first paint. This file wires up the toggle.
(function () {
  var root = document.documentElement;

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.checked = root.getAttribute("data-color-mode") === "dark";
    toggle.addEventListener("change", function () {
      var mode = toggle.checked ? "dark" : "light";
      root.setAttribute("data-color-mode", mode);
      try {
        localStorage.setItem("color-mode", mode);
      } catch (e) {}
    });
  }
})();
