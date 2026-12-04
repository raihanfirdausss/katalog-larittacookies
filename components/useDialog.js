import { useEffect, useEffectEvent } from "react";

let jumlahDialogTerbuka = 0;

const SELECTOR_FOKUS =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Perilaku standar dialog: Esc untuk menutup, scroll halaman dikunci,
// fokus pindah ke dalam dialog (dan dikembalikan saat ditutup), Tab berputar di dalam dialog.
export function useDialog({ aktif, onTutup, wadahRef, fokusAwalRef }) {
  const saatTutup = useEffectEvent(onTutup);

  useEffect(() => {
    if (!aktif) return;

    const sebelumnya = document.activeElement;
    const wadah = wadahRef.current;

    jumlahDialogTerbuka += 1;
    document.body.style.overflow = "hidden";
    (fokusAwalRef?.current || wadah)?.focus();

    function saatTombolDitekan(e) {
      if (e.key === "Escape") {
        saatTutup();
        return;
      }
      if (e.key !== "Tab" || !wadah) return;

      const bisaDifokus = [...wadah.querySelectorAll(SELECTOR_FOKUS)].filter(
        (el) => el.offsetParent !== null
      );
      if (bisaDifokus.length === 0) return;

      const pertama = bisaDifokus[0];
      const terakhir = bisaDifokus[bisaDifokus.length - 1];
      const aktifSekarang = document.activeElement;

      if (e.shiftKey && (aktifSekarang === pertama || aktifSekarang === wadah)) {
        e.preventDefault();
        terakhir.focus();
      } else if (!e.shiftKey && aktifSekarang === terakhir) {
        e.preventDefault();
        pertama.focus();
      }
    }

    document.addEventListener("keydown", saatTombolDitekan);
    return () => {
      document.removeEventListener("keydown", saatTombolDitekan);
      jumlahDialogTerbuka -= 1;
      if (jumlahDialogTerbuka === 0) document.body.style.overflow = "";
      if (sebelumnya && document.contains(sebelumnya)) sebelumnya.focus();
    };
  }, [aktif, wadahRef, fokusAwalRef]);
}
