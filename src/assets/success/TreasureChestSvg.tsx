import { motion } from 'framer-motion'

/**
 * TreasureChestSvg — Peti harta dengan tutup terpisah (motion.g)
 * agar bisa dianimasikan terbuka. `lidOpen` mengontrol rotasi tutup.
 */
interface TreasureChestSvgProps {
  className?: string
  width?: number
  lidOpen?: boolean
}

export function TreasureChestSvg({ className, width = 180, lidOpen = false }: TreasureChestSvgProps) {
  return (
    <svg
      className={className}
      width={width}
      height={width * 0.85}
      viewBox="0 0 180 153"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Glow from inside (only visible when open) */}
      {lidOpen && (
        <ellipse cx="90" cy="70" rx="55" ry="20" fill="#F0D080" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="1.5s" repeatCount="indefinite" />
        </ellipse>
      )}

      {/* Chest body */}
      <rect x="22" y="68" width="136" height="70" rx="8" fill="#6B4C2A" />
      <rect x="22" y="68" width="136" height="70" rx="8" fill="url(#chestGrad)" fillOpacity="0.3" />

      {/* Wood planks */}
      <line x1="55" y1="72" x2="55" y2="134" stroke="#4a2e16" strokeWidth="2" opacity="0.5" />
      <line x1="90" y1="72" x2="90" y2="134" stroke="#4a2e16" strokeWidth="2" opacity="0.5" />
      <line x1="125" y1="72" x2="125" y2="134" stroke="#4a2e16" strokeWidth="2" opacity="0.5" />

      {/* Gold bands vertical */}
      <rect x="48" y="68" width="8" height="70" fill="#D4A843" />
      <rect x="124" y="68" width="8" height="70" fill="#D4A843" />

      {/* Gold trim bottom */}
      <rect x="22" y="130" width="136" height="8" rx="4" fill="#B8902E" />

      {/* Treasure inside (gold coins, visible when open) */}
      {lidOpen && (
        <g>
          <circle cx="65" cy="70" r="9" fill="#F0D080" stroke="#B8902E" strokeWidth="1.5" />
          <circle cx="88" cy="66" r="10" fill="#F0D080" stroke="#B8902E" strokeWidth="1.5" />
          <circle cx="112" cy="71" r="8" fill="#F0D080" stroke="#B8902E" strokeWidth="1.5" />
          <circle cx="78" cy="73" r="7" fill="#D4A843" stroke="#B8902E" strokeWidth="1.5" />
          <circle cx="100" cy="74" r="7" fill="#D4A843" stroke="#B8902E" strokeWidth="1.5" />
        </g>
      )}

      {/* Lid — pivots from back edge (y≈64) */}
      <motion.g
        style={{ transformOrigin: '90px 64px' }}
        animate={{ rotateX: lidOpen ? -110 : 0 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Lid curve */}
        <path
          d="M22 64 Q22 30 90 30 Q158 30 158 64 Z"
          fill="#5C3A1E"
        />
        {/* Lid gold bands */}
        <path d="M48 64 Q48 38 56 35 L56 64 Z" fill="#D4A843" />
        <path d="M124 64 Q132 38 132 64 Z" fill="#D4A843" />
        {/* Lid trim */}
        <path d="M22 62 Q22 32 90 32 Q158 32 158 62" stroke="#B8902E" strokeWidth="3" fill="none" />
      </motion.g>

      {/* Lock */}
      <rect x="80" y="60" width="20" height="20" rx="3" fill="#D4A843" stroke="#B8902E" strokeWidth="2" />
      <circle cx="90" cy="70" r="3.5" fill="#0D1B3E" />

      <defs>
        <linearGradient id="chestGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8B6340" />
          <stop offset="1" stopColor="#4a2e16" />
        </linearGradient>
      </defs>
    </svg>
  )
}
