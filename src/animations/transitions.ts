export const easings = {
  smooth: [0.22, 1, 0.36, 1] as const,
  bounce: [0.34, 1.56, 0.64, 1] as const,
  sharp: [0.4, 0, 0.2, 1] as const,
}

export const durations = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.7,
  verySlow: 1.2,
}

export const spring = {
  gentle: { type: 'spring', stiffness: 100, damping: 20 },
  snappy: { type: 'spring', stiffness: 300, damping: 30 },
  bouncy: { type: 'spring', stiffness: 400, damping: 15 },
}
