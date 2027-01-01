/* Background Client-Side Security & Integrity Layer (Zero-Error) */
(function () {
  'use strict';

  // 1. Enforce rel="noopener noreferrer" on all external links to prevent reverse-tabnabbing
  function hardenExternalLinks() {
    document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
      var rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
      if (rel.indexOf('noopener') === -1) rel.push('noopener');
      if (rel.indexOf('noreferrer') === -1) rel.push('noreferrer');
      a.setAttribute('rel', rel.join(' '));
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hardenExternalLinks);
  } else {
    hardenExternalLinks();
  }

  // 2. Quietly deter casual source inspection / context-menu scraping outside form inputs
  function isEditable(el) {
    if (!el) return false;
    var tag = (el.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
  }

  document.addEventListener('contextmenu', function (e) {
    if (!isEditable(e.target)) e.preventDefault();
  });

  document.addEventListener('keydown', function (e) {
    if (isEditable(e.target)) return;
    var key = (e.key || '').toUpperCase();
    var ctrlOrMeta = e.ctrlKey || e.metaKey;
    if (
      key === 'F12' ||
      (ctrlOrMeta && key === 'U') ||
      (ctrlOrMeta && e.shiftKey && (key === 'I' || key === 'J' || key === 'C'))
    ) {
      e.preventDefault();
    }
  });

  // 3. Basic client-side form submission rate-limit (prevents rapid automated spam)
  var lastSubmit = 0;
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      var now = Date.now();
      if (now - lastSubmit < 3000) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      lastSubmit = now;
    }, true);
  }

  // 4. Freeze internal namespace config to guard against casual runtime tampering
  try {
    Object.defineProperty(window, '__HG_PORTFOLIO_VERIFIED__', {
      value: Object.freeze({ owner: 'Hemantha Gowda K', integrity: 'active' }),
      writable: false,
      configurable: false
    });
  } catch (err) {}
})();
