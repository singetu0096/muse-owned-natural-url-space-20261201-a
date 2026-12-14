if (!customElements.get("live-research-notes")) {
  customElements.define("live-research-notes", class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<form><label>Research question <input name="question" value="What changed in the latest stable Python release?"></label><button type="submit">Start research</button></form><p data-status>Ready.</p>`;
      this.querySelector("form").addEventListener("submit", event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        document.dispatchEvent(new CustomEvent("live-research-notes-start", {
          detail: { question: String(form.get("question") || "") }
        }));
      });
    }
  });
}
