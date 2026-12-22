/* ============================================================================
   Aavaas Realty — Shared UI Helpers, Icons, Cards, Toasts & Lightbox
   ============================================================================ */

(function (global) {
  'use strict';

  var ICONS = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V21H3V10.5Z"/><path d="M9 21v-6h6v6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 7v11m18-6v6M3 14h18M7 14v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z"/><path d="M6 12V6a2 2 0 0 1 2-2h1"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2 4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h6"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"/></svg>',
    google: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(message, type) {
    var container = document.getElementById('toast-container');
    if (!container) return;
    var kind = type || 'info';
    var icon = kind === 'success' ? ICONS.check : (kind === 'error' ? ICONS.close : ICONS.shield);
    var el = document.createElement('div');
    el.className = 'toast ' + kind;
    el.innerHTML = '<span class="toast-icon">' + icon + '</span><span>' + escapeHtml(message) + '</span>';
    container.appendChild(el);
    setTimeout(function () {
      el.classList.add('leaving');
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 240);
    }, 3400);
  }

  function renderPropertyCard(prop, index) {
    var D = global.AAVAAS_DATA;
    var S = global.AAVAAS_STORE.state;
    var isSaved = S.savedIds.indexOf(prop.id) !== -1;
    var isCompared = S.compareIds.indexOf(prop.id) !== -1;
    var isRent = prop.mode === 'rent';
    var psf = Math.round(prop.price / prop.areaSqFt);
    var delay = Math.min((index || 0) * 65, 400);

    var specsHtml = '';
    if (prop.bhk > 0) {
      specsHtml += '<span class="card-spec">' + ICONS.bed + ' ' + prop.bhk + ' BHK</span>';
    }
    if (prop.baths > 0) {
      specsHtml += '<span class="card-spec">' + ICONS.bath + ' ' + prop.baths + ' Bath</span>';
    }
    specsHtml += '<span class="card-spec">' + ICONS.area + ' ' + D.formatINRNumber(prop.areaSqFt) + ' sq.ft</span>';

    return (
      '<article class="property-card reveal" style="--reveal-delay:' + delay + 'ms" data-id="' + prop.id + '">' +
        '<div class="property-card-media" data-action="open-detail" data-id="' + prop.id + '">' +
          '<img src="' + prop.images[0] + '" alt="' + escapeHtml(prop.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + prop.fallback + '\'">' +
          '<div class="card-badges-top">' +
            '<span class="badge ' + (isRent ? 'badge-rent' : 'badge-buy') + '">' + (isRent ? 'For Rent' : 'For Sale') + '</span>' +
            '<span class="badge badge-dark">' + escapeHtml(prop.type) + '</span>' +
            (prop.badge ? '<span class="badge badge-gold">' + escapeHtml(prop.badge) + '</span>' : '') +
          '</div>' +
          '<button class="save-btn ' + (isSaved ? 'saved' : '') + '" data-action="toggle-save" data-id="' + prop.id + '" aria-label="Save property" title="' + (isSaved ? 'Remove from saved' : 'Save property') + '">' +
            ICONS.heart +
          '</button>' +
          '<div class="card-media-bottom">' +
            '<span class="card-rera-pill">' + ICONS.shield + ' RERA Verified</span>' +
            '<span>' + escapeHtml(prop.furnishing) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="property-card-body">' +
          '<div class="card-price-row">' +
            '<div class="card-price tabular">' + D.formatINRCompact(prop.price, isRent) + '</div>' +
            '<div class="card-psf tabular">' + (isRent ? 'Deposit: ' + D.formatINRCompact(prop.deposit, false) : '₹ ' + D.formatINRNumber(psf) + '/sq.ft') + '</div>' +
          '</div>' +
          '<h3 class="card-title" data-action="open-detail" data-id="' + prop.id + '">' + escapeHtml(prop.title) + '</h3>' +
          '<div class="card-location">' + ICONS.pin + '<span>' + escapeHtml(prop.locality + ', ' + prop.city) + '</span></div>' +
          '<div class="card-specs">' + specsHtml + '</div>' +
          '<div class="card-footer-actions">' +
            '<button class="btn btn-secondary btn-sm" data-action="open-detail" data-id="' + prop.id + '">View Details</button>' +
            '<button class="btn btn-primary btn-sm" data-action="open-payment" data-id="' + prop.id + '">' + (isRent ? 'Rent & Pay' : 'Book Token') + '</button>' +
            '<button class="icon-btn ' + (isCompared ? 'active' : '') + '" data-action="toggle-compare" data-id="' + prop.id + '" title="' + (isCompared ? 'Remove from compare' : 'Compare property') + '" style="' + (isCompared ? 'border-color:var(--accent);color:var(--accent);background:var(--accent-soft);' : '') + '">' +
              ICONS.compare +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // IntersectionObserver for scroll reveal animations
  var observer = null;
  function observeReveals() {
    var nodes = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in global)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    }
    nodes.forEach(function (n) { observer.observe(n); });
  }

  // Lightbox State
  var lightboxState = { images: [], fallback: '', index: 0 };

  function openLightbox(images, startIndex, fallback) {
    lightboxState = { images: images || [], fallback: fallback || 'assets/arch-flat.svg', index: startIndex || 0 };
    renderLightbox();
  }

  function renderLightbox() {
    var existing = document.getElementById('lightbox-root');
    if (existing) existing.remove();
    if (!lightboxState.images.length) return;

    var el = document.createElement('div');
    el.id = 'lightbox-root';
    el.className = 'lightbox';
    el.innerHTML =
      '<button class="lightbox-close" id="lb-close" aria-label="Close gallery">' + ICONS.close + '</button>' +
      (lightboxState.images.length > 1
        ? '<button class="lightbox-nav lightbox-prev" id="lb-prev" aria-label="Previous image">' + ICONS.chevronLeft + '</button>'
        : '') +
      '<img class="lightbox-img" src="' + lightboxState.images[lightboxState.index] + '" alt="Property gallery image" onerror="this.onerror=null;this.src=\'' + lightboxState.fallback + '\'">' +
      (lightboxState.images.length > 1
        ? '<button class="lightbox-nav lightbox-next" id="lb-next" aria-label="Next image">' + ICONS.chevronRight + '</button>'
        : '') +
      '<div class="lightbox-counter">' + (lightboxState.index + 1) + ' / ' + lightboxState.images.length + '</div>';

    document.body.appendChild(el);

    el.addEventListener('click', function (e) {
      if (e.target === el || e.target.closest('#lb-close')) {
        el.remove();
      } else if (e.target.closest('#lb-prev')) {
        lightboxState.index = (lightboxState.index - 1 + lightboxState.images.length) % lightboxState.images.length;
        renderLightbox();
      } else if (e.target.closest('#lb-next')) {
        lightboxState.index = (lightboxState.index + 1) % lightboxState.images.length;
        renderLightbox();
      }
    });
  }

  global.AAVAAS_UI = {
    ICONS: ICONS,
    escapeHtml: escapeHtml,
    toast: toast,
    renderPropertyCard: renderPropertyCard,
    observeReveals: observeReveals,
    openLightbox: openLightbox
  };
})(window);
