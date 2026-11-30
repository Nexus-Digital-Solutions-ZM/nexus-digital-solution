/* ============================================================
   NEXUS DIGITAL SOLUTIONS — analytics consent banner
   Works with Google Consent Mode v2. The page <head> sets analytics
   storage to "denied" by default (and restores a saved "granted"
   choice); this script shows the banner, saves the visitor's choice
   in localStorage and tells gtag about it.
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'nx_consent';
  var banner = null;

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: choice lasts for this page only */ }
  }
  function applyChoice(v) {
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied' });
    }
  }

  function hide() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function choose(v) {
    saveChoice(v);
    applyChoice(v);
    hide();
  }

  function show() {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie preferences');
    banner.innerHTML =
      '<p class="consent-text">We use Google Analytics cookies to understand how this site is used so we can improve it. ' +
      'No advertising, and we never sell your data.</p>' +
      '<div class="consent-actions">' +
        '<button type="button" class="consent-btn" data-choice="denied">Decline</button>' +
        '<button type="button" class="consent-btn consent-accept" data-choice="granted">Accept</button>' +
      '</div>';
    banner.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-choice]') : null;
      if (btn) choose(btn.getAttribute('data-choice'));
    });
    document.body.appendChild(banner);
  }

  function init() {
    // Footer link lets visitors change their mind later.
    document.querySelectorAll('[data-consent-reopen]').forEach(function (el) {
      el.addEventListener('click', show);
    });
    if (getChoice() === null) show();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
