/* Light / dark mode. Runs before the page is drawn so there is no flash.
   The visitor's choice (the sun / moon button) is remembered on their device;
   until they choose, the site follows the device's own setting. */
(function () {
  var theme;
  try { theme = localStorage.getItem("theme"); } catch (e) { /* private mode: ignore */ }
  if (theme !== "dark" && theme !== "light") {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
})();
