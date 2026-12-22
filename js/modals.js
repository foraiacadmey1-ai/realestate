/* ============================================================================
   Aavaas Realty — Interactive Modals
   1) Property Detail + EMI Calculator + Visit Scheduler
   2) Gmail OAuth Account Chooser Modal
   3) Payment & Booking Checkout Modal (UPI, Card, NetBanking, Home Loan)
   4) Compare Properties Modal
   ============================================================================ */

(function (global) {
  'use strict';

  function getModalRoot() {
    return document.getElementById('modal-root');
  }

  function closeModal() {
    var root = getModalRoot();
    if (root) root.innerHTML = '';
    document.body.classList.remove('modal-open');
  }

  function openModal(html, wideClass) {
    var root = getModalRoot();
    if (!root) return;
    document.body.classList.add('modal-open');
    root.innerHTML =
      '<div class="modal-overlay" id="modal-overlay">' +
        '<div class="modal-panel ' + (wideClass || '') + '" role="dialog" aria-modal="true">' +
          html +
        '</div>' +
      '</div>';

    var overlay = document.getElementById('modal-overlay');
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('[data-close-modal]')) {
        closeModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     1. Property Detail Modal (Gallery, Specs, Amenities, EMI Calc, Book Visit)
     -------------------------------------------------------------------------- */
  function openPropertyDetail(propId) {
    var D = global.AAVAAS_DATA;
    var U = global.AAVAAS_UI;
    var S = global.AAVAAS_STORE;
    var prop = D.PROPERTIES.filter(function (p) { return p.id === propId; })[0];
    if (!prop) return;

    var isRent = prop.mode === 'rent';
    var isSaved = S.state.savedIds.indexOf(prop.id) !== -1;
    var psf = Math.round(prop.price / prop.areaSqFt);
    var stampDuty = Math.round(prop.price * 0.06);
    var token = prop.tokenAmount || 50000;
    var rentTotalMoveIn = isRent ? (prop.price + (prop.deposit || 0)) : 0;

    var thumbsHtml = prop.images.slice(1, 5).map(function (img, idx) {
      return (
        '<div class="detail-thumb" data-gal-idx="' + (idx + 1) + '">' +
          '<img src="' + img + '" alt="Gallery view ' + (idx + 2) + '" onerror="this.onerror=null;this.src=\'' + prop.fallback + '\'">' +
        '</div>'
      );
    }).join('');

    var amenitiesHtml = prop.amenities.map(function (am) {
      return '<div class="amenity-item">' + U.ICONS.check + '<span>' + U.escapeHtml(am) + '</span></div>';
    }).join('');

    var defaultLoan = Math.round(prop.price * 0.8);
    var emiInit = D.calcMonthlyEMI(defaultLoan, 8.6, 20);

    var emiSection = !isRent ? (
      '<div class="detail-card">' +
        '<h3>Home Loan EMI Estimator (₹)</h3>' +
        '<div class="emi-grid">' +
          '<div style="display:flex;flex-direction:column;gap:14px;">' +
            '<div class="field">' +
              '<div class="field-label"><span>Loan Amount (80% LTV)</span><strong id="emi-loan-lbl">' + D.formatINRCompact(defaultLoan, false) + '</strong></div>' +
              '<input type="range" class="range" id="emi-loan" min="' + Math.round(prop.price * 0.2) + '" max="' + Math.round(prop.price * 0.9) + '" step="100000" value="' + defaultLoan + '">' +
            '</div>' +
            '<div class="field">' +
              '<div class="field-label"><span>Interest Rate (% p.a.)</span><strong id="emi-rate-lbl">8.6%</strong></div>' +
              '<input type="range" class="range" id="emi-rate" min="7.5" max="11.5" step="0.1" value="8.6">' +
            '</div>' +
            '<div class="field">' +
              '<div class="field-label"><span>Tenure (Years)</span><strong id="emi-years-lbl">20 Yrs</strong></div>' +
              '<input type="range" class="range" id="emi-years" min="5" max="30" step="1" value="20">' +
            '</div>' +
          '</div>' +
          '<div class="emi-result-card">' +
            '<div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-muted);">Estimated Monthly EMI</div>' +
            '<div class="emi-monthly tabular" id="emi-monthly-val">' + D.formatINRFull(emiInit.emi) + '</div>' +
            '<div class="emi-bar"><div class="emi-bar-principal" id="emi-bar-p" style="width:55%"></div></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-secondary);">' +
              '<span>Principal: <strong id="emi-p-val">' + D.formatINRCompact(defaultLoan, false) + '</strong></span>' +
              '<span>Interest: <strong id="emi-i-val">' + D.formatINRCompact(emiInit.totalInterest, false) + '</strong></span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    ) : '';

    var html =
      '<div class="modal-head">' +
        '<div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
            '<span class="badge ' + (isRent ? 'badge-rent' : 'badge-buy') + '">' + (isRent ? 'For Rent' : 'For Sale') + '</span>' +
            '<span class="badge badge-accent">' + U.ICONS.shield + ' RERA: ' + U.escapeHtml(prop.reraId) + '</span>' +
          '</div>' +
          '<h2 class="modal-title">' + U.escapeHtml(prop.title) + '</h2>' +
          '<div class="modal-subtitle">' + U.escapeHtml(prop.locality + ', ' + prop.city) + '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<button class="icon-btn" id="detail-save-btn" aria-label="Save property" style="' + (isSaved ? 'color:#C93A48;border-color:#C93A48;' : '') + '">' + U.ICONS.heart + '</button>' +
          '<button class="icon-btn" data-close-modal aria-label="Close">' + U.ICONS.close + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="modal-body">' +
        '<div class="detail-hero-grid">' +
          '<div class="detail-main-img" data-gal-idx="0">' +
            '<img src="' + prop.images[0] + '" alt="' + U.escapeHtml(prop.title) + '" onerror="this.onerror=null;this.src=\'' + prop.fallback + '\'">' +
          '</div>' +
          '<div class="detail-thumbs">' + thumbsHtml + '</div>' +
        '</div>' +
        '<div class="detail-layout">' +
          '<div>' +
            '<div class="detail-card">' +
              '<h3>About this Property</h3>' +
              '<p style="color:var(--ink-secondary);line-height:1.65;">' + U.escapeHtml(prop.description) + '</p>' +
            '</div>' +
            '<div class="detail-card">' +
              '<h3>Key Specifications</h3>' +
              '<div class="spec-grid">' +
                '<div class="spec-box"><div class="spec-box-label">Super Built-up</div><div class="spec-box-val">' + D.formatINRNumber(prop.areaSqFt) + ' sq.ft</div></div>' +
                '<div class="spec-box"><div class="spec-box-label">Configuration</div><div class="spec-box-val">' + (prop.bhk > 0 ? prop.bhk + ' BHK' : prop.type) + '</div></div>' +
                '<div class="spec-box"><div class="spec-box-label">Furnishing</div><div class="spec-box-val">' + U.escapeHtml(prop.furnishing) + '</div></div>' +
                '<div class="spec-box"><div class="spec-box-label">Floor / Level</div><div class="spec-box-val">' + U.escapeHtml(prop.floor) + '</div></div>' +
                '<div class="spec-box"><div class="spec-box-label">Facing</div><div class="spec-box-val">' + U.escapeHtml(prop.facing) + '</div></div>' +
                '<div class="spec-box"><div class="spec-box-label">Parking</div><div class="spec-box-val">' + U.escapeHtml(prop.parking) + '</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="detail-card">' +
              '<h3>Amenities & Highlights</h3>' +
              '<div class="amenity-grid">' + amenitiesHtml + '</div>' +
            '</div>' +
            emiSection +
          '</div>' +
          '<aside class="detail-sidebar">' +
            '<div class="booking-box">' +
              '<div class="booking-price tabular">' + D.formatINRCompact(prop.price, isRent) + '</div>' +
              '<div class="booking-sub">' + (isRent ? 'Monthly Rent · Zero Brokerage' : '₹ ' + D.formatINRNumber(psf) + ' / sq.ft · ' + U.escapeHtml(prop.possession)) + '</div>' +
              '<div class="booking-breakdown">' +
                (isRent
                  ? '<div class="booking-row"><span>1st Month Rent</span><strong class="tabular">' + D.formatINRFull(prop.price) + '</strong></div>' +
                    '<div class="booking-row"><span>Refundable Deposit</span><strong class="tabular">' + D.formatINRFull(prop.deposit) + '</strong></div>' +
                    '<div class="booking-row"><span>Monthly Maintenance</span><strong class="tabular">' + D.formatINRFull(prop.maintenance) + '</strong></div>' +
                    '<div class="booking-row total"><span>Move-in Payable</span><strong class="tabular">' + D.formatINRFull(rentTotalMoveIn) + '</strong></div>'
                  : '<div class="booking-row"><span>Property Valuation</span><strong class="tabular">' + D.formatINRCompact(prop.price, false) + '</strong></div>' +
                    '<div class="booking-row"><span>Est. Stamp Duty (6%)</span><strong class="tabular">' + D.formatINRCompact(stampDuty, false) + '</strong></div>' +
                    '<div class="booking-row total"><span>Refundable Booking Token</span><strong class="tabular">' + D.formatINRFull(token) + '</strong></div>') +
              '</div>' +
              '<button class="btn btn-primary btn-lg btn-block" id="detail-pay-btn">' +
                U.ICONS.wallet + ' ' + (isRent ? 'Reserve & Pay Deposit' : 'Pay Booking Token (' + D.formatINRFull(token) + ')') +
              '</button>' +
              '<p style="font-size:12px;color:var(--ink-muted);text-align:center;margin-top:10px;">100% refundable within 7 days · Instant receipt</p>' +
            '</div>' +
            '<div class="detail-card" style="margin-bottom:0;">' +
              '<h3>Schedule a Private Tour</h3>' +
              '<form id="visit-form" style="display:flex;flex-direction:column;gap:10px;">' +
                '<input class="input" type="text" id="visit-name" placeholder="Your Full Name" value="' + (S.state.user ? U.escapeHtml(S.state.user.name) : '') + '" required>' +
                '<input class="input" type="tel" id="visit-phone" placeholder="Mobile (+91 98XXXXXXXX)" required>' +
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
                  '<input class="input" type="date" id="visit-date" required>' +
                  '<select class="select" id="visit-slot"><option>10:30 AM</option><option>02:00 PM</option><option>05:00 PM</option></select>' +
                '</div>' +
                '<button type="submit" class="btn btn-secondary btn-block">' + U.ICONS.calendar + ' Confirm Site Visit</button>' +
              '</form>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>';

    openModal(html, 'wide');

    // Set min date for visit
    var dateInput = document.getElementById('visit-date');
    if (dateInput) {
      var tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      dateInput.min = tomorrow;
      dateInput.value = tomorrow;
    }

    // Gallery Lightbox clicks
    document.querySelectorAll('[data-gal-idx]').forEach(function (el) {
      el.addEventListener('click', function () {
        U.openLightbox(prop.images, Number(el.getAttribute('data-gal-idx')), prop.fallback);
      });
    });

    // Save toggle inside modal
    var saveBtn = document.getElementById('detail-save-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var added = S.toggleSaved(prop.id);
        saveBtn.style.color = added ? '#C93A48' : '';
        saveBtn.style.borderColor = added ? '#C93A48' : '';
        U.toast(added ? 'Saved to your shortlist' : 'Removed from shortlist', added ? 'success' : 'info');
        if (global.AAVAAS_APP) global.AAVAAS_APP.refreshChrome();
      });
    }

    // Payment CTA
    var payBtn = document.getElementById('detail-pay-btn');
    if (payBtn) {
      payBtn.addEventListener('click', function () {
        openPaymentModal(prop.id);
      });
    }

    // EMI Sliders
    if (!isRent) {
      var loanEl = document.getElementById('emi-loan');
      var rateEl = document.getElementById('emi-rate');
      var yearsEl = document.getElementById('emi-years');
      var updateEmi = function () {
        var p = Number(loanEl.value);
        var r = Number(rateEl.value);
        var y = Number(yearsEl.value);
        var res = D.calcMonthlyEMI(p, r, y);
        document.getElementById('emi-loan-lbl').textContent = D.formatINRCompact(p, false);
        document.getElementById('emi-rate-lbl').textContent = r.toFixed(1) + '%';
        document.getElementById('emi-years-lbl').textContent = y + ' Yrs';
        document.getElementById('emi-monthly-val').textContent = D.formatINRFull(res.emi);
        document.getElementById('emi-p-val').textContent = D.formatINRCompact(p, false);
        document.getElementById('emi-i-val').textContent = D.formatINRCompact(res.totalInterest, false);
        var pct = Math.round((p / res.totalPayable) * 100);
        document.getElementById('emi-bar-p').style.width = pct + '%';
      };
      [loanEl, rateEl, yearsEl].forEach(function (inp) {
        if (inp) inp.addEventListener('input', updateEmi);
      });
    }

    // Visit Form
    var visitForm = document.getElementById('visit-form');
    if (visitForm) {
      visitForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('visit-name').value.trim();
        var phone = document.getElementById('visit-phone').value.trim();
        var date = document.getElementById('visit-date').value;
        var slot = document.getElementById('visit-slot').value;
        if (!name || phone.length < 8) {
          U.toast('Please enter a valid name and 10-digit mobile number.', 'error');
          return;
        }
        S.addVisit({
          id: 'VST-' + Math.floor(100000 + Math.random() * 900000),
          propertyId: prop.id,
          propertyTitle: prop.title,
          date: date,
          slot: slot,
          name: name,
          phone: phone,
          createdAt: new Date().toISOString()
        });
        U.toast('Site visit confirmed for ' + date + ' at ' + slot + '!', 'success');
        visitForm.reset();
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. Gmail OAuth Account Chooser Modal
     -------------------------------------------------------------------------- */
  function openGmailChooser(onSuccess) {
    var D = global.AAVAAS_DATA;
    var U = global.AAVAAS_UI;
    var S = global.AAVAAS_STORE;

    var accountsHtml = D.GMAIL_DEMO_ACCOUNTS.map(function (acc) {
      return (
        '<button type="button" class="gmail-account-row" data-gmail-pick="' + U.escapeHtml(acc.email) + '" data-gmail-name="' + U.escapeHtml(acc.name) + '">' +
          '<span class="user-avatar" style="width:38px;height:38px;font-size:13px;">' + U.escapeHtml(acc.initials) + '</span>' +
          '<div>' +
            '<div style="font-weight:600;color:var(--ink);">' + U.escapeHtml(acc.name) + '</div>' +
            '<div style="font-size:12.5px;color:var(--ink-muted);">' + U.escapeHtml(acc.email) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var html =
      '<div class="modal-head">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          U.ICONS.google +
          '<div>' +
            '<h2 class="modal-title" style="font-size:19px;">Sign in with Google</h2>' +
            '<div class="modal-subtitle">Choose a Gmail account to continue to Aavaas Realty</div>' +
          '</div>' +
        '</div>' +
        '<button class="icon-btn" data-close-modal aria-label="Close">' + U.ICONS.close + '</button>' +
      '</div>' +
      '<div class="modal-body" style="display:flex;flex-direction:column;gap:10px;">' +
        accountsHtml +
        '<div class="auth-divider">or use your own Gmail</div>' +
        '<form id="custom-gmail-form" style="display:flex;flex-direction:column;gap:10px;">' +
          '<input class="input" type="text" id="cg-name" placeholder="Full Name (e.g. Rohan Sharma)" required>' +
          '<input class="input" type="email" id="cg-email" placeholder="yourname@gmail.com" required>' +
          '<button type="submit" class="btn btn-primary btn-block">Continue with Gmail</button>' +
        '</form>' +
        '<p style="font-size:11.5px;color:var(--ink-muted);margin-top:4px;text-align:center;">Client-side Gmail OAuth simulation for instant local preview.</p>' +
      '</div>';

    openModal(html, 'narrow');

    document.querySelectorAll('[data-gmail-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var user = S.signIn({
          name: btn.getAttribute('data-gmail-name'),
          email: btn.getAttribute('data-gmail-pick'),
          provider: 'gmail'
        });
        closeModal();
        U.toast('Signed in with Gmail as ' + user.email, 'success');
        if (onSuccess) onSuccess(user);
      });
    });

    var form = document.getElementById('custom-gmail-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('cg-name').value.trim();
        var email = document.getElementById('cg-email').value.trim().toLowerCase();
        if (!/^[a-z0-9._%+-]+@gmail\.com$/.test(email)) {
          U.toast('Please enter a valid @gmail.com address.', 'error');
          return;
        }
        var user = S.signIn({ name: name, email: email, provider: 'gmail' });
        closeModal();
        U.toast('Signed in with Gmail as ' + user.email, 'success');
        if (onSuccess) onSuccess(user);
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. Payment & Booking Checkout Modal (INR)
     -------------------------------------------------------------------------- */
  function openPaymentModal(propId) {
    var D = global.AAVAAS_DATA;
    var U = global.AAVAAS_UI;
    var S = global.AAVAAS_STORE;
    var prop = D.PROPERTIES.filter(function (p) { return p.id === propId; })[0];
    if (!prop) return;

    var isRent = prop.mode === 'rent';
    var payableAmount = isRent ? (prop.price + (prop.deposit || 0)) : (prop.tokenAmount || 50000);
    var activeMethod = 'upi';
    var activeUpiApp = 'Google Pay';
    var activeBank = 'HDFC Bank';

    function renderCheckout() {
      var userEmail = S.state.user ? S.state.user.email : '';
      var methodBody = '';

      if (activeMethod === 'upi') {
        methodBody =
          '<div class="upi-apps">' +
            ['Google Pay', 'PhonePe', 'Paytm'].map(function (app) {
              return '<button type="button" class="upi-app-btn ' + (activeUpiApp === app ? 'active' : '') + '" data-upi-app="' + app + '">' + app + '</button>';
            }).join('') +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label">UPI ID / VPA</label>' +
            '<input class="input" type="text" id="pay-upi-id" placeholder="yourname@okhdfcbank" value="' + (userEmail ? userEmail.split('@')[0] + '@okicici' : '') + '">' +
          '</div>' +
          '<div class="qr-box">' +
            '<svg class="qr-svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><rect x="8" y="8" width="26" height="26" fill="#111"/><rect x="13" y="13" width="16" height="16" fill="#fff"/><rect x="17" y="17" width="8" height="8" fill="#111"/><rect x="66" y="8" width="26" height="26" fill="#111"/><rect x="71" y="13" width="16" height="16" fill="#fff"/><rect x="75" y="17" width="8" height="8" fill="#111"/><rect x="8" y="66" width="26" height="26" fill="#111"/><rect x="13" y="71" width="16" height="16" fill="#fff"/><rect x="17" y="75" width="8" height="8" fill="#111"/><rect x="42" y="14" width="8" height="8" fill="#111"/><rect x="42" y="34" width="14" height="14" fill="#111"/><rect x="44" y="56" width="18" height="10" fill="#111"/><rect x="68" y="46" width="16" height="16" fill="#111"/><rect x="44" y="74" width="14" height="14" fill="#111"/><rect x="72" y="72" width="16" height="16" fill="#111"/></svg>' +
            '<div>' +
              '<div style="font-weight:700;font-size:14px;">Instant UPI QR</div>' +
              '<div style="font-size:12.5px;color:var(--ink-muted);margin-top:3px;">Scan with ' + activeUpiApp + ' or enter your UPI ID above to pay <strong>' + D.formatINRFull(payableAmount) + '</strong>.</div>' +
            '</div>' +
          '</div>';
      } else if (activeMethod === 'card') {
        methodBody =
          '<div style="display:flex;flex-direction:column;gap:12px;">' +
            '<div class="field">' +
              '<label class="field-label">Card Number</label>' +
              '<input class="input tabular" type="text" id="pay-card-num" maxlength="19" placeholder="4532 8901 2345 6789">' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">' +
              '<div class="field"><label class="field-label">Expiry (MM/YY)</label><input class="input tabular" type="text" id="pay-card-exp" maxlength="5" placeholder="08/29"></div>' +
              '<div class="field"><label class="field-label">CVV</label><input class="input tabular" type="password" id="pay-card-cvv" maxlength="4" placeholder="•••"></div>' +
            '</div>' +
            '<div class="field"><label class="field-label">Name on Card</label><input class="input" type="text" id="pay-card-name" placeholder="Cardholder Name" value="' + (S.state.user ? U.escapeHtml(S.state.user.name) : '') + '"></div>' +
          '</div>';
      } else if (activeMethod === 'netbanking') {
        methodBody =
          '<div class="bank-grid">' +
            ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'IDFC First'].map(function (b) {
              return '<button type="button" class="bank-btn ' + (activeBank === b ? 'active' : '') + '" data-bank="' + b + '"><span>' + b + '</span>' + (activeBank === b ? U.ICONS.check : '') + '</button>';
            }).join('') +
          '</div>' +
          '<p style="font-size:12.5px;color:var(--ink-muted);">You will complete authorization securely via <strong>' + activeBank + '</strong> NetBanking.</p>';
      } else {
        var loanEmi = D.calcMonthlyEMI(Math.round(prop.price * 0.8), 8.6, 20);
        methodBody =
          '<div class="detail-card" style="margin-bottom:0;background:var(--surface-2);">' +
            '<h3 style="margin-bottom:8px;">Home Loan Pre-Approval + Token Lock</h3>' +
            '<p style="font-size:13.5px;color:var(--ink-secondary);margin-bottom:12px;">Lock this property today with a refundable <strong>' + D.formatINRFull(payableAmount) + '</strong> token and get instant 8.6% p.a. loan pre-approval from partner banks.</p>' +
            '<div class="booking-row"><span>Eligible Loan (80%)</span><strong>' + D.formatINRCompact(prop.price * 0.8, false) + '</strong></div>' +
            '<div class="booking-row"><span>Est. Monthly EMI</span><strong>' + D.formatINRFull(loanEmi.emi) + '/mo</strong></div>' +
          '</div>';
      }

      var html =
        '<div class="modal-head">' +
          '<div>' +
            '<h2 class="modal-title">' + (isRent ? 'Reserve Rental & Pay Deposit' : 'Property Booking Payment') + '</h2>' +
            '<div class="modal-subtitle">' + U.escapeHtml(prop.title) + '</div>' +
          '</div>' +
          '<button class="icon-btn" data-close-modal aria-label="Close">' + U.ICONS.close + '</button>' +
        '</div>' +
        '<div class="modal-body">' +
          '<div class="pay-summary-strip">' +
            '<div>' +
              '<div style="font-size:12px;font-weight:600;color:var(--ink-muted);text-transform:uppercase;">' + (isRent ? '1st Month Rent + Security Deposit' : 'Refundable Booking Token') + '</div>' +
              '<div style="font-size:24px;font-weight:700;font-family:var(--font-display);" class="tabular">' + D.formatINRFull(payableAmount) + '</div>' +
            '</div>' +
            '<span class="badge badge-accent">' + U.ICONS.shield + ' 256-bit Secured</span>' +
          '</div>' +
          (!S.state.user
            ? '<div style="margin-bottom:16px;padding:12px 14px;border-radius:var(--radius-md);background:var(--gold-soft);border:1px solid var(--gold-border);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
                '<span style="font-size:13px;color:var(--ink);">Sign in with Gmail to save your receipt to your account.</span>' +
                '<button type="button" class="btn btn-sm btn-secondary" id="pay-gmail-btn">' + U.ICONS.google + ' Sign in with Gmail</button>' +
              '</div>'
            : '') +
          '<div class="pay-methods">' +
            '<button type="button" class="pay-method-tab ' + (activeMethod === 'upi' ? 'active' : '') + '" data-pay-method="upi">UPI / QR</button>' +
            '<button type="button" class="pay-method-tab ' + (activeMethod === 'card' ? 'active' : '') + '" data-pay-method="card">Card</button>' +
            '<button type="button" class="pay-method-tab ' + (activeMethod === 'netbanking' ? 'active' : '') + '" data-pay-method="netbanking">NetBanking</button>' +
            '<button type="button" class="pay-method-tab ' + (activeMethod === 'emi' ? 'active' : '') + '" data-pay-method="emi">Loan + Token</button>' +
          '</div>' +
          '<div id="pay-method-body">' + methodBody + '</div>' +
          '<p style="font-size:11.5px;color:var(--ink-muted);margin-top:16px;text-align:center;">Demo Payment Gateway — No real money is debited.</p>' +
        '</div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-ghost" data-close-modal>Cancel</button>' +
          '<button type="button" class="btn btn-primary btn-lg" id="confirm-pay-btn">Pay ' + D.formatINRFull(payableAmount) + '</button>' +
        '</div>';

      openModal(html);

      document.querySelectorAll('[data-pay-method]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeMethod = btn.getAttribute('data-pay-method');
          renderCheckout();
        });
      });

      document.querySelectorAll('[data-upi-app]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeUpiApp = btn.getAttribute('data-upi-app');
          renderCheckout();
        });
      });

      document.querySelectorAll('[data-bank]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeBank = btn.getAttribute('data-bank');
          renderCheckout();
        });
      });

      var gmailBtn = document.getElementById('pay-gmail-btn');
      if (gmailBtn) {
        gmailBtn.addEventListener('click', function () {
          openGmailChooser(function () {
            if (global.AAVAAS_APP) global.AAVAAS_APP.refreshChrome();
            openPaymentModal(propId);
          });
        });
      }

      var confirmBtn = document.getElementById('confirm-pay-btn');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', function () {
          if (activeMethod === 'upi') {
            var upi = (document.getElementById('pay-upi-id').value || '').trim();
            if (upi.indexOf('@') === -1) {
              U.toast('Please enter a valid UPI ID (e.g. name@okicici).', 'error');
              return;
            }
          } else if (activeMethod === 'card') {
            var num = (document.getElementById('pay-card-num').value || '').replace(/\s+/g, '');
            var exp = (document.getElementById('pay-card-exp').value || '').trim();
            var cvv = (document.getElementById('pay-card-cvv').value || '').trim();
            if (num.length < 12 || exp.length < 4 || cvv.length < 3) {
              U.toast('Please enter valid card details.', 'error');
              return;
            }
          }

          confirmBtn.disabled = true;
          confirmBtn.innerHTML = '<span class="spinner"></span> Processing INR Payment...';

          setTimeout(function () {
            var ref = 'AAV' + Math.floor(10000000 + Math.random() * 90000000);
            var methodLabel = activeMethod === 'upi'
              ? 'UPI (' + activeUpiApp + ')'
              : (activeMethod === 'card' ? 'Credit / Debit Card' : (activeMethod === 'netbanking' ? activeBank : 'Home Loan + Token'));

            var booking = {
              id: ref,
              propertyId: prop.id,
              propertyTitle: prop.title,
              city: prop.locality + ', ' + prop.city,
              mode: prop.mode,
              amountPaid: payableAmount,
              method: methodLabel,
              dateISO: new Date().toISOString(),
              status: 'Confirmed'
            };
            S.addBooking(booking);
            renderPaymentSuccess(booking);
          }, 1100);
        });
      }
    }

    function renderPaymentSuccess(booking) {
      var successHtml =
        '<div class="modal-head">' +
          '<h2 class="modal-title">Booking Confirmed</h2>' +
          '<button class="icon-btn" data-close-modal aria-label="Close">' + U.ICONS.close + '</button>' +
        '</div>' +
        '<div class="modal-body" style="text-align:center;padding:34px 28px;">' +
          '<svg class="success-ring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-18"/></svg>' +
          '<h3 style="font-size:24px;margin-bottom:6px;">Payment Successful</h3>' +
          '<p style="color:var(--ink-muted);margin-bottom:22px;">Your ' + (booking.mode === 'rent' ? 'rental deposit & reservation' : 'property booking token') + ' has been recorded.</p>' +
          '<div class="booking-breakdown" style="text-align:left;max-width:440px;margin:0 auto 20px;">' +
            '<div class="booking-row"><span>Reference ID</span><strong class="tabular">' + booking.id + '</strong></div>' +
            '<div class="booking-row"><span>Property</span><strong>' + U.escapeHtml(booking.propertyTitle) + '</strong></div>' +
            '<div class="booking-row"><span>Payment Method</span><strong>' + U.escapeHtml(booking.method) + '</strong></div>' +
            '<div class="booking-row total"><span>Amount Paid</span><strong class="tabular">' + D.formatINRFull(booking.amountPaid) + '</strong></div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-secondary" id="receipt-print-btn">Print Receipt</button>' +
            '<button type="button" class="btn btn-primary" id="view-bookings-btn">View My Bookings</button>' +
          '</div>' +
        '</div>';

      openModal(successHtml);

      var printBtn = document.getElementById('receipt-print-btn');
      if (printBtn) {
        printBtn.addEventListener('click', function () {
          global.print();
        });
      }

      var viewBtn = document.getElementById('view-bookings-btn');
      if (viewBtn) {
        viewBtn.addEventListener('click', function () {
          closeModal();
          if (global.AAVAAS_APP) {
            global.AAVAAS_APP.navigate('account');
          }
        });
      }
    }

    renderCheckout();
  }

  /* --------------------------------------------------------------------------
     4. Compare Properties Modal
     -------------------------------------------------------------------------- */
  function openCompareModal() {
    var D = global.AAVAAS_DATA;
    var U = global.AAVAAS_UI;
    var S = global.AAVAAS_STORE.state;
    var props = S.compareIds.map(function (id) {
      return D.PROPERTIES.filter(function (p) { return p.id === id; })[0];
    }).filter(Boolean);

    if (props.length < 2) {
      U.toast('Select at least 2 properties to compare.', 'info');
      return;
    }

    var cols = props.map(function (p) {
      return (
        '<td>' +
          '<img class="compare-thumb" src="' + p.images[0] + '" alt="' + U.escapeHtml(p.title) + '" onerror="this.onerror=null;this.src=\'' + p.fallback + '\'">' +
          '<div style="font-weight:700;font-size:14px;">' + U.escapeHtml(p.title) + '</div>' +
        '</td>'
      );
    }).join('');

    function row(label, fn) {
      return '<tr><th>' + label + '</th>' + props.map(function (p) { return '<td>' + fn(p) + '</td>'; }).join('') + '</tr>';
    }

    var html =
      '<div class="modal-head">' +
        '<div><h2 class="modal-title">Compare Properties</h2><div class="modal-subtitle">Side-by-side specification & price comparison in INR</div></div>' +
        '<button class="icon-btn" data-close-modal aria-label="Close">' + U.ICONS.close + '</button>' +
      '</div>' +
      '<div class="modal-body" style="overflow-x:auto;">' +
        '<table class="compare-table">' +
          '<tr><th>Property</th>' + cols + '</tr>' +
          row('Price (₹)', function (p) { return '<strong class="tabular">' + D.formatINRCompact(p.price, p.mode === 'rent') + '</strong>'; }) +
          row('Location', function (p) { return U.escapeHtml(p.locality + ', ' + p.city); }) +
          row('Type', function (p) { return U.escapeHtml(p.type); }) +
          row('Area', function (p) { return D.formatINRNumber(p.areaSqFt) + ' sq.ft'; }) +
          row('Configuration', function (p) { return p.bhk > 0 ? p.bhk + ' BHK · ' + p.baths + ' Bath' : 'Commercial / Plot'; }) +
          row('Furnishing', function (p) { return U.escapeHtml(p.furnishing); }) +
          row('Possession', function (p) { return U.escapeHtml(p.possession); }) +
        '</table>' +
      '</div>' +
      '<div class="modal-foot"><button class="btn btn-primary" data-close-modal>Done</button></div>';

    openModal(html, 'wide');
  }

  global.AAVAAS_MODALS = {
    openPropertyDetail: openPropertyDetail,
    openGmailChooser: openGmailChooser,
    openPaymentModal: openPaymentModal,
    openCompareModal: openCompareModal,
    closeModal: closeModal
  };
})(window);
