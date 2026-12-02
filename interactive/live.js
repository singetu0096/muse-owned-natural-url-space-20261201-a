const root=document.documentElement;
root.dataset.ownedRemoteExecution='1';
const proof=document.createElement('section');
proof.style.cssText='position:relative;z-index:2147483647;margin:16px;padding:18px;border:4px solid #22d3ee;border-radius:12px;background:#082f49;color:#ecfeff;font:700 12px/1.35 monospace;white-space:pre-wrap;overflow-wrap:anywhere';
let rows=['OWNED_PHYSICAL_SPACE_CATALOG_20261203','remoteExecution=1','status=pending'];
function render(){proof.textContent=rows.join('\n');if(document.body&&!proof.isConnected)document.body.prepend(proof);}
render();if(!document.body)addEventListener('DOMContentLoaded',render,{once:true});
(async()=>{try{
  const response=await fetch('/spaces/v2/?owned_catalog='+Date.now(),{method:'GET',credentials:'omit',cache:'no-store'});
  const raw=await response.json().catch(()=>({}));
  const spaces=Array.isArray(raw?.spaces)?raw.spaces:Array.isArray(raw?.result?.spaces)?raw.result.spaces:Array.isArray(raw?.data?.spaces)?raw.data.spaces:[];
  rows=['OWNED_PHYSICAL_SPACE_CATALOG_20261203','remoteExecution=1','status='+response.status,'count='+spaces.length];
  for(const item of spaces){if(!item||typeof item!=='object')continue;rows.push([String(item.slug||'none'),item.runtime||'none',item.has_server_actions===true?'actions':'no-actions',item.construction_status||'none'].join('|'));}
}catch(error){rows=['OWNED_PHYSICAL_SPACE_CATALOG_20261203','remoteExecution=1','error='+String(error&&error.name||'Error')];}render();})();
