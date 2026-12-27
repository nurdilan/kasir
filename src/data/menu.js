export const CATEGORIES = [
  {
    id: 'dasar',
    short: 'Dasar',
    label: 'Kerupuk & dasar',
    heading: 'Kerupuk & dasarnya',
    note: 'Pilih minimal satu. Ini fondasi seblakmu.',
    headingBg: '#f8d57e',
  },
  {
    id: 'protein',
    short: 'Protein',
    label: 'Protein & olahan',
    heading: 'Protein & olahan',
    note: 'Biar makin kenyang, ambil sebanyak yang suka.',
    headingBg: '#f6c9b9',
  },
  {
    id: 'sayur',
    short: 'Sayur',
    label: 'Sayur & jamur',
    heading: 'Sayur & jamur',
    note: 'Sedikit segar supaya kuahnya seimbang.',
    headingBg: '#dce9d8',
  },
  {
    id: 'minuman',
    short: 'Minuman',
    label: 'Minuman',
    heading: 'Minuman pendamping',
    note: 'Opsional. Biar ada yang nurunin pedas.',
    headingBg: '#cfe4e1',
  },
];

export const MENU = [
  // Kerupuk & dasar
  {
    id: 'kerupuk-bawang',
    name: 'Kerupuk Bawang',
    desc: 'Renyah, nyerep kuah',
    price: 3000,
    category: 'dasar',
    art: 'kerupuk',
    tint: '#fde2a9',
  },
  {
    id: 'kerupuk-merah',
    name: 'Kerupuk Merah',
    desc: 'Pedas gurih, bikin nagih',
    price: 4000,
    category: 'dasar',
    art: 'kerupukMerah',
    tint: '#fbd0bd',
  },
  {
    id: 'makaroni',
    name: 'Makaroni',
    desc: 'Kenyal, pegang bumbu',
    price: 3000,
    category: 'dasar',
    art: 'makaroni',
    tint: '#fde6b0',
  },
  {
    id: 'mi-keriting',
    name: 'Mi Keriting',
    desc: 'Kenyal dan lentur',
    price: 4000,
    category: 'dasar',
    art: 'mi',
    tint: '#fce2ac',
  },
  {
    id: 'kwetiau',
    name: 'Kwetiau',
    desc: 'Lembut, licin berkuah',
    price: 4000,
    category: 'dasar',
    art: 'kwetiau',
    tint: '#f7ead3',
  },
  {
    id: 'bihun',
    name: 'Bihun',
    desc: 'Halus dan ringan',
    price: 4000,
    category: 'dasar',
    art: 'bihun',
    tint: '#f5ecdc',
  },

  // Protein & olahan
  {
    id: 'ceker-ayam',
    name: 'Ceker Ayam',
    desc: 'Empuk, dimasak sampai lembut',
    price: 4000,
    category: 'protein',
    art: 'ceker',
    tint: '#f6d2b8',
  },
  {
    id: 'telur-ayam',
    name: 'Telur Ayam',
    desc: 'Telur rebus, gurih padat',
    price: 3000,
    category: 'protein',
    art: 'telur',
    tint: '#fbe8a8',
  },
  {
    id: 'bakso-sapi',
    name: 'Bakso Sapi',
    desc: 'Kenyal, rasa sapi',
    price: 5000,
    category: 'protein',
    art: 'bakso',
    tint: '#ecd0b9',
  },
  {
    id: 'sosis-ayam',
    name: 'Sosis Ayam',
    desc: 'Gurih, potong serong',
    price: 3000,
    category: 'protein',
    art: 'sosis',
    tint: '#f9cfc3',
  },
  {
    id: 'chikuwa',
    name: 'Chikuwa',
    desc: 'Kenyal, aroma ikan',
    price: 4000,
    category: 'protein',
    art: 'chikuwa',
    tint: '#f6e0be',
  },
  {
    id: 'dumpling',
    name: 'Dumpling',
    desc: 'Isi ayam, lembut',
    price: 4000,
    category: 'protein',
    art: 'dumpling',
    tint: '#f4e6cd',
  },
  {
    id: 'otak-otak',
    name: 'Otak-otak',
    desc: 'Wangi bakar, gurih',
    price: 4000,
    category: 'protein',
    art: 'otakotak',
    tint: '#e8d2b3',
  },
  {
    id: 'batagor',
    name: 'Batagor',
    desc: 'Kriuk di luar, lembut di dalam',
    price: 5000,
    category: 'protein',
    art: 'batagor',
    tint: '#f7dfad',
  },
  {
    id: 'tahu-goreng',
    name: 'Tahu Goreng',
    desc: 'Kulit keemasan, lembut',
    price: 3000,
    category: 'protein',
    art: 'tahu',
    tint: '#fbe7a5',
  },

  // Sayur & jamur
  {
    id: 'pakcoy',
    name: 'Pakcoy',
    desc: 'Segar, batang renyah',
    price: 3000,
    category: 'sayur',
    art: 'pakcoy',
    tint: '#d9e9c8',
  },
  {
    id: 'sawi-putih',
    name: 'Sawi Putih',
    desc: 'Manis dan lembut',
    price: 2000,
    category: 'sayur',
    art: 'sawi',
    tint: '#e3eecf',
  },
  {
    id: 'kol',
    name: 'Kol',
    desc: 'Renyah, manis alami',
    price: 2000,
    category: 'sayur',
    art: 'kol',
    tint: '#e9f0d5',
  },
  {
    id: 'tauge',
    name: 'Tauge',
    desc: 'Kriuk air, segar',
    price: 2000,
    category: 'sayur',
    art: 'tauge',
    tint: '#f1ecd2',
  },
  {
    id: 'jamur-kuping',
    name: 'Jamur Kuping',
    desc: 'Kenyal, nyerep kuah',
    price: 3000,
    category: 'sayur',
    art: 'jamur',
    tint: '#ead6c0',
  },
  {
    id: 'daun-bawang',
    name: 'Daun Bawang',
    desc: 'Wangi, potong halus',
    price: 1000,
    category: 'sayur',
    art: 'daunbawang',
    tint: '#dcebc9',
  },

  // Minuman
  {
    id: 'es-teh-manis',
    name: 'Es Teh Manis',
    desc: 'Manisnya pas, dingin',
    price: 5000,
    category: 'minuman',
    art: 'esteh',
    tint: '#f5d3a3',
  },
  {
    id: 'es-jeruk',
    name: 'Es Jeruk',
    desc: 'Peras jeruk asli',
    price: 7000,
    category: 'minuman',
    art: 'esjeruk',
    tint: '#fcdfa6',
  },
  {
    id: 'air-mineral',
    name: 'Air Mineral',
    desc: 'Botol 600 ml',
    price: 4000,
    category: 'minuman',
    art: 'air',
    tint: '#d8e9e7',
  },
  {
    id: 'teh-hangat',
    name: 'Teh Hangat',
    desc: 'Teh tubruk, hangat',
    price: 4000,
    category: 'minuman',
    art: 'teh',
    tint: '#ecd4b5',
  },
];

