import { useEffect, useRef, useState } from "react";
import { LOGO_TOKO, NAMA_TOKO } from "../data/konfigurasi";

// Menampilkan logo dari public/logo-laritta.jpg.
// Selama file itu belum ada (atau gagal dimuat), tampil huruf awal + nama toko sebagai cadangan.
export default function LogoToko({ ukuran = "header" }) {
  const [status, setStatus] = useState("cek"); // "cek" | "ok" | "gagal"
  const gambarRef = useRef(null);

  // Gambar bisa saja sudah selesai dimuat sebelum React aktif, jadi event onLoad terlewat.
  useEffect(() => {
    const img = gambarRef.current;
    if (!img || !img.complete) return;
    setStatus(img.naturalWidth > 0 ? "ok" : "gagal");
  }, []);

  return (
    <span className={`logo logo--${ukuran}`} data-status={status}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={gambarRef}
        className="logo__img"
        src={LOGO_TOKO}
        alt={NAMA_TOKO}
        onLoad={() => setStatus("ok")}
        onError={() => setStatus("gagal")}
      />
      <span className="logo__cadangan">
        <span className="logo__huruf" aria-hidden="true">
          {NAMA_TOKO.charAt(0)}
        </span>
        <span className="logo__nama judul">{NAMA_TOKO}</span>
      </span>
    </span>
  );
}
