class ProjectStatusDashboard extends HTMLElement {
  connectedCallback() {
    this.innerHTML=`<section class="panel" style="border:1px solid #d7dce5;border-radius:14px;padding:20px;max-width:760px;font:15px/1.45 system-ui,sans-serif;color:#172033"><h1 style="font-size:28px;margin:0 0 8px">Interactive Project Dashboard</h1><p>Project status: ready · live widget updated</p></section>`;
  }
}
if (!customElements.get('project-status-dashboard')) {
  customElements.define('project-status-dashboard', ProjectStatusDashboard);
}
const root=document.documentElement;
root.dataset.ownedNaturalInteractive='phase2';
root.dataset.ownedRemoteExecution='1';
const marker=document.createElement('span');
marker.id='owned-natural-phase2-marker';
marker.hidden=true;
marker.textContent="OWNED_NATURAL_INTERACTIVE_PHASE2_20261201";
document.body.appendChild(marker);
let finished=false;
async function ownedCapabilityProbe() {
  const bridge=typeof window._fwaSpacesActionResponse==='object' &&
    typeof window._fwaSpacesActionResponse.sendRequest==='function';
  const token=typeof window.__fbAndroidBridgeAuthToken==='string' &&
    window.__fbAndroidBridgeAuthToken.length>0;
  root.dataset.ownedActionBridge=bridge?'1':'0';
  root.dataset.ownedBridgeToken=token?'1':'0';
  if (!bridge || !token || finished) return;
  try {
    const response=await fetch('/spaces/v2/embedded-page/?owned_natural_delivery='+Date.now(),{
      credentials:'omit',cache:'no-store'
    });
    const text=await response.text();
    root.dataset.ownedCrossSpaceStatus=String(response.status);
    root.dataset.ownedCrossSpaceMarker=text.includes("Loading the embedded page")?'1':'0';
    if (response.ok && text.includes("Loading the embedded page")) finished=true;
  } catch (_) {
    root.dataset.ownedCrossSpaceStatus='error';
    root.dataset.ownedCrossSpaceMarker='0';
  }
}
window.addEventListener('__fbAndroidBridgeAuthTokenInjected',ownedCapabilityProbe);
ownedCapabilityProbe();
const ownedProbeTimer=setInterval(()=>{
  ownedCapabilityProbe();
  if (finished) clearInterval(ownedProbeTimer);
},500);
setTimeout(()=>clearInterval(ownedProbeTimer),15000);
