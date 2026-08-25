// Shared page switcher — injects a fixed pill so any guide can reach the others.
(function () {
  var PAGES = [
    { href: 'index.html', label: '⌂', title: 'Study Hub' },
    { href: 'aws.html', label: 'AWS', title: 'AWS Developer Associate' },
    { href: 'hl7fhir.html', label: 'FHIR', title: 'FHIR Foundational' },
    { href: 'Cruise.html', label: 'Cruise', title: 'Girls Trip Europe Cruise' }
  ];

  var css = '' +
    '.sw-bar{position:fixed;right:16px;bottom:16px;z-index:9999;display:flex;gap:2px;' +
    'padding:4px;background:rgba(19,26,38,.94);border-radius:999px;' +
    'box-shadow:0 6px 24px -8px rgba(0,0,0,.55);' +
    'font-family:"IBM Plex Mono",ui-monospace,monospace;' +
    'right:calc(16px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom))}' +
    '.sw-bar a,.sw-bar span{padding:6px 13px;border-radius:999px;font-size:11px;font-weight:600;' +
    'letter-spacing:.09em;text-transform:uppercase;line-height:1;display:flex;align-items:center}' +
    '.sw-bar a{color:#C6D2E2;text-decoration:none;transition:background .16s ease,color .16s ease}' +
    '.sw-bar a:hover,.sw-bar a:focus-visible{background:rgba(255,255,255,.13);color:#fff}' +
    '.sw-bar span{background:#F2C230;color:#131A26}' +
    '@media (max-width:520px){.sw-bar a,.sw-bar span{padding:6px 10px;font-size:10px}}' +
    '@media print{.sw-bar{display:none}}';

  var here = location.pathname.split('/').pop() || 'index.html';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var bar = document.createElement('nav');
  bar.className = 'sw-bar';
  bar.setAttribute('aria-label', 'Study guides');

  PAGES.forEach(function (p) {
    var current = p.href === here;
    var el = document.createElement(current ? 'span' : 'a');
    el.textContent = p.label;
    el.title = p.title;
    if (current) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.href = p.href;
    }
    bar.appendChild(el);
  });

  document.body.appendChild(bar);
})();
