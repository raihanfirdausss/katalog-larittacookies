-- Migrasi: menambah kolom `varian` (ukuran + harga) ke tabel produk yang SUDAH ada.
-- Jalankan sekali di Supabase → SQL Editor.
--
-- Format isi kolom: [{"label": "1 Kg", "harga": 71500}, {"label": "0,5 Kg", "harga": 36500}, {"label": "Toples", "harga": 38500}]
-- Kolom `harga` tetap dipakai sebagai harga termurah (tampil sebagai "Mulai Rp…").
-- Produk lama yang `varian`-nya kosong tetap tampil, dengan satu ukuran "Satuan" seharga `harga`.

alter table produk
  add column if not exists varian jsonb not null default '[]'::jsonb;

alter table produk
  drop constraint if exists produk_varian_harus_array;

alter table produk
  add constraint produk_varian_harus_array check (jsonb_typeof(varian) = 'array');
