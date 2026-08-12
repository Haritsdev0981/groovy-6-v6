// Thin wrapper that provides consistent scroll-reveal settings
// Usage: const controls = useScrollReveal() → pass to motion whileInView
export const scrollRevealProps = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: '-80px' },
} as const
