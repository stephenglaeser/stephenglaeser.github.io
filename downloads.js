// Counts clicks on this site's PDF and CSV links in GoatCounter.
function countDownload(e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || a.hostname !== location.hostname || !/\.(pdf|csv)$/i.test(a.pathname)) return;
  if (e.type === 'auxclick' && e.button !== 1) return;
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path: a.pathname, title: a.pathname.split('/').pop(), event: true });
  }
}
document.addEventListener('click', countDownload);
document.addEventListener('auxclick', countDownload);
