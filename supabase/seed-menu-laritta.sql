-- Menu Laritta Cookies (sumber: Daftar Harga Kue Laritta 2025).
-- Dibuat dari data/produk.js. Jalankan SETELAH supabase/migrasi-varian.sql (atau schema.sql terbaru).
--
-- Kalau di tabel masih ada data contoh lama (Red Velvet Cake, dst.) dan ingin diganti,
-- hapus dulu dengan menghapus tanda komentar di baris berikut:
-- delete from produk;

insert into produk (nama, kategori, harga, deskripsi, tersedia, warna, varian) values
  ('Sarang Walet', 'Aneka Kue', 36500, '', true, '#C98A2D', '[{"label":"1 Kg","harga":71500},{"label":"0,5 Kg","harga":36500},{"label":"Toples","harga":38500}]'::jsonb),
  ('Bulat Keju', 'Aneka Kue', 36500, '', true, '#E0A93B', '[{"label":"1 Kg","harga":71500},{"label":"0,5 Kg","harga":36500},{"label":"Toples","harga":38500}]'::jsonb),
  ('Ulat', 'Aneka Kue', 36500, '', true, '#B87333', '[{"label":"1 Kg","harga":71500},{"label":"0,5 Kg","harga":36500},{"label":"Toples","harga":38500}]'::jsonb),
  ('Coklat Pan', 'Aneka Kue', 38000, '', true, '#4A2E1F', '[{"label":"1 Kg","harga":75000},{"label":"0,5 Kg","harga":38000},{"label":"Toples","harga":40500}]'::jsonb),
  ('Sultana', 'Aneka Kue', 38000, '', true, '#8B4A2B', '[{"label":"1 Kg","harga":75000},{"label":"0,5 Kg","harga":38000},{"label":"Toples","harga":40500}]'::jsonb),
  ('Putsal Keju', 'Aneka Kue', 36500, '', true, '#D9A441', '[{"label":"1 Kg","harga":71500},{"label":"0,5 Kg","harga":36500},{"label":"Toples","harga":38500}]'::jsonb),
  ('Putsal Mede', 'Aneka Kue', 38000, '', true, '#B8864B', '[{"label":"1 Kg","harga":75000},{"label":"0,5 Kg","harga":38000},{"label":"Toples","harga":40000}]'::jsonb),
  ('Keju Mede', 'Keju', 40000, '', true, '#E3B04B', '[{"label":"1 Kg","harga":78000},{"label":"0,5 Kg","harga":40000},{"label":"Toples","harga":44000}]'::jsonb),
  ('Keju Gondrong', 'Keju', 39000, '', true, '#D99A2B', '[{"label":"1 Kg","harga":76000},{"label":"0,5 Kg","harga":39000},{"label":"Toples","harga":42000}]'::jsonb),
  ('Keju Semplak', 'Keju', 39000, '', true, '#CF8F3A', '[{"label":"1 Kg","harga":76000},{"label":"0,5 Kg","harga":39000},{"label":"Toples","harga":42000}]'::jsonb),
  ('Keju Murilit', 'Keju', 39000, '', true, '#E8B65A', '[{"label":"1 Kg","harga":76000},{"label":"0,5 Kg","harga":39000},{"label":"Toples","harga":42000}]'::jsonb),
  ('Letah Spesial Keju', 'Letah & Ceplok', 25500, '', true, '#F0C75E', '[{"label":"1 Kg","harga":58000},{"label":"0,5 Kg","harga":30000},{"label":"Toples","harga":25500}]'::jsonb),
  ('Letah Rainbow', 'Letah & Ceplok', 25500, '', true, '#D6457A', '[{"label":"1 Kg","harga":58000},{"label":"0,5 Kg","harga":30000},{"label":"Toples","harga":25500}]'::jsonb),
  ('Letah Coklat', 'Letah & Ceplok', 25500, '', true, '#5B3A29', '[{"label":"1 Kg","harga":58000},{"label":"0,5 Kg","harga":30000},{"label":"Toples","harga":25500}]'::jsonb),
  ('Letah Original', 'Letah & Ceplok', 25500, '', true, '#E8C98F', '[{"label":"1 Kg","harga":58000},{"label":"0,5 Kg","harga":30000},{"label":"Toples","harga":25500}]'::jsonb),
  ('Letah Glasur', 'Letah & Ceplok', 25500, '', true, '#F2A9BC', '[{"label":"1 Kg","harga":58000},{"label":"0,5 Kg","harga":30000},{"label":"Toples","harga":25500}]'::jsonb),
  ('Ceplok', 'Letah & Ceplok', 25000, '', true, '#E9A23B', '[{"label":"1 Kg","harga":56000},{"label":"0,5 Kg","harga":28500},{"label":"Toples","harga":25000}]'::jsonb),
  ('Coklat Varian Bulat', 'Coklat & Sagu', 32000, 'Kemasan toples tabung 1000 ml.', true, '#4A2E1F', '[{"label":"Toples","harga":32000}]'::jsonb),
  ('Coklat Trimit', 'Coklat & Sagu', 32000, 'Kemasan toples nuai.', true, '#6B3F1D', '[{"label":"Toples","harga":32000}]'::jsonb),
  ('Sagu Keju/Oreo', 'Coklat & Sagu', 26500, '', true, '#4B3B35', '[{"label":"1 Kg","harga":60000},{"label":"0,5 Kg","harga":31000},{"label":"Toples","harga":26500}]'::jsonb);
