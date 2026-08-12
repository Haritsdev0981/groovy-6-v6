/**
 * SailingSvg — Kapal berlayar penuh (layar mengembang, ombak di depan).
 * Dipakai di sisi kiri scene reveal untuk varian "hadir".
 */
interface SailingSvgProps {
  className?: string
  width?: number
}

export function SailingSvg({ className, width = 240 }: SailingSvgProps) {
  const h = width * 1.1
  return (
    <svg
      className={className}
      width={width}
      height={h}
      viewBox="0 0 240 264"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Wake / spray behind ship */}
      <path d="M20 210 Q50 205 80 215 Q50 220 20 218 Z" fill="#2E6EA6" opacity="0.35" />
      <path d="M10 220 Q45 215 75 225" stroke="#2E6EA6" strokeWidth="2" opacity="0.3" fill="none" />

      {/* Ocean surface */}
      <path d="M0 230 Q60 218 120 230 Q180 242 240 230 L240 264 L0 264 Z" fill="#1a4a7a" opacity="0.6" />
      <path d="M0 240 Q80 228 160 240 Q200 246 240 238 L240 264 L0 264 Z" fill="#2E6EA6" opacity="0.5" />

      {/* Bow wave (ship moving right) */}
      <path d="M185 216 Q210 208 230 218" stroke="#a8d8f0" strokeWidth="2.5" fill="none" opacity="0.5" strokeLinecap="round" />
      <path d="M190 222 Q215 215 235 223" stroke="#a8d8f0" strokeWidth="1.5" fill="none" opacity="0.35" strokeLinecap="round" />

      {/* ── Main mast ── */}
      <rect x="112" y="40" width="6" height="150" rx="3" fill="#3d2009" />

      {/* Flag pole + skull flag */}
      <rect x="112" y="28" width="4" height="20" fill="#2a1606" />
      <path d="M116 30 L155 37 L116 50 Z" fill="#1a1a1a" />
      <circle cx="130" cy="38" r="3.5" fill="#F5EDD6" />
      <circle cx="140" cy="40" r="3.5" fill="#F5EDD6" />
      <rect x="132" y="44" width="6" height="3" rx="1" fill="#F5EDD6" />

      {/* Fore mast */}
      <rect x="68" y="80" width="5" height="110" rx="2.5" fill="#3d2009" />
      <rect x="52" y="98" width="36" height="4" rx="2" fill="#3d2009" />

      {/* Yard (cross beam) main */}
      <rect x="64" y="65" width="96" height="5" rx="2.5" fill="#3d2009" />

      {/* Main sail — full and billowing */}
      <path d="M70 71 Q115 88 158 71 L155 138 Q115 156 72 138 Z" fill="#F5EDD6" opacity="0.95" />
      {/* Sail emblem */}
      <circle cx="114" cy="106" r="20" fill="none" stroke="#D4A843" strokeWidth="2.5" opacity="0.65" />
      <path d="M114 91 L118 103 L131 106 L118 109 L114 121 L110 109 L97 106 L110 103 Z" fill="#D4A843" opacity="0.8" />

      {/* Fore sail */}
      <path d="M55 102 Q70 112 86 102 L84 140 Q70 148 56 140 Z" fill="#EDE0C0" opacity="0.85" />

      {/* Sprit sail */}
      <line x1="68" y1="88" x2="30" y2="120" stroke="#3d2009" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 118 Q50 106 68 90 L66 118 Q50 125 34 122 Z" fill="#EDE0C0" opacity="0.7" />

      {/* Hull top deck */}
      <path d="M45 188 L195 188 L188 200 L52 200 Z" fill="#8B6340" />

      {/* Hull main body */}
      <path d="M45 188 L195 188 L215 210 Q130 240 45 210 Z" fill="#5C3A1E" />

      {/* Hull keel */}
      <path d="M55 208 Q130 228 205 208 Q130 240 55 208 Z" fill="#4a2e16" />

      {/* Gold trim */}
      <path d="M40 200 Q130 224 220 200" stroke="#D4A843" strokeWidth="3" fill="none" opacity="0.95" />
      <path d="M47 193 L193 193" stroke="#D4A843" strokeWidth="2" opacity="0.5" />

      {/* Portholes */}
      <circle cx="80"  cy="202" r="5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="2" />
      <circle cx="115" cy="207" r="5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="2" />
      <circle cx="150" cy="202" r="5" fill="#0D1B3E" stroke="#D4A843" strokeWidth="2" />

      {/* Cannon ports */}
      <rect x="190" y="192" width="20" height="7" rx="3.5" fill="#2a2a2a" />

      {/* Gold dust trail */}
      {[
        [22, 195, 4], [10, 205, 3], [35, 185, 3.5], [5, 215, 2.5],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#D4A843" opacity={0.25 - i * 0.04} />
      ))}
    </svg>
  )
}
