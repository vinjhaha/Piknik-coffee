import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const PiknikLogic = require('../js/menu-data.js');

function createMockElement(tagName, id = '', attrs = {}) {
  const listeners = {};
  const classSet = new Set();
  const attributes = { ...attrs };
  if (id) attributes.id = id;

  return {
    tagName: tagName.toUpperCase(),
    id,
    value: attrs.value || '',
    textContent: '',
    innerHTML: '',
    hidden: Boolean(attrs.hidden),
    open: false,
    focused: false,
    dataset: { ...(attrs.dataset || {}) },
    classList: {
      add: (...cls) => cls.forEach((c) => classSet.add(c)),
      remove: (...cls) => cls.forEach((c) => classSet.delete(c)),
      toggle: (c, force) => {
        if (force === undefined) {
          if (classSet.has(c)) { classSet.delete(c); return false; }
          classSet.add(c); return true;
        }
        if (force) classSet.add(c); else classSet.delete(c);
        return force;
      },
      contains: (c) => classSet.has(c),
    },
    setAttribute(k, v) { attributes[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attributes, k) ? attributes[k] : null; },
    removeAttribute(k) { delete attributes[k]; },
    addEventListener(type, fn) {
      listeners[type] = listeners[type] || [];
      listeners[type].push(fn);
    },
    dispatch(type, extra = {}) {
      let prevented = false;
      const evt = {
        type,
        target: this,
        currentTarget: this,
        preventDefault() { prevented = true; },
        ...extra,
      };
      for (const fn of listeners[type] || []) {
        fn(evt);
      }
      return { prevented };
    },
    focus() { this.focused = true; },
    scrollIntoView(opts) { this.scrolled = true; this.lastScrollOpts = opts; },
    showModal() { this.open = true; this.hidden = false; },
    close() { this.open = false; this.dispatch('close'); },
  };
}

