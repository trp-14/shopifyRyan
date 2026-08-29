// Minimal JS: no animations to keep LCP fast. Hook into editor events if needed.
class ComparisonTableSection extends HTMLElement {
  connectedCallback() {
    this._onSectionLoad = (e) => {
      if (e.detail && e.detail.sectionId == this.dataset.sectionId) {
        // No-op for now; placeholder for editor hooks
      }
    };
    document.addEventListener('shopify:section:load', this._onSectionLoad);
  }

  disconnectedCallback() {
    document.removeEventListener('shopify:section:load', this._onSectionLoad);
  }
}

if (!customElements.get('comparison-table-section')) {
  customElements.define('comparison-table-section', ComparisonTableSection);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-section-type="comparison-table"]').forEach((el) => {
    if (!el.querySelector('comparison-table-section')) {
      el.appendChild(document.createElement('comparison-table-section'));
    }
  });
});
