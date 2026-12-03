# DESIGN.md: Sistem Identitas Visual Piknik Coffee & Bistro

## Identitas & Karakter Brand
- **Nama Brand:** Piknik Coffee & Bistro (`@piknikcoffeebistro`)
- **Lokasi Fisik:** Jl. Jenderal Ahmad Yani No.36, Kandang Gampang, Kec. Purbalingga, Kabupaten Purbalingga, Jawa Tengah
- **Jam Operasional:** Setiap hari, 07.00 s.d. 23.00 WIB
- **Kepribadian Visual:** Hangat, santai, akrab, memadukan dinding keramik terracotta hangat dan kayu jati dengan keteduhan tanaman tropis serta panggung komunitas musik akustik lokal.

## Design Read & Three Dials
Membaca halaman ini sebagai: landing page hospitality & bistro lokal untuk pengunjung kafe (mayoritas pengguna mobile dari bio Instagram) sekaligus prototipe pitch bisnis ke pemilik kafe, dalam bahasa visual editorial hangat tropis-kayu Jawa, dengan dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`
- **ENERGY 2 (Balanced):** Judul serif berlekuk hangat dan aksen terracotta langsung menyambut pengunjung dengan karakter khas poster Instagram Piknik, sementara daftar menu dan formulir tetap tenang dan mudah dipindai.
- **RHYTHM 3 (Varied):** Komposisi berganti di tiap bagian mengikuti fungsi konten: Hero split berbingkai lengkung jendela, kolase bertingkat dua waktu (*Slow Morning* & *Ruang Bistro*), strip tiket panggung musik horizontal, katalog menu interaktif (sorotan bergambar + daftar harga), serta blok reservasi-lokasi berdampingan.
- **MOTION 2 (Purposeful Transitions):** Perpindahan mulus saat mengganti suasana Pagi/Malam, *scroll-reveal* satu kali yang halus untuk menandai bagian baru saat digulir, dan umpan balik tekan nyata pada tombol. Seluruh gerak non-esensial dimatikan otomatis pada `prefers-reduced-motion: reduce`.

## Palet Warna (2 Warna Inti + 1 Aksen, Terverifikasi WCAG AA)

### Mode Pagi (`data-theme="morning"`, Default: Slow Morning)
- `--bg`: `#F7F1E8` (Krem pasir hangat berlapis tekstur serat kertas halus)
- `--surface`: `#EFE5D6` (Gading tua berlapis pola lengkung arsitektur tipis)
- `--surface-elevated`: `#FFFDF9` (Kertas bersih untuk kartu utama)
- `--input-bg`: `#F5EDE1` (Permukaan cekung hangat khusus kolom input teks; kontras `--text` > 13:1, `--border` >= 3.3:1)
- `--band-bg`: `#3A1D14` (Cokelat terracotta sangrai untuk seksi kontras tinggi berlapis garis bilah kayu vertikal)
- `--band-text`: `#FAF3EA` (Krem terang di atas `--band-bg`; kontras > 13:1 bahkan pada puncak garis tekstur)
- `--band-muted`: `#E4CFC0` (Krem pasir lembut di atas `--band-bg`; kontras > 9.2:1)
- `--text`: `#231813` (Cokelat kopi sangrai gelap; kontras > 14:1 di atas `--bg` dan `--surface`)
- `--text-muted`: `#59443A` (Cokelat tanah; kontras > 6.8:1 di atas `--bg` dan > 6.1:1 di atas `--surface`)
- `--accent`: `#AC401E` (Terracotta bata khas feed IG Piknik; kontras 5.65:1 terhadap `#FFFFFF`)
- `--accent-hover`: `#8E3215` (Terracotta tua untuk status hover/aktif)
- `--accent-contrast`: `#FFFFFF` (Putih bersih untuk teks di atas tombol terracotta)
- `--leaf`: `#2D4B37` (Hijau daun tropis teduh untuk lencana status buka; kontras > 8.5:1 terhadap `#FFFFFF`)
- `--border`: `#866D5E` (Garis batas hangat; kontras >= 3.3:1 terhadap `--bg`, `--input-bg`, dan `--surface-elevated` sesuai WCAG 1.4.11)

