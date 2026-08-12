import { useEffect, useRef } from 'react'
import { useCountdown } from '../hooks/useCountdown'
import { formatTwoDigits } from '../utils/formatDate'
import { cn } from '../utils/cn'

interface CountdownTimerProps {
  targetDate?: Date
  className?: string
  size?: 'sm' | 'lg'
}

interface FlipUnitProps {
  value: number
  label: string
  size: 'sm' | 'lg'
}

function FlipUnit({ value, label, size }: FlipUnitProps) {
  const prevRef = useRef(value)
  const isChanging = prevRef.current !== value

  useEffect(() => {
    prevRef.current = value
  }, [value])

  const isLarge = size === 'lg'

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={cn(
          'relative rounded-xl flex items-center justify-center font-mono font-bold',
          'border',
          isLarge ? 'w-20 h-20 sm:w-24 sm:h-24 text-3xl sm:text-4xl' : 'w-16 h-16 text-2xl',
          isChanging && 'animate-count-flip'
        )}
        style={{
          background: 'rgba(255,255,255,0.05)',
          borderColor: 'rgba(212,168,67,0.3)',
          color: '#D4A843',
          boxShadow: '0 4px 20px rgba(212,168,67,0.15)',
        }}
      >
        {formatTwoDigits(value)}
      </div>
      <span
        className={cn(
          'font-mono font-bold tracking-widest uppercase',
          isLarge ? 'text-xs sm:text-sm' : 'text-xs',
        )}
        style={{ color: 'rgba(255,255,255,0.5)' }}
      >
        {label}
      </span>
    </div>
  )
}

export function CountdownTimer({ targetDate, className, size = 'lg' }: CountdownTimerProps) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate)

  if (isExpired) {
    return (
      <div className={cn('text-center', className)}>
        <p className="font-jakarta text-gold-400 text-xl font-semibold">
          🎉 Groovy 6.0 sudah berlangsung!
        </p>
      </div>
    )
  }

  return (
    <div className={cn('flex items-center gap-3 sm:gap-5', className)}>
      <FlipUnit value={days} label="Hari" size={size} />
      <Separator />
      <FlipUnit value={hours} label="Jam" size={size} />
      <Separator />
      <FlipUnit value={minutes} label="Menit" size={size} />
      <Separator />
      <FlipUnit value={seconds} label="Detik" size={size} />
    </div>
  )
}

function Separator() {
  return (
    <span
      className="text-2xl font-bold mb-8 select-none"
      style={{ color: 'rgba(212,168,67,0.5)' }}
    >
      :
    </span>
  )
}
