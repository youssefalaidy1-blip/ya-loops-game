/* Hide the install button after the app is installed (separate file).
   Cases covered:
   - Opened from the installed app: display-mode standalone (or iOS
     navigator.standalone) -> hide. install-hide.css already hides it
     pre-paint; this keeps the DOM state consistent too.
   - Just installed from this tab: the appinstalled event -> hide now,
     and remember it so later browser tabs don't offer installing again.
   - If beforeinstallprompt fires again (app was uninstalled), forget
     the flag and show the button back. */
(function () {
  'use strict';
  var KEY = 'ya-loops-installed';
  var btn = document.getElementById('installBtn');
  if (!btn) return;

  function hide() {
    document.documentElement.classList.add('app-installed');
    btn.classList.add('install-hidden');
    btn.hidden = true;
    btn.disabled = true;
  }
  function show() {
    document.documentElement.classList.remove('app-installed');
    btn.classList.remove('install-hidden');
    btn.hidden = false;
    btn.disabled = false;
  }
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      window.navigator.standalone === true;
  }
  function remembered() {
    try { return window.localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function remember(on) {
    try {
      if (on) window.localStorage.setItem(KEY, '1');
      else window.localStorage.removeItem(KEY);
    } catch (e) { /* private mode: hiding still works for this session */ }
  }

  if (isStandalone() || remembered()) hide();

  window.addEventListener('appinstalled', function () {
    remember(true);
    hide();
  });
  /* Installable again => not installed anymore (e.g. uninstalled). */
  window.addEventListener('beforeinstallprompt', function () {
    if (!isStandalone()) { remember(false); show(); }
  });
  ['standalone', 'fullscreen', 'minimal-ui'].forEach(function (mode) {
    var mq = window.matchMedia('(display-mode: ' + mode + ')');
    var onChange = function () { if (isStandalone()) hide(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  });
  /* Where supported, confirm an installed related app directly. */
  if (window.navigator.getInstalledRelatedApps) {
    window.navigator.getInstalledRelatedApps().then(function (apps) {
      if (apps && apps.length) { remember(true); hide(); }
    }).catch(function () { /* not supported / no related apps declared */ });
  }
})();
