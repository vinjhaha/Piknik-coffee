(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PiknikLogic = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MENU_CATEGORIES = [
    { id: 'all', label: 'Semua Menu' },
    { id: 'bistro', label: 'Hidangan Nusantara' },
    { id: 'western-bowl', label: 'Steak, Pasta & Bowl' },
    { id: 'drinks', label: 'Kopi & Signature' },
    { id: 'snacks', label: 'Slow Morning & Bites' }
  ];

  var MENU_ITEMS = [
    {
      id: 'chicken-steak-mac',
      name: 'Chicken Steak with Mac & Cheese',
      category: 'western-bowl',
      priceRange: '±Rp46.000',
      description: 'Steak ayam renyah bersaus gurih keju yang disajikan bersama mac and cheese lembut, potato wedges, dan salad segar.',
      featured: true,
      tag: 'Andalan Bistro',
      image: 'assets/images/menu-chicken-steak.jpg',
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt: 'Sepiring Chicken Steak berlapis keju leleh dengan potato wedges dan salad segar di meja kayu Piknik Bistro'
    },
    {
      id: 'es-kopi-susu-piknik',
      name: 'Es Kopi Susu Piknik & Slow Morning Latte',
      category: 'drinks',
      priceRange: 'Rp20.000 - Rp28.000',
      description: 'Kopi susu gula aren khas Piknik Coffee & Bistro serta seduhan latte hangat pendamping croissant pagi.',
      featured: true,
      tag: 'Khas Piknik',
      image: 'assets/images/hero-morning-patio.jpg',
      imageWidth: 896,
      imageHeight: 1200,
      imageAlt: 'Secangkir latte hangat, croissant, dan kue pendamping di meja kayu teras Piknik Coffee'
    },
    {
      id: 'nasi-sop-senerek-sate-lilit',
      name: 'Nasi Sop Senerek Sapi & Nasi Sate Lilit',
      category: 'bistro',
      priceRange: 'Rp28.000 - Rp38.000',
      description: 'Hidangan hangat berkuah kaldu sapi kacang merah khas Nusantara serta sajian nasi sate lilit berbumbu rempah di ruang bistro.',
      featured: true,
      tag: 'Khas Nusantara',
      image: 'assets/images/space-bistro-interior.jpg',
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt: 'Meja makan kayu hangat di ruang semi-terbuka Piknik Coffee dan Bistro'
    },
    {
      id: 'nasi-goreng-kari-cumi',
      name: 'Nasi Goreng Kari Sapi, Cumi Ijo & Katsu',
      category: 'bistro',
      priceRange: 'Rp25.000 - Rp31.000',
      description: 'Aneka nasi goreng bistro mulai dari bumbu kari sapi, cumi sambal ijo, seafood, hingga topping ayam katsu.'
    },
    {
      id: 'ayam-bakar-serundeng-penyet',
      name: 'Ayam Bakar, Serundeng & Penyet Sambal Matah',
      category: 'bistro',
      priceRange: 'Rp27.500 - Rp30.000',
      description: 'Olahan ayam ungkep bumbu rempah disajikan dengan nasi hangat dan pilihan sambal bawang, hijau, atau matah.'
    },
    {
      id: 'bakmie-kwetiaw-capcay',
      name: 'Bakmie, Kwetiaw & Capcay Sapi / Seafood',
      category: 'bistro',
      priceRange: 'Rp22.000 - Rp31.000',
      description: 'Masakan wajan panas berbumbu gurih dengan isian irisan daging sapi, ayam, atau hasil laut segar.'
    },
    {
      id: 'spaghetti-mac-cheese',
      name: 'Spaghetti Carbonara, Aglio Olio & Mac and Cheese',
      category: 'western-bowl',
      priceRange: 'Rp27.000 - Rp34.000',
      description: 'Ragam pasta Italia dan makaroni panggang saus keju lembut yang pas dinikmati saat kumpul sore maupun malam.'
    },
    {
      id: 'rice-bowl-bistro',
      name: 'Rice Bowl Beef Bulgogi, Chicken Matah & Dori',
      category: 'western-bowl',
      priceRange: 'Rp22.500 - Rp30.000',
      description: 'Semangkuk nasi hangat praktis dengan pilihan lauk sapi bulgogi, lada hitam, dori asam manis, atau ayam barbeque.'
    },
    {
      id: 'burger-hotdog-bistro',
      name: 'Beef Burger & Hotdog Bistro Series',
      category: 'western-bowl',
      priceRange: 'Rp25.000 - Rp32.000',
      description: 'Roti panggang lembut berisi patty daging sapi atau sosis gurih, keju lembaran, selada renyah, dan saus spesial.'
    },
    {
      id: 'signature-piknik-coffee',
      name: 'Signature Coffee (Butterscotch, Pandan & Salted Caramel)',
      category: 'drinks',
      priceRange: 'Rp22.000 - Rp28.000',
      description: 'Kreasi kopi susu racikan barista Piknik termasuk varian Butterscotch Regal, Pandan Latte, Kopi Susu Avocado, dan Cold Brew.'
    },
    {
      id: 'matcha-choco-mocktail',
      name: 'Matcha, Choco, Yakult & Mocktail Series',
      category: 'drinks',
      priceRange: 'Rp18.000 - Rp28.000',
      description: 'Minuman segar non-kopi mulai dari matcha creamy, cokelat pekat, milkshake, hingga mocktail buah dingin.'
    },
    {
      id: 'brulee-bomb-churros',
      name: 'Brulee Bomb, Churros & Tahu Walik',
      category: 'snacks',
      priceRange: 'Rp15.000 - Rp25.000',
      description: 'Kudapan gurih dan manis terlaris untuk teman mengobrol sambil menikmati panggung musik akustik.'
    },
    {
      id: 'pizza-banana-pisang-bakar',
      name: 'Pizza Banana Caramel, Pisang Bakar & Cireng',
      category: 'snacks',
      priceRange: 'Rp15.000 - Rp25.000',
      description: 'Sajian manis karamel pisang hangat, bakwan jagung renyah, dan jamur crispy pendamping kopi.'
    }
  ];

  var MUSIC_SESSIONS = [
    {
      id: 'slow-morning',
      title: 'Slow Morning at Piknik',
      schedule: 'Setiap Hari',
      timeWindow: '07.00 - 11.00 WIB',
      description: 'Pagi tenang di teras teduh dengan seduhan kopi hangat, croissant, dan koneksi Wi-Fi nyaman untuk mulai bekerja.',
      defaultTime: '08:00',
      agendaLabel: 'Slow Morning (07.00 - 11.00 WIB)'
    },
    {
      id: 'weekdays-jamming',
      title: 'Weekdays Jamming',
      schedule: 'Malam Hari Kerja',
      timeWindow: '19.30 - 22.30 WIB',
      description: 'Sesi musik akustik santai selepas jam kerja bersama musisi lokal Purbalingga dan hidangan bistro hangat.',
      defaultTime: '19:30',
      agendaLabel: 'Weekdays Jamming'
    },
    {
      id: 'sunday-music',
      title: 'Sunday & Special Music Session',
      schedule: 'Akhir Pekan & Edisi Khusus',
      timeWindow: '19.30 - 22.30 WIB',
      description: 'Penampilan vokal dan panggung musik akhir pekan untuk berkumpul bersama teman maupun keluarga.',
      defaultTime: '19:30',
      agendaLabel: 'Sunday Music Session'
    }
  ];

  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  // Offset fixed at UTC+7 because Indonesia Western Time (WIB) has no daylight saving.
  function toWibParts(date) {
    var base = date instanceof Date ? date : new Date();
    var wibDate = new Date(base.getTime() + 7 * 60 * 60 * 1000);
    return {
      year: wibDate.getUTCFullYear(),
      month: wibDate.getUTCMonth() + 1,
      day: wibDate.getUTCDate(),
      hour: wibDate.getUTCHours(),
      minute: wibDate.getUTCMinutes()
    };
  }

  function getTodayWibIso(date) {
    var p = toWibParts(date);
    return p.year + '-' + pad2(p.month) + '-' + pad2(p.day);
  }

  function getWibOpenStatus(date) {
    var p = toWibParts(date);
    var totalMinutes = p.hour * 60 + p.minute;
    var openMinutes = 7 * 60;
    var closeMinutes = 23 * 60;
    var isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;
    var wibTimeText = pad2(p.hour) + '.' + pad2(p.minute) + ' WIB';

    return {
      isOpen: isOpen,
      wibTimeText: wibTimeText,
      label: isOpen ? 'Sedang Buka Sekarang' : 'Sedang Tutup',
      detail: isOpen
        ? 'Buka hingga 23.00 WIB (' + wibTimeText + ')'
        : 'Buka kembali pukul 07.00 WIB (' + wibTimeText + ')'
    };
  }

  function filterMenuItems(items, filter) {
    var list = Array.isArray(items) ? items : [];
    var category = filter && filter.category ? filter.category : 'all';
    var query = filter && typeof filter.query === 'string' ? filter.query.trim().toLowerCase() : '';

    return list.filter(function (item) {
      var matchCategory = category === 'all' || item.category === category;
      if (!matchCategory) return false;
      if (!query) return true;
      var haystack = (item.name + ' ' + item.description + ' ' + (item.tag || '')).toLowerCase();
      return haystack.indexOf(query) !== -1;
    });
  }

  function normalizeWhatsappNumber(raw) {
    var text = typeof raw === 'string' ? raw.trim() : '';
    if (!text) {
      return { valid: true, normalized: '' };
    }
    if (!/^[+\d\s()-]+$/.test(text)) {
      return {
        valid: false,
        normalized: '',
        error: 'Nomor WhatsApp hanya boleh berisi angka (contoh: 081234567890).'
      };
    }
    var digits = text.replace(/\D/g, '');
    if (digits.indexOf('0') === 0) {
      digits = '62' + digits.slice(1);
    } else if (digits.indexOf('8') === 0) {
      digits = '62' + digits;
    }
    if (digits.length < 10 || digits.length > 15) {
      return {
        valid: false,
        normalized: '',
        error: 'Masukkan nomor WhatsApp aktif antara 10 hingga 15 digit.'
      };
    }
    return { valid: true, normalized: digits };
  }

  function parseTimeMinutes(timeStr) {
    if (typeof timeStr !== 'string' || !/^\d{2}:\d{2}$/.test(timeStr)) {
      return -1;
    }
    var parts = timeStr.split(':');
    var h = Number(parts[0]);
    var m = Number(parts[1]);
    if (h < 0 || h > 23 || m < 0 || m > 59) return -1;
    return h * 60 + m;
  }

  function validateReservation(input, todayWibIso) {
    var data = input || {};
    var errors = {};
    var today = todayWibIso || getTodayWibIso(new Date());

    var name = typeof data.name === 'string' ? data.name.trim() : '';
    if (name.length < 2) {
      errors.name = 'Mohon isi nama pemesan minimal 2 huruf.';
    }

    var date = typeof data.date === 'string' ? data.date.trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      errors.date = 'Pilih tanggal kedatangan yang valid.';
    } else if (date < today) {
      errors.date = 'Tanggal reservasi tidak boleh sebelum hari ini (' + today + ').';
    }

    var time = typeof data.time === 'string' ? data.time.trim() : '';
    var minutes = parseTimeMinutes(time);
    if (minutes < 7 * 60 || minutes > 22 * 60) {
      errors.time = 'Pilih jam kedatangan antara 07:00 hingga 22:00 WIB.';
    }

    var guestsNum = Number(data.guests);
    if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 30) {
      errors.guests = 'Jumlah tamu harus antara 1 hingga 30 orang.';
    }

    var area = typeof data.area === 'string' ? data.area.trim() : '';
    if (!area) {
      errors.area = 'Pilih preferensi area duduk.';
    }

    var waCheck = normalizeWhatsappNumber(data.demoWa);
    if (!waCheck.valid) {
      errors.demoWa = waCheck.error;
    }

    var valid = Object.keys(errors).length === 0;
    if (!valid) {
      return { valid: false, errors: errors };
    }

    var dishesList = Array.isArray(data.dishes)
      ? data.dishes.map(function (d) { return String(d).trim(); }).filter(Boolean)
      : [];

    return {
      valid: true,
      errors: {},
      clean: {
        name: name,
        date: date,
        time: time,
        guests: guestsNum,
        area: area,
        agenda: typeof data.agenda === 'string' && data.agenda.trim() ? data.agenda.trim() : 'Kunjungan Reguler',
        dishes: dishesList,
        notes: typeof data.notes === 'string' ? data.notes.trim() : '',
        demoWa: waCheck.normalized
      }
    };
  }

  function formatReservationMessage(clean) {
    var lines = [
      'Halo Admin Piknik Coffee & Bistro,',
      'Saya ingin melakukan reservasi meja di outlet Jl. Ahmad Yani dengan detail berikut:',
      '',
      'Nama Pemesan: ' + clean.name,
      'Tanggal: ' + clean.date,
      'Jam Kedatangan: ' + clean.time + ' WIB',
      'Jumlah Tamu: ' + clean.guests + ' orang',
      'Pilihan Area: ' + clean.area,
      'Sesi Kunjungan: ' + clean.agenda
    ];
    if (Array.isArray(clean.dishes) && clean.dishes.length > 0) {
      lines.push('Menu Pilihan Awal: ' + clean.dishes.join(', '));
    }
    if (clean.notes) {
      lines.push('Catatan Tambahan: ' + clean.notes);
    }
    lines.push('', 'Mohon info ketersediaan mejanya. Terima kasih.');
    return lines.join('\n');
  }

  return {
    MENU_CATEGORIES: MENU_CATEGORIES,
    MENU_ITEMS: MENU_ITEMS,
    MUSIC_SESSIONS: MUSIC_SESSIONS,
    getTodayWibIso: getTodayWibIso,
    getWibOpenStatus: getWibOpenStatus,
    filterMenuItems: filterMenuItems,
    normalizeWhatsappNumber: normalizeWhatsappNumber,
    validateReservation: validateReservation,
    formatReservationMessage: formatReservationMessage
  };
});
