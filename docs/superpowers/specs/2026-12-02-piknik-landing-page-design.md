# Rancangan Desain Landing Page: Piknik Coffee & Bistro

Tanggal: 2026-12-02
Lokasi Proyek: `d:\Project\Piknik-Coffee`

## 1. Tujuan & Alasan Pembuatan (Intent & Why)
Piknik Coffee & Bistro (`@piknikcoffeebistro`), sebuah kafe dan bistro populer di Jl. Letkol Isdiman No.63, Purbalingga, saat ini belum memiliki situs web resmi dan hanya mengandalkan halaman tautan `linktr.ee/piknikcoffeebistro` untuk mengarahkan pengunjung ke menu, reservasi, dan lokasi.

Landing page ini dibuat sebagai prototipe situs resmi yang utuh, cepat, dan siap pakai di perangkat mobile untuk dipromosikan (pitching) langsung kepada manajemen Piknik Coffee & Bistro. Halaman harus langsung memperlihatkan nilai tambah nyata dibanding Linktree biasa: pengunjung bisa merasakan hangatnya suasana ruang, mengecek agenda musik rutin, menelusuri kurasi menu beserta kisaran harga, melihat lokasi, hingga menyiapkan pesan reservasi meja dalam satu tempat.

## 2. Sasaran, Batasan Cakupan, dan Hal yang Dihindari

### Goals (Sasaran Utama)
- Menyajikan wajah digital yang setia pada karakter visual asli Instagram `@piknikcoffeebistro`: warna terracotta hangat, krem pasir, kayu jati, hijau tanaman tropis, serta siluet lengkung jendela khas logo mereka.
- Mengakomodasi kebiasaan mayoritas pengunjung yang membuka tautan dari bio Instagram lewat layar ponsel (tampilan mobile dirancang khusus dengan navigasi bawah ramah jempol, bukan sekadar tampilan desktop yang diperkecil).
- Memuat informasi faktual kafe: jam buka baru **07.00 - 23.00 WIB**, alamat **Jl. Letkol Isdiman No.63, Purbalingga Wetan**, program pagi **Slow Morning**, panggung **Weekdays Jamming & Sunday Music Session**, serta daftar menu dan kisaran harga nyata dari katalog publik mereka.
- Menyediakan simulasi reservasi meja yang menyusun format pesan rapi siap salin atau diteruskan ke kanal resmi mereka.
- Mendukung mode tampilan ganda yang relevan dengan konsep tempat: **Suasana Pagi (Slow Morning)** yang terang-hangat dan **Suasana Malam (Music Session)** yang teduh-akustik.

### Non-Goals (Di Luar Cakupan Saat Ini)
- Pembayaran daring (payment gateway) atau keranjang belanja pengantaran langsung.
- Sistem login pelanggan, dashboard admin, atau basis data server (backend).

### Anti-Goals (Kegagalan Desain yang Wajib Dihindari)
- Terlihat seperti template AI generik (gradien biru-ungu, bento grid tanpa alasan, kartu fitur seragam, lencana kapsul berkilau, atau klaim pemasaran hiperbolis).
- Memuat data palsu: dilarang membuat testimoni karangan, foto profil pelanggan fiktif, statistik karangan (seperti klaim jumlah pengunjung), atau nomor WhatsApp palsu yang belum dikonfirmasi pemilik.
- Elemen mati: dilarang memasang tombol atau tautan navigasi yang tidak melakukan aksi nyata.
- Kebocoran tata letak mobile: dilarang ada *horizontal overflow*, teks terpotong pada perbesaran 200%, atau tombol sentuh berukuran di bawah 44x44 piksel.

