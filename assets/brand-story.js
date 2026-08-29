class BrandStorySection extends HTMLElement {
  constructor() {
    super();
    this._ctx = null;
    this._observer = null;
  }

  connectedCallback() {
    // Respect reduced motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = this;
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    this._ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      const rows = root.querySelectorAll('.brand-story__row');
      rows.forEach((row, i) => {
        if (row.classList.contains('is-first')) return; // avoid LCP/analyzing first row
        gsap.from(row, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 85%'
          }
        });
      });
    }, this);

    // re-init when the section is loaded in the theme editor
    this._onSectionLoad = (e) => {
      if (e.detail && e.detail.sectionId == this.dataset.sectionId) this.reconnect();
    };
    document.addEventListener('shopify:section:load', this._onSectionLoad);
    document.addEventListener('shopify:section:select', this._onSectionLoad);
  }

  reconnect() {
    if (this._ctx) { this._ctx.revert(); this._ctx = null; }
    this.connectedCallback();
  }

  disconnectedCallback() {
    if (this._ctx) { this._ctx.revert(); this._ctx = null; }
    document.removeEventListener('shopify:section:load', this._onSectionLoad);
    document.removeEventListener('shopify:section:select', this._onSectionLoad);
  }
}

if (!customElements.get('brand-story-section')) {
  customElements.define('brand-story-section', BrandStorySection);
}

// Mount element to the section container so editors can inspect it
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-section-type="brand-story"]').forEach((el) => {
    if (!el.querySelector('brand-story-section')) {
      const wrapped = document.createElement('brand-story-section');
      // Move existing children into the custom element
      // Keep the section DOM intact for Shopify, custom element only scopes animations
      el.appendChild(wrapped);
    }
  });
});
