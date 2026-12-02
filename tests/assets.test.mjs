import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('DESIGN.md declares Design Read, dials, and R-31 decisions without em dashes', () => {
  const md = fs.readFileSync('DESIGN.md', 'utf8');
  assert.match(md, /ENERGY 2 \/ RHYTHM 3 \/ MOTION 2/);
  assert.match(md, /Reading this as:|Membaca halaman ini sebagai:/);
  assert.ok(!md.includes('\u2014'), 'DESIGN.md must not contain em dashes');
});

test('all local photography and SVG illustration assets exist and are non-empty', () => {
  const required = [
    'assets/images/hero-morning-patio.jpg',
    'assets/images/space-bistro-interior.jpg',
    'assets/images/menu-parmigiana.jpg',
    'assets/images/menu-pizza-coffee.jpg',
    'assets/illustrations/arch-botanical.svg',
    'assets/illustrations/map-purbalingga.svg',
  ];
  for (const file of required) {
    const stat = fs.statSync(file);
    assert.ok(stat.size > 500, `${file} must be non-empty`);
  }
});
