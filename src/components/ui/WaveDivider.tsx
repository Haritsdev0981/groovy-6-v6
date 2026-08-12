import { cn } from '../../utils/cn'

interface WaveDividerProps {
  fromColor?: string
  toColor?: string
  className?: string
  flip?: boolean
}

export function WaveDivider({
  fromColor = '#0D1B3E',
  toColor = '#F5EDD6',
  className,
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      className={cn('relative w-full overflow-hidden leading-none', className)}
      style={{ height: 80 }}
      aria-hidden="true"
    >
      {/* Background layer (the color we're transitioning FROM) */}
      <div className="absolute inset-0" style={{ background: fromColor }} />

      {/* Wave SVG */}
      <div
        className="absolute bottom-0 left-0 w-[200%]"
        style={{
          transform: flip ? 'scaleX(-1)' : undefined,
          animation: 'wave 10s linear infinite',
        }}
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          style={{ height: 80, fill: toColor }}
        >
          <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1440,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>

      {/* Second wave layer for depth */}
      <div
        className="absolute bottom-0 left-0 w-[200%]"
        style={{
          animation: 'wave 14s linear infinite reverse',
          opacity: 0.4,
        }}
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          style={{ height: 80, fill: toColor }}
        >
          <path d="M0,55 C240,20 480,70 720,45 C960,20 1200,65 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </div>
  )
}
