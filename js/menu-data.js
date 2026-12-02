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
    { id: 'bistro', label: 'Hidangan Utama' },
    { id: 'pizza-burger', label: 'Pizza & Burger' },
    { id: 'drinks', label: 'Kopi & Minuman' },
    { id: 'snacks', label: 'Pagi & Kudapan' }
  ];

  var MENU_ITEMS = [
    {
      id: 'chicken-parmigiana',
      name: 'Chicken Parmigiana',
      category: 'bistro',
      priceRange: '±Rp37.500',
      description: 'Dada ayam renyah berlapis saus tomat herba dan keju leleh, disajikan bersama kentang goreng dan sayuran segar.',
      featured: true,
      tag: 'Favorit Bistro',
      image: 'assets/images/menu-parmigiana.jpg',
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt: 'Sepiring Chicken Parmigiana dengan saus tomat keju leleh dan kentang di atas meja kayu'
    },
    {
      id: 'smoked-beef-pizza',
      name: 'Smoked Beef Mushroom Pizza',
      category: 'pizza-burger',
      priceRange: 'Rp30.000 - Rp34.000',
      description: 'Adonan tipis hangat dengan irisan daging sapi asap, jamur kancing, dan lelehan mozzarella untuk dibagi bersama.',
      featured: true,
      tag: 'Teman Kumpul',
      image: 'assets/images/menu-pizza-coffee.jpg',
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt: 'Smoked Beef Mushroom Pizza di atas papan saji kayu berdampingan dengan es kopi susu'
    },
    {
      id: 'kopi-susu-nusantara',
      name: 'Kopi Susu Nusantara Signature',
      category: 'drinks',
      priceRange: 'Rp18.000 - Rp24.000',
      description: 'Perpaduan espresso sangrai medium, susu segar dingin, dan manis legit gula aren lokal.',
      featured: true,
      tag: 'Khas Piknik',
      image: 'assets/images/hero-morning-patio.jpg',
      imageWidth: 896,
      imageHeight: 1200,
      imageAlt: 'Secangkir kopi pagi dan kue pendamping di meja kayu teras Piknik Coffee'
    },
    {
      id: 'katsu-melted-cheese',
      name: 'Chicken Katsu Melted Cheese',
      category: 'bistro',
      priceRange: '±Rp33.500',
      description: 'Ayam katsu goreng keemasan disiram saus keju gurih hangat dan pendamping nasi atau kentang.'
    },
    {
      id: 'fish-n-fries',
      name: 'Fish N Fries',
      category: 'bistro',
      priceRange: '±Rp31.000',
      description: 'Fillet ikan dori berbalut tepung renyah dengan kentang goreng dan saus tartar segar.'
    },
    {
      id: 'nasi-goreng-ricebowl',
      name: 'Nasi Goreng & Rice Bowl Nusantara',
      category: 'bistro',
      priceRange: 'Rp19.000 - Rp35.000',
      description: 'Pilihan nasi goreng bumbu rempah rumahan dan rice bowl hangat dengan lauk ayam atau sapi.'
    },
    {
      id: 'chicken-cheese-pizza',
      name: 'Chicken Cheese & Say Cheese Pizza',
      category: 'pizza-burger',
      priceRange: 'Rp30.000 - Rp34.000',
      description: 'Loyang pizza gurih dengan taburan keju berlimpah dan potongan ayam bumbu panggang.'
    },
    {
      id: 'beef-cheese-burger',
      name: 'Beef & Chicken Cheese Burger',
      category: 'pizza-burger',
      priceRange: 'Rp26.500 - Rp30.000',
      description: 'Roti bun lembut berisi patty daging panggang, lembaran keju, selada renyah, dan saus spesial.'
    },
    {
      id: 'slow-morning-latte',
      name: 'Hot Cafe Latte & Croissant Pagi',
      category: 'drinks',
      priceRange: 'Rp18.000 - Rp28.000',
      description: 'Sajian pembuka Slow Morning mulai pukul 07.00 WIB dengan seduhan espresso susu hangat.'
    },
    {
      id: 'matcha-mocktail',
      name: 'Matcha, Choco & Fresh Mocktail',
      category: 'drinks',
      priceRange: 'Rp15.000 - Rp30.000',
      description: 'Pilihan minuman non-kopi menyegarkan mulai dari matcha creamy, cokelat pekat, hingga yakult dan mocktail buah.'
    },
    {
      id: 'piknik-javanese-salad',
      name: 'Piknik & Javanese Salad',
      category: 'snacks',
      priceRange: '±Rp31.500',
      description: 'Sepiring sayuran segar renyah dengan siraman saus racikan dapur Piknik.'
    },
    {
      id: 'churros-pisang-bakar',
      name: 'Churros Klasik & Pisang Bakar',
      category: 'snacks',
      priceRange: 'Rp15.500 - Rp20.000',
      description: 'Camilan manis hangat bertabur gula kayu manis, cokelat, atau keju parut untuk teman mengobrol sore.'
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
      'Saya ingin melakukan reservasi meja dengan detail berikut:',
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
