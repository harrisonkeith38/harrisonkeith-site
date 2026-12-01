(function () {
  "use strict";

  const DEFAULTS = {
    routes: ["/brand", "/brand-sheet"],
    rootSelector: "main",
    controlLabel: "Brand mode",
    originalLabel: "Original",
    voodooLabel: "Voodoo",
    resetOnLeave: true,
    assetBase: null
  };

  let config = null;
  let root = null;
  let control = null;
  let active = false;
  let mounted = false;
  let originalPushState = null;
  let originalReplaceState = null;

  function normalizePath(path) {
    const normalized = (path || "/").replace(/\/+$/, "");
    return normalized || "/";
  }

  function onBrandRoute() {
    const current = normalizePath(window.location.pathname);
    return config.routes.some((route) => {
      if (route instanceof RegExp) return route.test(current);
      return normalizePath(route) === current;
    });
  }

  function scriptAssetBase() {
    if (config.assetBase) return config.assetBase.replace(/\/$/, "");
    const script = document.currentScript || document.querySelector("script[src*='voodoo-brand-layer']");
    if (!script || !script.src) return "./assets";
    return new URL("./assets", script.src).href.replace(/\/$/, "");
  }

  function createControl() {
    const base = scriptAssetBase();
    const wrapper = document.createElement("aside");
    wrapper.className = "hk-brand-mode-control";
    wrapper.setAttribute("aria-label", config.controlLabel);
    wrapper.innerHTML = `
      <p class="hk-brand-mode-control__caption">${config.controlLabel}</p>
      <button class="hk-brand-mode-switch" type="button" role="switch" aria-checked="false">
        <span class="hk-brand-mode-switch__selection" aria-hidden="true"></span>
        <span class="hk-brand-mode-switch__side hk-brand-mode-switch__side--original">
          <img src="${base}/hk-original-lockup.svg" alt="">
          <span>${config.originalLabel}</span>
        </span>
        <span class="hk-brand-mode-switch__side hk-brand-mode-switch__side--voodoo">
          <img src="${base}/hk-voodoo-name-lockup.svg" alt="">
          <span>${config.voodooLabel}</span>
        </span>
        <span class="hk-brand-mode-switch__bolt" aria-hidden="true"></span>
      </button>`;

    const button = wrapper.querySelector("button");
    button.addEventListener("click", () => setMode(!active));
    return wrapper;
  }

  function createAtmosphere() {
    const layer = document.createElement("div");
    layer.className = "hk-voodoo-atmosphere";
    layer.setAttribute("aria-hidden", "true");
    return layer;
  }

  function rememberOriginal(element, property, value) {
    const key = `hkOriginal${property}`;
    if (!(key in element.dataset)) element.dataset[key] = value;
  }

  function applyElementSwaps(enabled) {
    root.querySelectorAll("[data-hk-voodoo-src]").forEach((element) => {
      if (!(element instanceof HTMLImageElement)) return;
      const originalSource = element.getAttribute("src") || "";
      rememberOriginal(element, "Src", new URL(originalSource, document.baseURI).href);
      if (!element.dataset.hkVoodooResolved) {
        element.dataset.hkVoodooResolved = new URL(element.dataset.hkVoodooSrc, document.baseURI).href;
      }
      element.setAttribute("src", enabled ? element.dataset.hkVoodooResolved : element.dataset.hkOriginalSrc);
    });

    root.querySelectorAll("[data-hk-voodoo-text]").forEach((element) => {
      rememberOriginal(element, "Text", element.textContent || "");
      element.textContent = enabled ? element.dataset.hkVoodooText : element.dataset.hkOriginalText;
    });

    root.querySelectorAll("[data-hk-voodoo-class]").forEach((element) => {
      const classNames = element.dataset.hkVoodooClass.split(/\s+/).filter(Boolean);
      classNames.forEach((className) => element.classList.toggle(className, enabled));
    });
  }

  function setMode(enabled) {
    if (!mounted) return;
    active = Boolean(enabled);
    root.dataset.hkBrandMode = active ? "voodoo" : "original";
    document.documentElement.dataset.hkBrandMode = active ? "voodoo" : "original";
    document.body.classList.toggle("hk-voodoo-mode", active);
    control.dataset.mode = active ? "voodoo" : "original";
    control.querySelector("button").setAttribute("aria-checked", String(active));
    applyElementSwaps(active);
    window.dispatchEvent(new CustomEvent("hkbrandmodechange", { detail: { mode: active ? "voodoo" : "original" } }));
  }

  function mount() {
    if (mounted) return;
    root = document.querySelector(config.rootSelector);
    if (!root) return;
    mounted = true;
    root.classList.add("hk-brand-layer-root");
    root.dataset.hkBrandMode = "original";
    root.prepend(createAtmosphere());
    control = createControl();
    document.body.append(control);
    setMode(false);
  }

  function unmount() {
    if (!mounted) return;
    setMode(false);
    root.querySelector(".hk-voodoo-atmosphere")?.remove();
    root.classList.remove("hk-brand-layer-root");
    delete root.dataset.hkBrandMode;
    control?.remove();
    delete document.documentElement.dataset.hkBrandMode;
    document.body.classList.remove("hk-voodoo-mode");
    root = null;
    control = null;
    mounted = false;
    active = false;
  }

  function syncRoute() {
    if (onBrandRoute()) mount();
    else if (config.resetOnLeave) unmount();
  }

  function patchHistory() {
    if (originalPushState) return;
    originalPushState = history.pushState;
    originalReplaceState = history.replaceState;
    history.pushState = function (...args) {
      const result = originalPushState.apply(this, args);
      queueMicrotask(syncRoute);
      return result;
    };
    history.replaceState = function (...args) {
      const result = originalReplaceState.apply(this, args);
      queueMicrotask(syncRoute);
      return result;
    };
    window.addEventListener("popstate", syncRoute);
  }

  function init(options) {
    config = Object.assign({}, DEFAULTS, options || {});
    patchHistory();
    syncRoute();
    return { setMode, syncRoute, destroy };
  }

  function destroy() {
    unmount();
    window.removeEventListener("popstate", syncRoute);
    if (originalPushState) history.pushState = originalPushState;
    if (originalReplaceState) history.replaceState = originalReplaceState;
    originalPushState = null;
    originalReplaceState = null;
    config = null;
  }

  window.HKVoodooBrandLayer = { init, setMode, syncRoute, destroy };

  const autoScript = document.currentScript;
  if (autoScript?.hasAttribute("data-auto-init")) {
    const routes = (autoScript.dataset.routes || "/brand,/brand-sheet").split(",").map((route) => route.trim()).filter(Boolean);
    init({ routes });
  }
})();
