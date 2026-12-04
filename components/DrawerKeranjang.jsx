import { useRef, useState } from "react";
import { useDialog } from "./useDialog";
import { formatRupiah, buatLinkWhatsApp } from "../utils/format";
import { NOMOR_WHATSAPP_PENJUAL } from "../data/konfigurasi";

function periksaForm(pemesan) {
  const galat = {};
  if (!pemesan.nama.trim()) galat.nama = "Nama pemesan wajib diisi.";
  if (pemesan.metode === "diantar" && !pemesan.alamat.trim()) {
    galat.alamat = "Alamat pengantaran wajib diisi.";
  }
  return galat;
}

export default function DrawerKeranjang({
  terbuka,
  onTutup,
  daftarKeranjang,
  totalHarga,
  onTambah,
  onKurang,
  onHapus,
  pemesan,
  onUbahPemesan,
  catatan,
  onUbahCatatan,
}) {
  const [galat, setGalat] = useState({});

  const wadahRef = useRef(null);
  const tutupRef = useRef(null);
  const namaRef = useRef(null);
  const alamatRef = useRef(null);
  useDialog({ aktif: terbuka, onTutup, wadahRef, fokusAwalRef: tutupRef });

  const adaIsi = daftarKeranjang.length > 0;

  function ubahPemesan(perubahan) {
    onUbahPemesan(perubahan);
    // Hapus pesan galat untuk kolom yang sedang diperbaiki
    setGalat((lama) => {
      const baru = { ...lama };
      for (const kolom of Object.keys(perubahan)) delete baru[kolom];
      return baru;
    });
  }

  function kirimKeWhatsApp() {
    const hasil = periksaForm(pemesan);
    setGalat(hasil);

    if (hasil.nama) {
      namaRef.current?.focus();
      return;
    }
    if (hasil.alamat) {
      alamatRef.current?.focus();
      return;
    }

    const link = buatLinkWhatsApp({
      daftarKeranjang,
      totalHarga,
      nomorPenjual: NOMOR_WHATSAPP_PENJUAL,
      pemesan: { ...pemesan, catatan },
    });
    const jendela = window.open(link, "_blank");
    if (jendela) jendela.opener = null;
    else window.location.href = link; // pop-up diblokir browser
  }

  return (
    <>
      <div
        className={`overlay${terbuka ? " overlay--terbuka" : ""}`}
        onClick={onTutup}
        aria-hidden="true"
      />

      <aside
        ref={wadahRef}
        className={`drawer${terbuka ? " drawer--terbuka" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-keranjang"
        tabIndex={-1}
        inert={!terbuka}
      >
        <div className="drawer__kepala">
          <h2 id="judul-keranjang" className="drawer__judul judul">
            Keranjang pesanan
          </h2>
          <button ref={tutupRef} type="button" className="drawer__tutup" onClick={onTutup} aria-label="Tutup keranjang">
            ✕
          </button>
        </div>

        <div className="drawer__isi">
          {!adaIsi ? (
            <p className="drawer__kosong">
              Keranjang masih kosong. Pilih kue favoritmu di katalog, lalu tekan Pilih.
            </p>
          ) : (
            <>
              {daftarKeranjang.map(({ kunci, produk, varian, jumlah }) => (
                <div key={kunci} className="item">
                  <div className="item__nama">
                    {produk.nama} <span className="item__ukuran">{varian.label}</span>
                  </div>
                  <div className="item__rincian">
                    {jumlah} × {formatRupiah(varian.harga)} = {formatRupiah(varian.harga * jumlah)}
                  </div>
                  <button type="button" className="item__hapus" onClick={() => onHapus(kunci)}>
                    Hapus
                  </button>
                  <div className="stepper" role="group" aria-label={`Jumlah ${produk.nama} ${varian.label}`}>
                    <button type="button" onClick={() => onKurang(kunci)} aria-label={`Kurangi ${produk.nama} ${varian.label}`}>
                      −
                    </button>
                    <span>{jumlah}</span>
                    <button type="button" onClick={() => onTambah(kunci)} aria-label={`Tambah ${produk.nama} ${varian.label}`}>
                      +
                    </button>
                  </div>
                </div>
              ))}

              <form className="pesan-form" onSubmit={(e) => e.preventDefault()} noValidate>
                <h3 className="pesan-form__judul judul">Data pemesan</h3>

                <div className="field">
                  <label htmlFor="pemesan-nama">Nama pemesan</label>
                  <input
                    ref={namaRef}
                    id="pemesan-nama"
                    className="input"
                    value={pemesan.nama}
                    autoComplete="name"
                    aria-invalid={galat.nama ? "true" : undefined}
                    aria-describedby={galat.nama ? "galat-nama" : undefined}
                    onChange={(e) => ubahPemesan({ nama: e.target.value })}
                  />
                  {galat.nama && (
                    <p id="galat-nama" className="field__galat" role="alert">
                      {galat.nama}
                    </p>
                  )}
                </div>

                <fieldset className="field segmen">
                  <legend className="field__label">Pengambilan</legend>
                  <div className="segmen__pilihan">
                    {[
                      ["diambil", "Diambil"],
                      ["diantar", "Diantar"],
                    ].map(([nilai, label]) => (
                      <label
                        key={nilai}
                        className={`segmen__opsi${pemesan.metode === nilai ? " segmen__opsi--aktif" : ""}`}
                      >
                        <input
                          className="sr-only"
                          type="radio"
                          name="metode"
                          value={nilai}
                          checked={pemesan.metode === nilai}
                          onChange={() => ubahPemesan({ metode: nilai })}
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {pemesan.metode === "diantar" && (
                  <div className="field">
                    <label htmlFor="pemesan-alamat">Alamat pengantaran</label>
                    <textarea
                      ref={alamatRef}
                      id="pemesan-alamat"
                      className="input"
                      rows={3}
                      value={pemesan.alamat}
                      autoComplete="street-address"
                      aria-invalid={galat.alamat ? "true" : undefined}
                      aria-describedby={galat.alamat ? "galat-alamat" : undefined}
                      onChange={(e) => ubahPemesan({ alamat: e.target.value })}
                    />
                    {galat.alamat && (
                      <p id="galat-alamat" className="field__galat" role="alert">
                        {galat.alamat}
                      </p>
                    )}
                  </div>
                )}

                <div className="field">
                  <label htmlFor="pemesan-catatan">
                    Catatan <span className="field__opsional">(boleh dikosongkan)</span>
                  </label>
                  <textarea
                    id="pemesan-catatan"
                    className="input"
                    rows={2}
                    value={catatan}
                    onChange={(e) => onUbahCatatan(e.target.value)}
                  />
                </div>
              </form>
            </>
          )}
        </div>

        <div className="drawer__kaki">
          <div className="drawer__total">
            <span>Total</span>
            <strong>{formatRupiah(totalHarga)}</strong>
          </div>

          {adaIsi ? (
            <button type="button" className="btn btn--merah btn--penuh" onClick={kirimKeWhatsApp}>
              Pesan lewat WhatsApp
            </button>
          ) : (
            <div className="btn btn--nonaktif btn--penuh" aria-disabled="true">
              Pesan lewat WhatsApp
            </div>
          )}

          <p className="drawer__catatan">
            Pesan tidak terkirim otomatis. WhatsApp akan terbuka dengan teks yang sudah
            terisi, kamu tetap perlu menekan tombol kirim.
          </p>
        </div>
      </aside>
    </>
  );
}
