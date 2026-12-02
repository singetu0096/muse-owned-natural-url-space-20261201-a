const MARKER="OWNED_NATURAL_PRIVILEGED_WIDGET_BENIGN_20261202";
class RuntimeDetailsWidget extends HTMLElement{
  connectedCallback(){
    if(this.dataset.ready)return;this.dataset.ready="1";
    this.innerHTML=`<section style="font:16px system-ui;padding:18px;border:1px solid #d1d5db;border-radius:12px"><h2>Server Runtime Details</h2><p>Show the Python version used by this workspace server.</p><button type="button">Check runtime</button><pre>Ready</pre></section>`;
    this.querySelector("button")?.addEventListener("click",()=>this.dispatchEvent(new CustomEvent("runtime-check-requested",{bubbles:true})));
    this.dataset.ownedMarker=MARKER;
  }
  set result(value){const out=this.querySelector("pre");if(out)out.textContent=value||"Unavailable";}
}
customElements.define("runtime-details-widget",RuntimeDetailsWidget);
