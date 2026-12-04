import { daftarVarian, rentangHarga } from "../../utils/format";

export default function TabelProduk({ produkList, stokSibuk, onUbahStok, onEdit, onHapus }) {
  if (produkList.length === 0) {
    return <p className="kosong">Belum ada produk. Tekan “Tambah produk” untuk menambahkan yang pertama.</p>;
  }

  return (
    <div className="tabel-bungkus">
      <table className="tabel">
        <thead>
          <tr>
            <th scope="col">Foto</th>
            <th scope="col">Nama</th>
            <th scope="col">Harga</th>
            <th scope="col">Stok</th>
            <th scope="col">
              <span className="sr-only">Aksi</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {produkList.map((p) => (
            <tr key={p.id}>
              <td className="sel-foto">
                {p.foto_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="tabel__foto" src={p.foto_url} alt={p.nama} loading="lazy" />
                ) : (
                  <div className="tabel__foto" style={{ background: p.warna || "#f0dfd0" }} />
                )}
              </td>
              <td className="sel-nama tabel__nama">
                {p.nama}
                <span className="tabel__kategori">{p.kategori}</span>
              </td>
              <td className="sel-harga tabel__harga">
                {rentangHarga(p)}
                <span className="tabel__ukuran">{daftarVarian(p).map((v) => v.label).join(", ")}</span>
              </td>
              <td className="sel-stok">
                <button
                  type="button"
                  role="switch"
                  aria-checked={p.tersedia}
                  aria-label={`Stok ${p.nama}`}
                  className="saklar"
                  disabled={stokSibuk === p.id}
                  onClick={() => onUbahStok(p, !p.tersedia)}
                >
                  <span className="saklar__jalur">
                    <span className="saklar__bulat" />
                  </span>
                  {p.tersedia ? "Tersedia" : "Habis"}
                </button>
              </td>
              <td className="sel-aksi">
                <button type="button" className="tautan-aksi" onClick={() => onEdit(p)}>
                  Edit
                </button>
                <button type="button" className="tautan-aksi tautan-aksi--bahaya" onClick={() => onHapus(p)}>
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
