-- 1. Buat tabel produk
create table if not exists produk (
  id bigint generated always as identity primary key,
  nama text not null,
  kategori text not null,
  harga integer not null check (harga >= 0), -- harga termurah, tampil sebagai "Mulai Rp…"
  deskripsi text default '',
  tersedia boolean not null default true,
  warna text default '#B33951', -- dipakai sebagai warna ikon fallback kalau foto_url kosong
  foto_url text, -- diisi otomatis setelah admin upload foto lewat Supabase Storage
  varian jsonb not null default '[]'::jsonb check (jsonb_typeof(varian) = 'array'), -- [{"label":"1 Kg","harga":71500}, ...]
  dibuat_pada timestamptz not null default now()
);

-- 2. Data awal: jalankan supabase/seed-menu-laritta.sql setelah file ini.

-- 3. Aktifkan Row Level Security (WAJIB)
alter table produk enable row level security;

-- 4. Izinkan SEMUA ORANG (termasuk pengunjung tanpa login) hanya untuk MEMBACA produk
create policy "Produk bisa dibaca siapa saja"
  on produk for select
  using (true);

-- 5. Izinkan HANYA pengguna yang sudah login (admin) untuk insert / update / delete.
create policy "Admin login bisa tambah produk"
  on produk for insert
  to authenticated
  with check (true);

create policy "Admin login bisa ubah produk"
  on produk for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin login bisa hapus produk"
  on produk for delete
  to authenticated
  using (true);
