/**
 * IslandShipSvg — Kapal berlabuh di pulau kecil.
 * Dipakai di sisi kiri scene reveal untuk varian "tidak hadir".
 */
interface IslandShipSvgProps {
  className?: string
  width?: number
}

export function IslandShipSvg({ className, width = 260 }: IslandShipSvgProps) {
  const h = width * 1.0
  return (
    <svg
      className={className}
      width={width}
      height={h}
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ── Ocean layer ── */}
      <ellipse cx="130" cy="210" rx="115" ry="28" fill="#1a4a7a" opacity="0.5" />
      <ellipse cx="130" cy="215" rx="100" ry="20" fill="#2E6EA6" opacity="0.4" />

      {/* ── Island ── */}
      <ellipse cx="90" cy="205" rx="70" ry="22" fill="#c8a96e" />
      <ellipse cx="90" cy="200" rx="60" ry="16" fill="#d4b47a" />
      {/* Sand texture dots */}
      <circle cx="70" cy="198" r="2" fill="#b8923a" opacity="0.4" />
      <circle cx="95" cy="201" r="1.5" fill="#b8923a" opacity="0.3" />
      <circle cx="115" cy="197" r="2" fill="#b8923a" opacity="0.4" />

      {/* Palm tree */}
      <rect x="86" y="158" width="5" height="44" rx="2" fill="#6B4C2A" />
      {/* Fronds */}
      <path d="M88 162 Q70 145 55 155" stroke="#2d7a2d" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M88 162 Q80 138 95 132" stroke="#2d7a2d" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M88 162 Q100 148 118 152" stroke="#2d7a2d" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M88 162 Q92 145 82 136" stroke="#3a9a3a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* Coconuts */}
      <circle cx="73" cy="152" r="4" fill="#8B6340" />
      <circle cx="91" cy="146" r="4" fill="#8B6340" />

      {/* ── Ship (smaller, anchored) ── */}
      {/* Mast */}
      <rect x="158" y="130" width="4" height="72" rx="2" fill="#3d2009" />
      {/* Yard */}
      <rect x="138" y="148" width="44" height="3.5" rx="1.75" fill="#3d2009" />
      {/* Sail — slightly slack, anchored */}
      <path d="M141 152 Q160 163 181 152 L178 188 Q160 196 142 188 Z" fill="#F5EDD6" opacity="0.9" />
      {/* Emblem on sail */}
      <circle cx="160" cy="172" r="9" fill="none" stroke="#D4A843" strokeWidth="1.5" opacity="0.5" />
      {/* Flag */}
      <path d="M162 130 L185 137 L162 144 Z" fill="#1a1a1a" />
      {/* Hull */}
      <path d="M134 192 L190 192 L198 202 Q162 218 126 202 Z" fill="#5C3A1E" />
      <path d="M134 188 L190 188 L190 194 L134 194 Z" fill="#8B6340" />
      {/* Gold trim */}
      <path d="M130 196 Q162 208 198 196" stroke="#D4A843" strokeWidth="2.5" fill="none" opacity="0.9" />
      <path d="M134 190 L190 190" stroke="#D4A843" strokeWidth="1.5" opacity="0.5" />
      {/* Portholes */}
      <circle cx="147" cy="196" r="3.5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="1.5" />
      <circle cx="163" cy="199" r="3.5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="1.5" />
      <circle cx="179" cy="196" r="3.5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="1.5" />

      {/* Anchor chain going down */}
      <path
        d="M162 202 Q162 220 148 230"
        stroke="#B8902E"
        strokeWidth="2"
        strokeDasharray="4 3"
        fill="none"
        opacity="0.7"
      />
      <circle cx="146" cy="232" r="5" fill="none" stroke="#B8902E" strokeWidth="2" opacity="0.7" />

      {/* Small birds in sky */}
      <path d="M30 100 Q34 96 38 100" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M50 85 Q54 81 58 85" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M200 95 Q204 91 208 95" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
