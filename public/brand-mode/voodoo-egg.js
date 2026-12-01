// Hidden switch: tap the HK mark on My Brand three times to turn Voodoo mode on.
// The page is untouched until then. Leaving /brand (or reloading) returns to the original.
(function () {
  if (!window.HKVoodooBrandLayer) return;
  HKVoodooBrandLayer.init({ routes: ['/brand'], rootSelector: 'main', assetBase: '/brand-mode/assets' });
  // The switch lives in the page itself, below the icons, and scrolls with it.
  var control = document.querySelector('.hk-brand-mode-control');
  var host = document.querySelector('main .space-y-16');
  if (control && host) host.appendChild(control);
  // Header lockup, footer lockup and LinkedIn link swap with the mode and are restored exactly when it ends.
  var header = document.querySelector('header a[aria-label]');
  var footerLogo = document.querySelector('footer img[src="/brand/hk-lockup.png"]');
  var linked = document.querySelector('footer a[href*="linkedin.com"]');
  var saved = {};
  function voodooOn() {
    if (header && saved.header === undefined) {
      saved.header = header.innerHTML;
      header.innerHTML = '<span aria-hidden="true" style="display:flex;align-items:center;gap:.5rem"><span class="vd-crop vd-crop-mark vd-hdr-mark"></span><span class="vd-crop vd-crop-word vd-hdr-word"></span></span>';
    }
    if (footerLogo && saved.logo === undefined) {
      saved.logo = [footerLogo.getAttribute('src'), footerLogo.getAttribute('width'), footerLogo.getAttribute('height'), footerLogo.className];
      footerLogo.setAttribute('src', '/brand-mode/assets/hk-voodoo-name-lockup.svg');
      footerLogo.setAttribute('height', '136');
      footerLogo.className = 'vd-fade w-44 h-auto';
    }
    if (linked && saved.link === undefined) {
      saved.link = linked.innerHTML;
      linked.classList.add('vd-linkedin');
      linked.innerHTML = '<img src="/brand-mode/assets/icons/communication.svg" alt="" width="28" height="28" style="width:28px;height:28px">LinkedIn';
    }
  }
  function voodooOff() {
    if (header && saved.header !== undefined) { header.innerHTML = saved.header; saved.header = undefined; }
    if (footerLogo && saved.logo !== undefined) {
      footerLogo.setAttribute('src', saved.logo[0]); footerLogo.setAttribute('width', saved.logo[1]);
      footerLogo.setAttribute('height', saved.logo[2]); footerLogo.className = saved.logo[3]; saved.logo = undefined;
    }
    if (linked && saved.link !== undefined) { linked.innerHTML = saved.link; linked.classList.remove('vd-linkedin'); saved.link = undefined; }
  }
  window.addEventListener('hkbrandmodechange', function (e) { if (e.detail.mode === 'voodoo') voodooOn(); else voodooOff(); });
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
