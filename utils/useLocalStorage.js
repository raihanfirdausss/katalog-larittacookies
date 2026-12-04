import { useCallback, useMemo, useSyncExternalStore } from "react";

// Hook kecil untuk menyimpan state di localStorage tanpa error hydration:
// saat render di server nilainya `awal`, setelah tampil di browser langsung memakai nilai tersimpan.
// Kalau localStorage diblokir browser, data tetap disimpan di memori selama halaman terbuka.

const NAMA_EVENT = "katalog-kue:storage";
const memori = {};

function bacaMentah(kunci) {
  try {
    return window.localStorage.getItem(kunci);
  } catch {
    return memori[kunci] ?? null;
  }
}

function tulisMentah(kunci, teks) {
  memori[kunci] = teks;
  try {
    window.localStorage.setItem(kunci, teks);
  } catch {
    // diabaikan: nilai tetap ada di `memori`
  }
  window.dispatchEvent(new Event(NAMA_EVENT));
}

function berlangganan(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(NAMA_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(NAMA_EVENT, callback);
  };
}

function urai(teks, awal) {
  if (!teks) return awal;
  try {
    return JSON.parse(teks);
  } catch {
    return awal;
  }
}

// `awal` harus konstanta di luar komponen supaya referensinya stabil.
export function useLocalStorage(kunci, awal) {
  const mentah = useSyncExternalStore(
    berlangganan,
    () => bacaMentah(kunci),
    () => null
  );

  const nilai = useMemo(() => urai(mentah, awal), [mentah, awal]);

  const setNilai = useCallback(
    (pembaruan) => {
      const sekarang = urai(bacaMentah(kunci), awal);
      const baru = typeof pembaruan === "function" ? pembaruan(sekarang) : pembaruan;
      tulisMentah(kunci, JSON.stringify(baru));
    },
    [kunci, awal]
  );

  return [nilai, setNilai];
}