## 3. Batasan Teknis & Kepatuhan Kualitas (Constraints)
- **Teknologi:** HTML5 semantik (`lang="id"`), CSS3 modular berbasis Custom Properties, dan Vanilla JavaScript murni tanpa alat *build* (zero-build) agar mudah didemokan secara lokal maupun diunggah ke hosting statis.
- **Aset Visual (Jujur & Terhubung ke Produk):**
  - **Logo:** Menggunakan *wordmark* tipografi **Piknik Coffee & Bistro** yang dipadukan dengan ikon ilustrasi garis lengkung jendela tropis (terinspirasi profil IG mereka), disertai penanda jujur di bagian catatan prototipe bahwa file logo vektor resmi pemilik dapat langsung dipasang saat kerja sama berjalan.
  - **Gambar & Ilustrasi:** Kombinasi gambar fotografi suasana bistro/hidangan beresolusi tinggi yang disimpan lokal di `assets/images/` (agar tidak bergantung pada tautan gambar pihak ketiga yang rawan mati saat presentasi) dan ilustrasi SVG orisinal bermotif lengkung jendela kayu serta dedaunan tropis yang terhubung langsung dengan identitas ruang Piknik.
  - **Kontak Reservasi:** Karena nomor WhatsApp langsung di balik Linktree dikelola oleh admin kafe, formulir reservasi akan memvalidasi data tamu, menampilkan dialog ringkasan pesan reservasi siap salin (*Copy Pesan*), menyediakan tautan langsung ke kanal resmi `https://linktr.ee/piknikcoffeebistro`, serta menyediakan kolom opsional *Nomor WA Tujuan Demo* bila pembuat ingin memperagakan pengiriman langsung ke nomor ponsel pemilik saat tatap muka.
- **Standar Aksesibilitas & Performa:**
  - Seluruh pasangan warna teks dan latar wajib lulus standar kontras WCAG AA (minimal 4.5:1 untuk teks normal dan 3:1 untuk teks besar serta batas komponen interaktif) di mode Pagi maupun mode Malam.
  - Navigasi papan ketik penuh (`Tab`, `Shift+Tab`, `Enter`/`Space`, `Escape` untuk menutup dialog, indikator `:focus-visible` kontras tinggi, tautan *Skip to content*).
  - Gambar hero menggunakan elemen `<img>` di HTML dengan `fetchpriority="high"`, dimensi `width` dan `height` eksplisit, serta tanpa `loading="lazy"`. Gambar di bawah lipatan layar menggunakan `loading="lazy"`. Peta interaktif dimuat berdasarkan interaksi pengguna (*load on click*) dengan ruang yang sudah dipesan agar tidak terjadi pergeseran tata letak (CLS) atau pemblokiran render.
  - Menghormati pengaturan `prefers-reduced-motion: reduce`.

## 4. Pendekatan Teknis yang Dipertimbangkan (Approaches)
1. **Pendekatan 1 (Dipilih): Multi-File Statis Murni (`index.html`, `css/styles.css`, `js/app.js`, `assets/`) Tanpa Build Tool.**
   - *Alasan dipilih:* Paling ideal untuk skenario pitching ke pemilik kafe karena dapat langsung dibuka di peramban laptop tanpa instalasi, ringan di ponsel, mudah di-deploy ke GitHub Pages/Netlify untuk dikirim tautannya, dan struktur filenya bersih bila proyek berlanjut ke tahap produksi.
2. **Pendekatan 2: Single-File HTML Mandiri.**
   - *Kompromi:* Mudah dikirim sebagai satu berkas, namun mencampur ribuan baris HTML, CSS, dan JS sehingga menyulitkan perawatan lanjutan dan tetap membutuhkan aset gambar eksternal atau ukuran berkas membengkak.
3. **Pendekatan 3: Proyek Berbasis Bundler (Vite).**
   - *Kompromi:* Memberikan optimasi bundel otomatis, tetapi menambah kerumitan dependensi Node.js yang tidak diperlukan untuk landing page statis satu halaman.

## 5. Arah Desain, Dial Kehidupan Visual, dan Keputusan Utama

### Design Read & Three Dials
> Membaca halaman ini sebagai: landing page hospitality & bistro lokal untuk pengunjung kafe (mayoritas pengguna mobile dari Instagram) sekaligus prototipe pitch bisnis, dalam bahasa visual editorial hangat tropis-kayu Jawa, dengan dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

