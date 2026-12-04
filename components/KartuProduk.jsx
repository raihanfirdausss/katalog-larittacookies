import IkonKue from "./IkonKue";
import { daftarVarian, formatRupiah, hargaMulai } from "../utils/format";

// Kartu hanya meringkas produk; memilih ukuran dan menambah ke keranjang dilakukan di ModalProduk.
// Seluruh kartu bisa diklik, tetapi hanya tombolnya yang menjadi satu-satunya titik fokus keyboard.
export default function KartuProduk({ produk, jumlahDiKeranjang, onBuka }) {
  const varian = daftarVarian(produk);
  const adaBeberapaUkuran = varian.length > 1;

  return (
    <article className={`produk${produk.tersedia ? "" : " produk--habis"}`}>
      <div
        className="produk__gambar"
        // Warna produk dipakai sebagai latar lembut supaya tiap kue punya nuansa sendiri
        style={
          produk.foto_url
            ? undefined
            : { background: `color-mix(in srgb, ${produk.warna} 16%, #fffaf6)` }
        }
      >
        {produk.foto_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={produk.foto_url} alt="" loading="lazy" />
        ) : (
          <div className="produk__ikon">
            <IkonKue warna={produk.warna} />
          </div>
        )}
        <span className="produk__kategori">{produk.kategori}</span>
        {!produk.tersedia && <span className="produk__habis">Stok habis</span>}
        {jumlahDiKeranjang > 0 && (
          <span className="produk__dikeranjang">{jumlahDiKeranjang} di keranjang</span>
        )}
      </div>

      <div className="produk__isi">
        <h3 className="produk__nama judul">{produk.nama}</h3>
        <p className="produk__deskripsi">
          {produk.deskripsi || (adaBeberapaUkuran ? `Ukuran: ${varian.map((v) => v.label).join(", ")}` : "")}
        </p>

        <div className="produk__bawah">
          <div className="produk__harga-wadah">
            {adaBeberapaUkuran && <span className="produk__mulai">Mulai</span>}
            <span className="produk__harga">{formatRupiah(hargaMulai(produk))}</span>
          </div>
          <button
            type="button"
            className="btn btn--gelap btn--kecil produk__cta"
            onClick={onBuka}
            aria-label={`${produk.tersedia ? "Pilih ukuran" : "Lihat"} ${produk.nama}`}
          >
            {produk.tersedia ? "Pilih" : "Lihat"}
          </button>
        </div>
      </div>
    </article>
  );
}
