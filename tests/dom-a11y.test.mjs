import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

function hexToRgb(hex) {
  const clean = hex.trim().replace(/^#/, '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseThemeVars(css, blockRegex) {
  const match = css.match(blockRegex);
  assert.ok(match, `Missing theme CSS block matching ${blockRegex}`);
  const vars = {};
  for (const m of match[1].matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})/g)) {
    vars[m[1]] = m[2];
  }
  return vars;
}

test('CSS Morning and Night palettes satisfy WCAG 2.x AA text and non-text contrast', () => {
  const css = fs.readFileSync('css/styles.css', 'utf8');
  const morning = parseThemeVars(css, /:root\s*,\s*\[data-theme="morning"\]\s*\{([\s\S]*?)\}/);
  const night = parseThemeVars(css, /\[data-theme="night"\]\s*\{([\s\S]*?)\}/);

  for (const [modeName, t] of [['morning', morning], ['night', night]]) {
    assert.ok(contrastRatio(t.text, t.bg) >= 4.5, `${modeName}: text vs bg < 4.5`);
    assert.ok(contrastRatio(t.text, t.surface) >= 4.5, `${modeName}: text vs surface < 4.5`);
    assert.ok(contrastRatio(t.text, t['surface-elevated']) >= 4.5, `${modeName}: text vs surface-elevated < 4.5`);
    assert.ok(contrastRatio(t['text-muted'], t.bg) >= 4.5, `${modeName}: text-muted vs bg < 4.5`);
    assert.ok(contrastRatio(t['text-muted'], t.surface) >= 4.5, `${modeName}: text-muted vs surface < 4.5`);
    assert.ok(contrastRatio(t['text-muted'], t['surface-elevated']) >= 4.5, `${modeName}: text-muted vs surface-elevated < 4.5`);
    assert.ok(contrastRatio(t['accent-contrast'], t.accent) >= 4.5, `${modeName}: accent-contrast vs accent < 4.5`);
    assert.ok(contrastRatio(t['leaf-contrast'], t.leaf) >= 4.5, `${modeName}: leaf-contrast vs leaf < 4.5`);
    assert.ok(contrastRatio(t.error, t.surface) >= 4.5, `${modeName}: error vs surface < 4.5`);
    assert.ok(contrastRatio(t.error, t['surface-elevated']) >= 4.5, `${modeName}: error vs surface-elevated < 4.5`);
    assert.ok(contrastRatio(t.text, t['input-bg']) >= 4.5, `${modeName}: text vs input-bg < 4.5`);
    assert.ok(contrastRatio(t['text-muted'], t['input-bg']) >= 4.5, `${modeName}: text-muted vs input-bg < 4.5`);
    assert.ok(contrastRatio(t['band-text'], t['band-bg']) >= 4.5, `${modeName}: band-text vs band-bg < 4.5`);
    assert.ok(contrastRatio(t['band-muted'], t['band-bg']) >= 4.5, `${modeName}: band-muted vs band-bg < 4.5`);
    assert.ok(contrastRatio(t.border, t.bg) >= 3.0, `${modeName}: border vs bg < 3.0`);
    assert.ok(contrastRatio(t.border, t['input-bg']) >= 3.0, `${modeName}: border vs input-bg < 3.0`);
    assert.ok(contrastRatio(t.border, t['surface-elevated']) >= 3.0, `${modeName}: border vs surface-elevated < 3.0`);
  }
});