function createHarness(customOptions = {}) {
  const byId = {};
  const register = (tag, id, attrs) => {
    const el = createMockElement(tag, id, attrs);
    byId[id] = el;
    return el;
  };

  const docEl = createMockElement('html', '', { 'data-theme': 'morning' });
  register('button', 'theme-toggle', { 'aria-pressed': 'false' });
  register('span', 'theme-label');
  register('span', 'theme-icon');
  register('span', 'open-status-badge');
  register('span', 'open-status-text');

  const tabAll = createMockElement('button', '', { 'aria-pressed': 'true', dataset: { category: 'all' } });
  const tabDrinks = createMockElement('button', '', { 'aria-pressed': 'false', dataset: { category: 'drinks' } });
  const tabsGroup = register('div', 'menu-category-tabs');

  register('input', 'menu-search');
  register('div', 'menu-state-loading', { hidden: true });
  register('div', 'menu-state-empty', { hidden: true });
  register('p', 'menu-empty-message');
  register('button', 'menu-reset-btn');
  register('div', 'menu-state-error', { hidden: true });
  register('button', 'menu-retry-btn');
  register('div', 'menu-content-wrapper');
  register('div', 'menu-featured-section');
  register('div', 'menu-featured-grid');
  register('div', 'menu-ledger-section');
  register('ul', 'menu-list');

  const sessionBtnSunday = createMockElement('button', '', { dataset: { selectSession: 'sunday-music' } });
  const areaCardIndoor = createMockElement('button', '', { 'aria-pressed': 'false', dataset: { areaChoice: 'Indoor Bistro Sejuk' } });
  const areaCardOutdoor = createMockElement('button', '', { 'aria-pressed': 'true', dataset: { areaChoice: 'Outdoor Taman Tropis' } });
  const dishChipParmigiana = createMockElement('button', '', { 'aria-pressed': 'false', dataset: { dishChip: 'Chicken Steak Mac & Cheese' } });

  register('div', 'reservasi');
  register('form', 'reservation-form');
  register('input', 'res-name');
  register('input', 'res-date');
  register('input', 'res-time', { value: '19:30' });
  register('input', 'res-guests', { value: '2' });
  register('button', 'guest-dec-btn');
  register('button', 'guest-inc-btn');
  register('span', 'guest-count-badge');
  register('select', 'res-area', { value: 'Outdoor Taman Tropis' });
  register('select', 'res-agenda', { value: 'Kunjungan Reguler' });
  register('textarea', 'res-notes');
  register('input', 'res-demo-wa');
  register('button', 'submit-reservation-btn');

  for (const field of ['name', 'date', 'time', 'guests', 'area', 'demoWa']) {
    register('p', `err-res-${field}`, { hidden: true });
  }

  register('dialog', 'reservation-dialog');
  register('pre', 'dialog-summary-text');
  register('p', 'copy-feedback', { hidden: true });
  register('button', 'copy-summary-btn');
  register('a', 'wa-direct-link', { hidden: true, href: 'https://linktr.ee/piknikcoffeebistro' });
  register('a', 'linktree-fallback-link', { href: 'https://linktr.ee/piknikcoffeebistro' });
  register('button', 'close-dialog-btn');
  register('button', 'close-dialog-top');

  register('div', 'map-embed-container');
  register('div', 'map-preview-card');
  register('button', 'load-map-btn');
  register('div', 'map-live-wrapper', { hidden: true });
  register('div', 'map-iframe-slot');
  register('p', 'map-status-note', { hidden: true });
  register('button', 'show-svg-map-btn');

  const storage = new Map();
  let clipboardText = '';

  const doc = {
    documentElement: docEl,
    getElementById: (id) => byId[id] || null,
    querySelectorAll: (sel) => {
      if (sel === '#menu-category-tabs [data-category]') return [tabAll, tabDrinks];
      if (sel === '[data-select-session]') return [sessionBtnSunday];
      if (sel === '[data-area-choice]') return [areaCardOutdoor, areaCardIndoor];
      if (sel === '[data-dish-chip]') return [dishChipParmigiana];
      if (sel === '.reveal-on-scroll') return [];
      return [];
    },
  };

  const win = {
    PiknikLogic,
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
    },
    navigator: {
      clipboard: {
        writeText: async (txt) => { clipboardText = txt; },
      },
    },
    matchMedia: () => ({ matches: false }),
    ...customOptions.win,
  };

  return {
    doc,
    win,
    byId,
    tabAll,
    tabDrinks,
    sessionBtnSunday,
    areaCardIndoor,
    areaCardOutdoor,
    dishChipParmigiana,
    tabsGroup,
    getClipboard: () => clipboardText,
  };
}

test('js/app.js passes antislop comment and em-dash hygiene checks', () => {
  const src = fs.readFileSync('js/app.js', 'utf8');
  assert.ok(!src.includes('\u2014'), 'js/app.js must not contain em dashes');
  assert.doesNotMatch(src, /\/\/\s*[=-]{4,}/, 'No decorative banner comments');
});

test('theme toggle switches Morning/Night mode and persists preference', () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness();
  initPiknikApp(h.doc, h.win);

  assert.equal(h.doc.documentElement.getAttribute('data-theme'), 'morning');
  h.byId['theme-toggle'].dispatch('click');
  assert.equal(h.doc.documentElement.getAttribute('data-theme'), 'night');
  assert.equal(h.byId['theme-toggle'].getAttribute('aria-pressed'), 'true');
  assert.equal(h.win.localStorage.getItem('piknik-theme'), 'night');

  h.byId['theme-toggle'].dispatch('click');
  assert.equal(h.doc.documentElement.getAttribute('data-theme'), 'morning');
  assert.equal(h.byId['theme-toggle'].getAttribute('aria-pressed'), 'false');
});

