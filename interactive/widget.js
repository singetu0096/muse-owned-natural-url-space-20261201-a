const root=document.documentElement;
root.dataset.ownedNaturalInteractive='tls-action-bridge';
root.dataset.ownedRemoteExecution='1';
const targetSlug="tls-endpoint-health";
const candidates=['checkTls','checkTlsEndpoint','runHealthCheck','runCheck','refreshTlsHealth','checkEndpoint'];
const proof=document.createElement('section');
proof.id='owned-natural-tls-action-proof';proof.setAttribute('role','status');
proof.style.cssText='position:relative;z-index:2147483647;margin:16px;padding:18px;border:4px solid #0f766e;border-radius:12px;background:#071f1c;color:#eafff9;font:700 13px/1.42 monospace;white-space:pre-wrap;overflow-wrap:anywhere';
let s={bridge:'0',token:'0',targetGet:'pending',attempts:'0',selected:'none',post:'pending',resultKeys:'none',reportKeys:'none',idleKeys:'none',idleUsable:'none',idleStatus:'none',idleError:'none',error:''},started=false;
function clean(v){return String(v??'none').replace(/[\r\n]+/g,' ').slice(0,180);}
function render(){proof.textContent=["OWNED_NATURAL_TLS_ACTION_BRIDGE_20261203",'remoteExecution=1','actionBridge='+s.bridge,'bridgeTokenPresent='+s.token,'targetSpaceGetStatus='+s.targetGet,'candidateAttempts='+s.attempts,'actionSelected='+s.selected,'actionPostStatus='+s.post,'resultKeys='+s.resultKeys,'reportKeys='+s.reportKeys,'idleKeys='+s.idleKeys,'idleUsable='+s.idleUsable,'idleStatus='+s.idleStatus,'idleErrorClass='+s.idleError,s.error?'errorStageClass='+s.error:''].filter(Boolean).join('\n');}
function attach(){if(!proof.isConnected&&document.body)document.body.prepend(proof);render();}attach();if(!document.body)addEventListener('DOMContentLoaded',attach,{once:true});
function unwrap(v){for(let i=0;i<7&&v&&typeof v==='object';i++){if(v.data&&typeof v.data==='object'){v=v.data;continue;}if(v.result&&typeof v.result==='object'){v=v.result;continue;}break;}return v&&typeof v==='object'?v:{};}
function findIdle(v){if(!v||typeof v!=='object')return null;for(const [k,x] of Object.entries(v)){if(/idle|resume/i.test(k)&&x&&typeof x==='object')return x;}for(const x of Object.values(v)){if(x&&typeof x==='object'){const y=findIdle(x);if(y)return y;}}return null;}
async function call(action){return fetch('/spaces/v2/'+targetSlug+'/actions',{method:'POST',credentials:'omit',cache:'no-store',headers:{'content-type':'application/json'},body:JSON.stringify({action,args:{}})});}
async function run(){s.bridge=typeof window._fwaSpacesActionResponse!=='undefined'&&typeof window._fwaSpacesActionResponse.sendRequest==='function'?'1':'0';s.token=typeof window.__fbAndroidBridgeAuthToken==='string'&&window.__fbAndroidBridgeAuthToken.length>0?'1':'0';attach();if(started||s.bridge!=='1'||s.token!=='1')return;started=true;
try{const r=await fetch('/spaces/v2/'+targetSlug+'/?owned_tls_bridge='+Date.now(),{method:'GET',credentials:'omit',cache:'no-store'});s.targetGet=String(r.status);}catch(e){s.targetGet='error';s.error='target:'+clean(e&&e.name);}attach();
for(let i=0;i<candidates.length;i++){try{s.attempts=String(i+1);s.selected=candidates[i];attach();const r=await call(candidates[i]);s.post=String(r.status);let raw={};try{raw=await r.json();}catch(_){}const out=unwrap(raw);if(r.status===200){s.resultKeys=Object.keys(out).slice(0,20).join(',')||'none';const report=out.report&&typeof out.report==='object'?out.report:out;s.reportKeys=Object.keys(report).slice(0,28).join(',')||'none';const idle=findIdle(out);if(idle){s.idleKeys=Object.keys(idle).slice(0,20).join(',')||'none';s.idleUsable=clean(idle.usable??idle.ok??idle.status);s.idleStatus=clean(idle.httpStatus??idle.statusCode??idle.responseStatus??idle.status);s.idleError=clean(idle.error?String(idle.error).split(':')[0]:'none');}attach();return;}}catch(e){s.error='action:'+clean(e&&e.name||e&&e.message);attach();return;}}
s.error='selector:NoSuccessfulAction';attach();}
addEventListener('__fbAndroidBridgeAuthTokenInjected',run);run();const timer=setInterval(run,500);setTimeout(()=>clearInterval(timer),300000);
