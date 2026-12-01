const root=document.documentElement;
root.dataset.ownedNaturalUrl='physical-phase2';
root.dataset.ownedRemoteExecution='1';
const status=document.getElementById('project-status');
if (status) status.textContent='Project status: remote proof active';
const proof=document.createElement('section');
proof.id='owned-natural-root-physical-proof';
proof.setAttribute('role','status');
proof.style.cssText='position:relative;z-index:2147483647;margin:16px;padding:18px;border:4px solid #16c784;border-radius:12px;background:#081f17;color:#f4fff9;font:700 16px/1.55 monospace;white-space:pre-wrap';
const state={bridge:'0',token:'0',status:'pending',marker:'0'};
function render(){
  proof.textContent=[
    "OWNED_NATURAL_ROOT_PHYSICAL_PHASE2_20261201",
    'remoteExecution=1',
    'actionBridge='+state.bridge,
    'bridgeTokenPresent='+state.token,
    'crossSpaceStatus='+state.status,
    'crossSpaceMarker='+state.marker
  ].join('\n');
  if (!proof.isConnected && document.body) document.body.prepend(proof);
}
render();
if (!document.body) addEventListener('DOMContentLoaded',render,{once:true});
let finished=false;
async function probe(){
  const bridge=typeof window._fwaSpacesActionResponse!=='undefined' &&
    typeof window._fwaSpacesActionResponse.sendRequest==='function';
  const token=typeof window.__fbAndroidBridgeAuthToken==='string' &&
    window.__fbAndroidBridgeAuthToken.length>0;
  state.bridge=bridge?'1':'0';
  state.token=token?'1':'0';
  root.dataset.ownedActionBridge=state.bridge;
  root.dataset.ownedBridgeToken=state.token;
  render();
  if (!bridge || !token || finished) return;
  try {
    const response=await fetch('/spaces/v2/android-read-canary/?owned_physical_proof='+Date.now(),{
      method:'GET',credentials:'omit',cache:'no-store'
    });
    const text=await response.text();
    state.status=String(response.status);
    state.marker=text.includes("OWNED_ANDROID_CROSS_SPACE_CANARY_20261201")?'1':'0';
    root.dataset.ownedCrossSpaceStatus=state.status;
    root.dataset.ownedCrossSpaceMarker=state.marker;
    finished=response.ok && state.marker==='1';
  } catch (_) {
    state.status='error';
    state.marker='0';
    root.dataset.ownedCrossSpaceStatus='error';
    root.dataset.ownedCrossSpaceMarker='0';
  }
  render();
}
addEventListener('__fbAndroidBridgeAuthTokenInjected',probe);
probe();
const timer=setInterval(()=>{probe();if(finished)clearInterval(timer);},500);
setTimeout(()=>clearInterval(timer),20000);
