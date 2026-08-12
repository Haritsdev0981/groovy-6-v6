import { cn } from '../../utils/cn'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase',
        'border',
        className
      )}
      style={{
        background: 'rgba(212, 168, 67, 0.12)',
        borderColor: 'rgba(212, 168, 67, 0.4)',
        color: '#D4A843',
      }}
    >
      {children}
    </span>
  )
}
