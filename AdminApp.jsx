import { useState, useEffect } from "react";
import { ambilSesiSaatIni, pantauSesi, logoutAdmin } from "./services/authService";
import { ambilSemuaProduk, tambahProduk, updateProduk, hapusProduk, ubahStok } from "./services/produkService";
import FormLogin from "./components/admin/FormLogin";
import FormProduk from "./components/admin/FormProduk";
import TabelProduk from "./components/admin/TabelProduk";

export default function AdminApp() {
  const [sesi, setSesi] = useState(undefined);
  const [produkList, setProdukList] = useState([]);
  const [produkDiedit, setProdukDiedit] = useState(null);
  const [formTerbuka, setFormTerbuka] = useState(false);
  const [stokSibuk, setStokSibuk] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    ambilSesiSaatIni().then(setSesi);
    const berhenti = pantauSesi(setSesi);
    return berhenti;
  }, []);

  useEffect(() => {
    if (sesi) muatUlangProduk();
  }, [sesi]);

  function muatUlangProduk() {
    ambilSemuaProduk().then(setProdukList).catch((err) => setError(err.message));
  }

  async function tanganiSimpan(dataForm, fotoFile) {
    if (produkDiedit) {
      await updateProduk(produkDiedit.id, dataForm, fotoFile);
    } else {
      await tambahProduk(dataForm, fotoFile);
    }
    setFormTerbuka(false);
    setProdukDiedit(null);
    muatUlangProduk();
  }

  // Tombol cepat stok: tampilan langsung berubah, lalu dikembalikan kalau penyimpanan gagal
  async function tanganiUbahStok(produk, tersediaBaru) {
    setError(null);
    setStokSibuk(produk.id);
    setProdukList((daftar) => daftar.map((p) => (p.id === produk.id ? { ...p, tersedia: tersediaBaru } : p)));
    try {
      await ubahStok(produk.id, tersediaBaru);
    } catch (err) {
      setProdukList((daftar) => daftar.map((p) => (p.id === produk.id ? { ...p, tersedia: produk.tersedia } : p)));
      setError(`Stok ${produk.nama} belum bisa diubah: ${err.message}`);
    } finally {
      setStokSibuk(null);
    }
  }

  async function tanganiHapus(produk) {
    const yakin = window.confirm(`Hapus "${produk.nama}"? Tindakan ini tidak bisa dibatalkan.`);
    if (!yakin) return;
    try {
      await hapusProduk(produk.id);
      muatUlangProduk();
    } catch (err) {
      setError(err.message);
    }
  }

  if (sesi === undefined) {
    return (
      <div className="admin">
        <p className="admin__wadah">Memuat…</p>
      </div>
    );
  }

  if (!sesi) {
    return <FormLogin onBerhasilLogin={() => {}} />;
  }

  return (
    <div className="admin">
      <div className="admin__wadah">
        <div className="admin__kepala">
          <h1 className="admin__judul judul">Kelola produk</h1>
          <button type="button" className="btn btn--garis btn--kecil" onClick={logoutAdmin}>
            Keluar
          </button>
        </div>

        {error && (
          <p className="pesan-error" role="alert">
            {error}
          </p>
        )}

        {formTerbuka ? (
          <FormProduk
            key={produkDiedit?.id ?? "baru"}
            produkDiedit={produkDiedit}
            onSimpan={tanganiSimpan}
            onBatal={() => {
              setFormTerbuka(false);
              setProdukDiedit(null);
            }}
          />
        ) : (
          <button
            type="button"
            onClick={() => setFormTerbuka(true)}
            className="btn btn--gelap form-produk"
          >
            + Tambah produk
          </button>
        )}

        <TabelProduk
          produkList={produkList}
          stokSibuk={stokSibuk}
          onUbahStok={tanganiUbahStok}
          onEdit={(p) => {
            setProdukDiedit(p);
            setFormTerbuka(true);
          }}
          onHapus={tanganiHapus}
        />
      </div>
    </div>
  );
}
