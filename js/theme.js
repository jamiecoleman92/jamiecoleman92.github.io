/* Light / dark theme toggle.
 * - First visit: follows the visitor's system setting (handled in CSS).
 * - Clicking the toggle saves an explicit choice in localStorage.
 * - A tiny inline script in each page's <head> applies a saved choice before first paint.
 */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function isDark() {
    var explicit = root.getAttribute('data-theme');
    if (explicit) return explicit === 'dark';
    return !!(media && media.matches);
  }

  function render() {
    var dark = isDark();
    // The moon / sun icon swap is done in CSS; only the label needs updating here.
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    render();
  });

  // Keep the label right if the system setting changes and no explicit choice is saved.
  if (media && media.addEventListener) {
    media.addEventListener('change', render);
  }

  render();
})();
