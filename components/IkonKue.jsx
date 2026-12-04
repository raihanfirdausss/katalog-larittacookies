// Ikon kue kering pengganti foto, dipakai selama produk belum punya foto_url.
export default function IkonKue({ warna }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <ellipse cx="60" cy="102" rx="38" ry="7" fill="rgba(43,24,16,0.10)" />
      <circle cx="60" cy="56" r="42" fill={warna} />
      <circle cx="60" cy="56" r="42" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="5" />
      <circle cx="60" cy="56" r="34" fill="none" stroke="#2b1810" strokeOpacity="0.1" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" />
      <circle cx="44" cy="42" r="5" fill="#2b1810" opacity="0.35" />
      <circle cx="72" cy="40" r="4" fill="#2b1810" opacity="0.3" />
      <circle cx="80" cy="62" r="5" fill="#2b1810" opacity="0.35" />
      <circle cx="56" cy="70" r="4.5" fill="#2b1810" opacity="0.3" />
      <circle cx="38" cy="64" r="3.5" fill="#2b1810" opacity="0.28" />
      <circle cx="62" cy="54" r="3.5" fill="#fff" opacity="0.4" />
    </svg>
  );
}
