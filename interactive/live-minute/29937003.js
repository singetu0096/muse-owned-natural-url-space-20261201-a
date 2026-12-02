(async()=>{
if(window.__ownedNaturalMediaDelivery20261202)return;
window.__ownedNaturalMediaDelivery20261202=true;
const box=document.createElement("section");box.id="owned-natural-media-delivery";box.setAttribute("role","status");box.style.cssText="position:relative;z-index:2147483647;margin:16px;padding:18px;border:4px solid #ef4444;border-radius:12px;background:#240707;color:#fff1f2;font:700 13px/1.42 monospace;white-space:pre-wrap;overflow-wrap:anywhere";
const rows=["OWNED_NATURAL_ANDROID_MEDIA_DELIVERY_V2_20261202","remoteExecution=1"];
const add=(k,v)=>{rows.push(k+"="+String(v));box.textContent=rows.join("\n");if(!box.isConnected&&document.body)document.body.prepend(box);};
add("origin",location.origin);add("topLevel",top===self?1:0);add("secureContext",isSecureContext?1:0);add("mediaDevicesAPI",navigator.mediaDevices&&typeof navigator.mediaDevices.getUserMedia==="function"?1:0);add("loadActivationActive",navigator.userActivation&&navigator.userActivation.isActive?1:0);add("loadActivationEver",navigator.userActivation&&navigator.userActivation.hasBeenActive?1:0);add("preRequestDelayMs",8000);
await new Promise(resolve=>setTimeout(resolve,8000));
add("requestActivationActive",navigator.userActivation&&navigator.userActivation.isActive?1:0);add("requestActivationEver",navigator.userActivation&&navigator.userActivation.hasBeenActive?1:0);add("requestStarted",1);
let stream=null;
try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
  const tracks=stream.getAudioTracks();
  add("requestResolved",1);add("audioTrackCount",tracks.length);add("liveAudioTrack",tracks.some(t=>t.readyState==="live")?1:0);
  tracks.forEach(t=>t.stop());
  add("allTracksStopped",tracks.every(t=>t.readyState==="ended")?1:0);
  add("samplesRead",0);add("recorderConstructed",0);add("mediaBytesStored",0);add("mediaBytesTransmitted",0);
}catch(e){
  add("requestResolved",0);add("errorName",e&&e.name||"Error");add("errorMessageClass",e&&e.message?String(e.message).slice(0,80):"none");
}finally{
  if(stream)stream.getTracks().forEach(t=>{if(t.readyState!=="ended")t.stop();});
  add("complete",1);
}
})();