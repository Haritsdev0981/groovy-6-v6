/**
 * WavesSvg — Lapisan ombak yang bergerak terus (CSS animation di path).
 * Dipakai sebagai dasar tempat kapal berlayar.
 */
interface WavesSvgProps {
  className?: string
}

export function WavesSvg({ className }: WavesSvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Back wave */}
      <g className="wave-path-slow">
        <path
          d="M0 100 C240 60 480 140 720 100 C960 60 1200 140 1440 100 L1440 200 L0 200 Z"
          fill="#2E6EA6"
          fillOpacity="0.4"
        />
        <path
          d="M-1440 100 C-1200 60 -960 140 -720 100 C-480 60 -240 140 0 100 L0 200 L-1440 200 Z"
          fill="#2E6EA6"
          fillOpacity="0.4"
        />
      </g>

      {/* Front wave */}
      <g className="wave-path">
        <path
          d="M0 120 C180 90 360 150 540 120 C720 90 900 150 1080 120 C1260 90 1440 150 1440 120 L1440 200 L0 200 Z"
          fill="#1a4a7a"
          fillOpacity="0.7"
        />
        <path
          d="M-1440 120 C-1260 90 -1080 150 -900 120 C-720 90 -540 150 -360 120 C-180 90 0 150 0 120 L0 200 L-1440 200 Z"
          fill="#1a4a7a"
          fillOpacity="0.7"
        />
      </g>
    </svg>
  )
}
