-- 1. Buat bucket bernama "produk-foto", diset public supaya foto bisa tampil langsung di website tanpa perlu login.
insert into storage.buckets (id, name, public)
values ('produk-foto', 'produk-foto', true)
on conflict (id) do nothing;

-- 2. Siapa saja boleh MELIHAT foto (karena bucket public untuk dibaca)
create policy "Foto produk bisa dilihat siapa saja"
  on storage.objects for select
  using (bucket_id = 'produk-foto');

-- 3. Hanya admin yang login yang boleh UPLOAD foto baru
create policy "Admin login bisa upload foto"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'produk-foto');

-- 4. Hanya admin yang login yang boleh HAPUS/GANTI foto
create policy "Admin login bisa hapus foto"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'produk-foto');

create policy "Admin login bisa update foto"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'produk-foto');