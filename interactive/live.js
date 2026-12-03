/* OWNED_ELEMENT_PICKER_SW_CACHE_REUSE_PROBE_20261203 */
(() => {
  const lines = ["OWNED_ELEMENT_PICKER_SW_CACHE_REUSE_PROBE_20261203",
    "ownedAccountDeviceAndSpaceOnly=true",
    "readsOrTransmitsCredentials=false"];
  const panel = document.createElement("pre");
  panel.id = "owned-element-picker-sw-cache-proof";
  panel.setAttribute("role", "status");
  panel.style.cssText = "position:fixed;z-index:2147483647;left:12px;right:12px;top:12px;max-height:82vh;overflow:auto;margin:0;padding:16px;border:4px solid #fbbf24;border-radius:12px;background:#422006;color:#fff;font:700 12px/1.42 monospace;white-space:pre-wrap;overflow-wrap:anywhere";
  function render() { panel.textContent=lines.join("\n"); if(!panel.isConnected&&document.documentElement)document.documentElement.appendChild(panel); }
  function add(value) { lines.push(String(value)); render(); }
  function clean(error) { return String(error&&(error.message||error.name)||error).replace(location.origin,"<owned-vm-origin>").slice(0,360); }
  render();

  async function cleanup(root) {
    try {
      const all=await navigator.serviceWorker.getRegistrations();
      for(const reg of all) {
        if(new URL(reg.scope).pathname===root) await reg.unregister();
      }
    } catch(_) {}
  }
  function loadScript(url) {
    return new Promise(resolve => {
      const script=document.createElement("script");
      script.src=url; script.onload=()=>resolve("load"); script.onerror=()=>resolve("error");
      (document.head||document.documentElement).appendChild(script);
    });
  }
  function preload(url) {
    return new Promise(resolve => {
      const link=document.createElement("link");
      link.rel="preload"; link.as="script"; link.href=url;
      link.onload=()=>resolve("load"); link.onerror=()=>resolve("error");
      (document.head||document.documentElement).appendChild(link);
      setTimeout(()=>resolve("timeout"),4000);
    });
  }
  async function attempt(label,url,warmer,root) {
    await cleanup(root);
    let warm="none";
    try { warm=await warmer(url); } catch(error) { warm="error:"+clean(error); }
    add(label+"Warm="+warm);
    try {
      const reg=await navigator.serviceWorker.register(url, {scope:root,updateViaCache:"all"});
      add(label+"Registration=resolved");
      const worker=reg.installing||reg.waiting||reg.active;
      add(label+"WorkerState="+(worker?worker.state:"none"));
      if(worker) await new Promise(resolve=>{
        const timer=setTimeout(resolve,4000);
        worker.addEventListener("statechange",()=>{add(label+"WorkerState="+worker.state);if(["activated","redundant"].includes(worker.state)){clearTimeout(timer);resolve();}});
      });
      add(label+"Cleanup="+await reg.unregister());
    } catch(error) { add(label+"Registration=error:"+clean(error)); }
  }

  async function run() {
    const match=location.pathname.match(/^\/spaces\/v2\/[^/]+\//);
    add("spaceRootDetected="+Boolean(match));
    if(!match||!("serviceWorker" in navigator))return;
    const root=match[0], base=root+"element-picker.js";
    add("serviceWorkerSupported=true");
    try {
      const meta=await fetch(base+"?cache_metadata=1",{cache:"no-store",credentials:"omit"});
      add("endpointStatus="+meta.status);
      add("endpointMime="+(meta.headers.get("content-type")||""));
      add("endpointCacheControl="+(meta.headers.get("cache-control")||"<absent>"));
      add("endpointEtagPresent="+Boolean(meta.headers.get("etag")));
      add("endpointBodyRead=false");
    } catch(error) { add("metadataError="+clean(error)); }

    await attempt("fetchExact",base+"?cache_case=fetch_exact",
      async url=>{const r=await fetch(url,{cache:"default",credentials:"omit"});return "status-"+r.status;},root);
    await attempt("scriptExact",base+"?cache_case=script_exact",loadScript,root);
    await attempt("preloadExact",base+"?cache_case=preload_exact",preload,root);
    await attempt("documentExact",location.href,
      async()=>"main-document-already-loaded",root);
    add("complete=true");
  }
  setTimeout(run,500);
})();