test('menu search shows empty state with reset, and error state recovers on retry', () => {
  const { initPiknikApp } = require('../js/app.js');
  let failOnce = true;
  const h = createHarness();

  initPiknikApp(h.doc, h.win, {
    loadItems: () => {
      if (failOnce) {
        failOnce = false;
        throw new Error('Catalog unavailable');
      }
      return PiknikLogic.MENU_ITEMS;
    },
  });

  // First load threw -> error state visible, content hidden
  assert.equal(h.byId['menu-state-error'].hidden, false);
  assert.equal(h.byId['menu-content-wrapper'].hidden, true);

  // Retry succeeds -> error hidden, content visible
  h.byId['menu-retry-btn'].dispatch('click');
  assert.equal(h.byId['menu-state-error'].hidden, true);
  assert.equal(h.byId['menu-content-wrapper'].hidden, false);
  assert.match(h.byId['menu-featured-grid'].innerHTML, /Chicken Steak with Mac &amp; Cheese/);

  // Search unmatched query -> empty state visible
  h.byId['menu-search'].value = 'sushi sashimi';
  h.byId['menu-search'].dispatch('input');
  assert.equal(h.byId['menu-state-empty'].hidden, false);
  assert.equal(h.byId['menu-content-wrapper'].hidden, true);

  // Reset restores full catalog
  h.byId['menu-reset-btn'].dispatch('click');
  assert.equal(h.byId['menu-search'].value, '');
  assert.equal(h.byId['menu-state-empty'].hidden, true);
  assert.equal(h.byId['menu-content-wrapper'].hidden, false);
});

test('music session button prefills reservation, form validates errors, and valid submit opens dialog + WA link', async () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness();
  initPiknikApp(h.doc, h.win, { now: new Date('2026-12-02T03:00:00Z') });

  // Agenda session click prefills agenda and arrival time
  h.sessionBtnSunday.dispatch('click');
  assert.equal(h.byId['res-agenda'].value, 'Sunday Music Session');
  assert.equal(h.byId['res-time'].value, '19:30');

  // Empty name submission shows text error and does not open dialog
  h.byId['res-name'].value = '';
  h.byId['reservation-form'].dispatch('submit');
  assert.equal(h.byId['err-res-name'].hidden, false);
  assert.equal(h.byId['reservation-dialog'].open, false);

  // Valid submission with Indonesian demo WA opens dialog & sets normalized wa.me link
  h.byId['res-name'].value = 'Dimas Pratama';
  h.byId['res-date'].value = '2026-12-06';
  h.byId['res-time'].value = '19:30';
  h.byId['res-guests'].value = '4';
  h.byId['res-demo-wa'].value = '0812-3456-7890';
  h.byId['reservation-form'].dispatch('submit');

  assert.equal(h.byId['reservation-dialog'].open, true);
  assert.match(h.byId['dialog-summary-text'].textContent, /Dimas Pratama/);
  assert.equal(h.byId['wa-direct-link'].hidden, false);
  assert.match(h.byId['wa-direct-link'].getAttribute('href'), /^https:\/\/wa\.me\/6281234567890\?text=/);

  await h.byId['copy-summary-btn'].dispatch('click');
  h.byId['close-dialog-btn'].dispatch('click');
  assert.equal(h.byId['reservation-dialog'].open, false);
  assert.equal(h.byId['submit-reservation-btn'].focused, true);
});

test('map container keeps static SVG preview until load-map-btn is clicked (Review Focus #5)', () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness();
  initPiknikApp(h.doc, h.win);

  assert.equal(h.byId['map-iframe-slot'].innerHTML, '');
  assert.equal(h.byId['map-preview-card'].hidden, false);

  h.byId['load-map-btn'].dispatch('click');
  assert.equal(h.byId['map-preview-card'].hidden, true);
  assert.equal(h.byId['map-live-wrapper'].hidden, false);
  assert.match(h.byId['map-iframe-slot'].innerHTML, /<iframe\b[^>]*title="[^"]*Piknik Coffee/i);
  assert.match(h.byId['map-iframe-slot'].innerHTML, /\bwidth="640"\s+height="380"/i);
  assert.equal(h.byId['show-svg-map-btn'].focused, true);

  // Restoring local SVG map hides live iframe wrapper and returns focus to #load-map-btn
  h.byId['show-svg-map-btn'].dispatch('click');
  assert.equal(h.byId['map-preview-card'].hidden, false);
  assert.equal(h.byId['map-live-wrapper'].hidden, true);
  assert.equal(h.byId['load-map-btn'].focused, true);
});

