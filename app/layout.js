import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import "../styles.css";

const fontJudul = Bricolage_Grotesque({
  variable: "--font-judul-next",
  subsets: ["latin"],
  display: "swap",
});

const fontIsi = Figtree({
  variable: "--font-isi-next",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Laritta Cookies - Katalog & Pemesanan Kue",
  description:
    "Pilih kue favoritmu, masukkan ke keranjang, lalu kirim pesanan langsung ke penjual lewat WhatsApp.",
};

// viewportFit "cover" supaya bar keranjang di bawah layar HP bisa memakai safe-area (iPhone berponi)
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffaf6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${fontJudul.variable} ${fontIsi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
