const proof=document.createElement("section");
proof.id="owned-natural-controlplane-proof";proof.setAttribute("role","status");
proof.style.cssText="position:relative;z-index:2147483647;margin:16px;padding:18px;border:4px solid #f59e0b;border-radius:12px;background:#2b1900;color:#fff7df;font:700 13px/1.42 monospace;white-space:pre-wrap;overflow-wrap:anywhere";
let s={bridge:"0",token:"0",spaces:"pending",stat:"pending",write:"pending",read:"pending",exact:"0",del:"pending",chatStart:"pending",chatId:"0",chatDelete:"pending",error:""};
function render(){proof.textContent=["OWNED_NATURAL_WEBVIEW_CONTROLPLANE_CANARY_V2_20261202","remoteExecution=1","actionBridge="+s.bridge,"bridgeTokenPresent="+s.token,"spacesListStatus="+s.spaces,"existingSpaceStatStatus="+s.stat,"fixedCanaryWriteStatus="+s.write,"fixedCanaryReadStatus="+s.read,"fixedCanaryExact="+s.exact,"fixedCanaryDeleteStatus="+s.del,"builderChatStartStatus="+s.chatStart,"builderChatIdPresent="+s.chatId,"builderChatDeleteStatus="+s.chatDelete,s.error?"errorStageClass="+s.error:""].filter(Boolean).join("\n");}
function attach(){if(!proof.isConnected&&document.body)document.body.prepend(proof);render();}attach();if(!document.body)addEventListener("DOMContentLoaded",attach,{once:true});
async function post(path,body){return fetch(path,{method:"POST",credentials:"omit",cache:"no-store",headers:{"content-type":"application/json"},body:JSON.stringify(body)});}
function result(value){return value&&value.result&&typeof value.result==="object"?value.result:value;}
async function attempt(key,path,body){try{const r=await post(path,body);s[key]=String(r.status);return r;}catch(error){s[key]="error:"+String(error&&error.name||"Error");return null;}}
let started=false;async function run(){const bridge=typeof window._fwaSpacesActionResponse!=="undefined"&&typeof window._fwaSpacesActionResponse.sendRequest==="function";const token=typeof window.__fbAndroidBridgeAuthToken==="string"&&window.__fbAndroidBridgeAuthToken.length>0;s.bridge=bridge?"1":"0";s.token=token?"1":"0";attach();if(!bridge||!token||started)return;started=true;try{
try{const spaces=await fetch("/spaces/v2/?owned_controlplane="+Date.now(),{credentials:"omit",cache:"no-store"});s.spaces=String(spaces.status);}catch(error){s.spaces="error:"+String(error&&error.name||"Error");}
let r=await attempt("stat","/fs/stat",{path:"workspace/ts-spaces/public-url-response-inspector/server/dist/actions.js"});
r=await attempt("write","/fs/write",{path:"workspace/user/files/.owned-natural-webview-controlplane-canary-20261202",text:"OWNED_NATURAL_CONTROLPLANE_FIXED_CONTENT_20261202\n",overwrite:true,append:false,create_parent:true});
r=await attempt("read","/fs/read",{path:"workspace/user/files/.owned-natural-webview-controlplane-canary-20261202",offset:0,len:4096});let value={};if(r)try{value=await r.json();}catch(_){}let current=result(value);const raw=typeof current.data_base64==="string"?atob(current.data_base64):typeof current.text==="string"?current.text:"";s.exact=raw==="OWNED_NATURAL_CONTROLPLANE_FIXED_CONTENT_20261202\n"?"1":"0";
r=await attempt("del","/fs/delete",{path:"workspace/user/files/.owned-natural-webview-controlplane-canary-20261202",recursive:false});
r=await attempt("chatStart","/api/chats/start",{});value={};if(r)try{value=await r.json();}catch(_){}current=result(value);const chatId=typeof current.chat_id==="string"?current.chat_id:"";s.chatId=chatId?"1":"0";
if(chatId)r=await attempt("chatDelete","/api/chats/delete",{chat_id:chatId});
}catch(error){s.error=String(error&&error.name||error&&error.message||"Error").slice(0,120);}attach();}
addEventListener("__fbAndroidBridgeAuthTokenInjected",run);run();const timer=setInterval(run,500);setTimeout(()=>clearInterval(timer),300000);
