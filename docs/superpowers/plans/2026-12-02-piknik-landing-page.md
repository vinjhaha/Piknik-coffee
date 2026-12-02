# Piknik Coffee & Bistro Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun landing page resmi prototipe berbasis HTML, CSS, dan Vanilla JS yang responsif di perangkat mobile untuk ditawarkan kepada manajemen Piknik Coffee & Bistro Purbalingga sebagai pengganti Linktree mereka.

**Architecture:** Aplikasi web statis multi-file tanpa alat build (*zero-build*) yang memisahkan struktur dokumen semantik (`index.html`), sistem token desain dua suasana Pagi/Malam dan tata letak responsif 3-tahap (`css/styles.css`), modul data serta logika murni yang dapat diuji otomatis (`js/menu-data.js`), serta pengikat interaksi DOM (`js/app.js`). Seluruh gambar fotografi dan ilustrasi SVG disimpan secara lokal di `assets/` agar halaman tetap utuh saat didemokan secara luring maupun daring.

**Tech Stack:** HTML5 Semantik (`lang="id"`), CSS3 Custom Properties & Fluid `clamp()`, Vanilla JavaScript (ES6+/CommonJS dual-export untuk pengujian), Node.js v26 built-in test runner (`node --test`).

**Spec:** `docs/superpowers/specs/2026-12-02-piknik-landing-page-design.md`

## Global Constraints

- Bahasa dokumen wajib Bahasa Indonesia (`<html lang="id">`) dengan gaya bahasa hangat, spesifik, dan manusiawi.
- Dilarang menggunakan karakter *em dash* (`—`) atau `--` sebagai pemisah kalimat pada seluruh teks antarmuka, pesan validasi, maupun draf pesan reservasi (`antislop` R-02).
- Dilarang mencantumkan klaim fiktif, statistik karangan, testimoni pelanggan palsu, avatar buatan, atau nomor WhatsApp palsu (`antislop` R-17, R-18, R-36, R-38).
- Data identitas wajib sesuai fakta publik: **Piknik Coffee & Bistro** (`@piknikcoffeebistro`), alamat **Jl. Letkol Isdiman No.63, Purbalingga Wetan, Kec. Purbalingga, Kabupaten Purbalingga, Jawa Tengah**, jam buka **07.00 - 23.00 WIB**, tautan resmi `https://linktr.ee/piknikcoffeebistro` dan `https://www.instagram.com/piknikcoffeebistro/`.
- Dial desain ditetapkan pada **ENERGY 2 / RHYTHM 3 / MOTION 2** (`DESIGN.md`), dengan palet maksimal 2-3 warna inti + 1 warna aksen terracotta dan kepatuhan kontras WCAG AA (>= 4.5:1 teks normal, >= 3.0:1 teks besar & batas kontrol) pada mode **Pagi (`morning`)** maupun **Malam (`night`)**.
- Tampilan mobile wajib memiliki *reflow* tersendiri (3 rentang lebar: `<640px`, `640px-960px`, `>960px`), nol *horizontal overflow*, ukuran target sentuh minimal `44x44px` dengan jarak aman, serta bilah navigasi bawah khusus layar sempit yang tidak menutupi konten bawah.
- Seluruh kontrol interaktif wajib memiliki fungsi nyata, `cursor: pointer`, label aksesibel, dukungan papan ketik penuh (`Tab`, `Enter`/`Space`, `Escape` untuk menutup dialog), indikator `:focus-visible` kontras >= 3:1, dan menghormati `prefers-reduced-motion: reduce`.
- Elemen media wajib mencantumkan atribut `width` dan `height` eksplisit; gambar hero wajib memakai `<img>` di HTML dengan `fetchpriority="high"` dan tanpa `loading="lazy"`.

## Review Focus