- **ENERGY 2 (Seimbang & Mengundang):** Tipografi serif berkarakter pada judul berpadu warna terracotta hangat yang langsung menyapa mata tanpa mengorbankan kemudahan membaca daftar menu dan formulir.
- **RHYTHM 3 (Komposisi Bervariasi):** Setiap bagian memiliki struktur tata letak yang berbeda sesuai isi ceritanya, menghindari pengulangan pola judul-tengah + baris kartu identik.
- **MOTION 2 (Transisi Halus Bertujuan):** Transisi tema Pagi/Malam yang mulus, kemunculan lembut saat gulir (*scroll-reveal* satu kali, bukan berulang tanpa henti) untuk memandu mata ke bagian baru, dan umpan balik tekan yang jelas pada kontrol interaktif. Semua gerakan non-esensial berhenti otomatis jika `prefers-reduced-motion: reduce` aktif.

### Alasan Satu Baris untuk Setiap Keputusan Visual (Keystone Decisions)
- **Palet Warna (2 warna inti + 1 aksen):** Dasar krem pasir `#F7F1E8` (mode Pagi) dan cokelat jati gelap `#191310` (mode Malam) dengan pendamping hijau daun teduh `#2E4A36` serta aksen tunggal terracotta `#B84A27` (Pagi) / `#E27249` (Malam) dipilih karena meniru langsung warna poster Instagram dan material kayu-tanaman di bangunan asli Piknik Coffee.
- **Tipografi:** **Fraunces** untuk judul karena lekuk serif hangatnya mencerminkan nuansa santai *bistro & slow morning*, dipasangkan dengan **Plus Jakarta Sans** untuk teks isi, harga, dan kontrol formulir agar tajam dibaca di layar ponsel berukuran kecil.
- **Motif Identitas:** Bentuk lengkung jendela atas (*arch frame*) diulang secara terukur pada bingkai foto utama, kartu agenda musik, dan ilustrasi pembatas karena mengadaptasi siluet jendela lengkung pada logo profil Instagram `@piknikcoffeebistro`.
- **Tata Letak & Urutan Bagian:** Disusun mengikuti alur keputusan pengunjung kafe di dunia nyata (Cek apakah sedang buka & suasananya cocok -> Lihat ada acara apa minggu ini -> Cek menu & kisaran harga -> Pesan meja atau buka rute jalan).
- **Spasi & Ukuran Fluid:** Menggunakan skala spasi dan tipografi `clamp()` yang menyusut proporsional di ponsel agar setiap bagian terasa lega di desktop namun padat-nyaman tanpa ruang kosong berlebihan di layar sempit.
- **Penggunaan Kartu yang Selektif:** Kartu hanya dipakai pada daftar menu (dengan pembeda tampilan antara menu andalan bergambar dan daftar menu teks agar hierarkinya jelas) serta tiket jadwal musik, sementara bagian cerita ruang disajikan dalam komposisi kolase editorial asimetris.
- **Ikon & Ilustrasi:** Ilustrasi SVG jendela kayu dan daun tropis dibuat khusus untuk memperkuat identitas nama "Piknik", sedangkan ikon fungsional (jam, lokasi, musik, tema) selalu mendampingi teks label yang jelas.

### Struktur Bagian Halaman & Reflow Responsif (3 State Lebar Layar)
Tata letak memiliki tiga kondisi lebar berdasarkan titik patah konten (ponsel satu kolom, tablet 2 kolom proporsional di kisaran ~640px-960px, dan desktop penuh di atas ~960px):

1. **Header Atas & Navigasi Bawah Mobile:**
   - Desktop/Tablet lebar: Header ringkas dengan wordmark Piknik, tautan jangkar nyata (`#suasana`, `#agenda`, `#menu`, `#reservasi`, `#lokasi`), dan tombol pengalih mode *Pagi / Malam*.
   - Ponsel: Header atas tetap tipis (hanya identitas & pengalih mode) agar tidak memakan layar, sedangkan 4 tujuan utama (*Suasana*, *Agenda*, *Menu*, *Reservasi*) pindah ke bilah navigasi bawah tetap (*bottom bar*) dengan area sentuh minimal 48px dan *padding* bawah pada halaman sehingga tidak pernah menutupi isi paling bawah.
2. **Hero Split Asimetris:**
   - Kiri: Judul utama tentang ruang kopi pagi hingga bistro malam di jantung Purbalingga, indikator status jam operasional *real-time* mengacu pada WIB (`07.00 - 23.00 WIB`), alamat singkat, serta dua CTA spesifik: **"Reservasi Meja"** (`#reservasi`) dan **"Jelajahi Menu & Harga"** (`#menu`).
   - Kanan: Foto utama teras/kopi pagi Piknik dalam bingkai lengkung jendela (`fetchpriority="high"`) dilengkapi ilustrasi garis tropis.
