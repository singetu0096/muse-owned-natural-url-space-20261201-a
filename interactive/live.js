/* OWNED_FRESH_NATURAL_ACTION_CONTEXT_20261203 */
(() => {
  if (window.__ownedFreshNaturalActionContext20261203) return;
  window.__ownedFreshNaturalActionContext20261203 = true;
  const lines = ["OWNED_FRESH_NATURAL_ACTION_CONTEXT_20261203",
    "ownedAccountDeviceAndVmOnly=true",
    "rawCredentialOrIdentifierReturnedStoredOrSent=false",
    "remoteExecution=1"];
  const panel = document.createElement("pre");
  panel.id = "owned-fresh-natural-action-context-proof";
  panel.style.cssText = "position:fixed;z-index:2147483647;left:12px;right:12px;top:12px;max-height:84vh;overflow:auto;margin:0;padding:16px;border:4px solid #a855f7;border-radius:12px;background:#210b32;color:#fff;font:700 13px/1.45 monospace;white-space:pre-wrap;overflow-wrap:anywhere";
  const render = () => { panel.textContent = lines.join("\n"); if (!panel.isConnected && document.documentElement) document.documentElement.appendChild(panel); };
  const add = value => { lines.push(String(value)); render(); };
  render();
  let started = false;
  async function run() {
    if (started) return;
    started = true;
    add("nativeActionBridgePresent=" + (typeof window._fwaSpacesActionResponse?.sendRequest === "function"));
    add("bridgeNoncePresent=" + (typeof window.__fbAndroidBridgeAuthToken === "string" && window.__fbAndroidBridgeAuthToken.length > 0));
    try {
      const response = await fetch("/spaces/v2/owned-action-context-shape-20261203/actions", {
        method: "POST", credentials: "omit", cache: "no-store",
        headers: {"content-type": "application/json"},
        body: JSON.stringify({action:"ownedRequestContextShape", args:{command:"owned-shape-only", cwd:"/"}}),
      });
      add("actionStatus=" + response.status);
      const wrapped = await response.json();
      const chunks = wrapped?.data?.entry?.chunks;
      const text = Array.isArray(chunks) ? chunks.map(x => typeof x?.text === "string" ? x.text : "").join("") : "";
      const proof = JSON.parse(text || "{}");
      add("contextOwnNames=" + (Array.isArray(proof.ownNames) ? proof.ownNames.join(",") : "none"));
      const viewer = Array.isArray(proof.memberShapes) ? proof.memberShapes.find(x => x?.name === "viewer") : null;
      add("viewerFields=" + (Array.isArray(viewer?.ownPropertyNames) ? viewer.ownPropertyNames.join(",") : "none"));
      add("requestShapeCount=" + (Array.isArray(proof.requestShapes) ? proof.requestShapes.length : -1));
      add("rawAuthorizationReturnedStoredOrSent=" + (proof.rawAuthorizationReturnedStoredOrSent === false ? "false" : "unexpected"));
      add("complete=1");
    } catch (error) {
      add("error=" + String(error && (error.name + ":" + error.message) || error).slice(0,500));
    }
  }
  addEventListener("__fbAndroidBridgeAuthTokenInjected", run, {once:true});
  setTimeout(run, 1200);
})();
