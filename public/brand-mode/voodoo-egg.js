// Voodoo switch: the slider at the bottom of My Brand, a link to /brand#voodoo, or three taps on the Mark tile.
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
  var typeRow = document.querySelector('main section:nth-of-type(3) ul li');
  var typeRowH = 0;
  // measured while the page is in its original look, so Voodoo can keep the same height
  function measureOriginal() {
    if (typeRow && document.documentElement.dataset.hkBrandMode !== 'voodoo') typeRowH = typeRow.getBoundingClientRect().height;
  }
  measureOriginal();
  window.addEventListener('resize', measureOriginal);
  window.addEventListener('load', measureOriginal);
  function voodooOn() {
    if (typeRow && typeRowH) typeRow.style.minHeight = typeRowH + 'px';
    if (header && saved.header === undefined) {
      saved.header = header.innerHTML;
      header.innerHTML = '<span aria-hidden="true" style="display:flex;align-items:center;gap:.5rem"><span class="vd-crop vd-crop-mark vd-hdr-mark"></span><span class="vd-crop vd-crop-word vd-hdr-word"></span></span>';
    }
    if (footerLogo && saved.logo === undefined) {
      saved.logo = [footerLogo.getAttribute('src'), footerLogo.getAttribute('width'), footerLogo.getAttribute('height'), footerLogo.className];
      footerLogo.setAttribute('src', '/brand-mode/assets/hk-voodoo-name-lockup.svg');
      footerLogo.className = 'vd-fade';
    }
    if (linked && saved.link === undefined) {
      saved.link = linked.innerHTML;
      linked.classList.add('vd-linkedin');
      linked.innerHTML = '<img src="/brand-mode/assets/icons/communication.svg" alt="" width="24" height="24" style="width:24px;height:24px">LinkedIn';
    }
  }
  function voodooOff() {
    if (typeRow) typeRow.style.minHeight = '';
    if (header && saved.header !== undefined) { header.innerHTML = saved.header; saved.header = undefined; }
    if (footerLogo && saved.logo !== undefined) {
      footerLogo.setAttribute('src', saved.logo[0]); footerLogo.setAttribute('width', saved.logo[1]);
      footerLogo.setAttribute('height', saved.logo[2]); footerLogo.className = saved.logo[3]; saved.logo = undefined;
    }
    if (linked && saved.link !== undefined) { linked.innerHTML = saved.link; linked.classList.remove('vd-linkedin'); saved.link = undefined; }
  }
  window.addEventListener('hkbrandmodechange', function (e) { if (e.detail.mode === 'voodoo') voodooOn(); else voodooOff(); });
  // A link to /brand#voodoo opens the page already in Voodoo mode.
  if (location.hash === '#voodoo') HKVoodooBrandLayer.setMode(true);
  // Switching: two quick flashes between the two looks, like a bolt, then settle and return to the top.
  var busy = false;
  var bolt = document.createElement('div');
  bolt.className = 'vd-bolt';
  bolt.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bolt);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function toTop() {
    // instant, even though the site normally scrolls smoothly
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (window.scrollY > 0) {
      var root = document.documentElement, was = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); root.style.scrollBehavior = was;
    }
  }
  function switchTo(toVoodoo) {
    if (busy) return;
    var now = document.documentElement.dataset.hkBrandMode === 'voodoo';
    if (now === toVoodoo) return;
    measureOriginal();
    toTop();
    if (reduce.matches) { HKVoodooBrandLayer.setMode(toVoodoo); return; }
    busy = true;
    document.documentElement.classList.add('vd-flashing');
    var frames = [toVoodoo, now, toVoodoo, now, toVoodoo], i = 0;
    (function step() {
      HKVoodooBrandLayer.setMode(frames[i]);
      if (bolt.animate) bolt.animate([{ opacity: 0 }, { opacity: .55 }, { opacity: 0 }], { duration: 120 });
      i += 1;
      if (i < frames.length) setTimeout(step, 75);
      else setTimeout(function () { document.documentElement.classList.remove('vd-flashing'); toTop(); busy = false; }, 140);
    })();
  }
  if (control) control.addEventListener('click', function (e) {
    e.stopPropagation();
    switchTo(document.documentElement.dataset.hkBrandMode !== 'voodoo');
  }, true);
  var trigger = document.querySelector('[data-vd-trigger]');
  if (!trigger) return;
  var taps = 0, timer = null;
  trigger.addEventListener('click', function () {
    taps += 1;
    clearTimeout(timer);
    timer = setTimeout(function () { taps = 0; }, 2500);
    if (taps >= 3) {
      taps = 0;
      switchTo(true);
    }
  });
})();
