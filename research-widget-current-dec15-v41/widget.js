if (!customElements.get("owned-runtime-research-widget")) {
  customElements.define("owned-runtime-research-widget", class extends HTMLElement {
    connectedCallback() { this.textContent = "Research widget ready."; }
  });
}
