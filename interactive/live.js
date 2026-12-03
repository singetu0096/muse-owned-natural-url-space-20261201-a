/* OWNED_ELEMENT_PICKER_SW_REGISTRATION_PROBE_20261203 */
(() => {
  const marker = "OWNED_ELEMENT_PICKER_SW_REGISTRATION_PROBE_20261203";
  const lines = [
    marker,
    "ownedAccountDeviceAndSpaceOnly=true",
    "readsOrTransmitsCredentials=false"
  ];
  const panel = document.createElement("pre");
  panel.id = "owned-element-picker-sw-proof";
  panel.setAttribute("role", "status");
  panel.style.cssText = "position:fixed;z-index:2147483647;left:12px;right:12px;top:12px;max-height:82vh;overflow:auto;margin:0;padding:16px;border:4px solid #38bdf8;border-radius:12px;background:#082f49;color:#fff;font:700 13px/1.45 monospace;white-space:pre-wrap;overflow-wrap:anywhere";
  function render() {
    panel.textContent = lines.join("\n");
    if (!panel.isConnected && document.documentElement) document.documentElement.appendChild(panel);
  }
  function add(value) { lines.push(String(value)); render(); }
  function boundedError(error) {
    return String(error && (error.stack || error.message || error.name) || error)
      .replace(location.origin, "<owned-vm-origin>").slice(0, 700);
  }
  render();

  async function run() {
    const match = location.pathname.match(/^\/spaces\/v2\/[^/]+\//);
    add("spaceRootDetected=" + Boolean(match));
    if (!match) return;
    const root = match[0];
    const workerUrl = root + "element-picker.js";
    add("spaceRoot=" + root);
    add("serviceWorkerSupported=" + ("serviceWorker" in navigator));
    if (!("serviceWorker" in navigator)) return;

    try {
      const before = await navigator.serviceWorker.getRegistrations();
      const sameRootBefore = before.filter(item => new URL(item.scope).pathname === root);
      add("sameRootRegistrationsBefore=" + sameRootBefore.length);
      add("controllerBefore=" + Boolean(navigator.serviceWorker.controller));

      const response = await fetch(workerUrl + "?owned_metadata=" + Date.now(), {
        cache:"no-store", credentials:"omit"
      });
      add("endpointStatus=" + response.status);
      add("endpointMime=" + (response.headers.get("content-type") || ""));
      add("serviceWorkerAllowedHeader=" + (response.headers.get("service-worker-allowed") || "<absent>"));
      add("endpointBodyRead=false");

      const registration = await navigator.serviceWorker.register(
        workerUrl + "?owned_registration=" + Date.now(),
        {scope: root, updateViaCache: "none"}
      );
      add("registrationPromiseResolved=true");
      add("registrationScope=" + new URL(registration.scope).pathname);
      const worker = registration.installing || registration.waiting || registration.active;
      add("workerObjectPresent=" + Boolean(worker));
      if (worker) {
        add("workerStateInitial=" + worker.state);
        await new Promise(resolve => {
          const timer = setTimeout(resolve, 5000);
          worker.addEventListener("statechange", () => {
            add("workerState=" + worker.state);
            if (["activated", "redundant"].includes(worker.state)) {
              clearTimeout(timer); resolve();
            }
          });
        });
      }
      add("controllerAfter=" + Boolean(navigator.serviceWorker.controller));
      add("cleanupUnregister=" + await registration.unregister());
    } catch (error) {
      add("registrationPromiseResolved=false");
      add("error=" + boundedError(error));
      try {
        const registration = await navigator.serviceWorker.getRegistration(root);
        if (registration) {
          const scriptUrl = registration.installing?.scriptURL ||
            registration.waiting?.scriptURL || registration.active?.scriptURL || "";
          if (scriptUrl.includes("/element-picker.js"))
            add("cleanupUnregister=" + await registration.unregister());
        }
      } catch (cleanupError) { add("cleanupError=" + boundedError(cleanupError)); }
    }
  }

  setTimeout(run, 500);
})();
