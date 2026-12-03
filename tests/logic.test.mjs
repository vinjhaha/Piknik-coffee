import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

test('getWibOpenStatus computes 07:00-23:00 WIB accurately regardless of host timezone', () => {
  const { getWibOpenStatus, getTodayWibIso } = require('../js/menu-data.js');

  const beforeOpen = getWibOpenStatus(new Date('2026-12-01T23:59:00Z')); // 06:59 WIB
  assert.equal(beforeOpen.isOpen, false);
  assert.equal(beforeOpen.wibTimeText, '06.59 WIB');

  const exactOpen = getWibOpenStatus(new Date('2026-12-02T00:00:00Z')); // 07:00 WIB
  assert.equal(exactOpen.isOpen, true);
  assert.equal(exactOpen.wibTimeText, '07.00 WIB');

  const beforeClose = getWibOpenStatus(new Date('2026-12-02T15:59:00Z')); // 22:59 WIB
  assert.equal(beforeClose.isOpen, true);
  assert.equal(beforeClose.wibTimeText, '22.59 WIB');

  const exactClose = getWibOpenStatus(new Date('2026-12-02T16:00:00Z')); // 23:00 WIB
  assert.equal(exactClose.isOpen, false);
  assert.equal(exactClose.wibTimeText, '23.00 WIB');

  assert.equal(getTodayWibIso(new Date('2026-12-02T20:00:00Z')), '2026-12-03');
});

test('filterMenuItems handles categories, whitespace-padded case-insensitive queries, and empty matches', () => {
  const { MENU_ITEMS, filterMenuItems } = require('../js/menu-data.js');

  assert.ok(MENU_ITEMS.length >= 10, 'Menu catalog should contain real curated items');

  const allItems = filterMenuItems(MENU_ITEMS, { category: 'all', query: '' });
  assert.equal(allItems.length, MENU_ITEMS.length);

  const westernBowl = filterMenuItems(MENU_ITEMS, { category: 'western-bowl', query: '' });
  assert.ok(westernBowl.length >= 2);
  assert.ok(westernBowl.every((item) => item.category === 'western-bowl'));

  const kopiQuery = filterMenuItems(MENU_ITEMS, { category: 'all', query: '   KOPI susu  ' });
  assert.ok(kopiQuery.some((item) => item.name.toLowerCase().includes('kopi susu')));

  const senerekQuery = filterMenuItems(MENU_ITEMS, { category: 'all', query: 'senerek' });
  assert.ok(senerekQuery.length >= 1, 'Expected Coffee & Bistro signature Sop Senerek / Sate Lilit item');

  const noMatch = filterMenuItems(MENU_ITEMS, { category: 'all', query: 'sushi sashimi' });
  assert.deepEqual(noMatch, []);
});

test('normalizeWhatsappNumber normalizes Indonesian phone numbers and rejects invalid strings', () => {
  const { normalizeWhatsappNumber } = require('../js/menu-data.js');

  assert.deepEqual(normalizeWhatsappNumber(''), { valid: true, normalized: '' });
  assert.deepEqual(normalizeWhatsappNumber('   '), { valid: true, normalized: '' });
  assert.deepEqual(normalizeWhatsappNumber('0812-3456-7890'), {
    valid: true,
    normalized: '6281234567890',
  });
  assert.deepEqual(normalizeWhatsappNumber('+62 812 3456 7890'), {
    valid: true,
    normalized: '6281234567890',
  });

  const invalidAlpha = normalizeWhatsappNumber('0812abc999');
  assert.equal(invalidAlpha.valid, false);
  assert.ok(invalidAlpha.error);

  const tooShort = normalizeWhatsappNumber('08123');
  assert.equal(tooShort.valid, false);
});

test('validateReservation rejects out-of-range dates/hours and formatReservationMessage emits clean copy', () => {
  const { validateReservation, formatReservationMessage, MENU_ITEMS, MUSIC_SESSIONS } = require('../js/menu-data.js');

  const invalidResult = validateReservation(
    {
      name: '   ',
      date: '2026-12-01',
      time: '06:30',
      guests: '0',
      area: 'Indoor',
      demoWa: '0812-salah',
    },
    '2026-12-02'
  );
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.date);
  assert.ok(invalidResult.errors.time);
  assert.ok(invalidResult.errors.guests);
  assert.ok(invalidResult.errors.demoWa);

  const lateResult = validateReservation(
    {
      name: 'Budi',
      date: '2026-12-02',
      time: '23:15',
      guests: '2',
      area: 'Indoor',
    },
    '2026-12-02'
  );
  assert.equal(lateResult.valid, false);
  assert.ok(lateResult.errors.time);

  const validResult = validateReservation(
    {
      name: 'Rina Putri',
      date: '2026-12-05',
      time: '19:30',
      guests: '4',
      area: 'Outdoor Taman Tropis',
      agenda: 'Sunday Music Session',
      notes: 'Mohon meja dekat area akustik',
      demoWa: '0812-9988-7766',
    },
    '2026-12-02'
  );
  assert.equal(validResult.valid, true);
  assert.equal(validResult.clean.demoWa, '6281299887766');

  const msg = formatReservationMessage(validResult.clean);
  assert.match(msg, /Rina Putri/);
  assert.match(msg, /19:30 WIB/);
  assert.match(msg, /4 orang/);
  assert.match(msg, /Outdoor Taman Tropis/);
  assert.match(msg, /Sunday Music Session/);
  assert.ok(!msg.includes('\u2014'), 'Reservation message must not contain em dashes');

  const allJson = JSON.stringify({ MENU_ITEMS, MUSIC_SESSIONS });
  assert.ok(!allJson.includes('\u2014'), 'Catalog data must not contain em dashes');
});