1. **Format nomor WhatsApp demo lokal Indonesia (`0812-3456-7890`, `+62 812...`, atau teks bukan angka):** Saat pengguna mengisi kolom opsional Nomor WA Tujuan Demo dengan awalan `08` atau spasi/strip, sistem harus menormalisasi menjadi `628...` untuk URL `https://wa.me/`, dan menolak nilai yang bukan nomor telepon valid dengan pesan teks yang jelas.
2. **Jam kedatangan reservasi di luar jam layanan (`06:30` atau `23:15`) atau tanggal masa lalu:** Pengunjung yang memilih tanggal sebelum hari ini (WIB) atau jam di luar rentang reservasi `07:00` - `22:00` WIB harus mendapat pesan validasi spesifik per kolom, bukan sekadar penanda warna.
3. **Akurasi status "Sedang Buka / Tutup" lintas zona waktu perangkat:** Perhitungan jam buka `07:00 - 23:00 WIB` harus selalu mengacu pada UTC+7 (`Asia/Jakarta`), meskipun peramban atau server pengujian berjalan dalam zona waktu UTC.
4. **Pencarian menu dengan spasi tepi, variasi huruf besar/kecil, atau kata kunci tanpa hasil (`"  kopi susu  "` vs `"sushi"`):** Pencarian harus memangkas spasi dan bersifat *case-insensitive*, serta menampilkan *empty state* yang menjelaskan penyebab dan menyediakan tombol reset satu klik saat tidak ada menu yang cocok.
5. **Presentasi tatap muka tanpa koneksi internet atau saat embed peta diblokir:** Seluruh foto, ilustrasi SVG, gaya, dan logika berjalan lokal tanpa bergantung pada jaringan luar; bagian lokasi menampilkan kartu alamat + ilustrasi peta lokal lebih dulu dan hanya memuat `<iframe>` Google Maps ketika tombol diklik.

---

### Task 1: Dokumen Arah Desain (`DESIGN.md`), Aset Gambar Lokal, dan Inisialisasi Git

**Files:**
- Create: `DESIGN.md`
- Create: `assets/images/hero-morning-patio.png`
- Create: `assets/images/space-bistro-interior.png`
- Create: `assets/images/menu-parmigiana.png`
- Create: `assets/images/menu-pizza-coffee.png`
- Create: `assets/illustrations/arch-botanical.svg`
- Create: `assets/illustrations/map-purbalingga.svg`
- Create: `tests/assets.test.mjs`

**Interfaces:**
- Produces:
  - Token warna resmi di `DESIGN.md`:
    - Mode `morning`: `--bg: #F7F1E8`, `--surface: #EFE5D6`, `--surface-elevated: #FFFDF9`, `--text: #231813`, `--text-muted: #59443A`, `--accent: #AC401E`, `--accent-contrast: #FFFFFF`, `--leaf: #2D4B37`, `--border: #8B7263`
    - Mode `night`: `--bg: #18120F`, `--surface: #241B16`, `--surface-elevated: #2F241E`, `--text: #F5EDE2`, `--text-muted: #CBB9A6`, `--accent: #E57A52`, `--accent-contrast: #18120F`, `--leaf: #7FA889`, `--border: #8F796B`
  - Empat berkas `.png` resolusi tinggi di `assets/images/` dan dua berkas `.svg` valid dengan `viewBox` di `assets/illustrations/`.

- [ ] **Step 1: Inisialisasi repositori Git lokal dan tulis tes keberadaan aset di `tests/assets.test.mjs`**

Inisialisasi `git init` di `d:\Project\Piknik-Coffee` bila belum ada. Tulis tes `node:test` di `tests/assets.test.mjs` yang memeriksa:
```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('DESIGN.md declares Design Read, dials, and R-31 decisions without em dashes', () => {
  const md = fs.readFileSync('DESIGN.md', 'utf8');
  assert.match(md, /ENERGY 2 \/ RHYTHM 3 \/ MOTION 2/);
  assert.ok(!md.includes('\u2014'), 'DESIGN.md must not contain em dashes');
});

test('all local photography and SVG illustration assets exist and are non-empty', () => {
  const required = [
    'assets/images/hero-morning-patio.png',
    'assets/images/space-bistro-interior.png',
    'assets/images/menu-parmigiana.png',
    'assets/images/menu-pizza-coffee.png',
    'assets/illustrations/arch-botanical.svg',
    'assets/illustrations/map-purbalingga.svg',
  ];
  for (const file of required) {
    const stat = fs.statSync(file);
    assert.ok(stat.size > 500, `${file} must be non-empty`);
  }
});
```

- [ ] **Step 2: Jalankan tes aset untuk memastikan masih gagal (RED)**

Run: `node --test tests/assets.test.mjs`
Expected: FAIL dengan `ENOENT: no such file or directory, open 'DESIGN.md'`

- [ ] **Step 3: Tulis `DESIGN.md`, buat 2 ilustrasi SVG lokal, dan hasilkan 4 foto bistro/menu via subagent `image-generator`**

