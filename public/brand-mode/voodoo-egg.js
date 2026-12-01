// Hidden switch: tap the HK mark on My Brand three times to turn Voodoo mode on.
// The page is untouched until then. Leaving /brand (or reloading) returns to the original.
(function () {
  if (!window.HKVoodooBrandLayer) return;
  HKVoodooBrandLayer.init({ routes: ['/brand'], rootSelector: 'main', assetBase: '/brand-mode/assets' });
  var trigger = document.querySelector('[data-vd-trigger]');
  if (!trigger) return;
  var taps = 0, timer = null;
  trigger.addEventListener('click', function () {
    taps += 1;
    clearTimeout(timer);
    timer = setTimeout(function () { taps = 0; }, 1200);
    if (taps >= 3) {
      taps = 0;
      document.documentElement.classList.add('hk-vd-unlocked');
      HKVoodooBrandLayer.setMode(true);
    }
  });
})();
