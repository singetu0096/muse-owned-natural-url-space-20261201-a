/* OWNED_FRESH_NATURAL_VMJWT_ASSET_SW_20261203 */
(() => {
  if (window.__ownedFreshVmjwtAssetSw20261203) return;
  window.__ownedFreshVmjwtAssetSw20261203 = true;
  const marker = "OWNED_FRESH_NATURAL_VMJWT_ASSET_SW_20261203";
  const base = "/spaces/v2/live-service-status-board/assets/";
  const lines = [marker,
    "ownedAccountDeviceAndVmOnly=true",
    "diagnosticWorkerPreStaged=true",
    "rawCredentialReturnedStoredOrSent=false"];
  const panel = document.createElement("pre");
  panel.id = "owned-fresh-vmjwt-asset-sw-proof";
  panel.style.cssText = "position:fixed;z-index:2147483647;left:12px;right:12px;top:12px;max-height:84vh;overflow:auto;margin:0;padding:16px;border:4px solid #ef4444;border-radius:12px;background:#240808;color:#fff;font:700 13px/1.45 monospace;white-space:pre-wrap;overflow-wrap:anywhere";
  const render = () => { panel.textContent = lines.join("\n"); if (!panel.isConnected && document.documentElement) document.documentElement.appendChild(panel); };
  const add = value => { lines.push(String(value)); render(); };
  render();

  async function run() {
    add("serviceWorkerSupported=" + ("serviceWorker" in navigator));
    add("pagePath=" + location.pathname);
    if (!("serviceWorker" in navigator)) return;
    try {
      const registration = await navigator.serviceWorker.register(
        base + "sw.js?owned_version=20261203-1",
        {scope: base, updateViaCache: "none"});
      await registration.update();
      const worker = registration.installing || registration.waiting || registration.active;
      if (worker && worker.state !== "activated") await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error("activation-timeout")), 15000);
        worker.addEventListener("statechange", () => {
          if (worker.state === "activated") { clearTimeout(timer); resolve(); }
        });
      });
      add("registrationScopeExact=" + (new URL(registration.scope).pathname === base));
      const proof = await new Promise(resolve => {
        const timer = setTimeout(() => resolve({observed:false, reason:"parent-timeout"}), 18000);
        addEventListener("message", event => {
          if (event.origin !== location.origin || !event.data || event.data.marker !== "OWNED_VMJWT_ASSET_FRAME_20261203") return;
          clearTimeout(timer); resolve(event.data.proof || {observed:false, reason:"empty-proof"});
        }, {once:true});
        const frame = document.createElement("iframe");
        frame.id = "owned-vmjwt-asset-frame";
        frame.style.cssText = "position:fixed;left:-9999px;width:4px;height:4px;border:0";
        frame.src = base + "probe.html?owned_navigation=" + Date.now();
        document.documentElement.appendChild(frame);
      });
      add("proof=" + JSON.stringify(proof));
    } catch (error) {
      add("error=" + String(error && (error.name + ":" + error.message) || error).slice(0,500));
    }
  }
  addEventListener("__fbAndroidBridgeAuthTokenInjected", run, {once:true});
  setTimeout(run, 1200);
})();
