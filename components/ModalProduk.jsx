import { useRef, useState } from "react";
import IkonKue from "./IkonKue";
import { useDialog } from "./useDialog";
import { daftarVarian, formatRupiah } from "../utils/format";

const JUMLAH_MAKS = 99;

// Detail produk: foto/ikon besar, pilihan ukuran, jumlah, lalu tambah ke keranjang.
export default function ModalProduk({ produk, jumlahDiKeranjang, onTutup, onTambah }) {
  const varian = daftarVarian(produk);
  const [labelDipilih, setLabelDipilih] = useState(varian[0].label);
  const [jumlah, setJumlah] = useState(1);

  const wadahRef = useRef(null);
  const tutupRef = useRef(null);
  useDialog({ aktif: true, onTutup, wadahRef, fokusAwalRef: tutupRef });

  const varianDipilih = varian.find((v) => v.label === labelDipilih) || varian[0];
  const subtotal = varianDipilih.harga * jumlah;
  const sudahDiKeranjang = jumlahDiKeranjang(varianDipilih.label);

  return (
    <div
      className="modal-latar"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onTutup();
      }}
    >
      <div
        ref={wadahRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-produk"
        tabIndex={-1}
      >
        <button ref={tutupRef} type="button" className="modal__tutup" onClick={onTutup} aria-label="Tutup detail produk">
          ✕
        </button>

        <div
          className="modal__visual"
          style={
            produk.foto_url
              ? undefined
              : { background: `color-mix(in srgb, ${produk.warna} 16%, #fffaf6)` }
          }
        >
          {produk.foto_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={produk.foto_url} alt={produk.nama} />
          ) : (
            <div className="produk__ikon">
              <IkonKue warna={produk.warna} />
            </div>
          )}
          {!produk.tersedia && <span className="produk__habis">Stok habis</span>}
        </div>

        <div className="modal__isi">
          <div className="modal__gulir">
            <p className="modal__kategori">{produk.kategori}</p>
            <h2 id="judul-produk" className="modal__nama judul">
              {produk.nama}
            </h2>
            {produk.deskripsi && <p className="modal__deskripsi">{produk.deskripsi}</p>}

            <fieldset className="ukuran">
              <legend className="ukuran__judul">Pilih ukuran</legend>
              <div className="ukuran__daftar">
                {varian.map((v) => (
                  <label
                    key={v.label}
                    className={`ukuran__opsi${v.label === varianDipilih.label ? " ukuran__opsi--aktif" : ""}`}
                  >
                    <input
                      className="sr-only"
                      type="radio"
                      name="ukuran"
                      value={v.label}
                      checked={v.label === varianDipilih.label}
                      onChange={() => setLabelDipilih(v.label)}
                    />
                    <span className="ukuran__label">{v.label}</span>
                    <span className="ukuran__harga">{formatRupiah(v.harga)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="modal__jumlah">
              <span id="label-jumlah" className="ukuran__judul">
                Jumlah
              </span>
              <div className="stepper" role="group" aria-labelledby="label-jumlah">
                <button
                  type="button"
                  onClick={() => setJumlah((j) => Math.max(1, j - 1))}
                  disabled={jumlah <= 1}
                  aria-label="Kurangi jumlah"
                >
                  −
                </button>
                <span aria-live="polite">{jumlah}</span>
                <button
                  type="button"
                  onClick={() => setJumlah((j) => Math.min(JUMLAH_MAKS, j + 1))}
                  disabled={jumlah >= JUMLAH_MAKS}
                  aria-label="Tambah jumlah"
                >
                  +
                </button>
              </div>
            </div>

            {sudahDiKeranjang > 0 && (
              <p className="modal__catatan">
                Ukuran {varianDipilih.label} sudah ada {sudahDiKeranjang} di keranjang.
              </p>
            )}
          </div>

          <div className="modal__kaki">
            {produk.tersedia ? (
              <button
                type="button"
                className="btn btn--merah btn--penuh"
                onClick={() => onTambah(produk, varianDipilih, jumlah)}
              >
                Tambah ke keranjang · {formatRupiah(subtotal)}
              </button>
            ) : (
              <button type="button" className="btn btn--nonaktif btn--penuh" disabled>
                Stok habis
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