### Mode Malam (`data-theme="night"`: Evening Bistro & Music Session)
- `--bg`: `#18120F` (Kayu jati malam berlapis serat halus)
- `--surface`: `#241B16` (Permukaan ruang bistro teduh berlapis garis bilah halus)
- `--surface-elevated`: `#2F241E` (Permukaan kartu malam)
- `--input-bg`: `#211814` (Permukaan cekung kolom input malam; kontras `--text` > 12.5:1, `--border` >= 3.8:1)
- `--band-bg`: `#281610` (Terracotta kayu malam berlapis bilah kayu vertikal)
- `--band-text`: `#F7EFE5` (Krem terang di atas `--band-bg`; kontras > 13:1)
- `--band-muted`: `#D8C3B2` (Pasir hangat di atas `--band-bg`; kontras > 8.5:1)
- `--text`: `#F5EDE2` (Krem susu hangat; kontras > 13.5:1 di atas `--bg` dan `--surface`)
- `--text-muted`: `#CBB9A6` (Pasir terang; kontras > 7.8:1 di atas `--bg` dan > 6.5:1 di atas `--surface-elevated`)
- `--accent`: `#E57A52` (Terracotta lampu hangat; kontras 6.45:1 terhadap `#18120F`)
- `--accent-hover`: `#F08D68` (Terracotta cerah saat hover)
- `--accent-contrast`: `#18120F` (Teks gelap tajam di atas tombol terracotta malam)
- `--leaf`: `#8AB895` (Hijau daun lembut malam; kontras > 5.8:1 terhadap `#18120F`)
- `--border`: `#967F70` (Garis batas malam; kontras >= 3.5:1 terhadap `--bg`, `--input-bg`, dan `--surface-elevated`)

## Tipografi & Skala
- **Judul & Subjudul (`h1` s.d. `h4`):** `Plus Jakarta Sans` (`700` & `800`, `letter-spacing: -0.025em`), fallback `'Segoe UI', system-ui, sans-serif` agar karakter huruf dan tanda `&` tampil tegas, bersih, dan modern di layar ponsel.
- **Teks Isi, Harga, & Kontrol UI:** `Plus Jakarta Sans` (`400`, `500`, `600`), fallback `'Segoe UI', system-ui, sans-serif`.
- **Skala Fluid:** Menggunakan `clamp()` agar ukuran judul dan spasi beradaptasi mulus dari layar ponsel 360px, tablet 768px, hingga desktop 1280px tanpa teks raksasa di layar sempit.

## Motif Identitas (Identity Motif)
- **Bingkai Lengkung Jendela (Arch Window Frame):** Radius kubah atas (`border-radius: 999px 999px 20px 20px`) yang diadaptasi langsung dari ilustrasi jendela lengkung pada logo profil Instagram `@piknikcoffeebistro`, diterapkan secara terukur pada bingkai foto Hero, ornamen SVG, dan potongan tiket sesi musik.

## Alasan Satu Baris untuk Setiap Keputusan Desain (R-31)
- **Warna:** Palet krem pasir, kayu jati, hijau tropis, dan aksen tunggal terracotta diambil langsung dari warna poster *Music Session* dan elemen arsitektur di feed Instagram `@piknikcoffeebistro`.
- **Tipografi:** *Plus Jakarta Sans* dengan bobot tebal (`700`/`800`) dan jarak huruf rapat pada judul menjaga ketegasan bentuk huruf serta karakter `&` yang bersih, berpadu serasi dengan bobot reguler pada harga dan formulir di layar ponsel.
- **Tata Letak:** Urutan bagian disusun mengikuti keputusan nyata calon pengunjung (cek jam buka & suasana, lihat jadwal live music, pilih menu & kisaran harga, lalu pesan meja atau buka peta) tanpa bar nomor *eyebrow* dekoratif di atas judul.
- **Spasi:** Skala spasi proporsional berbasis `clamp()` memisahkan antarbagian secara struktural di desktop sekaligus mencegah ruang kosong memanjang berlebihan saat digulir di HP.
- **Kartu & Variasi Komposisi:** Kartu bergambar hanya diberikan pada 3 menu unggulan agar menonjol sebagai titik fokus, daftar fasilitas ruang disusun dalam kisi spesifikasi arsitektural dua kolom yang rapi tanpa simbol/kartun, sedangkan menu lainnya disajikan dalam daftar dua kolom yang ringkas dipindai.
- **Ilustrasi & Ikon:** Denah vektor lokal memandu lokasi Jl. Jenderal Ahmad Yani No.36 (Kandang Gampang, dekat Taman Kota Usman Janatin) sebelum peta interaktif dimuat, dan ikon fungsional hanya dipakai pada kontrol navigasi serta input formulir.
- **Tekstur Latar (R-07):** Garis vertikal bilah kayu (*fluted wood slats*) pada pita seksi utama meniru pagar bilah terracotta dan kisi kayu jati di foto teras asli `@piknikcoffeebistro`, sedangkan serat kertas halus serta siluet lengkung tipis pada bidang krem memberi kesan buku menu bistro cetak yang hangat.
- **Kolom Input & Pilihan Taktil (R-14):** Kolom input teks dibingkai dalam wadah cekung berikon dengan kartu pilih area duduk, penghitung jumlah tamu bertombol +/-, dan chip menu pilihan agar pengisian reservasi di ponsel terasa cepat dan tidak seperti formulir kantor yang kaku.
- **Mode Pagi & Malam:** Toggle suasana disediakan karena Piknik Coffee & Bistro menghidupi dua suasana berbeda setiap hari, mulai dari *Slow Morning* jam 07.00 WIB hingga *Music Session* malam pukul 23.00 WIB.
