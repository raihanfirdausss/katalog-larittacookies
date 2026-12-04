import { supabase } from "../lib/supabaseClient";
import { kompresFoto } from "../utils/gambar";

// Mengambil semua produk dari tabel `produk` di Supabase.
// Memakai select("*") supaya tetap jalan walau kolom `varian` belum dibuat (lihat supabase/migrasi-varian.sql).
export async function ambilSemuaProduk() {
  const { data, error } = await supabase
    .from("produk")
    .select("*")
    .order("id", { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

// Menambah produk baru (opsional sih).
export async function tambahProduk(produkBaru, fotoFile) {
  let foto_url = null;
  if (fotoFile) {
    foto_url = await uploadFotoProduk(fotoFile);
  }

  const { data, error } = await supabase
    .from("produk")
    .insert([{ ...produkBaru, foto_url }])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// Update produk yang sudah ada. Kalau `fotoFile` diisi, foto lama diganti yang baru.
export async function updateProduk(id, dataBaru, fotoFile) {
  const perubahan = { ...dataBaru };

  if (fotoFile) {
    perubahan.foto_url = await uploadFotoProduk(fotoFile);
  }

  const { data, error } = await supabase
    .from("produk")
    .update(perubahan)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// Mengubah status stok saja (dipakai tombol cepat di tabel admin).
export async function ubahStok(id, tersedia) {
  const { error } = await supabase.from("produk").update({ tersedia }).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function hapusProduk(id) {
  const { error } = await supabase.from("produk").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// Upload file foto ke bucket "produk-foto", kembalikan public URL-nya.
// Foto dikecilkan dulu di browser supaya ringan dimuat pengunjung.
async function uploadFotoProduk(fotoAsli) {
  const file = await kompresFoto(fotoAsli);
  const namaFile = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]+/g, "-")}`;

  const { error: errorUpload } = await supabase.storage
    .from("produk-foto")
    .upload(namaFile, file, { cacheControl: "3600", upsert: false });

  if (errorUpload) throw new Error(errorUpload.message);

  const { data } = supabase.storage.from("produk-foto").getPublicUrl(namaFile);
  return data.publicUrl;
}
