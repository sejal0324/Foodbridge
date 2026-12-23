// Applies the saved theme before the first paint. Light is the default.
// A separate file (not inline) because the Content-Security-Policy allows only 'self' scripts.
(function () {
  var dark = false;
  try {
    dark = localStorage.getItem('fb.theme') === 'dark';
  } catch (e) {
    /* storage blocked: stay light */
  }
  document.documentElement.classList.toggle('dark', dark);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#121c17' : '#ffffff');
})();