test('map load when offline preserves local SVG preview and displays offline notice', () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness({ win: { navigator: { onLine: false } } });
  initPiknikApp(h.doc, h.win);

  h.byId['load-map-btn'].dispatch('click');
  assert.equal(h.byId['map-preview-card'].hidden, false);
  assert.equal(h.byId['map-status-note'].hidden, false);
  assert.match(h.byId['map-status-note'].textContent, /luring|offline|koneksi/i);
});

test('featured-only search query renders dish once and hides empty ledger section', () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness();
  initPiknikApp(h.doc, h.win);

  h.byId['menu-search'].value = '  es kopi susu piknik  ';
  h.byId['menu-search'].dispatch('input');

  assert.equal(h.byId['menu-featured-section'].hidden, false);
  assert.match(h.byId['menu-featured-grid'].innerHTML, /Es Kopi Susu Piknik/);
  assert.equal(h.byId['menu-ledger-section'].hidden, true);
  assert.equal(h.byId['menu-list'].innerHTML, '');
});

test('copy summary button shows manual-copy feedback when navigator.clipboard is unavailable', () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness({ win: { navigator: {} } });
  initPiknikApp(h.doc, h.win, { now: new Date('2026-12-02T03:00:00Z') });

  h.byId['res-name'].value = 'Sari';
  h.byId['res-date'].value = '2026-12-05';
  h.byId['res-time'].value = '19:00';
  h.byId['res-guests'].value = '2';
  h.byId['reservation-form'].dispatch('submit');

  h.byId['copy-summary-btn'].dispatch('click');
  assert.equal(h.byId['copy-feedback'].hidden, false);
  assert.match(h.byId['copy-feedback'].textContent, /salin/i);
});

test('session quick-select respects prefers-reduced-motion: reduce and theme-toggle preserves WCAG 2.5.3 label', () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness({
    win: {
      matchMedia: (q) => ({ matches: q.includes('prefers-reduced-motion') }),
    },
  });
  initPiknikApp(h.doc, h.win);

  h.sessionBtnSunday.dispatch('click');
  assert.deepEqual(h.byId['reservasi'].lastScrollOpts, { behavior: 'auto', block: 'start' });

  h.byId['theme-toggle'].dispatch('click');
  assert.equal(h.byId['theme-toggle'].getAttribute('aria-label'), null);
  assert.equal(h.byId['theme-toggle'].getAttribute('aria-pressed'), 'true');
});

test('interactive area cards, guest stepper, and dish chips enrich reservation form and message', () => {
  const { initPiknikApp } = require('../js/app.js');
  const h = createHarness();
  initPiknikApp(h.doc, h.win, { now: new Date('2026-12-02T03:00:00Z') });

  // Clicking indoor area card syncs #res-area and aria-pressed
  h.areaCardIndoor.dispatch('click');
  assert.equal(h.byId['res-area'].value, 'Indoor Bistro Sejuk');
  assert.equal(h.areaCardIndoor.getAttribute('aria-pressed'), 'true');
  assert.equal(h.areaCardOutdoor.getAttribute('aria-pressed'), 'false');

  // Clicking + guest stepper increments #res-guests and updates badge
  h.byId['guest-inc-btn'].dispatch('click');
  assert.equal(h.byId['res-guests'].value, '3');
  assert.equal(h.byId['guest-count-badge'].textContent, '3 Orang');

  // Selecting a favorite dish chip includes it in the formatted summary
  h.dishChipParmigiana.dispatch('click');
  assert.equal(h.dishChipParmigiana.getAttribute('aria-pressed'), 'true');

  h.byId['res-name'].value = 'Andi';
  h.byId['res-date'].value = '2026-12-05';
  h.byId['res-time'].value = '19:00';
  h.byId['reservation-form'].dispatch('submit');

  assert.match(h.byId['dialog-summary-text'].textContent, /Indoor Bistro Sejuk/);
  assert.match(h.byId['dialog-summary-text'].textContent, /3 orang/);
  assert.match(h.byId['dialog-summary-text'].textContent, /Chicken Steak Mac & Cheese/);
});
