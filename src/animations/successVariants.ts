import type { Variants } from 'framer-motion'

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as [number, number, number, number]
const EASE_BOUNCE = [0.34, 1.56, 0.64, 1] as [number, number, number, number]

/* ── Scene 1: overlay fade in ──────────────────────────── */
export const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: EASE_SMOOTH } },
  exit: { opacity: 0, transition: { duration: 0.6, ease: EASE_SMOOTH } },
}

/* ── Scene 1: verifying text ───────────────────────────── */
export const verifyingVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

/* ── Scene 2a: ship enters from CENTER (scale up) ──────── */
export const shipCenterVariants: Variants = {
  hidden: { scale: 0.15, opacity: 0, y: 60 },
  visible: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_BOUNCE },
  },
  // Then slides to left to make room for text
  toLeft: {
    x: '-38vw',
    scale: 0.78,
    transition: { duration: 0.8, ease: EASE_SMOOTH, delay: 0.3 },
  },
  // Gentle float once positioned
  float: {
    y: [0, -10, 0],
    rotate: [0, 1.2, 0, -1.2, 0],
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
  },
}

/* ── Scene 2 legacy — kept for chest ───────────────────── */
export const shipVariants: Variants = {
  hidden: { x: '-120vw', opacity: 0, rotate: -8 },
  visible: {
    x: 0, opacity: 1, rotate: 0,
    transition: { duration: 1.4, ease: EASE_SMOOTH },
  },
  float: {
    y: [0, -12, 0],
    rotate: [0, 1.5, 0, -1.5, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
  exit: { y: -40, opacity: 0, transition: { duration: 0.5 } },
}

/* ── Left panel illustration ────────────────────────────── */
export const leftPanelVariants: Variants = {
  hidden: { opacity: 0, x: -40, scale: 0.9 },
  visible: {
    opacity: 1, x: 0, scale: 1,
    transition: { duration: 0.7, ease: EASE_SMOOTH },
  },
}

/* ── Scene 4: welcome name text ────────────────────────── */
export const welcomeTextVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE_SMOOTH },
  },
}

/* ── Scene 5: subtitle message ─────────────────────────── */
export const messageVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.2, ease: EASE_SMOOTH },
  },
}

/* ── Scene 6: stamp badge impact ───────────────────────── */
export const stampVariants: Variants = {
  hidden: { opacity: 0, scale: 1.6, rotate: -18 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: -8,
    transition: { duration: 0.4, ease: EASE_BOUNCE },
  },
  shake: {
    rotate: [-8, -11, -5, -9, -8],
    transition: { duration: 0.4, ease: 'easeInOut' },
  },
}

/* ── Scene 8: countdown number ─────────────────────────── */
export const countdownNumberVariants: Variants = {
  hidden: { opacity: 0, scale: 1.5 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.6, transition: { duration: 0.2 } },
}

/* ── Stagger container for content block ───────────────── */
export const contentStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
