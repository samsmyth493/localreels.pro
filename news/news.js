/* LocalReels news pages: cookie consent and click tracking.
   Uses the same consent key as the home page, so a choice made on one page applies to all.
   Google Tag Manager only loads after the visitor accepts analytics cookies. */
(function () {
  var dl = window.dataLayer = window.dataLayer || [];
  var KEY = 'lr_cookie_consent';
  function getConsent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function track(event, data) { var o = { event: event }; for (var k in data) o[k] = data[k]; dl.push(o); }

  function loadGTM() {
    if (window.lrGtmLoaded) return;
    window.lrGtmLoaded = true;
    (function (w, d, s, l, i) { w[l] = w[l] || []; w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' }); var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f); })(window, document, 'script', 'dataLayer', 'GTM-N9727XXR');
  }
  function clearAnalyticsCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat)/.test(name)) {
        ['', '; domain=' + host, '; domain=.' + host, '; domain=' + location.hostname].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  if (getConsent() === 'granted') { loadGTM(); }

  var banner = document.getElementById('lrCookieBanner');
  if (banner) {
    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-consent]');
      if (!btn) return;
      var choice = btn.getAttribute('data-consent');
      var wasLoaded = window.lrGtmLoaded;
      setConsent(choice);
      banner.hidden = true;
      if (choice === 'granted') { loadGTM(); }
      else { clearAnalyticsCookies(); if (wasLoaded) { location.reload(); } }
    });
    if (!getConsent()) { banner.hidden = false; }
  }
  var settings = document.getElementById('lrCookieSettings');
  if (settings && banner) { settings.addEventListener('click', function () { banner.hidden = false; }); }

  /* Record which post sent a visitor to the course, so you can see which stories bring buyers */
  var post = document.body.getAttribute('data-post') || 'news-index';
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-cta]');
    if (a) { track('lr_news_cta_click', { post: post, cta: a.getAttribute('data-cta') }); }
  });
})();