test('index.html meets semantic, navigation, label, media, and copy hygiene gates', () => {
  const html = fs.readFileSync('index.html', 'utf8');

  assert.ok(!html.includes('\u2014'), 'index.html must not contain em dashes');
  assert.match(html, /<html[^>]*\blang="id"/i);
  assert.match(html, /<title>[^<]*Piknik Coffee &amp; Bistro[^<]*<\/title>|<title>[^<]*Piknik Coffee & Bistro[^<]*<\/title>/i);
  assert.doesNotMatch(html, /user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/i);

  for (const tag of ['header', 'nav', 'main', 'footer']) {
    assert.match(html, new RegExp(`<${tag}\\b`, 'i'), `Missing <${tag}> landmark`);
  }

  const headings = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  assert.equal(headings.filter((h) => h === 1).length, 1, 'Must have exactly one <h1>');
  for (let i = 1; i < headings.length; i++) {
    assert.ok(
      headings[i] <= headings[i - 1] + 1,
      `Skipped heading level from h${headings[i - 1]} to h${headings[i]}`
    );
  }

  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const hashLinks = [...html.matchAll(/\bhref="#([^"]*)"/g)].map((m) => m[1]);
  assert.ok(hashLinks.length >= 6, 'Expected internal anchor navigation links');
  for (const target of hashLinks) {
    assert.ok(target.length > 0, 'Empty href="#" dead link is forbidden');
    assert.ok(ids.has(target), `Anchor href="#${target}" has no matching id in index.html`);
  }

  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  assert.ok(imgTags.length >= 2, 'Expected static images in index.html');
  for (const img of imgTags) {
    assert.match(img, /\balt="[^"]*"/i, `<img> missing alt: ${img}`);
    assert.match(img, /\bwidth="\d+"/i, `<img> missing width: ${img}`);
    assert.match(img, /\bheight="\d+"/i, `<img> missing height: ${img}`);
  }

  const heroImg = imgTags.find((img) => img.includes('hero-morning-patio.jpg'));
  assert.ok(heroImg, 'Hero image must be in HTML');
  assert.match(heroImg, /\bfetchpriority="high"/i);
  assert.doesNotMatch(heroImg, /\bloading="lazy"/i);

  const labelFors = new Set([...html.matchAll(/<label\b[^>]*\bfor="([^"]+)"/gi)].map((m) => m[1]));
  const fields = [...html.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)];
  assert.ok(fields.length >= 7, 'Expected search and reservation form fields');
  for (const [, tagName, attrs] of fields) {
    if (/type="hidden"/i.test(attrs)) continue;
    const idMatch = attrs.match(/\bid="([^"]+)"/i);
    assert.ok(idMatch, `<${tagName}> is missing an id`);
    assert.ok(labelFors.has(idMatch[1]), `<${tagName} id="${idMatch[1]}"> has no matching <label for>`);
  }

  for (const fieldKey of ['name', 'date', 'time', 'guests', 'area', 'demoWa']) {
    const inputId = fieldKey === 'demoWa' ? 'res-demo-wa' : `res-${fieldKey}`;
    const errId = `err-res-${fieldKey}`;
    const inputRegex = new RegExp(`<[^>]*\\bid="${inputId}"[^>]*\\baria-describedby="[^"]*\\b${errId}\\b[^"]*"`, 'i');
    assert.match(html, inputRegex, `#${inputId} must reference #${errId} in aria-describedby`);
  }

  const themeBtnMatch = html.match(/<button\b[^>]*\bid="theme-toggle"[^>]*>/i);
  assert.ok(themeBtnMatch, 'Missing #theme-toggle');
  assert.doesNotMatch(themeBtnMatch[0], /\baria-label=/i, '#theme-toggle must rely on its visible label for WCAG 2.5.3');

  assert.doesNotMatch(html, /section-kicker|band-kicker|01\s*\/|02\s*\/|03\s*\//i, 'No numbered eyebrow slop bars above headings');
  assert.doesNotMatch(html, /arch-botanical\.svg/i, 'Facilities section must not use cartoon botanical symbol');
  assert.match(html, /class="facility-spec-grid"/i, 'Facilities section must use structured specification grid');

  assert.doesNotMatch(html, /Letkol Isdiman|Purbalingga Wetan/i, 'Must not reference Piknik Eatery (Letkol Isdiman) address');
  assert.match(html, /Ahmad Yani No\.36/i, 'Must reference Piknik Coffee & Bistro address at Jl. Jenderal Ahmad Yani No.36');
  assert.match(html, /Kandang Gampang/i, 'Must reference Kelurahan Kandang Gampang');

  const mapSvg = fs.readFileSync('assets/illustrations/map-purbalingga.svg', 'utf8');
  assert.doesNotMatch(mapSvg, /Letkol Isdiman|Purbalingga Wetan/i, 'Map SVG must not show Eatery street');
  assert.match(mapSvg, /AHMAD YANI/i, 'Map SVG must display Jl. Ahmad Yani');
  assert.match(mapSvg, /Usman Janatin/i, 'Map SVG must display nearby Usman Janatin City Park landmark');
});

test('css/styles.css enforces pointer cursors, focus-visible, reduced-motion, and 3-stage responsive layout', () => {
  const css = fs.readFileSync('css/styles.css', 'utf8');
  assert.ok(!css.includes('\u2014'), 'css/styles.css must not contain em dashes');
  assert.match(css, /cursor:\s*pointer/);
  assert.match(css, /cursor:\s*not-allowed/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);

  const widthQueries = [...css.matchAll(/@media\s*\([^)]*(?:min-width|max-width)[^)]*\)/g)];
  assert.ok(widthQueries.length >= 2, 'Expected at least 2 width breakpoints for 3-state responsive reflow');
  assert.match(
    css,
    /@media\s*\(min-width:\s*900px\)\s*\{[\s\S]*?\.desktop-nav\s*\{\s*display:\s*block;/,
    'Desktop header nav must wait until >=900px where all 5 Indonesian links fit on one row'
  );
  assert.match(css, /\.nav-list a\s*\{[\s\S]*?white-space:\s*nowrap;/, 'Nav links must not wrap mid-phrase');
  assert.match(
    css,
    /\.demo-wa-details summary\s*\{[\s\S]*?min-height:\s*4[4-9]px;/,
    '.demo-wa-details summary must meet >=44px touch target minimum'
  );
  assert.match(
    css,
    /\.demo-wa-details summary::after/,
    '.demo-wa-details summary must display an explicit disclosure indicator'
  );
  assert.match(
    css,
    /repeating-linear-gradient\(\s*90deg/,
    'css/styles.css must define vertical fluted slat background texture'
  );
  assert.match(
    css,
    /\.input-shell\b/,
    'css/styles.css must define tactile .input-shell wrappers for text inputs'
  );
  assert.doesNotMatch(css, /Fraunces/i, 'Headings must use clean modern sans instead of Fraunces swash serif');
});
