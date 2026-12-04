import { useRef, useState } from "react";
import { KATEGORI, UKURAN_PRESET } from "../../data/produk";
import { daftarVarian } from "../../utils/format";

const KATEGORI_PILIHAN = KATEGORI.filter((k) => k !== "Semua");
const UKURAN_FOTO_MAKS_MB = 15;

export default function FormProduk({ produkDiedit, onSimpan, onBatal }) {
  const [nama, setNama] = useState(produkDiedit?.nama || "");
  const [kategori, setKategori] = useState(produkDiedit?.kategori || KATEGORI_PILIHAN[0]);
  const [deskripsi, setDeskripsi] = useState(produkDiedit?.deskripsi || "");
  const [tersedia, setTersedia] = useState(produkDiedit?.tersedia ?? true);
  const [baris, setBaris] = useState(() =>
    produkDiedit
      ? daftarVarian(produkDiedit).map((v) => ({ label: v.label, harga: String(v.harga) }))
      : [{ label: UKURAN_PRESET[0], harga: "" }]
  );
  const [fotoFile, setFotoFile] = useState(null);
  const [pratinjau, setPratinjau] = useState(null);
  const [kunciInputFoto, setKunciInputFoto] = useState(0);
  const [menyimpan, setMenyimpan] = useState(false);
  const [error, setError] = useState(null);

  const pratinjauRef = useRef(null);

  function gantiPratinjau(file) {
    if (pratinjauRef.current) URL.revokeObjectURL(pratinjauRef.current);
    const url = file ? URL.createObjectURL(file) : null;
    pratinjauRef.current = url;
    setPratinjau(url);
    setFotoFile(file);
  }

  function pilihFoto(e) {
    const file = e.target.files[0] || null;
    if (file && !file.type.startsWith("image/")) {
      setError("File harus berupa gambar (JPG, PNG, atau WebP).");
      gantiPratinjau(null);
      setKunciInputFoto((k) => k + 1);
      return;
    }
    if (file && file.size > UKURAN_FOTO_MAKS_MB * 1024 * 1024) {
      setError(`Ukuran foto maksimal ${UKURAN_FOTO_MAKS_MB} MB.`);
      gantiPratinjau(null);
      setKunciInputFoto((k) => k + 1);
      return;
    }
    setError(null);
    gantiPratinjau(file);
  }

  function batalkanFotoBaru() {
    gantiPratinjau(null);
    setKunciInputFoto((k) => k + 1); // mengosongkan <input type="file">
  }

  function ubahBaris(indeks, perubahan) {
    setBaris((lama) => lama.map((b, i) => (i === indeks ? { ...b, ...perubahan } : b)));
  }

  function tambahBaris() {
    setBaris((lama) => {
      const dipakai = lama.map((b) => b.label.trim().toLowerCase());
      const saran = UKURAN_PRESET.find((u) => !dipakai.includes(u.toLowerCase())) || "";
      return [...lama, { label: saran, harga: "" }];
    });
  }

  function hapusBaris(indeks) {
    setBaris((lama) => lama.filter((_, i) => i !== indeks));
  }

  async function tanganiSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!nama.trim()) {
      setError("Nama produk wajib diisi.");
      return;
    }

    const varian = baris.map((b) => ({ label: b.label.trim(), harga: Number(b.harga) }));
    if (varian.some((v) => !v.label || !(v.harga > 0))) {
      setError("Setiap ukuran harus punya nama dan harga lebih dari 0.");
      return;
    }
    const labelUnik = new Set(varian.map((v) => v.label.toLowerCase()));
    if (labelUnik.size !== varian.length) {
      setError("Nama ukuran tidak boleh sama. Ubah salah satunya.");
      return;
    }

    setMenyimpan(true);
    try {
      await onSimpan(
        {
          nama: nama.trim(),
          kategori,
          harga: Math.min(...varian.map((v) => v.harga)), // harga termurah, tampil sebagai "Mulai Rp…"
          varian,
          deskripsi: deskripsi.trim(),
          tersedia,
        },
        fotoFile
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setMenyimpan(false);
    }
  }

  const fotoSaatIni = produkDiedit?.foto_url;
  const adaGambar = pratinjau || fotoSaatIni;

  return (
    <form onSubmit={tanganiSubmit} className="kotak form-produk">
      <h2 className="form-produk__judul judul">
        {produkDiedit ? `Edit: ${produkDiedit.nama}` : "Tambah produk baru"}
      </h2>

      <div className="baris-2">
        <div className="field">
          <label htmlFor="f-nama">Nama produk</label>
          <input id="f-nama" className="input" value={nama} onChange={(e) => setNama(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="f-kategori">Kategori</label>
          <select id="f-kategori" className="input" value={kategori} onChange={(e) => setKategori(e.target.value)}>
            {!KATEGORI_PILIHAN.includes(kategori) && <option value={kategori}>{kategori}</option>}
            {KATEGORI_PILIHAN.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="ukuran-editor">
        <legend>Ukuran dan harga</legend>
        <p className="ukuran-editor__bantuan">
          Satu baris untuk tiap ukuran yang dijual. Hapus baris untuk ukuran yang tidak tersedia.
        </p>
        <datalist id="daftar-ukuran">
          {UKURAN_PRESET.map((u) => (
            <option key={u} value={u} />
          ))}
        </datalist>

        {baris.map((b, i) => (
          <div key={i} className="ukuran-editor__baris">
            <div className="field">
              <label htmlFor={`u-label-${i}`}>Ukuran</label>
              <input
                id={`u-label-${i}`}
                className="input"
                list="daftar-ukuran"
                value={b.label}
                onChange={(e) => ubahBaris(i, { label: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor={`u-harga-${i}`}>Harga (Rp)</label>
              <input
                id={`u-harga-${i}`}
                className="input"
                type="number"
                inputMode="numeric"
                min="0"
                value={b.harga}
                onChange={(e) => ubahBaris(i, { harga: e.target.value })}
              />
            </div>
            <button
              type="button"
              className="ukuran-editor__hapus"
              onClick={() => hapusBaris(i)}
              disabled={baris.length === 1}
              aria-label={`Hapus ukuran ${b.label || i + 1}`}
            >
              ✕
            </button>
          </div>
        ))}

        <button type="button" className="btn btn--garis btn--kecil" onClick={tambahBaris}>
          + Tambah ukuran
        </button>
      </fieldset>

      <label className="cek" htmlFor="tersedia" style={{ marginTop: 0 }}>
        <input id="tersedia" type="checkbox" checked={tersedia} onChange={(e) => setTersedia(e.target.checked)} />
        Stok tersedia
      </label>

      <div className="field">
        <label htmlFor="f-deskripsi">
          Deskripsi <span className="field__opsional">(boleh dikosongkan)</span>
        </label>
        <textarea
          id="f-deskripsi"
          className="input"
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          rows={3}
        />
      </div>

      <div className="field">
        <label htmlFor="f-foto">Foto produk</label>
        <div className="foto-pratinjau">
          <div className={`foto-pratinjau__kotak${adaGambar ? " foto-pratinjau__kotak--ada" : ""}`}>
            {adaGambar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={pratinjau || fotoSaatIni} alt="Pratinjau foto produk" />
            ) : (
              <span>Belum ada foto. Katalog memakai ikon kue.</span>
            )}
          </div>
          <div className="foto-pratinjau__info">
            <strong>{pratinjau ? "Foto baru (belum disimpan)" : fotoSaatIni ? "Foto saat ini" : "Pilih foto"}</strong>
            <input
              key={kunciInputFoto}
              id="f-foto"
              type="file"
              accept="image/*"
              onChange={pilihFoto}
              style={{ display: "block", margin: "8px 0", fontSize: 14, maxWidth: "100%" }}
            />
            {pratinjau ? (
              <button type="button" className="tautan-aksi" onClick={batalkanFotoBaru} style={{ padding: "6px 0" }}>
                Batalkan foto baru
              </button>
            ) : (
              <span>
                Foto otomatis dikecilkan saat disimpan.
                {fotoSaatIni && " Kosongkan kalau tidak ingin ganti foto."}
              </span>
            )}
          </div>
        </div>
      </div>

      {error && (
        <p className="pesan-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-aksi">
        <button type="submit" disabled={menyimpan} className="btn btn--gelap">
          {menyimpan ? "Menyimpan…" : "Simpan"}
        </button>
        <button type="button" onClick={onBatal} className="btn btn--garis">
          Batal
        </button>
      </div>
    </form>
  );
}