3. **Suasana Ruang: Dari Slow Morning ke Malam Bistro (`#suasana`):**
   - Tata letak kolase bertingkat (*staggered editorial*) yang menceritakan dua wajah tempat ini: sesi pagi (*Slow Morning* mulai 07.00 WIB dengan kopi, croissant, dan Wi-Fi nyaman untuk kerja) serta ruang kumpul keluarga/teman (*indoor* sejuk, teras *outdoor* asri, musholla, dan area parkir roda dua/empat).
4. **Panggung Musik Rutin (`#agenda`):**
   - Terinspirasi langsung dari poster feed IG mereka: **Weekdays Jamming** dan **Sunday / Special Music Session**. Ditampilkan sebagai strip tiket acara horizontal bernuansa terracotta hangat dengan tombol **"Pilih Sesi Ini untuk Reservasi"** yang otomatis mengisi preferensi agenda di formulir reservasi dan menggulir ke bawah.
5. **Kurasi Menu & Kisaran Harga (`#menu`):**
   - Dilengkapi tombol filter kategori (*Semua*, *Hidangan Bistro & Nusantara*, *Pizza & Burger*, *Kopi & Minuman*, *Camilan & Pagi*) serta kotak pencarian menu.
   - Menampilkan **Menu Sorotan** bergambar (Chicken Parmigiana, Smoked Beef Mushroom Pizza, Kopi Susu Nusantara Signature) berdampingan dengan daftar menu lengkap dan kisaran harga asli (Rp15.000 hingga Rp37.500), disertai catatan transparan bahwa harga mengikuti pembaruan buku menu di lokasi.
   - Memiliki tiga kondisi antarmuka lengkap: status *memuat* saat penyaringan disimulasikan/diinisialisasi, status *kosong* informatif dengan tombol reset saat pencarian tidak cocok, dan penanganan *galat* dengan tombol muat ulang bila sumber data menu gagal dibaca.
6. **Reservasi Meja & Lokasi (`#reservasi` & `#lokasi`):**
   - Sisi Reservasi: Formulir lengkap berlabel jelas (Nama, Tanggal, Jam Kedatangan 07.00-22.00 WIB, Jumlah Tamu, Pilihan Area Indoor/Outdoor, Agenda/Catatan, serta opsi lanjutan *Nomor WA Tujuan Demo*). Saat dikirim, sistem memvalidasi masukan secara aksesibel dan membuka dialog ringkasan pesan reservasi yang dapat disalin satu klik, dibuka ke WhatsApp (bila nomor demo diisi), atau dilanjutkan ke `linktr.ee/piknikcoffeebistro`.
   - Sisi Lokasi: Informasi alamat lengkap Jl. Letkol Isdiman No.63 Purbalingga Wetan, jam buka harian, tombol **"Buka Rute di Google Maps"**, serta pratinjau peta bergaya bersih dengan tombol **"Muat Peta Interaktif"** di tempat.
7. **Footer Editorial Ringkas:**
   - Identitas Piknik Coffee & Bistro, tautan Instagram `@piknikcoffeebistro` & Linktree resmi, jam operasional, serta keterangan jujur bahwa situs ini merupakan prototipe landing page resmi untuk ditawarkan kepada manajemen Piknik Coffee & Bistro.

## 6. Ruang Keputusan untuk Pelaksana Teknis (Left to the Builder)
- Penulisan detail nilai piksel/rem pada variabel CSS selama mematuhi kontras WCAG AA, batas ukuran sentuh 44px, dan skala fluid di ketiga rentang lebar layar.
- Pembuatan aset gambar fotografi lokal (`assets/images/`) untuk suasana teras pagi, ruang bistro hangat, dan hidangan utama, serta pembuatan kode SVG ilustrasi lengkung jendela dan tanaman tropis.
- Struktur data objek JavaScript untuk daftar menu, logika waktu WIB otomatis pada indikator jam buka, dan pengelolaan fokus papan ketik pada modal ringkasan reservasi.