export const MENU_BY_ID = Object.fromEntries(MENU.map((item) => [item.id, item]));

export const ISIAN_CATEGORIES = CATEGORIES.filter((cat) => cat.id !== 'minuman');
export const ALL_CATEGORIES = CATEGORIES;

export const ISIAN_COUNT = MENU.filter((item) => item.category !== 'minuman').length;

export const BOARD_PICKS = [
  { category: 'dasar', ids: ['kerupuk-bawang', 'kerupuk-merah', 'makaroni', 'mi-keriting'] },
  { category: 'protein', ids: ['ceker-ayam', 'telur-ayam', 'bakso-sapi', 'sosis-ayam', 'batagor'] },
  { category: 'sayur', ids: ['pakcoy', 'sawi-putih', 'jamur-kuping', 'daun-bawang'] },
];

export const SPICE_LEVELS = [
  { level: 0, name: 'Gurih', desc: 'Tanpa cabai, aman untuk semua.', bg: '#e2edd6' },
  { level: 1, name: 'Lada', desc: 'Hangat tipis, hampir nggak pedas.', bg: '#f4efc8' },
  { level: 2, name: 'Sedang', desc: 'Pedas ramah, bumbu tetap terasa.', bg: '#fbe2a4' },
  { level: 3, name: 'Pedas', desc: 'Keringat dikit, bikin nagih.', bg: '#f8c59a' },
  { level: 4, name: 'Nampol', desc: 'Pedas nendang, siapkan minum.', bg: '#f3a184' },
  { level: 5, name: 'Dewa', desc: 'Paling pedas di kedai. Serius.', bg: '#9f2d19' },
];

export const BROTHS = [
  {
    id: 'kaldu',
    name: 'Kaldu gurih',
    desc: 'Kuah kaldu ayam berbumbu, gurih dan ringan.',
    tint: '#f8d7a6',
  },
  {
    id: 'creamy',
    name: 'Creamy',
    desc: 'Santan dan keju, lebih pekat dan lembut.',
    tint: '#f6e8c9',
  },
  {
    id: 'oseng',
    name: 'Oseng pedas',
    desc: 'Tanpa kuah. Bumbu meresap sampai ke kerupuk.',
    tint: '#f4b79f',
  },
];

export const ORDER_TYPES = [
  {
    id: 'pickup',
    label: 'Ambil di kedai',
    desc: 'Pesan dulu, ambil saat sudah siap.',
    icon: 'bag',
  },
  {
    id: 'dinein',
    label: 'Makan di tempat',
    desc: 'Santap hangat langsung di kedai.',
    icon: 'bowl',
  },
  {
    id: 'delivery',
    label: 'Diantar',
    desc: 'Ongkir dikonfirmasi admin via WhatsApp.',
    icon: 'scooter',
  },
];

export const PAYMENTS = [
  {
    id: 'cash',
    label: 'Tunai',
    desc: 'Bayar tunai saat pesanan diserahkan.',
    icon: 'cash',
  },
  {
    id: 'qris',
    label: 'QRIS',
    desc: 'Kode QRIS dikirim admin lewat WhatsApp.',
    icon: 'qris',
  },
  {
    id: 'transfer',
    label: 'Transfer bank',
    desc: 'Nomor rekening dikirim admin lewat WhatsApp.',
    icon: 'bank',
  },
];
