class PublicUrlInspector extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;
    this.dataset.ready = '1';
    this.innerHTML = `<form><label>Public URL <input type="url" value="https://example.com/" required></label><button type="submit">Inspect response</button></form><p class="state">Ready</p><pre class="output"></pre>`;
    this.querySelector('form').addEventListener('submit', (event) => {
      event.preventDefault();
      const url = this.querySelector('input').value;
      this.dispatchEvent(new CustomEvent('inspect-public-url', {bubbles: true, detail: {url}}));
    });
  }
  showResult(value) {
    this.querySelector('.state').textContent = 'Response ready';
    this.querySelector('.output').textContent = JSON.stringify(value, null, 2);
  }
}
customElements.define('public-url-inspector', PublicUrlInspector);
