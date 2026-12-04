import { formatRupiah } from "../utils/format";

// Bar tetap di bawah layar HP: ringkasan keranjang yang selalu terjangkau jempol.
// Disembunyikan lewat CSS di layar lebar (di sana tombol Keranjang di header sudah cukup).
export default function BarKeranjang({ totalItem, totalHarga, onBuka }) {
  return (
    <div className="bar">
      <button type="button" className="bar__tombol" onClick={onBuka}>
        <span className="bar__ringkasan">
          <span className="bar__jumlah">{totalItem} item</span>
          <strong className="bar__total">{formatRupiah(totalHarga)}</strong>
        </span>
        <span className="bar__aksi">Lihat keranjang</span>
      </button>
    </div>
  );
}
