// Aggregate page-view beacon for ibenwandu.com. No cookies, no IP storage.
(function () {
  try {
    var url = 'https://shipreadyscore.com/api/hit?site=ibenwandu' +
      '&p=' + encodeURIComponent(location.pathname) +
      '&r=' + encodeURIComponent(document.referrer || 'direct') +
      '&t=' + Date.now();
    var img = new Image(1, 1);
    img.src = url;
  } catch (e) {}
})();
