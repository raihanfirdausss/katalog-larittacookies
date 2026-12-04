// Mengecilkan foto dari kamera HP (bisa 5–10 MB) sebelum diunggah supaya halaman katalog tetap cepat.
// Kalau gagal atau tidak perlu, file asli dikembalikan apa adanya.
export async function kompresFoto(file, { sisiMaks = 1400, kualitas = 0.85 } = {}) {
  if (!file.type.startsWith("image/") || file.type === "image/gif" || file.type === "image/svg+xml") {
    return file;
  }

  try {
    const bitmap = await createImageBitmap(file);
    const skala = Math.min(1, sisiMaks / Math.max(bitmap.width, bitmap.height));

    if (skala === 1 && file.size < 500 * 1024) {
      bitmap.close();
      return file;
    }

    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * skala);
    canvas.height = Math.round(bitmap.height * skala);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; // PNG transparan jadi latar putih saat disimpan sebagai JPEG
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", kualitas));
    if (!blob || blob.size >= file.size) return file;

    const namaBaru = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], namaBaru, { type: "image/jpeg" });
  } catch {
    return file;
  }
}
