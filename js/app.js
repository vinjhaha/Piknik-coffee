(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    var api = factory();
    root.PiknikApp = api;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
          api.initPiknikApp(document, window);
        });
      } else {
        api.initPiknikApp(document, window);
      }
    }
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SUN_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="5"/>' +
    '<path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>' +
    '</svg>';

  var MOON_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
    '</svg>';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeGetStorage(win, key) {
    try {
      return win.localStorage ? win.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(win, key, val) {
    try {
      if (win.localStorage) {
        win.localStorage.setItem(key, val);
      }
    } catch (_) {
      // Ignore storage quota or privacy-mode exceptions.
    }
  }

  function initPiknikApp(doc, win, options) {
    var opts = options || {};
    var logic = opts.logic || (win && win.PiknikLogic);
    if (!doc || !logic) return;

    var rootEl = doc.documentElement;
    var now = opts.now || new Date();

    function isReducedMotion() {
      return Boolean(
        win && win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    }

    var themeToggle = doc.getElementById('theme-toggle');
    var themeIcon = doc.getElementById('theme-icon');

    function applyTheme(mode) {
      var isNight = mode === 'night';
      var resolved = isNight ? 'night' : 'morning';
      rootEl.setAttribute('data-theme', resolved);
      if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', isNight ? 'true' : 'false');
      }
      if (themeIcon) {
        themeIcon.innerHTML = isNight ? SUN_SVG : MOON_SVG;
      }
    }

    var savedTheme = safeGetStorage(win, 'piknik-theme');
    if (savedTheme === 'night' || savedTheme === 'morning') {
      applyTheme(savedTheme);
    } else {
      applyTheme(rootEl.getAttribute('data-theme') || 'morning');
    }

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var next = rootEl.getAttribute('data-theme') === 'night' ? 'morning' : 'night';
        applyTheme(next);
        safeSetStorage(win, 'piknik-theme', next);
      });
    }

    var openBadge = doc.getElementById('open-status-badge');
    var openText = doc.getElementById('open-status-text');
    var openInfo = logic.getWibOpenStatus(now);
    if (openBadge) {
      openBadge.textContent = openInfo.label;
      openBadge.classList.toggle('is-closed', !openInfo.isOpen);
    }
    if (openText) {
      openText.textContent = openInfo.detail;
    }

    var tabs = doc.querySelectorAll('#menu-category-tabs [data-category]');
    var searchInput = doc.getElementById('menu-search');
    var stateLoading = doc.getElementById('menu-state-loading');
    var stateEmpty = doc.getElementById('menu-state-empty');
    var emptyMessage = doc.getElementById('menu-empty-message');
    var resetBtn = doc.getElementById('menu-reset-btn');
    var stateError = doc.getElementById('menu-state-error');
    var retryBtn = doc.getElementById('menu-retry-btn');
    var contentWrapper = doc.getElementById('menu-content-wrapper');
    var featuredSection = doc.getElementById('menu-featured-section');
    var featuredGrid = doc.getElementById('menu-featured-grid');
    var ledgerSection = doc.getElementById('menu-ledger-section');
    var menuList = doc.getElementById('menu-list');

    var activeCategory = 'all';
    var activeQuery = '';
    var catalogItems = [];
    var hasCatalogError = false;

    function fetchCatalog() {
      if (typeof opts.loadItems === 'function') {
        return opts.loadItems();
      }
      if (win && win.location && typeof win.location.search === 'string') {
        if (win.location.search.indexOf('menuError=1') !== -1 && !fetchCatalog.recovered) {
          fetchCatalog.recovered = true;
          throw new Error('Simulated catalog load error');
        }
      }
      if (!Array.isArray(logic.MENU_ITEMS)) {
        throw new Error('Menu items missing');
      }
      return logic.MENU_ITEMS;
    }

    function setMenuUiState(stateName) {
      if (stateLoading) stateLoading.hidden = stateName !== 'loading';
      if (stateEmpty) stateEmpty.hidden = stateName !== 'empty';
      if (stateError) stateError.hidden = stateName !== 'error';
      if (contentWrapper) {
        contentWrapper.hidden = stateName !== 'ready';
        contentWrapper.setAttribute('aria-busy', stateName === 'loading' ? 'true' : 'false');
      }
    }

    function renderMenu() {
      if (hasCatalogError) {
        setMenuUiState('error');
        return;
      }

      var filtered = logic.filterMenuItems(catalogItems, {
        category: activeCategory,
        query: activeQuery
      });

      if (filtered.length === 0) {
        if (emptyMessage) {
          var q = activeQuery.trim();
          emptyMessage.textContent = q
            ? 'Menu dengan kata kunci "' + q + '" belum tersedia. Coba kata kunci lain atau tampilkan semua menu.'
            : 'Belum ada menu pada kategori ini.';
        }
        setMenuUiState('empty');
        return;
      }

      var featured = filtered.filter(function (item) { return Boolean(item.featured); });
      var regular = filtered.filter(function (item) { return !item.featured; });

      // When a category/search returns only featured items, also list them cleanly or keep featured grid visible.
      if (featuredSection && featuredGrid) {
        if (featured.length > 0) {
          featuredSection.hidden = false;
          featuredGrid.innerHTML = featured
            .map(function (dish) {
              var w = dish.imageWidth || 1200;
              var h = dish.imageHeight || 896;
              return (
                '<article class="featured-dish-card">' +
                '<img src="' + escapeHtml(dish.image) + '" alt="' + escapeHtml(dish.imageAlt || dish.name) + '" width="' + w + '" height="' + h + '" loading="lazy">' +
                '<div class="featured-dish-body">' +
                '<div class="dish-top">' +
                '<span class="dish-tag">' + escapeHtml(dish.tag || 'Pilihan Piknik') + '</span>' +
                '<span class="dish-price">' + escapeHtml(dish.priceRange) + '</span>' +
                '</div>' +
                '<h4>' + escapeHtml(dish.name) + '</h4>' +
                '<p>' + escapeHtml(dish.description) + '</p>' +
                '</div>' +
                '</article>'
              );
            })
            .join('');
        } else {
          featuredSection.hidden = true;
          featuredGrid.innerHTML = '';
        }
      }

      if (ledgerSection) {
        ledgerSection.hidden = regular.length === 0;
      }
      if (menuList) {
        menuList.innerHTML = regular.length > 0
          ? regular
              .map(function (item) {
                return (
                  '<li class="menu-ledger-item">' +
                  '<div>' +
                  '<h4>' + escapeHtml(item.name) + '</h4>' +
                  '<p>' + escapeHtml(item.description) + '</p>' +
                  '</div>' +
                  '<span class="ledger-price">' + escapeHtml(item.priceRange) + '</span>' +
                  '</li>'
                );
              })
              .join('')
          : '';
      }

      setMenuUiState('ready');
    }

    function loadAndRenderMenu() {
      setMenuUiState('loading');
      try {
        catalogItems = fetchCatalog();
        hasCatalogError = false;
        renderMenu();
      } catch (_) {
        hasCatalogError = true;
        setMenuUiState('error');
      }
    }

    function syncActiveTab(categoryId) {
      activeCategory = categoryId;
      for (var i = 0; i < tabs.length; i++) {
        var btn = tabs[i];
        var isCurrent = btn.dataset.category === categoryId;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      }
    }

    for (var t = 0; t < tabs.length; t++) {
      (function (tabBtn) {
        tabBtn.addEventListener('click', function () {
          syncActiveTab(tabBtn.dataset.category || 'all');
          renderMenu();
        });
      })(tabs[t]);
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        activeQuery = searchInput.value || '';
        renderMenu();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeQuery = '';
        if (searchInput) searchInput.value = '';
        syncActiveTab('all');
        renderMenu();
        if (searchInput) searchInput.focus();
      });
    }

    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        loadAndRenderMenu();
      });
    }

    loadAndRenderMenu();

    var resSection = doc.getElementById('reservasi');
    var resForm = doc.getElementById('reservation-form');
    var resName = doc.getElementById('res-name');
    var resDate = doc.getElementById('res-date');
    var resTime = doc.getElementById('res-time');
    var resGuests = doc.getElementById('res-guests');
    var guestDecBtn = doc.getElementById('guest-dec-btn');
    var guestIncBtn = doc.getElementById('guest-inc-btn');
    var guestBadge = doc.getElementById('guest-count-badge');
    var resArea = doc.getElementById('res-area');
    var areaCards = doc.querySelectorAll('[data-area-choice]');
    var dishChips = doc.querySelectorAll('[data-dish-chip]');
    var resAgenda = doc.getElementById('res-agenda');
    var resNotes = doc.getElementById('res-notes');
    var resDemoWa = doc.getElementById('res-demo-wa');
    var submitBtn = doc.getElementById('submit-reservation-btn');

    function syncGuestBadge() {
      if (!resGuests || !guestBadge) return;
      var n = parseInt(resGuests.value, 10);
      if (!isNaN(n) && n >= 1) {
        guestBadge.textContent = n + ' Orang';
      }
    }

    function stepGuests(delta) {
      if (!resGuests) return;
      var current = parseInt(resGuests.value, 10);
      if (isNaN(current)) current = 2;
      var next = Math.max(1, Math.min(30, current + delta));
      resGuests.value = String(next);
      syncGuestBadge();
    }

    if (guestDecBtn) {
      guestDecBtn.addEventListener('click', function () { stepGuests(-1); });
    }
    if (guestIncBtn) {
      guestIncBtn.addEventListener('click', function () { stepGuests(1); });
    }
    if (resGuests) {
      resGuests.addEventListener('input', syncGuestBadge);
      syncGuestBadge();
    }

    function syncAreaCards(selectedValue) {
      for (var a = 0; a < areaCards.length; a++) {
        var card = areaCards[a];
        var isMatch = card.dataset.areaChoice === selectedValue;
        card.classList.toggle('is-selected', isMatch);
        card.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      }
    }

    for (var ac = 0; ac < areaCards.length; ac++) {
      (function (cardBtn) {
        cardBtn.addEventListener('click', function () {
          var chosen = cardBtn.dataset.areaChoice || 'Outdoor Taman Tropis';
          if (resArea) resArea.value = chosen;
          syncAreaCards(chosen);
        });
      })(areaCards[ac]);
    }

    if (resArea) {
      resArea.addEventListener('change', function () {
        syncAreaCards(resArea.value);
      });
    }

    for (var dc = 0; dc < dishChips.length; dc++) {
      (function (chipBtn) {
        chipBtn.addEventListener('click', function () {
          var nextPressed = chipBtn.getAttribute('aria-pressed') !== 'true';
          chipBtn.setAttribute('aria-pressed', nextPressed ? 'true' : 'false');
        });
      })(dishChips[dc]);
    }

    function getSelectedDishes() {
      var picked = [];
      for (var i = 0; i < dishChips.length; i++) {
        if (dishChips[i].getAttribute('aria-pressed') === 'true') {
          picked.push(dishChips[i].dataset.dishChip);
        }
      }
      return picked;
    }

    var todayIso = logic.getTodayWibIso(now);
    if (resDate) {
      resDate.setAttribute('min', todayIso);
      if (!resDate.value) {
        resDate.value = todayIso;
      }
    }

    var sessionBtns = doc.querySelectorAll('[data-select-session]');
    for (var s = 0; s < sessionBtns.length; s++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.dataset.selectSession;
          var found = (logic.MUSIC_SESSIONS || []).find(function (ms) {
            return ms.id === targetId;
          });
          if (found) {
            if (resAgenda) resAgenda.value = found.agendaLabel;
            if (resTime) resTime.value = found.defaultTime;
          }
          if (resSection && typeof resSection.scrollIntoView === 'function') {
            resSection.scrollIntoView({
              behavior: isReducedMotion() ? 'auto' : 'smooth',
              block: 'start'
            });
          }
          if (resName) resName.focus();
        });
      })(sessionBtns[s]);
    }

    var dialog = doc.getElementById('reservation-dialog');
    var summaryPre = doc.getElementById('dialog-summary-text');
    var copyBtn = doc.getElementById('copy-summary-btn');
    var copyFeedback = doc.getElementById('copy-feedback');
    var waDirectLink = doc.getElementById('wa-direct-link');
    var closeBtn = doc.getElementById('close-dialog-btn');
    var closeTopBtn = doc.getElementById('close-dialog-top');

    var fieldMap = {
      name: resName,
      date: resDate,
      time: resTime,
      guests: resGuests,
      area: resArea,
      demoWa: resDemoWa
    };

    function clearFormErrors() {
      Object.keys(fieldMap).forEach(function (key) {
        var inputEl = fieldMap[key];
        var errEl = doc.getElementById('err-res-' + key);
        if (inputEl) inputEl.removeAttribute('aria-invalid');
        if (errEl) {
          errEl.textContent = '';
          errEl.hidden = true;
        }
      });
    }

    function openDialog() {
      if (!dialog) return;
      if (copyFeedback) {
        copyFeedback.hidden = true;
        copyFeedback.textContent = '';
      }
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', 'open');
        dialog.open = true;
      }
      if (copyBtn) copyBtn.focus();
    }

    function closeDialog() {
      if (!dialog) return;
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        dialog.open = false;
      }
      if (submitBtn) submitBtn.focus();
    }

    if (resForm) {
      resForm.addEventListener('submit', function (evt) {
        evt.preventDefault();
        clearFormErrors();

        var check = logic.validateReservation(
          {
            name: resName ? resName.value : '',
            date: resDate ? resDate.value : '',
            time: resTime ? resTime.value : '',
            guests: resGuests ? resGuests.value : '',
            area: resArea ? resArea.value : '',
            agenda: resAgenda ? resAgenda.value : '',
            dishes: getSelectedDishes(),
            notes: resNotes ? resNotes.value : '',
            demoWa: resDemoWa ? resDemoWa.value : ''
          },
          todayIso
        );

        if (!check.valid) {
          var firstInvalid = null;
          Object.keys(check.errors).forEach(function (key) {
            var inputEl = fieldMap[key];
            var errEl = doc.getElementById('err-res-' + key);
            if (errEl) {
              errEl.textContent = check.errors[key];
              errEl.hidden = false;
            }
            if (inputEl) {
              inputEl.setAttribute('aria-invalid', 'true');
              if (!firstInvalid) firstInvalid = inputEl;
            }
            // Reveal optional demo WA details panel if its phone validation failed.
            if (key === 'demoWa' && inputEl && inputEl.closest) {
              var detailsParent = inputEl.closest('details');
              if (detailsParent) detailsParent.open = true;
            }
          });
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var message = logic.formatReservationMessage(check.clean);
        if (summaryPre) summaryPre.textContent = message;

        if (waDirectLink) {
          if (check.clean.demoWa) {
            waDirectLink.setAttribute(
              'href',
              'https://wa.me/' + check.clean.demoWa + '?text=' + encodeURIComponent(message)
            );
            waDirectLink.hidden = false;
          } else {
            waDirectLink.hidden = true;
          }
        }

        openDialog();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var textToCopy = summaryPre ? summaryPre.textContent : '';
        function showCopyResult(msg) {
          if (copyFeedback) {
            copyFeedback.textContent = msg;
            copyFeedback.hidden = false;
          }
        }
        if (win && win.navigator && win.navigator.clipboard && win.navigator.clipboard.writeText) {
          win.navigator.clipboard.writeText(textToCopy).then(
            function () {
              showCopyResult('Teks reservasi berhasil disalin ke papan klip.');
            },
            function () {
              showCopyResult('Silakan blok dan salin teks ringkasan di atas secara manual.');
            }
          );
          return;
        }
        var copiedFallback = false;
        if (doc && typeof doc.createElement === 'function' && typeof doc.execCommand === 'function' && doc.body) {
          try {
            var tempArea = doc.createElement('textarea');
            tempArea.value = textToCopy;
            doc.body.appendChild(tempArea);
            tempArea.select();
            copiedFallback = Boolean(doc.execCommand('copy'));
            doc.body.removeChild(tempArea);
          } catch (_) {
            copiedFallback = false;
          }
        }
        showCopyResult(
          copiedFallback
            ? 'Teks reservasi berhasil disalin ke papan klip.'
            : 'Silakan blok dan salin teks ringkasan di atas secara manual.'
        );
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDialog);
    if (closeTopBtn) closeTopBtn.addEventListener('click', closeDialog);
    if (dialog) {
      dialog.addEventListener('close', function () {
        if (submitBtn) submitBtn.focus();
      });
      dialog.addEventListener('click', function (evt) {
        if (evt.target === dialog) closeDialog();
      });
    }

    // Delay third-party map embed until explicit user click to avoid initial network and layout cost.
    var loadMapBtn = doc.getElementById('load-map-btn');
    var mapPreviewCard = doc.getElementById('map-preview-card');
    var mapLiveWrapper = doc.getElementById('map-live-wrapper');
    var mapIframeSlot = doc.getElementById('map-iframe-slot');
    var mapStatusNote = doc.getElementById('map-status-note');
    var showSvgMapBtn = doc.getElementById('show-svg-map-btn');
    var mapIframeMounted = false;

    if (loadMapBtn && mapPreviewCard && mapLiveWrapper && mapIframeSlot) {
      loadMapBtn.addEventListener('click', function () {
        if (win && win.navigator && win.navigator.onLine === false) {
          mapPreviewCard.hidden = false;
          mapLiveWrapper.hidden = true;
          if (mapStatusNote) {
            mapStatusNote.textContent =
              'Perangkat sedang luring (tanpa koneksi internet). Denah ilustrasi lokal tetap ditampilkan di atas.';
            mapStatusNote.hidden = false;
          }
          return;
        }

        mapPreviewCard.hidden = true;
        mapLiveWrapper.hidden = false;
        if (mapStatusNote) {
          mapStatusNote.textContent =
            'Menampilkan peta interaktif Jl. Jenderal Ahmad Yani No.36 (Kandang Gampang). Gunakan tombol Tampilkan Denah Ilustrasi bila peta eksternal terblokir.';
          mapStatusNote.hidden = false;
        }
        if (!mapIframeMounted) {
          mapIframeSlot.innerHTML =
            '<iframe class="map-embed-iframe" ' +
            'title="Peta Interaktif Lokasi Piknik Coffee dan Bistro Purbalingga" ' +
            'width="640" height="380" loading="lazy" ' +
            'referrerpolicy="no-referrer-when-downgrade" ' +
            'src="https://maps.google.com/maps?q=-7.3910712,109.3526294+(Piknik+Coffee+Bistro)&amp;t=&amp;z=17&amp;ie=UTF8&amp;iwloc=&amp;output=embed">' +
            '</iframe>';
          mapIframeMounted = true;
        }
        if (showSvgMapBtn) showSvgMapBtn.focus();
      });
    }

    if (showSvgMapBtn && mapPreviewCard && mapLiveWrapper) {
      showSvgMapBtn.addEventListener('click', function () {
        mapLiveWrapper.hidden = true;
        mapPreviewCard.hidden = false;
        if (mapStatusNote) {
          mapStatusNote.textContent = '';
          mapStatusNote.hidden = true;
        }
        if (loadMapBtn) loadMapBtn.focus();
      });
    }

    var reducedMotion = isReducedMotion();
    var revealNodes = doc.querySelectorAll('.reveal-on-scroll');
    if (!reducedMotion && win && 'IntersectionObserver' in win && revealNodes.length > 0) {
      rootEl.classList.add('js-ready');
      var observer = new win.IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      for (var r = 0; r < revealNodes.length; r++) {
        observer.observe(revealNodes[r]);
      }
    }
  }

  return {
    initPiknikApp: initPiknikApp
  };
});
