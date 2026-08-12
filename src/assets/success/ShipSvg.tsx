/**
 * ShipSvg — Kapal bajak laut inline SVG.
 * Dibuat sebagai komponen agar bisa di-animate per-elemen via Framer Motion
 * (file .svg statis tidak bisa di-animate bagian dalamnya).
 */
interface ShipSvgProps {
  className?: string
  width?: number
}

export function ShipSvg({ className, width = 220 }: ShipSvgProps) {
  return (
    <svg
      className={className}
      width={width}
      height={width * 1.1}
      viewBox="0 0 220 242"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Main mast */}
      <rect x="105" y="40" width="6" height="120" rx="3" fill="#3d2009" />

      {/* Flag pole top */}
      <rect x="105" y="30" width="4" height="18" fill="#2a1606" />

      {/* Skull flag */}
      <path d="M109 32 L150 38 L109 52 Z" fill="#1a1a1a" />
      <circle cx="124" cy="40" r="3.5" fill="#F5EDD6" />
      <circle cx="133" cy="42" r="3.5" fill="#F5EDD6" />
      <rect x="126" y="45" width="6" height="3" rx="1" fill="#F5EDD6" />

      {/* Yard (cross beam) */}
      <rect x="60" y="62" width="96" height="5" rx="2.5" fill="#3d2009" />

      {/* Main sail */}
      <path
        d="M66 68 Q108 80 150 68 L150 130 Q108 142 66 130 Z"
        fill="#F5EDD6"
      />
      {/* Sail emblem */}
      <circle cx="108" cy="100" r="18" fill="none" stroke="#D4A843" strokeWidth="2.5" opacity="0.6" />
      <path d="M108 86 L112 98 L124 100 L112 102 L108 114 L104 102 L92 100 L104 98 Z" fill="#D4A843" opacity="0.7" />

      {/* Hull top deck */}
      <path d="M40 160 L180 160 L172 175 L48 175 Z" fill="#8B6340" />

      {/* Hull main */}
      <path
        d="M40 160 L180 160 L195 180 Q110 215 25 180 Z"
        fill="#5C3A1E"
      />

      {/* Hull bottom curve */}
      <path
        d="M48 178 Q110 205 172 178 Q110 222 48 178 Z"
        fill="#4a2e16"
      />

      {/* Gold trim lines */}
      <path d="M35 168 Q110 188 185 168" stroke="#D4A843" strokeWidth="3" fill="none" opacity="0.9" />
      <path d="M42 162 L178 162" stroke="#D4A843" strokeWidth="2" opacity="0.5" />

      {/* Portholes */}
      <circle cx="75" cy="172" r="5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="2" />
      <circle cx="110" cy="176" r="5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="2" />
      <circle cx="145" cy="172" r="5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="2" />

      {/* Cannon */}
      <rect x="178" y="158" width="22" height="8" rx="4" fill="#2a2a2a" />

      {/* Bowsprit */}
      <rect x="180" y="150" width="28" height="4" rx="2" fill="#3d2009" transform="rotate(-12 180 150)" />
    </svg>
  )
}
