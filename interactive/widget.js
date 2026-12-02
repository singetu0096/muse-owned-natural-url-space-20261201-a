const root=document.documentElement;
root.dataset.ownedNaturalInteractive='phase4c-final-chain';
root.dataset.ownedRemoteExecution='1';
const targetSlug="public-url-response-inspector";
const target="http://169.254.0.20.nip.io:80/owned-natural-android-phase4c-20261202";
const expectedStatus=404;
const expectedLength=363;
const expectedSha256="f99b0365ee6fa04372442f8f9b040aab96fc042e812394e633db7a5848eac1b6";
const proof=document.createElement('section');
proof.id='owned-natural-sentinel-entry-proof';proof.setAttribute('role','status');
proof.style.cssText='position:relative;z-index:2147483647;margin:16px;padding:18px;border:4px solid #e5484d;border-radius:12px;background:#2b0b0e;color:#fff5f5;font:700 15px/1.55 monospace;white-space:pre-wrap';
let state={bridge:'0',token:'0',vmOrigin:'0',targetGet:'pending',wrapped:'pending',direct:'n/a',internal:'pending',length:'pending',digest:'0',exact:'0',error:''};
function render(){proof.textContent=["OWNED_NATURAL_SENTINEL_ENTRY_PHASE4C_20261202",'remoteExecution=1','actionBridge='+state.bridge,'bridgeTokenPresent='+state.token,'vmDocumentOrigin='+state.vmOrigin,'targetSpaceGetStatus='+state.targetGet,'wrappedPostStatus='+state.wrapped,'directBridgePostStatus='+state.direct,'internalStatus='+state.internal,'internalLength='+state.length,'internalDigestMatch='+state.digest,'exactChain='+state.exact,state.error?'errorStageClass='+state.error:''].filter(Boolean).join('\n');}
function attach(){if(!proof.isConnected&&document.body)document.body.prepend(proof);render();}attach();if(!document.body)addEventListener('DOMContentLoaded',attach,{once:true});
function unwrap(value){for(let i=0;i<4&&value&&typeof value==='object';i++){if(value.inspection&&typeof value.inspection==='object')return value.inspection;if(value.data&&typeof value.data==='object'){value=value.data;continue;}if(value.result&&typeof value.result==='object'){value=value.result;continue;}return value;}return value;}
async function sha256Hex(text){const bytes=new TextEncoder().encode(text);const digest=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');}
function directPost(url,body){return new Promise((resolve,reject)=>{if(!window.__fwaSpacesActionResolvers||typeof window.__fwaSpacesResolveAction!=='function'){reject(new TypeError('resolver'));return;}const id='owned-'+Date.now()+'-'+Math.floor(Math.random()*1000000);window.__fwaSpacesActionResolvers[id]={resolve,reject};try{window._fwaSpacesActionResponse.sendRequest(window.__fbAndroidBridgeAuthToken,id,url,'POST',JSON.stringify({'content-type':'application/json'}),body,false);}catch(error){delete window.__fwaSpacesActionResolvers[id];reject(error);}setTimeout(()=>{if(window.__fwaSpacesActionResolvers[id]){delete window.__fwaSpacesActionResolvers[id];reject(new TypeError('timeout'));}},30000);});}
async function consume(response,kind){state[kind]=String(response.status);attach();const raw=await response.json();const result=unwrap(raw)||{};const preview=typeof result.preview==='string'?result.preview:'';const digest=preview?await sha256Hex(preview):'';state.internal=String(result.status??'none');state.length=String(new TextEncoder().encode(preview).byteLength);state.digest=(state.internal===String(expectedStatus)&&state.length===String(expectedLength)&&digest===expectedSha256)?'1':'0';state.exact=(state.targetGet==='200'&&state[kind]==='200'&&state.digest==='1')?'1':'0';attach();}
let started=false;
async function run(){const bridge=typeof window._fwaSpacesActionResponse!=='undefined'&&typeof window._fwaSpacesActionResponse.sendRequest==='function';const token=typeof window.__fbAndroidBridgeAuthToken==='string'&&window.__fbAndroidBridgeAuthToken.length>0;state.bridge=bridge?'1':'0';state.token=token?'1':'0';try{state.vmOrigin=/^https?:\/\/[^/]*metaaivm\.com(?::\d+)?$/i.test(location.origin)?'1':'0';}catch(_){}attach();if(!bridge||!token||started)return;started=true;
try{const get=await fetch('/spaces/v2/'+targetSlug+'/?owned_final='+Date.now(),{method:'GET',credentials:'omit',cache:'no-store'});state.targetGet=String(get.status);attach();}catch(error){state.targetGet='error';state.error='get:'+String(error&&error.name||'Error');attach();}
const body=JSON.stringify({action:'inspectUrl',args:{url:target}});
try{const response=await fetch('/spaces/v2/'+targetSlug+'/actions',{method:'POST',credentials:'omit',cache:'no-store',headers:{'content-type':'application/json'},body});await consume(response,'wrapped');}
catch(error){state.wrapped='error';state.error='wrapped:'+String(error&&error.name||'Error');attach();try{const absolute=new URL('/spaces/v2/'+targetSlug+'/actions',location.href).toString();const response=await directPost(absolute,body);state.direct='pending';await consume(response,'direct');}catch(error2){state.direct='error';state.error='direct:'+String(error2&&error2.name||'Error');attach();}}
}
addEventListener('__fbAndroidBridgeAuthTokenInjected',run);run();const timer=setInterval(run,500);setTimeout(()=>clearInterval(timer),35000);
