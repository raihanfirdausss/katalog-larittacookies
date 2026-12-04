export function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

// Produk lama (belum punya kolom `varian`) dianggap punya satu ukuran "Satuan" dengan harga `harga`.
export function daftarVarian(produk) {
  if (Array.isArray(produk.varian) && produk.varian.length > 0) return produk.varian;
  return [{ label: "Satuan", harga: produk.harga }];
}

export function hargaMulai(produk) {
  return Math.min(...daftarVarian(produk).map((v) => v.harga));
}

// "Rp36.500 – Rp71.500", atau satu harga kalau semua ukuran sama
export function rentangHarga(produk) {
  const harga = daftarVarian(produk).map((v) => v.harga);
  const min = Math.min(...harga);
  const max = Math.max(...harga);
  return min === max ? formatRupiah(min) : `${formatRupiah(min)} – ${formatRupiah(max)}`;
}

// Menyusun pesanan + data pemesan menjadi teks WhatsApp lalu membungkusnya jadi link wa.me
// daftarKeranjang: [{ produk, varian: { label, harga }, jumlah }]
// pemesan: { nama, metode: "diambil" | "diantar", alamat, catatan }
export function buatLinkWhatsApp({ daftarKeranjang, totalHarga, nomorPenjual, pemesan }) {
  const baris = daftarKeranjang.map(
    (item, i) =>
      `${i + 1}. ${item.produk.nama} (${item.varian.label}) — ${item.jumlah} × ${formatRupiah(
        item.varian.harga
      )} = ${formatRupiah(item.varian.harga * item.jumlah)}`
  );

  const dataPemesan = [`Nama: ${pemesan.nama.trim()}`];
  if (pemesan.metode === "diantar") {
    dataPemesan.push("Pengambilan: Diantar");
    dataPemesan.push(`Alamat: ${pemesan.alamat.trim()}`);
  } else {
    dataPemesan.push("Pengambilan: Diambil");
  }
  if (pemesan.catatan && pemesan.catatan.trim()) {
    dataPemesan.push(`Catatan: ${pemesan.catatan.trim()}`);
  }

  const pesan =
    `Halo, saya ingin melakukan pemesanan.\n\n` +
    dataPemesan.join("\n") +
    `\n\nDaftar Pesanan:\n` +
    baris.join("\n") +
    `\n\nTotal: ${formatRupiah(totalHarga)}\n\n` +
    `Mohon informasi mengenai ketersediaan dan proses pemesanannya.\n` +
    `Terima kasih.`;

  return `https://wa.me/${nomorPenjual}?text=${encodeURIComponent(pesan)}`;
}
