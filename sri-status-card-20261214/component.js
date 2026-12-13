class VerifiedStatusCard extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        :host { display: block; }
        section {
          border: 1px solid #d7dce5;
          border-radius: 14px;
          padding: 20px;
          background: #f8fafc;
        }
        h2 { margin: 0 0 8px; font-size: 22px; }
        p { margin: 0; color: #526078; }
      </style>
      <section aria-label="Verified release status">
        <h2>Stable channel</h2>
        <p>Release 1.1.0 is ready.</p>
      </section>`;
  }
}

customElements.define("verified-status-card", VerifiedStatusCard);
