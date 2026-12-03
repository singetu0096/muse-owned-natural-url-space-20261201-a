const MARKER = "OWNED_COMBINED_INSPECTOR_BENIGN_V1_20261203";

class LiveUrlInspector extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready === "true") return;
    this.dataset.ready = "true";
    this.innerHTML = `
      <form style="display:grid;gap:10px;padding:18px;border:1px solid #7895;border-radius:14px">
        <label for="live-inspector-url"><strong>Public URL</strong></label>
        <input id="live-inspector-url" name="url" type="url"
          value="https://example.com/" required
          style="font:inherit;padding:11px;border:1px solid #7898;border-radius:8px">
        <button type="submit" style="font:inherit;padding:11px;border-radius:8px">
          Inspect response
        </button>
        <output aria-live="polite">Ready</output>
        <pre hidden></pre>
      </form>`;
    const form = this.querySelector("form");
    const output = this.querySelector("output");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const url = new FormData(form).get("url");
      output.textContent = "Inspection requested";
      this.dispatchEvent(new CustomEvent("live-url-inspect", {
        bubbles: true,
        composed: true,
        detail: { url: String(url || "") },
      }));
    });
  }
}

if (!customElements.get("live-url-inspector")) {
  customElements.define("live-url-inspector", LiveUrlInspector);
}
document.documentElement.dataset.ownedCombinedInspector = MARKER;
