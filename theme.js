"use strict";
/* ===== Dark / light theme toggle (styles in theme.css) =====
   Default dark (the site's original look); choice saved on device. */
(function () {
  const KEY = "ya_theme";
  let theme = "dark";
  try { theme = localStorage.getItem(KEY) === "light" ? "light" : "dark"; } catch (e) {}
  function apply() {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6fb" : "#070708");
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = theme === "light" ? "🌙 غامق" : "☀️ فاتح";
    try { localStorage.setItem(KEY, theme); } catch (e) {}
  }
  window.toggleTheme = function () {
    theme = theme === "light" ? "dark" : "light";
    apply();
  };
  apply();
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", apply);
})();
