/* ============================================================================
   Aavaas Realty — Client State, Filtering & LocalStorage Persistence
   ============================================================================ */

(function (global) {
  'use strict';

  var STORAGE_KEY = 'aavaas_realty_state_v1';

  var defaultState = {
    theme: 'light',
    view: 'home', // 'home' | 'explore' | 'saved' | 'login' | 'account'
    user: null,   // { name, email, provider: 'gmail' | 'email', initials }
    savedIds: ['prop-mumbai-worli-3bhk', 'prop-bengaluru-indiranagar-rent'],
    compareIds: [],
    bookings: [], // { id, propertyId, propertyTitle, city, mode, amountPaid, method, reference, dateISO, status }
    visits: [],   // { id, propertyId, propertyTitle, date, slot, name, phone, createdAt }
    exploreViewMode: 'grid', // 'grid' | 'list'
    filters: {
      mode: 'all',        // 'all' | 'buy' | 'rent'
      query: '',
      city: 'all',
      type: 'all',        // 'all' | 'Flat' | 'Villa' | 'Penthouse' | 'Duplex' | 'Studio' | 'Plot' | 'Commercial'
      bhk: 'all',         // 'all' | '1' | '2' | '3' | '4+'
      furnishing: 'all',
      maxBudgetCr: 10,    // used for buy/all
      maxRentK: 400,      // used for rent
      sort: 'featured'    // 'featured' | 'price-asc' | 'price-desc' | 'area-desc'
    }
  };

  function loadPersisted() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      return JSON.parse(raw) || {};
    } catch (e) {
      return {};
    }
  }

  function mergeDeep(base, extra) {
    var out = {};
    Object.keys(base).forEach(function (k) {
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
        out[k] = mergeDeep(base[k], (extra && extra[k]) || {});
      } else {
        out[k] = (extra && extra[k] !== undefined) ? extra[k] : base[k];
      }
    });
    return out;
  }

  var persisted = loadPersisted();
  if (!persisted.theme && global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) {
    persisted.theme = 'dark';
  }

  var state = mergeDeep(defaultState, persisted);

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        user: state.user,
        savedIds: state.savedIds,
        bookings: state.bookings,
        visits: state.visits,
        exploreViewMode: state.exploreViewMode
      }));
    } catch (e) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function applyTheme(theme, animate) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    var root = document.documentElement;
    if (animate) {
      root.classList.add('theme-transitioning');
      setTimeout(function () {
        root.classList.remove('theme-transitioning');
      }, 360);
    }
    root.setAttribute('data-theme', state.theme);
    save();
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
    return state.theme;
  }

  function getFilteredProperties() {
    var list = global.AAVAAS_DATA.PROPERTIES.slice();
    var f = state.filters;

    if (f.mode !== 'all') {
      list = list.filter(function (p) { return p.mode === f.mode; });
    }
    if (f.city !== 'all') {
      list = list.filter(function (p) { return p.city === f.city; });
    }
    if (f.type !== 'all') {
      list = list.filter(function (p) { return p.type === f.type; });
    }
    if (f.bhk !== 'all') {
      list = list.filter(function (p) {
        if (f.bhk === '4+') return p.bhk >= 4;
        return String(p.bhk) === f.bhk;
      });
    }
    if (f.furnishing !== 'all') {
      list = list.filter(function (p) { return p.furnishing === f.furnishing; });
    }
    if (f.query && f.query.trim()) {
      var q = f.query.trim().toLowerCase();
      list = list.filter(function (p) {
        return (
          p.title.toLowerCase().indexOf(q) !== -1 ||
          p.locality.toLowerCase().indexOf(q) !== -1 ||
          p.city.toLowerCase().indexOf(q) !== -1 ||
          p.type.toLowerCase().indexOf(q) !== -1
        );
      });
    }

    if (f.mode === 'rent') {
      list = list.filter(function (p) { return p.price <= f.maxRentK * 1000; });
    } else if (f.mode === 'buy') {
      list = list.filter(function (p) { return p.price <= f.maxBudgetCr * 10000000; });
    }

    if (f.sort === 'price-asc') {
      list.sort(function (a, b) { return a.price - b.price; });
    } else if (f.sort === 'price-desc') {
      list.sort(function (a, b) { return b.price - a.price; });
    } else if (f.sort === 'area-desc') {
      list.sort(function (a, b) { return b.areaSqFt - a.areaSqFt; });
    } else {
      list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
    }

    return list;
  }

  function resetFilters() {
    state.filters = mergeDeep(defaultState.filters, {});
  }

  function toggleSaved(id) {
    var idx = state.savedIds.indexOf(id);
    var added = false;
    if (idx === -1) {
      state.savedIds.push(id);
      added = true;
    } else {
      state.savedIds.splice(idx, 1);
    }
    save();
    return added;
  }

  function toggleCompare(id) {
    var idx = state.compareIds.indexOf(id);
    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
      return { ok: true, added: false };
    }
    if (state.compareIds.length >= 3) {
      return { ok: false, reason: 'You can compare up to 3 properties at once.' };
    }
    state.compareIds.push(id);
    return { ok: true, added: true };
  }

  function signIn(userObj) {
    var cleanName = (userObj.name || '').trim() || 'Guest Member';
    var parts = cleanName.split(/\s+/);
    var initials = (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
    state.user = {
      name: cleanName,
      email: (userObj.email || '').trim().toLowerCase(),
      provider: userObj.provider || 'gmail',
      initials: initials
    };
    save();
    return state.user;
  }

  function signOut() {
    state.user = null;
    save();
  }

  function addBooking(booking) {
    state.bookings.unshift(booking);
    save();
  }

  function addVisit(visit) {
    state.visits.unshift(visit);
    save();
  }

  // Apply initial theme immediately
  applyTheme(state.theme, false);

  global.AAVAAS_STORE = {
    state: state,
    save: save,
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    getFilteredProperties: getFilteredProperties,
    resetFilters: resetFilters,
    toggleSaved: toggleSaved,
    toggleCompare: toggleCompare,
    signIn: signIn,
    signOut: signOut,
    addBooking: addBooking,
    addVisit: addVisit
  };
})(window);
