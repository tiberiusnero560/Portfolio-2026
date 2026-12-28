// Vercel Web Analytics setup, loaded before /_vercel/insights/script.js on every page.
// Visits from a browser with "va-disable" in localStorage are never sent.
// Open any page with ?va-disable to set the flag, or ?va-enable to clear it.
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

(function () {
  try {
    var params = new URLSearchParams(location.search);
    if (params.has('va-disable')) localStorage.setItem('va-disable', '1');
    if (params.has('va-enable')) localStorage.removeItem('va-disable');
  } catch (e) { /* storage is blocked, so there is no flag to change */ }

  window.va('beforeSend', function (event) {
    try {
      if (localStorage.getItem('va-disable')) return null;
    } catch (e) { /* storage is blocked, so count the visit as normal */ }
    return event;
  });
})();
