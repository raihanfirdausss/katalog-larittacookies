import { useState, useEffect, useMemo, useCallback } from "react";
import { KATEGORI } from "./data/produk";
import { ambilSemuaProduk } from "./services/produkService";
import { daftarVarian } from "./utils/format";
import { useLocalStorage } from "./utils/useLocalStorage";
import { gulirKeId } from "./utils/gulir";
import KartuProduk from "./components/KartuProduk";
import ModalProduk from "./components/ModalProduk";
import DrawerKeranjang from "./components/DrawerKeranjang";
import BarKeranjang from "./components/BarKeranjang";
import LogoToko from "./components/LogoToko";
import Footer from "./components/Footer";

// "v2": keranjang sekarang per ukuran (kunci "idProduk::labelUkuran"), format lama tidak dipakai lagi
const KUNCI_KERANJANG = "katalog-kue.keranjang.v2";
const KUNCI_PEMESAN = "katalog-kue.pemesan";
const KERANJANG_AWAL = {};
const PEMESAN_AWAL = { nama: "", metode: "diambil", alamat: "" };

const buatKunci = (idProduk, labelVarian) => `${idProduk}::${labelVarian}`;

export default function App() {
  const [produkList, setProdukList] = useState([]);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [errorMemuat, setErrorMemuat] = useState(null);

  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [keranjangTerbuka, setKeranjangTerbuka] = useState(false);
  const [produkTerpilih, setProdukTerpilih] = useState(null);
  const [toast, setToast] = useState(null);
  const [catatan, setCatatan] = useState("");

  // Keranjang & data pemesan disimpan di browser supaya tidak hilang saat tab ditutup.
  // Catatan sengaja tidak disimpan karena biasanya khusus untuk satu pesanan.
  const [keranjang, setKeranjang] = useLocalStorage(KUNCI_KERANJANG, KERANJANG_AWAL);
  const [pemesan, setPemesan] = useLocalStorage(KUNCI_PEMESAN, PEMESAN_AWAL);

  // Ambil produk dari Supabase saat pertama kali dibuka
  useEffect(() => {
    let batal = false;
    ambilSemuaProduk()
      .then((data) => {
        if (!batal) setProdukList(data);
      })
      .catch((err) => {
        if (!batal) setErrorMemuat(err.message);
      })
      .finally(() => {
        if (!batal) setSedangMemuat(false);
      });
    return () => {
      batal = true;
    };
  }, []);

  // Notifikasi singkat menghilang sendiri
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const produkTampil = useMemo(
    () =>
      kategoriAktif === "Semua"
        ? produkList
        : produkList.filter((p) => p.kategori === kategoriAktif),
    [kategoriAktif, produkList]
  );

  // Item keranjang yang produk dan ukurannya masih ada & stoknya tersedia
  const daftarKeranjang = useMemo(
    () =>
      Object.entries(keranjang)
        .filter(([, jumlah]) => jumlah > 0)
        .map(([kunci, jumlah]) => {
          const [id, ...sisa] = kunci.split("::");
          const produk = produkList.find((p) => p.id === Number(id));
          const varian = produk && daftarVarian(produk).find((v) => v.label === sisa.join("::"));
          return { kunci, produk, varian, jumlah };
        })
        .filter((item) => item.produk && item.varian && item.produk.tersedia),
    [keranjang, produkList]
  );

  const totalItemKeranjang = daftarKeranjang.reduce((total, item) => total + item.jumlah, 0);
  const totalHarga = daftarKeranjang.reduce(
    (total, item) => total + item.varian.harga * item.jumlah,
    0
  );

  const jumlahPerProduk = useMemo(() => {
    const hasil = {};
    for (const item of daftarKeranjang) {
      hasil[item.produk.id] = (hasil[item.produk.id] || 0) + item.jumlah;
    }
    return hasil;
  }, [daftarKeranjang]);

  function tambahKeKeranjang(produk, varian, jumlah) {
    const kunci = buatKunci(produk.id, varian.label);
    setKeranjang((prev) => ({ ...prev, [kunci]: (prev[kunci] || 0) + jumlah }));
    setProdukTerpilih(null);
    setToast({ pesan: `${produk.nama} (${varian.label}) masuk keranjang` });
  }

  function ubahJumlah(kunci, delta) {
    setKeranjang((prev) => ({ ...prev, [kunci]: Math.max(0, (prev[kunci] || 0) + delta) }));
  }

  function hapusDariKeranjang(kunci) {
    setKeranjang((prev) => ({ ...prev, [kunci]: 0 }));
  }

  // Pintasan kategori di footer: set filter lalu gulir ke bagian katalog
  function pilihDariFooter(kategori) {
    setKategoriAktif(kategori);
    gulirKeId("katalog");
  }

  const tutupKeranjang = useCallback(() => setKeranjangTerbuka(false), []);
  const tutupModal = useCallback(() => setProdukTerpilih(null), []);

  const jumlahDiKeranjangProduk = (produk) => (label) =>
    keranjang[buatKunci(produk.id, label)] || 0;

  return (
    <div className={`app${totalItemKeranjang > 0 ? " app--ada-bar" : ""}`}>
      <header className="topbar">
        <div className="topbar__inner">
          <div className="brand">
            <LogoToko ukuran="header" />
          </div>
          <button
            type="button"
            className="btn btn--gelap keranjang-btn"
            onClick={() => setKeranjangTerbuka(true)}
            aria-label={`Buka keranjang, ${totalItemKeranjang} item`}
          >
            Keranjang
            <span className="keranjang-btn__jumlah">{totalItemKeranjang}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1 className="hero__judul judul">
            Kue rumahan, <span>dipesan tanpa ribet.</span>
          </h1>
          <p className="hero__teks">
            Pilih kue yang kamu suka, masukkan ke keranjang, dan kirim pesanan langsung
            ke penjual lewat WhatsApp. Tidak perlu mengetik ulang daftar belanja.
          </p>
          <ol className="langkah">
            <li>Pilih kue</li>
            <li>Masukkan ke keranjang</li>
            <li>Kirim lewat WhatsApp</li>
          </ol>
        </section>

        <div id="katalog" className="filter" role="group" aria-label="Filter kategori kue">
          {KATEGORI.map((kat) => (
            <button
              key={kat}
              type="button"
              className="chip"
              aria-pressed={kategoriAktif === kat}
              onClick={() => setKategoriAktif(kat)}
            >
              {kat}
            </button>
          ))}
        </div>

        {sedangMemuat && (
          <div className="katalog" aria-busy="true" aria-label="Memuat produk">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton" />
            ))}
          </div>
        )}

        {errorMemuat && (
          <div className="pesan-status" role="alert">
            <div className="pesan-status__kotak pesan-status__kotak--error">
              Produk belum bisa dimuat: {errorMemuat}. Periksa koneksi internet atau
              pengaturan Supabase, lalu muat ulang halaman.
            </div>
          </div>
        )}

        {!sedangMemuat && !errorMemuat && produkTampil.length === 0 && (
          <div className="pesan-status">
            <div className="pesan-status__kotak">
              Belum ada kue di kategori ini. Coba pilih kategori lain.
            </div>
          </div>
        )}

        {!sedangMemuat && !errorMemuat && produkTampil.length > 0 && (
          <section className="katalog" aria-label="Daftar kue">
            {produkTampil.map((produk) => (
              <KartuProduk
                key={produk.id}
                produk={produk}
                jumlahDiKeranjang={jumlahPerProduk[produk.id] || 0}
                onBuka={() => setProdukTerpilih(produk)}
              />
            ))}
          </section>
        )}
      </main>

      <Footer onPilihKategori={pilihDariFooter} />

      {totalItemKeranjang > 0 && (
        <BarKeranjang
          totalItem={totalItemKeranjang}
          totalHarga={totalHarga}
          onBuka={() => setKeranjangTerbuka(true)}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast.pesan}
        </div>
      )}

      {produkTerpilih && (
        <ModalProduk
          key={produkTerpilih.id}
          produk={produkTerpilih}
          jumlahDiKeranjang={jumlahDiKeranjangProduk(produkTerpilih)}
          onTutup={tutupModal}
          onTambah={tambahKeKeranjang}
        />
      )}

      <DrawerKeranjang
        terbuka={keranjangTerbuka}
        onTutup={tutupKeranjang}
        daftarKeranjang={daftarKeranjang}
        totalHarga={totalHarga}
        onTambah={(kunci) => ubahJumlah(kunci, 1)}
        onKurang={(kunci) => ubahJumlah(kunci, -1)}
        onHapus={hapusDariKeranjang}
        pemesan={pemesan}
        onUbahPemesan={(perubahan) => setPemesan((prev) => ({ ...prev, ...perubahan }))}
        catatan={catatan}
        onUbahCatatan={setCatatan}
      />
    </div>
  );
}