- Tulis `DESIGN.md` berisi *Design Read*, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`, tabel token warna `morning` & `night`, tipografi (*Fraunces* + *Plus Jakarta Sans*), motif lengkung jendela atas (*arch motif*), dan alasan satu baris untuk tiap keputusan visual (`antislop` R-31).
- Buat `assets/illustrations/arch-botanical.svg` (ornamen jendela lengkung kayu jati dengan daun tropis) dan `assets/illustrations/map-purbalingga.svg` (ilustrasi peta skematis bersih area Jl. Letkol Isdiman No.63, Purbalingga Wetan dengan penanda lokasi Piknik Coffee & Bistro).
- Panggil subagent `image-generator` untuk menghasilkan keempat foto lokal (`hero-morning-patio.png` rasio 4:5, `space-bistro-interior.png` rasio 16:10, `menu-parmigiana.png` rasio 4:3, `menu-pizza-coffee.png` rasio 4:3) dengan pencahayaan alami hangat khas kafe tropis-kayu Jawa, lalu simpan ke `assets/images/`.

- [ ] **Step 4: Jalankan tes aset untuk memastikan lulus (GREEN)**

Run: `node --test tests/assets.test.mjs`
Expected: PASS (2 tests passing)

- [ ] **Step 5: Commit Task 1**

```bash
git add DESIGN.md assets/ tests/assets.test.mjs docs/
git commit -m "chore: add design system spec and local visual assets"
```

---

### Task 2: Data Menu Nyata, Kalkulator Jam Buka WIB, dan Logika Reservasi (`js/menu-data.js`)

**Files:**
- Create: `js/menu-data.js`
- Create: `tests/logic.test.mjs`

**Interfaces:**
- Produces (diekspos sebagai `window.PiknikLogic` di browser dan `module.exports` di Node.js):
  - `MENU_CATEGORIES`: array objek `{ id: 'all' | 'bistro' | 'pizza-burger' | 'drinks' | 'snacks', label: string }`
  - `MENU_ITEMS`: array objek `{ id: string, name: string, category: string, priceRange: string, description: string, featured?: boolean, image?: string, imageAlt?: string, tag?: string }` berisi menu nyata Piknik Coffee & Bistro (Chicken Parmigiana, Chicken Katsu Melted Cheese, Fish N Fries, Nasi Goreng Piknik, Smoked Beef Mushroom Pizza, Beef Cheese Burger, Kopi Susu Nusantara, Slow Morning Latte & Croissant, Piknik Javanese Salad, Churros Klasik, Pisang Bakar Keju Cokelat).
  - `MUSIC_SESSIONS`: array objek `{ id: string, title: string, schedule: string, timeWindow: string, description: string, defaultTime: string }` untuk *Slow Morning*, *Weekdays Jamming*, dan *Sunday Music Session*.
  - `getWibOpenStatus(now?: Date) -> { isOpen: boolean, wibTimeText: string, label: string, detail: string }` (jam buka 07:00 <= jam < 23:00 WIB / UTC+7).
  - `filterMenuItems(items: Array, { category?: string, query?: string }) -> Array`
  - `normalizeWhatsappNumber(raw?: string) -> { valid: boolean, normalized: string, error?: string }` (kosong -> `{ valid: true, normalized: '' }`; `0812-3456-7890` -> `6281234567890`; menolak huruf atau panjang < 10 / > 15 digit).
  - `validateReservation(formInput: { name: string, date: string, time: string, guests: string|number, area: string, notes?: string, demoWa?: string }, todayWibIso: string) -> { valid: boolean, errors: Record<string, string>, clean?: Object }` (menerima tanggal `>= todayWibIso`, jam `07:00` s.d. `22:00`, tamu `1` s.d. `30`).
  - `formatReservationMessage(cleanData: Object) -> string` (teks pesan rapi tanpa *em dash*).

- [ ] **Step 1: Tulis unit test lengkap di `tests/logic.test.mjs` (termasuk kasus Review Focus #1, #2, #3, #4)**

Tulis pengujian menggunakan `node:test` yang menguji:
- `getWibOpenStatus`: menguji `new Date('2026-12-02T23:59:00Z')` (06:59 WIB -> `isOpen: false`), `new Date('2026-12-02T00:00:00Z')` (07:00 WIB -> `isOpen: true`), `new Date('2026-12-02T15:59:00Z')` (22:59 WIB -> `isOpen: true`), dan `new Date('2026-12-02T16:00:00Z')` (23:00 WIB -> `isOpen: false`).
- `filterMenuItems`: menguji filter kategori `'pizza-burger'`, pencarian `"  kopi susu  "` dengan spasi tepi & huruf kecil/besar, serta kata kunci `"sushi"` menghasilkan array kosong `[]`.
- `normalizeWhatsappNumber`: menguji `""` (valid opsional), `"0812-3456-7890"` -> `"6281234567890"`, `"+62 812 3456 7890"` -> `"6281234567890"`, dan `"0812abc"` -> `{ valid: false }`.
- `validateReservation` & `formatReservationMessage`: menolak nama kosong, tanggal kemarin (`"2026-12-01"` saat `todayWibIso = "2026-12-02"`), jam `"06:30"` dan `"23:15"`, jumlah tamu `"0"`; meloloskan input valid dan memastikan hasil `formatReservationMessage` memuat nama, tanggal, jam, area duduk, serta bebas karakter `\u2014`.

- [ ] **Step 2: Jalankan `tests/logic.test.mjs` untuk memverifikasi kegagalan awal (RED)**

Run: `node --test tests/logic.test.mjs`
Expected: FAIL dengan `Cannot find module '../js/menu-data.js'`

- [ ] **Step 3: Implementasikan `js/menu-data.js`**

Tulis modul murni tanpa dependensi eksternal menggunakan perhitungan offset eksplisit UTC+7 (`utcMs + 7 * 3600 * 1000` dengan `getUTC*` methods agar 100% independen dari timezone OS) dan ekspor ganda untuk browser (`window.PiknikLogic`) serta Node (`module.exports`). Pastikan seluruh deskripsi menu dan pesan validasi bebas *em dash* dan buzzword AI.

- [ ] **Step 4: Jalankan `tests/logic.test.mjs` untuk memastikan seluruh tes lulus (GREEN)**

Run: `node --test tests/logic.test.mjs`
Expected: PASS (semua skenario logika lulus)

- [ ] **Step 5: Commit Task 2**

```bash
git add js/menu-data.js tests/logic.test.mjs
git commit -m "feat: add real menu catalog, WIB hours logic, and reservation validator"
```

---

### Task 3: Dokumen HTML Semantik & Stylesheet Responsif Dua Suasana (`index.html`, `css/styles.css`)

**Files:**
- Create: `index.html`
- Create: `css/styles.css`
- Create: `tests/dom-a11y.test.mjs`

**Interfaces:**
- Consumes: aset di `assets/images/*`, `assets/illustrations/*`, dan token warna dari `DESIGN.md`.
- Produces (kontrak DOM untuk `js/app.js`):
  - `<html lang="id" data-theme="morning">`
  - Tombol tema: `#theme-toggle` (`aria-pressed`, teks label mode aktif)
  - Indikator jam buka: `#open-status-badge` & `#open-status-text`
  - Bagian halaman ber-ID nyata yang cocok dengan seluruh tautan navigasi atas & bawah: `#suasana`, `#agenda`, `#menu`, `#reservasi`, `#lokasi`
  - Tombol pilih sesi musik pada `#agenda`: `[data-select-session="slow-morning" | "weekdays-jamming" | "sunday-music"]`
  - Kontrol katalog `#menu`: `#menu-category-tabs` (`role="tablist"` atau grup tombol filter `aria-pressed`), `<input id="menu-search">`, `#menu-featured-grid`, `#menu-list`, `#menu-state-loading`, `#menu-state-empty` (dengan `#menu-reset-btn`), `#menu-state-error` (dengan `#menu-retry-btn`), serta tombol simulasi uji state `#menu-simulate-error` tersembunyi/opsional via parameter atau fungsi diagnostik.
  - Formulir `#reservation-form` dengan `<label for>` eksplisit untuk `#res-name`, `#res-date`, `#res-time`, `#res-guests`, `#res-area`, `#res-agenda`, `#res-notes`, dan `<details>` opsional berisi `#res-demo-wa`, elemen galat per kolom (`#err-res-name`, dll.), serta `<dialog id="reservation-dialog">` berisi `#dialog-summary-text`, `#copy-summary-btn`, `#copy-feedback`, `#wa-direct-link`, `#linktree-fallback-link`, dan `#close-dialog-btn`.
  - Bagian `#lokasi` berisi kartu pratinjau `#map-preview-card` (dengan ilustrasi `assets/illustrations/map-purbalingga.svg`), tombol `#load-map-btn`, wadah `#map-embed-container`, dan tautan eksternal Google Maps.

- [ ] **Step 1: Tulis tes audit kontras WCAG 2.x, semantik HTML, dan aturan antislop di `tests/dom-a11y.test.mjs`**

Tulis tes otomatis di `tests/dom-a11y.test.mjs` yang menguji:
- **Rumus luminansi relatif WCAG 2.x** terhadap seluruh pasangan warna teks/latar dan batas kontrol di `css/styles.css` pada mode `morning` dan `night`: teks utama & sekunder >= `4.5`, teks tombol aksen >= `4.5`, batas kontrol/input (`--border` terhadap `--bg`/`--surface`) >= `3.0`.
- **Integritas `index.html`**:
  - Memiliki `<html lang="id"` dan `<title>` spesifik, tanpa `user-scalable=no` atau `maximum-scale=1`.
  - Memiliki landmarks `<header>`, `<nav>`, `<main id="konten-utama">`, `<footer>`, tepat satu `<h1>`, dan urutan heading tanpa lompatan level (`h1` -> `h2` -> `h3`).
  - Setiap tautan internal `href="#..."` merujuk ke `id="..."` yang benar-benar ada di `index.html` (`antislop` R-24).
  - Gambar hero memiliki `fetchpriority="high"`, atribut `width` & `height`, serta tidak memakai `loading="lazy"` (`antislop` R-40); seluruh `<img>` memiliki `alt`, `width`, dan `height`.
  - Setiap `<input>`, `<select>`, dan `<textarea>` memiliki `<label for="...">` yang cocok (`antislop` R-39).
  - Nol karakter `\u2014` (*em dash*) di `index.html` dan `css/styles.css` (`antislop` R-02).
- **Integritas `css/styles.css`**:
  - Menetapkan `cursor: pointer` pada elemen interaktif aktif dan `cursor: not-allowed` pada `:disabled` (`antislop` R-39).
  - Memiliki aturan `:focus-visible` yang jelas dan tidak menghapus outline tanpa pengganti (`antislop` R-32).
  - Memiliki `@media (prefers-reduced-motion: reduce)` (`antislop` R-39) dan minimal dua media query responsif untuk membentuk 3 rentang tata letak (ponsel, tablet, desktop).

- [ ] **Step 2: Jalankan `tests/dom-a11y.test.mjs` untuk memverifikasi kegagalan awal (RED)**

Run: `node --test tests/dom-a11y.test.mjs`
Expected: FAIL karena `index.html` dan `css/styles.css` belum dibuat.

- [ ] **Step 3: Bangun `index.html` dan `css/styles.css` sesuai spesifikasi desain**

- Muat Google Fonts (*Fraunces* dan *Plus Jakarta Sans*) secara non-blocking (`rel="preconnect"` + stylesheet dengan `display=swap` dan fallback sistem Georgia / Segoe UI agar tetap rapi saat luring).
- Bangun keenam bagian dengan ritme komposisi bervariasi (`RHYTHM 3`): Hero split asimetris berbingkai lengkung jendela, kolase editorial `#suasana` (*Slow Morning* vs *Ruang Bistro*), strip tiket poster `#agenda` (*Weekdays Jamming* & *Sunday Music Session*), katalog `#menu` (sorotan bergambar + daftar harga lengkap + wadah 3 state UI), dua kolom `#reservasi` & `#lokasi`, serta footer asimetris dengan catatan jujur prototipe.
- Terapkan *mobile bottom navigation bar* pada lebar `<768px` dengan tinggi target >= 48px dan `padding-bottom` + `env(safe-area-inset-bottom)` pada `body` agar tidak menutupi footer atau tombol formulir.

- [ ] **Step 4: Jalankan `tests/dom-a11y.test.mjs` hingga seluruh pemeriksaan lulus (GREEN)**

Run: `node --test tests/dom-a11y.test.mjs`
Expected: PASS (semua pemeriksaan kontras WCAG AA, struktur DOM, dan CSS lulus)

- [ ] **Step 5: Commit Task 3**

```bash
git add index.html css/styles.css tests/dom-a11y.test.mjs
git commit -m "feat: build semantic HTML layout and dual-theme responsive CSS"
```

---

### Task 4: Pengikat Interaksi UI, 3-State Menu, Dialog Reservasi, dan Peta On-Click (`js/app.js`)

**Files:**
- Create: `js/app.js`
- Create: `tests/ui-behavior.test.mjs`

**Interfaces:**
- Consumes: `window.PiknikLogic` dari `js/menu-data.js` dan kontrak ID elemen DOM dari `index.html`.
- Produces:
  - Pengalih mode `morning` / `night` dengan penyimpanan `localStorage` (`piknik-theme`), sinkronisasi atribut `data-theme` pada `<html>`, dan pembaruan label tombol `#theme-toggle`.
  - Pembaruan langsung indikator `#open-status-badge` berdasarkan jam WIB saat halaman dibuka.
  - Tombol `[data-select-session]` pada `#agenda` yang otomatis memilih opsi agenda dan jam default di `#reservation-form` lalu memfokuskan/menggulir ke formulir.
  - Render katalog `#menu` dengan transisi nyata untuk kondisi *loading* (`aria-busy="true"`), *empty* (beserta fungsi tombol `#menu-reset-btn`), dan *error* (ketika data menu tidak tersedia atau gagal dimuat, beserta pemulihan lewat `#menu-retry-btn`).
  - Penanganan submit `#reservation-form`: menampilkan pesan galat teks per kolom dan memindahkan fokus ke kolom pertama yang salah bila tidak valid; atau membuka `<dialog id="reservation-dialog">` (dengan fallback atribut `open` dan tombol `Escape`), menyalin draf pesan ke papan klip, merakit tautan `https://wa.me/<normalized>?text=...` bila `#res-demo-wa` diisi, serta mengembalikan fokus ke tombol submit saat dialog ditutup.
  - Tombol `#load-map-btn` yang mengganti pratinjau statis dengan `<iframe>` peta Jl. Letkol Isdiman No.63 Purbalingga secara *lazy on-click* tanpa menggeser ukuran kotak (rasio aspek tetap), dilengkapi status memuat dan tautan cadangan Google Maps.

- [ ] **Step 1: Tulis tes perilaku skrip & integrasi di `tests/ui-behavior.test.mjs` (mencakup Review Focus #5)**

Tulis tes di `tests/ui-behavior.test.mjs` yang memverifikasi:
- `js/app.js` bebas dari karakter `\u2014` (*em dash*) dan komentar dekoratif AI (`antislop-code`).
- Fungsi inisialisasi UI (`initPiknikApp(doc, win)`) dapat dipanggil terhadap struktur DOM ringan/mock di Node untuk menguji:
  1. Klik `#theme-toggle` mengubah `data-theme` dari `"morning"` ke `"night"` dan memperbarui `aria-pressed="true"`.
  2. Pencarian menu tanpa hasil menyembunyikan daftar menu dan menampilkan `#menu-state-empty`, lalu klik `#menu-reset-btn` mengosongkan input dan merender ulang daftar menu.
  3. Kondisi gagal muat data menu menampilkan `#menu-state-error`, lalu klik `#menu-retry-btn` memulihkan daftar menu.
  4. Klik tombol sesi musik `"sunday-music"` mengisi `#res-agenda` dan `#res-time`, lalu pengiriman formulir kosong memunculkan pesan galat teks pada `#err-res-name`.
  5. Klik `#load-map-btn` menyuntikkan elemen `<iframe>` berdimensi dan bertitel aksesibel ke dalam `#map-embed-container` (hanya setelah diklik, bukan saat awal muat).

- [ ] **Step 2: Jalankan `tests/ui-behavior.test.mjs` untuk memastikan gagal sebelum implementasi (RED)**

Run: `node --test tests/ui-behavior.test.mjs`
Expected: FAIL karena `js/app.js` belum ada.

- [ ] **Step 3: Implementasikan `js/app.js` dan hubungkan `<script defer>` di `index.html`**

Tulis `js/app.js` dengan fungsi `initPiknikApp(doc = document, win = window)` yang otomatis berjalan saat `DOMContentLoaded` di browser dan diekspor untuk pengujian Node. Pastikan skrip dimuat menggunakan `defer` di `index.html` (`antislop` R-40) dan komentar kode ringkas, fungsional, serta bebas dekorasi (`antislop-code`).

- [ ] **Step 4: Jalankan seluruh suite pengujian Node untuk memastikan semuanya hijau (GREEN)**

Run: `node --test`
Expected: PASS pada keempat berkas tes (`assets`, `logic`, `dom-a11y`, `ui-behavior`).

- [ ] **Step 5: Commit Task 4**

```bash
git add index.html js/app.js tests/ui-behavior.test.mjs
git commit -m "feat: wire interactive theme toggle, menu states, reservation dialog, and map"
```

---

### Task 5: Verifikasi Browser Nyata Lintas Layar & Tema + Antislop Delivery Gate

**Files:**
- Modify (bila ditemukan cacat visual/interaksi saat uji klik): `css/styles.css`, `index.html`, `js/app.js`

**Interfaces:**
- Consumes: seluruh aplikasi web statis di akar proyek `d:\Project\Piknik-Coffee`.
- Produces: aplikasi terverifikasi di browser nyata pada ukuran ponsel (`390x844`), tablet (`768x1024`), dan desktop (`1280x800`) di kedua tema, nol galat konsol, serta laporan bukti klik per elemen dan **Antislop Delivery Gate** berstatus 100% PASS.

- [ ] **Step 1: Jalankan server HTTP lokal untuk menyajikan halaman**

Jalankan server statis ringan berbasis Node.js di latar belakang (`IsDaemon: true`) pada port lokal (misalnya `http://127.0.0.1:4173`) yang melayani berkas dari `d:\Project\Piknik-Coffee`.

- [ ] **Step 2: Panggil subagent `browser` untuk uji klik menyeluruh & pemeriksaan responsif (`antislop` R-35)**

Tugaskan subagent `browser` membuka `http://127.0.0.1:4173` dan memeriksa serta mencatat hasil tiap kontrol satu per satu:
1. Desktop (`1280x800`): cek konsol bersih dari error, uji tautan navigasi atas (`#suasana`, `#agenda`, `#menu`, `#reservasi`, `#lokasi`), klik `#theme-toggle` ke mode Malam dan kembali ke Pagi, klik tombol pilih sesi pada `#agenda` (pastikan form terisi), uji filter kategori `#menu`, ketik `"sushi"` di `#menu-search` (pastikan *empty state* tampil) lalu klik `#menu-reset-btn`, kirim `#reservation-form` kosong (pastikan pesan validasi tampil), isi data valid beserta nomor WA demo `081234567890` lalu kirim (pastikan dialog terbuka, tombol salin berfungsi, tautan WA terformat ke `6281234567890`, dan `Escape` menutup dialog), serta klik `#load-map-btn` di `#lokasi`.
2. Tablet (`768x1024`): pastikan grid menyusun menjadi 2 kolom proporsional tanpa ruang renggang canggung atau tumpukan terhimpit (`antislop-layoutmobile`).
3. Mobile (`390x844`, termasuk uji zoom teks / kepadatan): pastikan `document.documentElement.scrollWidth <= window.innerWidth` (nol *horizontal scroll*), bilah navigasi bawah tampil nyaman (>= 44x44px per item) dan tidak menutupi konten paling bawah halaman, serta seluruh foto dan ilustrasi tampil utuh.

- [ ] **Step 3: Perbaiki temuan bila ada, matikan server latar belakang, dan jalankan ulang `node --test`**

Bila subagent `browser` melaporkan celah kontras, tata letak, atau fungsi, perbaiki langsung pada berkas sumber (`css/styles.css` / `index.html` / `js/app.js`), verifikasi ulang di browser, hentikan proses server daemon, lalu jalankan:
Run: `node --test`
Expected: PASS penuh tanpa regresi.

- [ ] **Step 4: Jalankan audit mandiri Antislop Delivery Gate (Block 1 s.d. Block 4 + Checklist 5 Skill Pendamping)**

Periksa setiap butir pada `antislop` Delivery Gate (Hard Gate, Purpose-Gate, Liveliness, Craftsmanship & Quality Locks) beserta checklist `antislop-ui`, `antislop-layoutmobile`, `antislop-human`, `antislop-copywriting`, dan `antislop-code`. Pastikan tidak ada satu pun status FAIL sebelum menyerahkan hasil akhir ke pengguna.

- [ ] **Step 5: Commit final bila ada penyempurnaan dari tahap verifikasi**

```bash
git status
# Jika ada perubahan perbaikan dari hasil verifikasi visual:
git add -A && git commit -m "fix: polish responsive layout and accessibility from browser verification"
```
