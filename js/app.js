/* ============================================================================
   Aavaas Realty — Main Application Controller & Page Views
   ============================================================================ */

(function (global) {
  'use strict';

  var D = global.AAVAAS_DATA;
  var S = global.AAVAAS_STORE;
  var U = global.AAVAAS_UI;
  var M = global.AAVAAS_MODALS;

  function renderHeader() {
    var st = S.state;
    var isDark = st.theme === 'dark';
    var savedCount = st.savedIds.length;

    var userHtml = st.user
      ? '<div class="user-chip">' +
          '<button type="button" class="user-chip-btn" id="user-chip-btn">' +
            '<span class="user-avatar">' + U.escapeHtml(st.user.initials) + '</span>' +
            '<span>' + U.escapeHtml(st.user.name.split(' ')[0]) + '</span>' +
          '</button>' +
          '<div class="user-dropdown" id="user-dropdown">' +
            '<div class="user-dropdown-head">' +
              '<div class="user-dropdown-name">' + U.escapeHtml(st.user.name) + '</div>' +
              '<div class="user-dropdown-email">' + U.escapeHtml(st.user.email) + '</div>' +
            '</div>' +
            '<button type="button" class="user-dropdown-item" data-nav="account">My Bookings & Visits (' + (st.bookings.length + st.visits.length) + ')</button>' +
            '<button type="button" class="user-dropdown-item" data-nav="saved">Saved Properties (' + savedCount + ')</button>' +
            '<button type="button" class="user-dropdown-item danger" id="logout-btn">Sign Out</button>' +
          '</div>' +
        '</div>'
      : '<button type="button" class="btn btn-primary btn-sm header-login-desktop" data-nav="login">' +
          U.ICONS.google + ' Sign in with Gmail' +
        '</button>';

    return (
      '<header class="header" id="main-header">' +
        '<div class="container header-inner">' +
          '<a href="#home" class="brand" data-nav="home">' +
            '<span class="brand-mark">' + U.ICONS.logo + '</span>' +
            '<span>Aavaas<span class="brand-sub">Curated Realty</span></span>' +
          '</a>' +
          '<nav class="nav-links" aria-label="Primary">' +
            '<button type="button" class="nav-link ' + (st.view === 'home' ? 'active' : '') + '" data-nav="home">Home</button>' +
            '<button type="button" class="nav-link ' + (st.view === 'explore' && st.filters.mode === 'buy' ? 'active' : '') + '" data-nav-mode="buy">Buy</button>' +
            '<button type="button" class="nav-link ' + (st.view === 'explore' && st.filters.mode === 'rent' ? 'active' : '') + '" data-nav-mode="rent">Rent</button>' +
            '<button type="button" class="nav-link ' + (st.view === 'explore' && st.filters.mode === 'all' ? 'active' : '') + '" data-nav-mode="all">All Properties</button>' +
            '<button type="button" class="nav-link ' + (st.view === 'saved' ? 'active' : '') + '" data-nav="saved">Saved' +
              (savedCount > 0 ? ' <span class="nav-count">' + savedCount + '</span>' : '') +
            '</button>' +
          '</nav>' +
          '<div class="header-actions">' +
            '<button type="button" class="theme-toggle" id="theme-toggle-btn" aria-label="Toggle light or dark mode" title="' + (isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode') + '">' +
              (isDark ? U.ICONS.sun : U.ICONS.moon) +
            '</button>' +
            userHtml +
            '<button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">' + U.ICONS.menu + '</button>' +
          '</div>' +
        '</div>' +
      '</header>'
    );
  }

  function renderFooter() {
    return (
      '<footer class="footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a href="#home" class="brand" data-nav="home" style="margin-bottom:12px;">' +
                '<span class="brand-mark">' + U.ICONS.logo + '</span>' +
                '<span>Aavaas</span>' +
              '</a>' +
              '<p style="color:var(--ink-muted);font-size:14px;max-width:300px;margin-top:10px;">' +
                'Curated residences, villas, penthouses, plots, and Grade-A workspaces across India with transparent ₹ INR pricing.' +
              '</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Explore</h4>' +
              '<div class="footer-links">' +
                '<button type="button" data-nav-mode="buy">Buy Properties</button>' +
                '<button type="button" data-nav-mode="rent">Rent Flats & Villas</button>' +
                '<button type="button" data-nav-mode="all">Commercial & Plots</button>' +
                '<button type="button" data-nav="saved">Saved Shortlist</button>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Cities</h4>' +
              '<div class="footer-links">' +
                D.CITIES.slice(0, 4).map(function (c) {
                  return '<button type="button" data-city-jump="' + c.name + '">' + c.name + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Account</h4>' +
              '<div class="footer-links">' +
                '<button type="button" data-nav="login">Gmail Sign In</button>' +
                '<button type="button" data-nav="account">Bookings & Receipts</button>' +
                '<button type="button" id="footer-theme-btn">Switch Light / Dark Mode</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© 2026 Aavaas Realty. All prices in Indian Rupees (₹ INR).</span>' +
            '<span class="demo-pill">Standalone Demo · Local Storage & Simulated UPI/Card Checkout</span>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  /* --------------------------------------------------------------------------
     HOME VIEW
     -------------------------------------------------------------------------- */
  function renderHomeView() {
    var featured = D.PROPERTIES.filter(function (p) { return p.featured; }).slice(0, 6);

    return (
      '<section class="hero">' +
        '<div class="hero-bg">' +
          '<img src="' + D.HERO_IMAGE.url + '" alt="Modern luxury residential architecture" onerror="this.onerror=null;this.src=\'' + D.HERO_IMAGE.fallback + '\'">' +
        '</div>' +
        '<div class="container hero-inner">' +
          '<div class="hero-content view-enter">' +
            '<div class="hero-eyebrow"><span class="hero-eyebrow-dot"></span> RERA-Verified Properties Across India</div>' +
            '<h1 class="hero-title">Homes & spaces crafted for <em>how you live</em>.</h1>' +
            '<p class="hero-subtitle">Discover flats, villas, penthouses, plots, and workspaces to buy or rent—with transparent ₹ INR pricing, instant Gmail login, and online booking.</p>' +
            '<form class="search-dock" id="hero-search-form">' +
              '<div class="search-mode-tabs">' +
                '<button type="button" class="search-mode-tab active" data-hero-mode="buy">Buy</button>' +
                '<button type="button" class="search-mode-tab" data-hero-mode="rent">Rent</button>' +
                '<button type="button" class="search-mode-tab" data-hero-mode="all">All</button>' +
              '</div>' +
              '<div class="search-fields">' +
                '<div class="search-field-box">' +
                  '<span class="search-field-label">Locality or City</span>' +
                  '<input class="search-field-input" type="text" id="hero-query" placeholder="Worli, Indiranagar, BKC, Goa...">' +
                '</div>' +
                '<div class="search-field-box">' +
                  '<span class="search-field-label">Property Type</span>' +
                  '<select class="search-field-input" id="hero-type">' +
                    '<option value="all">All Types</option>' +
                    '<option value="Flat">Flat / Apartment</option>' +
                    '<option value="Villa">Villa</option>' +
                    '<option value="Penthouse">Penthouse</option>' +
                    '<option value="Duplex">Duplex</option>' +
                    '<option value="Studio">Studio</option>' +
                    '<option value="Plot">Residential Plot</option>' +
                    '<option value="Commercial">Commercial Office</option>' +
                  '</select>' +
                '</div>' +
                '<div class="search-field-box">' +
                  '<span class="search-field-label">City</span>' +
                  '<select class="search-field-input" id="hero-city">' +
                    '<option value="all">All Cities</option>' +
                    D.CITIES.map(function (c) { return '<option value="' + c.name + '">' + c.name + '</option>'; }).join('') +
                  '</select>' +
                '</div>' +
                '<button type="submit" class="btn btn-primary search-submit-btn">' + U.ICONS.search + ' Search</button>' +
              '</div>' +
            '</form>' +
            '<div class="hero-metrics">' +
              '<div><div class="hero-metric-val">₹ 28.5K – ₹ 9.4 Cr</div><div class="hero-metric-lbl">Transparent INR Pricing</div></div>' +
              '<div><div class="hero-metric-val">100% RERA</div><div class="hero-metric-lbl">Verified Listings & Clear Titles</div></div>' +
              '<div><div class="hero-metric-val">Instant UPI / Card</div><div class="hero-metric-lbl">Refundable Token & Deposit</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section-sm">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<div class="section-eyebrow">Browse by City</div>' +
              '<h2 class="section-title">Premier Neighbourhoods</h2>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost" data-nav-mode="all">Explore all cities ' + U.ICONS.arrowRight + '</button>' +
          '</div>' +
          '<div class="city-grid">' +
            D.CITIES.map(function (city, idx) {
              return (
                '<button type="button" class="city-card reveal" style="--reveal-delay:' + (idx * 60) + 'ms" data-city-jump="' + city.name + '">' +
                  '<span class="city-card-name">' + U.escapeHtml(city.name) + '</span>' +
                  '<span class="city-card-meta">' + U.escapeHtml(city.subtitle) + '</span>' +
                  '<span class="city-card-price tabular">Avg ' + U.escapeHtml(city.avgRate) + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section-alt">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<div class="section-eyebrow">Handpicked Collection</div>' +
              '<h2 class="section-title">Featured Residences & Villas</h2>' +
              '<p class="section-subtitle">Explore curated homes to buy or rent—complete with EMI estimates, site-visit scheduling, and online token booking.</p>' +
            '</div>' +
            '<button type="button" class="btn btn-secondary" data-nav-mode="all">View All ' + D.PROPERTIES.length + ' Properties ' + U.ICONS.arrowRight + '</button>' +
          '</div>' +
          '<div class="property-grid">' +
            featured.map(function (p, i) { return U.renderPropertyCard(p, i); }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<div class="section-eyebrow">Why Aavaas</div>' +
              '<h2 class="section-title">Built for Effortless Decisions</h2>' +
            '</div>' +
          '</div>' +
          '<div class="pillars-grid">' +
            '<div class="pillar-card reveal">' +
              '<div class="pillar-icon">' + U.ICONS.shield + '</div>' +
              '<h3>RERA & Title Verified</h3>' +
              '<p>Every flat, villa, plot, and commercial suite displays its verified RERA registration and clear possession timeline.</p>' +
            '</div>' +
            '<div class="pillar-card reveal" style="--reveal-delay:80ms">' +
              '<div class="pillar-icon">' + U.ICONS.wallet + '</div>' +
              '<h3>Instant INR Payments</h3>' +
              '<p>Lock a property token or pay your rental security deposit via UPI, Card, or NetBanking with instant confirmation.</p>' +
            '</div>' +
            '<div class="pillar-card reveal" style="--reveal-delay:160ms">' +
              '<div class="pillar-icon">' + U.ICONS.google + '</div>' +
              '<h3>One-Tap Gmail Sign In</h3>' +
              '<p>Sign in with your Gmail account to sync saved shortlists, scheduled tours, and downloadable booking receipts.</p>' +
            '</div>' +
            '<div class="pillar-card reveal" style="--reveal-delay:240ms">' +
              '<div class="pillar-icon">' + U.ICONS.sliders + '</div>' +
              '<h3>Smart EMI & Compare</h3>' +
              '<p>Compare up to 3 properties side-by-side and calculate monthly home loan EMIs in ₹ INR before you commit.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
     EXPLORE / BUY / RENT VIEW
     -------------------------------------------------------------------------- */
  function renderExploreView() {
    var f = S.state.filters;
    var items = S.getFilteredProperties();
    var isRent = f.mode === 'rent';
    var types = ['all', 'Flat', 'Villa', 'Penthouse', 'Duplex', 'Studio', 'Plot', 'Commercial'];
    var bhks = ['all', '1', '2', '3', '4+'];

    var heading = f.mode === 'buy' ? 'Properties for Sale' : (f.mode === 'rent' ? 'Properties for Rent' : 'All Curated Properties');

    return (
      '<section class="section-sm">' +
        '<div class="container view-enter">' +
          '<div class="section-head" style="margin-bottom:24px;">' +
            '<div>' +
              '<div class="section-eyebrow">Explore Inventory</div>' +
              '<h1 class="section-title">' + heading + '</h1>' +
            '</div>' +
            '<button type="button" class="btn btn-secondary mobile-filter-toggle" id="mobile-filter-toggle">' + U.ICONS.sliders + ' Filters</button>' +
          '</div>' +

          '<div class="explore-shell">' +
            '<aside class="filter-panel" id="filter-panel">' +
              '<div class="filter-head">' +
                '<h3>Refine Search</h3>' +
                '<button type="button" class="btn btn-ghost btn-sm" id="reset-filters-btn">Reset</button>' +
              '</div>' +

              '<div>' +
                '<div class="filter-group-label">Transaction Type</div>' +
                '<div class="chip-group">' +
                  ['all', 'buy', 'rent'].map(function (m) {
                    var lbl = m === 'all' ? 'All' : (m === 'buy' ? 'Buy' : 'Rent');
                    return '<button type="button" class="chip ' + (f.mode === m ? 'active' : '') + '" data-filter-mode="' + m + '">' + lbl + '</button>';
                  }).join('') +
                '</div>' +
              '</div>' +

              '<div class="field">' +
                '<label class="filter-group-label" for="f-query">Search Locality / Name</label>' +
                '<input class="input" id="f-query" type="text" placeholder="e.g. Worli, Bandra, Villa..." value="' + U.escapeHtml(f.query) + '">' +
              '</div>' +

              '<div class="field">' +
                '<label class="filter-group-label" for="f-city">City</label>' +
                '<select class="select" id="f-city">' +
                  '<option value="all">All Cities</option>' +
                  D.CITIES.map(function (c) {
                    return '<option value="' + c.name + '" ' + (f.city === c.name ? 'selected' : '') + '>' + c.name + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +

              '<div>' +
                '<div class="filter-group-label">Property Type</div>' +
                '<div class="chip-group">' +
                  types.map(function (t) {
                    return '<button type="button" class="chip ' + (f.type === t ? 'active' : '') + '" data-filter-type="' + t + '">' + (t === 'all' ? 'Any' : t) + '</button>';
                  }).join('') +
                '</div>' +
              '</div>' +

              '<div>' +
                '<div class="filter-group-label">Bedrooms (BHK)</div>' +
                '<div class="chip-group">' +
                  bhks.map(function (b) {
                    return '<button type="button" class="chip ' + (f.bhk === b ? 'active' : '') + '" data-filter-bhk="' + b + '">' + (b === 'all' ? 'Any' : b + ' BHK') + '</button>';
                  }).join('') +
                '</div>' +
              '</div>' +

              (isRent
                ? '<div>' +
                    '<div class="filter-group-label"><span>Max Monthly Rent</span><strong class="tabular">₹ ' + D.formatINRNumber(f.maxRentK * 1000) + '</strong></div>' +
                    '<input type="range" class="range" id="f-rent-range" min="30" max="400" step="10" value="' + f.maxRentK + '">' +
                  '</div>'
                : (f.mode === 'buy'
                    ? '<div>' +
                        '<div class="filter-group-label"><span>Max Budget</span><strong class="tabular">₹ ' + f.maxBudgetCr + ' Cr</strong></div>' +
                        '<input type="range" class="range" id="f-buy-range" min="1" max="10" step="0.5" value="' + f.maxBudgetCr + '">' +
                      '</div>'
                    : '')) +
            '</aside>' +

            '<div>' +
              '<div class="explore-toolbar">' +
                '<div class="explore-count">Showing <strong>' + items.length + '</strong> ' + (items.length === 1 ? 'property' : 'properties') + '</div>' +
                '<div class="explore-controls">' +
                  '<select class="select" id="f-sort" style="width:auto;padding:8px 12px;font-size:13.5px;">' +
                    '<option value="featured" ' + (f.sort === 'featured' ? 'selected' : '') + '>Sort: Featured</option>' +
                    '<option value="price-asc" ' + (f.sort === 'price-asc' ? 'selected' : '') + '>Price: Low to High (₹)</option>' +
                    '<option value="price-desc" ' + (f.sort === 'price-desc' ? 'selected' : '') + '>Price: High to Low (₹)</option>' +
                    '<option value="area-desc" ' + (f.sort === 'area-desc' ? 'selected' : '') + '>Largest Area (sq.ft)</option>' +
                  '</select>' +
                  '<div class="view-switch" role="group" aria-label="Layout view">' +
                    '<button type="button" class="' + (S.state.exploreViewMode === 'grid' ? 'active' : '') + '" data-view-mode="grid" title="Grid view">' + U.ICONS.grid + '</button>' +
                    '<button type="button" class="' + (S.state.exploreViewMode === 'list' ? 'active' : '') + '" data-view-mode="list" title="List view">' + U.ICONS.list + '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              (items.length === 0
                ? '<div class="empty-state">' +
                    '<div class="empty-state-icon">' + U.ICONS.search + '</div>' +
                    '<h3>No matching properties</h3>' +
                    '<p>Try widening your budget slider or clearing one of the active city or property type filters.</p>' +
                    '<button type="button" class="btn btn-primary" id="empty-reset-btn">Reset All Filters</button>' +
                  '</div>'
                : '<div class="' + (S.state.exploreViewMode === 'list' ? 'property-list' : 'property-grid') + '">' +
                    items.map(function (p, i) { return U.renderPropertyCard(p, i); }).join('') +
                  '</div>') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
     SAVED SHORTLIST VIEW
     -------------------------------------------------------------------------- */
  function renderSavedView() {
    var savedProps = D.PROPERTIES.filter(function (p) {
      return S.state.savedIds.indexOf(p.id) !== -1;
    });

    return (
      '<section class="section-sm">' +
        '<div class="container view-enter">' +
          '<div class="section-head">' +
            '<div>' +
              '<div class="section-eyebrow">Your Shortlist</div>' +
              '<h1 class="section-title">Saved Properties (' + savedProps.length + ')</h1>' +
              '<p class="section-subtitle">Compare shortlisted homes, schedule private viewings, or pay a refundable token.</p>' +
            '</div>' +
            '<button type="button" class="btn btn-secondary" data-nav-mode="all">Browse More Properties</button>' +
          '</div>' +
          (savedProps.length === 0
            ? '<div class="empty-state">' +
                '<div class="empty-state-icon">' + U.ICONS.heart + '</div>' +
                '<h3>Your shortlist is empty</h3>' +
                '<p>Tap the heart icon on any flat, villa, or commercial property to save it here for easy comparison.</p>' +
                '<button type="button" class="btn btn-primary" data-nav-mode="all">Explore Properties</button>' +
              '</div>'
            : '<div class="property-grid">' +
                savedProps.map(function (p, i) { return U.renderPropertyCard(p, i); }).join('') +
              '</div>') +
        '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
     LOGIN PAGE (GMAIL + EMAIL/PASSWORD)
     -------------------------------------------------------------------------- */
  function renderLoginView() {
    return (
      '<section class="auth-shell view-enter">' +
        '<div class="auth-visual">' +
          '<img src="' + D.HERO_IMAGE.url + '" alt="Luxury architecture" onerror="this.onerror=null;this.src=\'' + D.HERO_IMAGE.fallback + '\'">' +
          '<div class="auth-visual-inner">' +
            '<span class="badge badge-gold">Aavaas Member Access</span>' +
          '</div>' +
          '<div class="auth-visual-inner">' +
            '<h2 style="font-size:38px;color:#fff;margin-bottom:14px;">Your property journey, unified in one place.</h2>' +
            '<p style="color:rgba(247,244,238,0.82);max-width:440px;">Sign in with Gmail to save shortlists across sessions, schedule RERA-verified site tours, and manage your INR booking receipts.</p>' +
          '</div>' +
        '</div>' +
        '<div class="auth-form-pane">' +
          '<div class="auth-card">' +
            '<div style="margin-bottom:24px;">' +
              '<h1 style="font-size:28px;margin-bottom:6px;">Welcome to Aavaas</h1>' +
              '<p style="color:var(--ink-muted);font-size:14.5px;">Sign in quickly with your Gmail account or email.</p>' +
            '</div>' +

            '<button type="button" class="google-btn" id="page-gmail-btn">' +
              U.ICONS.google + '<span>Continue with Gmail</span>' +
            '</button>' +

            '<div class="auth-divider">or sign in with email</div>' +

            '<form id="email-login-form" style="display:flex;flex-direction:column;gap:14px;">' +
              '<div class="field">' +
                '<label class="field-label" for="login-name">Full Name</label>' +
                '<input class="input" id="login-name" type="text" placeholder="e.g. Rohan Sharma" required>' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="login-email">Gmail / Email Address</label>' +
                '<input class="input" id="login-email" type="email" placeholder="rohan@gmail.com" required>' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="login-pass">Password</label>' +
                '<input class="input" id="login-pass" type="password" placeholder="Minimum 6 characters" minlength="6" required>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:4px;">Sign In & Continue</button>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
     ACCOUNT & BOOKINGS VIEW
     -------------------------------------------------------------------------- */
  function renderAccountView() {
    var st = S.state;
    if (!st.user) {
      return renderLoginView();
    }

    var bookingsHtml = st.bookings.length === 0
      ? '<div class="empty-state" style="padding:40px 20px;"><h3>No payments or bookings yet</h3><p>When you pay a booking token or rental deposit in ₹ INR, your confirmed receipt will appear here.</p><button type="button" class="btn btn-primary" data-nav-mode="all">Browse Properties</button></div>'
      : st.bookings.map(function (b) {
          return (
            '<div class="booking-history-card">' +
              '<div>' +
                '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">' +
                  '<span class="badge badge-success">' + U.ICONS.check + ' ' + U.escapeHtml(b.status) + '</span>' +
                  '<span class="badge badge-muted tabular">Ref: ' + U.escapeHtml(b.id) + '</span>' +
                '</div>' +
                '<h3 style="font-size:17px;font-family:var(--font-sans);font-weight:700;">' + U.escapeHtml(b.propertyTitle) + '</h3>' +
                '<div style="font-size:13px;color:var(--ink-muted);margin-top:3px;">' + U.escapeHtml(b.city) + ' · Paid via ' + U.escapeHtml(b.method) + '</div>' +
              '</div>' +
              '<div style="text-align:right;">' +
                '<div style="font-family:var(--font-display);font-size:22px;font-weight:600;" class="tabular">' + D.formatINRFull(b.amountPaid) + '</div>' +
                '<button type="button" class="btn btn-ghost btn-sm" data-action="open-detail" data-id="' + b.propertyId + '">View Property</button>' +
              '</div>' +
            '</div>'
          );
        }).join('');

    var visitsHtml = st.visits.length === 0
      ? '<p style="color:var(--ink-muted);font-size:14px;">No site visits scheduled yet.</p>'
      : st.visits.map(function (v) {
          return (
            '<div class="booking-history-card">' +
              '<div>' +
                '<span class="badge badge-accent" style="margin-bottom:6px;">' + U.ICONS.calendar + ' ' + U.escapeHtml(v.date) + ' · ' + U.escapeHtml(v.slot) + '</span>' +
                '<h3 style="font-size:16px;font-family:var(--font-sans);font-weight:700;">' + U.escapeHtml(v.propertyTitle) + '</h3>' +
                '<div style="font-size:13px;color:var(--ink-muted);">Visitor: ' + U.escapeHtml(v.name) + ' (' + U.escapeHtml(v.phone) + ')</div>' +
              '</div>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="open-detail" data-id="' + v.propertyId + '">View Property</button>' +
            '</div>'
          );
        }).join('');

    return (
      '<section class="section-sm">' +
        '<div class="container view-enter">' +
          '<div class="section-head">' +
            '<div style="display:flex;align-items:center;gap:16px;">' +
              '<span class="user-avatar" style="width:54px;height:54px;font-size:18px;">' + U.escapeHtml(st.user.initials) + '</span>' +
              '<div>' +
                '<h1 class="section-title" style="font-size:30px;">' + U.escapeHtml(st.user.name) + '</h1>' +
                '<div style="color:var(--ink-muted);font-size:14px;">' + U.escapeHtml(st.user.email) + ' · Signed in via ' + (st.user.provider === 'gmail' ? 'Gmail' : 'Email') + '</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="btn btn-secondary" id="account-logout-btn">Sign Out</button>' +
          '</div>' +

          '<div style="display:flex;flex-direction:column;gap:28px;">' +
            '<div>' +
              '<h2 style="font-size:22px;margin-bottom:14px;">Bookings & INR Receipts (' + st.bookings.length + ')</h2>' +
              '<div style="display:flex;flex-direction:column;gap:12px;">' + bookingsHtml + '</div>' +
            '</div>' +
            '<div>' +
              '<h2 style="font-size:22px;margin-bottom:14px;">Scheduled Site Visits (' + st.visits.length + ')</h2>' +
              '<div style="display:flex;flex-direction:column;gap:12px;">' + visitsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
     COMPARE BAR
     -------------------------------------------------------------------------- */
  function renderCompareBar() {
    var count = S.state.compareIds.length;
    var root = document.getElementById('compare-root');
    if (!root) return;
    if (count === 0) {
      root.innerHTML = '';
      return;
    }
    root.innerHTML =
      '<div class="compare-bar">' +
        '<span class="compare-bar-text">' + count + ' ' + (count === 1 ? 'property' : 'properties') + ' selected</span>' +
        '<button type="button" class="btn btn-primary btn-sm" id="open-compare-btn">Compare Now</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="clear-compare-btn" style="color:inherit;">Clear</button>' +
      '</div>';
  }

  /* --------------------------------------------------------------------------
     RENDER & EVENT WIRING
     -------------------------------------------------------------------------- */
  function navigate(view, mode) {
    S.state.view = view;
    if (mode) {
      S.state.filters.mode = mode;
    }
    render();
    global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function refreshChrome() {
    var headerEl = document.getElementById('header-root');
    if (headerEl) headerEl.innerHTML = renderHeader();
    renderCompareBar();
    bindChromeEvents();
  }

  function render() {
    refreshChrome();

    var viewRoot = document.getElementById('app-view');
    if (viewRoot) {
      if (S.state.view === 'home') viewRoot.innerHTML = renderHomeView();
      else if (S.state.view === 'explore') viewRoot.innerHTML = renderExploreView();
      else if (S.state.view === 'saved') viewRoot.innerHTML = renderSavedView();
      else if (S.state.view === 'login') viewRoot.innerHTML = renderLoginView();
      else if (S.state.view === 'account') viewRoot.innerHTML = renderAccountView();
    }

    var footerEl = document.getElementById('footer-root');
    if (footerEl) footerEl.innerHTML = renderFooter();

    bindViewEvents();
    U.observeReveals();
  }

  function bindChromeEvents() {
    var themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var next = S.toggleTheme();
        refreshChrome();
        U.toast('Switched to ' + (next === 'dark' ? 'Dark' : 'Light') + ' Mode', 'info');
      });
    }

    var chipBtn = document.getElementById('user-chip-btn');
    var dropdown = document.getElementById('user-dropdown');
    if (chipBtn && dropdown) {
      chipBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        dropdown.classList.toggle('open');
      });
    }

    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        S.signOut();
        U.toast('Signed out successfully', 'info');
        navigate('home');
      });
    }

    var mobileBtn = document.getElementById('mobile-menu-btn');
    var mobileNav = document.getElementById('mobile-nav');
    var mobileBackdrop = document.getElementById('mobile-nav-backdrop');
    if (mobileBtn && mobileNav && mobileBackdrop) {
      mobileBtn.addEventListener('click', function () {
        mobileNav.classList.add('open');
        mobileBackdrop.classList.add('open');
      });
    }

    var openComp = document.getElementById('open-compare-btn');
    if (openComp) openComp.addEventListener('click', M.openCompareModal);

    var clearComp = document.getElementById('clear-compare-btn');
    if (clearComp) {
      clearComp.addEventListener('click', function () {
        S.state.compareIds = [];
        render();
      });
    }
  }

  function bindViewEvents() {
    // Hero Search
    var heroForm = document.getElementById('hero-search-form');
    if (heroForm) {
      var heroMode = 'buy';
      document.querySelectorAll('[data-hero-mode]').forEach(function (tab) {
        tab.addEventListener('click', function () {
          heroMode = tab.getAttribute('data-hero-mode');
          document.querySelectorAll('[data-hero-mode]').forEach(function (t) {
            t.classList.toggle('active', t === tab);
          });
        });
      });
      heroForm.addEventListener('submit', function (e) {
        e.preventDefault();
        S.resetFilters();
        S.state.filters.mode = heroMode;
        S.state.filters.query = document.getElementById('hero-query').value.trim();
        S.state.filters.type = document.getElementById('hero-type').value;
        S.state.filters.city = document.getElementById('hero-city').value;
        navigate('explore');
      });
    }

    // Explore Filters
    var fQuery = document.getElementById('f-query');
    if (fQuery) {
      fQuery.addEventListener('input', function () {
        S.state.filters.query = fQuery.value;
        renderExploreGridOnly();
      });
    }
    var fCity = document.getElementById('f-city');
    if (fCity) {
      fCity.addEventListener('change', function () {
        S.state.filters.city = fCity.value;
        render();
      });
    }
    var fSort = document.getElementById('f-sort');
    if (fSort) {
      fSort.addEventListener('change', function () {
        S.state.filters.sort = fSort.value;
        render();
      });
    }
    var fRent = document.getElementById('f-rent-range');
    if (fRent) {
      fRent.addEventListener('input', function () {
        S.state.filters.maxRentK = Number(fRent.value);
        render();
      });
    }
    var fBuy = document.getElementById('f-buy-range');
    if (fBuy) {
      fBuy.addEventListener('input', function () {
        S.state.filters.maxBudgetCr = Number(fBuy.value);
        render();
      });
    }

    document.querySelectorAll('[data-filter-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        S.state.filters.mode = btn.getAttribute('data-filter-mode');
        render();
      });
    });
    document.querySelectorAll('[data-filter-type]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        S.state.filters.type = btn.getAttribute('data-filter-type');
        render();
      });
    });
    document.querySelectorAll('[data-filter-bhk]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        S.state.filters.bhk = btn.getAttribute('data-filter-bhk');
        render();
      });
    });
    document.querySelectorAll('[data-view-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        S.state.exploreViewMode = btn.getAttribute('data-view-mode');
        S.save();
        render();
      });
    });

    var resetBtn = document.getElementById('reset-filters-btn') || document.getElementById('empty-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        S.resetFilters();
        render();
      });
    }

    var mFilterToggle = document.getElementById('mobile-filter-toggle');
    var fPanel = document.getElementById('filter-panel');
    if (mFilterToggle && fPanel) {
      mFilterToggle.addEventListener('click', function () {
        fPanel.classList.toggle('mobile-open');
      });
    }

    // Login Page Events
    var pageGmailBtn = document.getElementById('page-gmail-btn');
    if (pageGmailBtn) {
      pageGmailBtn.addEventListener('click', function () {
        M.openGmailChooser(function () {
          navigate('account');
        });
      });
    }

    var emailForm = document.getElementById('email-login-form');
    if (emailForm) {
      emailForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('login-name').value.trim();
        var email = document.getElementById('login-email').value.trim();
        if (!name || email.indexOf('@') === -1) {
          U.toast('Please enter your name and valid email.', 'error');
          return;
        }
        S.signIn({ name: name, email: email, provider: email.indexOf('gmail') !== -1 ? 'gmail' : 'email' });
        U.toast('Welcome, ' + name + '!', 'success');
        navigate('account');
      });
    }

    var accLogout = document.getElementById('account-logout-btn');
    if (accLogout) {
      accLogout.addEventListener('click', function () {
        S.signOut();
        U.toast('Signed out', 'info');
        navigate('home');
      });
    }

    var footerTheme = document.getElementById('footer-theme-btn');
    if (footerTheme) {
      footerTheme.addEventListener('click', function () {
        var next = S.toggleTheme();
        refreshChrome();
        U.toast('Switched to ' + (next === 'dark' ? 'Dark' : 'Light') + ' Mode', 'info');
      });
    }
  }

  function renderExploreGridOnly() {
    var items = S.getFilteredProperties();
    var container = document.querySelector('.explore-shell > div');
    if (!container) { render(); return; }
    var countEl = container.querySelector('.explore-count');
    if (countEl) countEl.innerHTML = 'Showing <strong>' + items.length + '</strong> ' + (items.length === 1 ? 'property' : 'properties');
    var listEl = container.querySelector('.property-grid, .property-list, .empty-state');
    if (listEl) {
      if (items.length === 0) {
        render();
      } else {
        listEl.outerHTML = '<div class="' + (S.state.exploreViewMode === 'list' ? 'property-list' : 'property-grid') + '">' +
          items.map(function (p, i) { return U.renderPropertyCard(p, i); }).join('') +
        '</div>';
        U.observeReveals();
      }
    }
  }

  // Global Delegated Clicks (Cards, Nav, Cities)
  document.addEventListener('click', function (e) {
    // Close user dropdown on outside click
    var dd = document.getElementById('user-dropdown');
    if (dd && dd.classList.contains('open') && !e.target.closest('.user-chip')) {
      dd.classList.remove('open');
    }

    var navTarget = e.target.closest('[data-nav]');
    if (navTarget) {
      e.preventDefault();
      closeMobileNav();
      navigate(navTarget.getAttribute('data-nav'));
      return;
    }

    var modeTarget = e.target.closest('[data-nav-mode]');
    if (modeTarget) {
      e.preventDefault();
      closeMobileNav();
      S.resetFilters();
      navigate('explore', modeTarget.getAttribute('data-nav-mode'));
      return;
    }

    var cityTarget = e.target.closest('[data-city-jump]');
    if (cityTarget) {
      S.resetFilters();
      S.state.filters.city = cityTarget.getAttribute('data-city-jump');
      navigate('explore', 'all');
      return;
    }

    var actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      var act = actionEl.getAttribute('data-action');
      var id = actionEl.getAttribute('data-id');
      if (act === 'open-detail') {
        M.openPropertyDetail(id);
      } else if (act === 'open-payment') {
        M.openPaymentModal(id);
      } else if (act === 'toggle-save') {
        var added = S.toggleSaved(id);
        actionEl.classList.toggle('saved', added);
        U.toast(added ? 'Saved to your shortlist' : 'Removed from shortlist', added ? 'success' : 'info');
        if (S.state.view === 'saved') render();
        else refreshChrome();
      } else if (act === 'toggle-compare') {
        var res = S.toggleCompare(id);
        if (!res.ok) U.toast(res.reason, 'error');
        else render();
      }
    }
  });

  function closeMobileNav() {
    var nav = document.getElementById('mobile-nav');
    var bd = document.getElementById('mobile-nav-backdrop');
    if (nav) nav.classList.remove('open');
    if (bd) bd.classList.remove('open');
  }

  // Mobile drawer close handlers + Header scroll shadow + Escape key
  document.addEventListener('DOMContentLoaded', function () {
    var bd = document.getElementById('mobile-nav-backdrop');
    var closeBtn = document.getElementById('mobile-nav-close');
    if (bd) bd.addEventListener('click', closeMobileNav);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileNav);

    global.addEventListener('scroll', function () {
      var h = document.getElementById('main-header');
      if (h) h.classList.toggle('scrolled', global.scrollY > 12);
    }, { passive: true });

    global.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var lb = document.getElementById('lightbox-root');
        if (lb) lb.remove();
        else M.closeModal();
        closeMobileNav();
      }
    });

    render();
  });

  global.AAVAAS_APP = {
    navigate: navigate,
    render: render,
    refreshChrome: refreshChrome
  };
})(window);
