import { useEffect, useRef, useState } from "react";
import LogoToko from "./LogoToko";
import { KATEGORI } from "../data/produk";
import { ALAMAT_TOKO, KONTAK_TOKO, LOGO_HALAL, NAMA_TOKO } from "../data/konfigurasi";
import { gulirKeAtas } from "../utils/gulir";

const LINK_PETA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ALAMAT_TOKO)}`;

function Ikon({ children }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const IkonPin = () => (
  <Ikon>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </Ikon>
);

const IkonTelepon = () => (
  <Ikon>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </Ikon>
);

const IkonChat = () => (
  <Ikon>
    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
  </Ikon>
);

const IkonPanahAtas = () => (
  <Ikon>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </Ikon>
);

// Logo halal dari public/logo-halal.png beserta keterangannya.
// Keduanya disembunyikan bersama kalau file logo belum ada.
function LogoHalal() {
  const [gagal, setGagal] = useState(false);
  const gambarRef = useRef(null);

  // Gambar bisa saja sudah gagal dimuat sebelum React aktif, jadi event onError terlewat.
  useEffect(() => {
    const img = gambarRef.current;
    if (img && img.complete && img.naturalWidth === 0) setGagal(true);
  }, []);

  if (gagal) return null;
  return (
    <div className="footer__halal">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={gambarRef}
        className="footer__halal-img"
        src={LOGO_HALAL}
        alt="Logo Halal"
        onError={() => setGagal(true)}
      />
      <p className="footer__halal-teks">Bersertifikat halal</p>
    </div>
  );
}

// onPilihKategori: dipanggil saat pengunjung memilih kategori dari footer (App yang menggulir ke katalog).
export default function Footer({ onPilihKategori }) {
  const tahun = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__isi">
        <div className="footer__merek">
          <div className="footer__plat">
            <LogoToko ukuran="footer" />
          </div>
          <p className="footer__tagline judul">Kue kering dari Tasikmalaya, dibuat dengan sepenuh hati.</p>
          <p className="footer__cerita">
            {NAMA_TOKO} menyediakan aneka kue kering dalam kemasan 1 Kg, 0,5 Kg, dan toples. Pilih yang
            kamu suka, lalu kirim pesanan lewat WhatsApp.
          </p>
          <LogoHalal />
        </div>

        <div className="footer__kolom">
          <section className="footer__blok">
            <h2 className="footer__judul judul">Alamat Pabrik</h2>
            <address className="footer__alamat">
              <IkonPin />
              <span>{ALAMAT_TOKO}</span>
            </address>
            <a className="footer__tautan" href={LINK_PETA} target="_blank" rel="noopener noreferrer">
              Lihat di peta
            </a>
          </section>

          <section className="footer__blok">
            <h2 className="footer__judul judul">Hubungi Kami</h2>
            <a
              className="btn btn--gelap footer__wa"
              href={`https://wa.me/${KONTAK_TOKO.nomor}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IkonChat />
              Chat lewat WhatsApp
            </a>
            <a className="footer__kontak" href={`tel:+${KONTAK_TOKO.nomor}`}>
              <IkonTelepon />
              <span>{KONTAK_TOKO.tampil}</span>
            </a>
          </section>
        </div>

        <nav className="footer__kolom footer__jelajah" aria-labelledby="judul-jelajah">
          <h2 id="judul-jelajah" className="footer__judul judul">
            Jelajahi Kue
          </h2>
          <ul className="footer__daftar">
            {KATEGORI.map((kat) => (
              <li key={kat}>
                <button type="button" className="footer__menu" onClick={() => onPilihKategori(kat)}>
                  {kat === "Semua" ? "Semua kue" : kat}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__bawah">
        <p className="footer__hak">
          © {tahun} {NAMA_TOKO}. Pesanan dikonfirmasi penjual lewat WhatsApp.
        </p>
        <button type="button" className="footer__ke-atas" onClick={gulirKeAtas}>
          Kembali ke atas
          <IkonPanahAtas />
        </button>
      </div>
    </footer>
  );
}
