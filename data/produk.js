// Menu Laritta Cookies — disalin dari "Daftar Harga Kue Laritta 2025".
// Nama kategori di bawah hanya pengelompokan untuk filter di katalog; boleh diganti.
// Kalau diganti, ubah juga kolom `kategori` produk terkait di Supabase.
export const KATEGORI = ["Semua", "Aneka Kue", "Keju", "Letah & Ceplok", "Coklat & Sagu"];

// Pilihan ukuran yang disarankan di form admin
export const UKURAN_PRESET = ["1 Kg", "0,5 Kg", "Toples"];

// Ukuran dengan harga 0 di daftar harga berarti tidak dijual dalam ukuran itu, jadi dibuang.
function varian(satuKg, setengahKg, toples) {
  return [
    { label: "1 Kg", harga: satuKg },
    { label: "0,5 Kg", harga: setengahKg },
    { label: "Toples", harga: toples },
  ].filter((v) => v.harga > 0);
}

const DAFTAR = [
  // Kelompok 1 pada daftar harga
  { nama: "Sarang Walet", kategori: "Aneka Kue", warna: "#C98A2D", varian: varian(71500, 36500, 38500) },
  { nama: "Bulat Keju", kategori: "Aneka Kue", warna: "#E0A93B", varian: varian(71500, 36500, 38500) },
  { nama: "Ulat", kategori: "Aneka Kue", warna: "#B87333", varian: varian(71500, 36500, 38500) },
  { nama: "Coklat Pan", kategori: "Aneka Kue", warna: "#4A2E1F", varian: varian(75000, 38000, 40500) },
  { nama: "Sultana", kategori: "Aneka Kue", warna: "#8B4A2B", varian: varian(75000, 38000, 40500) },
  { nama: "Putsal Keju", kategori: "Aneka Kue", warna: "#D9A441", varian: varian(71500, 36500, 38500) },
  { nama: "Putsal Mede", kategori: "Aneka Kue", warna: "#B8864B", varian: varian(75000, 38000, 40000) },

  // Kelompok 2
  { nama: "Keju Mede", kategori: "Keju", warna: "#E3B04B", varian: varian(78000, 40000, 44000) },
  { nama: "Keju Gondrong", kategori: "Keju", warna: "#D99A2B", varian: varian(76000, 39000, 42000) },
  { nama: "Keju Semplak", kategori: "Keju", warna: "#CF8F3A", varian: varian(76000, 39000, 42000) },
  { nama: "Keju Murilit", kategori: "Keju", warna: "#E8B65A", varian: varian(76000, 39000, 42000) },

  // Kelompok 3
  { nama: "Letah Spesial Keju", kategori: "Letah & Ceplok", warna: "#F0C75E", varian: varian(58000, 30000, 25500) },
  { nama: "Letah Rainbow", kategori: "Letah & Ceplok", warna: "#D6457A", varian: varian(58000, 30000, 25500) },
  { nama: "Letah Coklat", kategori: "Letah & Ceplok", warna: "#5B3A29", varian: varian(58000, 30000, 25500) },
  { nama: "Letah Original", kategori: "Letah & Ceplok", warna: "#E8C98F", varian: varian(58000, 30000, 25500) },
  { nama: "Letah Glasur", kategori: "Letah & Ceplok", warna: "#F2A9BC", varian: varian(58000, 30000, 25500) },
  { nama: "Ceplok", kategori: "Letah & Ceplok", warna: "#E9A23B", varian: varian(56000, 28500, 25000) },

  // Kelompok 4
  { nama: "Coklat Varian Bulat", kategori: "Coklat & Sagu", deskripsi: "Kemasan toples tabung 1000 ml.", warna: "#4A2E1F", varian: varian(0, 0, 32000) },
  { nama: "Coklat Trimit", kategori: "Coklat & Sagu", deskripsi: "Kemasan toples nuai.", warna: "#6B3F1D", varian: varian(0, 0, 32000) },
  { nama: "Sagu Keju/Oreo", kategori: "Coklat & Sagu", warna: "#4B3B35", varian: varian(60000, 31000, 26500) },
];

// `harga` = harga termurah, dipakai untuk tampilan "Mulai Rp…" dan sebagai cadangan.
export const PRODUK = DAFTAR.map((p, i) => ({
  id: i + 1,
  deskripsi: "",
  tersedia: true,
  foto_url: null,
  ...p,
  harga: Math.min(...p.varian.map((v) => v.harga)),
}));
