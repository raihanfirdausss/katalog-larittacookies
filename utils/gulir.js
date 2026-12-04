// Gulir halaman dengan animasi halus, kecuali pengunjung meminta animasi dikurangi di pengaturan perangkatnya.
function perilaku() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function gulirKeAtas() {
  window.scrollTo({ top: 0, behavior: perilaku() });
}

export function gulirKeId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: perilaku(), block: "start" });
}
