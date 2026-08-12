import { lazy, Suspense, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, MapPin, Calendar } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { SectionLabel } from '../components/ui/SectionLabel'
import { useDeviceCapability } from '../hooks/useDeviceCapability'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { fadeInUp, staggerContainer } from '../animations/variants'
import { EVENT_INFO } from '../constants/event'

const HeroCanvas = lazy(() =>
  import('../canvas/HeroCanvas').then((m) => ({ default: m.HeroCanvas }))
)

/* ── Fallback for low-end / reduced motion ─────────────── */
function HeroFallback() {
  return (
    <div
      className="absolute inset-0"
      style={{ background: 'radial-gradient(ellipse at 50% 60%, #1F3470 0%, #0D1B3E 70%)' }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full animate-glow-pulse pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212,168,67,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(46,110,166,0.3))' }}
      />
    </div>
  )
}

/* ── Bubble definitions ────────────────────────────────── */
interface BubbleDef {
  id: number
  cx: string
  baseY: string
  size: number
  opacity: number
  parallaxFactor: number
  delay: number
  glowColor: string
}

const BUBBLES: BubbleDef[] = [
  { id: 1, cx: '12%',  baseY: '75%', size: 90,  opacity: 0.18, parallaxFactor: 0.35, delay: 0,   glowColor: 'rgba(212,168,67,0.35)' },
  { id: 2, cx: '78%',  baseY: '65%', size: 140, opacity: 0.14, parallaxFactor: 0.22, delay: 1.2, glowColor: 'rgba(46,110,166,0.4)' },
  { id: 3, cx: '55%',  baseY: '80%', size: 60,  opacity: 0.20, parallaxFactor: 0.45, delay: 0.6, glowColor: 'rgba(212,168,67,0.3)' },
  { id: 4, cx: '88%',  baseY: '85%', size: 45,  opacity: 0.22, parallaxFactor: 0.55, delay: 1.8, glowColor: 'rgba(255,255,255,0.25)' },
  { id: 5, cx: '30%',  baseY: '70%', size: 75,  opacity: 0.16, parallaxFactor: 0.30, delay: 0.3, glowColor: 'rgba(46,110,166,0.35)' },
  { id: 6, cx: '65%',  baseY: '90%', size: 50,  opacity: 0.24, parallaxFactor: 0.50, delay: 2.2, glowColor: 'rgba(212,168,67,0.28)' },
  { id: 7, cx: '5%',   baseY: '55%', size: 35,  opacity: 0.20, parallaxFactor: 0.60, delay: 0.9, glowColor: 'rgba(255,255,255,0.2)' },
  { id: 8, cx: '92%',  baseY: '40%', size: 55,  opacity: 0.15, parallaxFactor: 0.25, delay: 1.5, glowColor: 'rgba(46,110,166,0.3)' },
]

/* ── Single parallax bubble ────────────────────────────── */
function ParallaxBubble({
  bubble,
  scrollYProgress,
}: {
  bubble: BubbleDef
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ['0px', `-${bubble.parallaxFactor * 300}px`]
  )

  return (
    <motion.div
      className="absolute pointer-events-none rounded-full"
      style={{
        left: bubble.cx,
        top: bubble.baseY,
        width: bubble.size,
        height: bubble.size,
        y,
        background: `
          radial-gradient(circle at 35% 35%, rgba(255,255,255,0.18) 0%, transparent 55%),
          radial-gradient(circle at 65% 65%, ${bubble.glowColor} 0%, transparent 70%)
        `,
        border: '1px solid rgba(255,255,255,0.12)',
        backdropFilter: 'blur(2px)',
        boxShadow: `0 0 ${bubble.size * 0.4}px ${bubble.glowColor}, inset 0 0 ${bubble.size * 0.2}px rgba(255,255,255,0.05)`,
      }}
      animate={{
        y: [0, -14, 0],
        scale: [1, 1.04, 1],
        opacity: [bubble.opacity, bubble.opacity * 1.3, bubble.opacity],
      }}
      transition={{
        duration: 5 + bubble.delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: bubble.delay,
      }}
    />
  )
}

/* ── Big central gold glow (parallax) ─────────────────── */
function ParallaxGlow({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const y       = useTransform(scrollYProgress, [0, 1], ['0px', '-120px'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <motion.div
      className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
      style={{
        top: '35%',
        width: 700,
        height: 500,
        y,
        opacity,
        background: 'radial-gradient(ellipse, rgba(212,168,67,0.08) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }}
    />
  )
}

/* ── Main HeroSection ──────────────────────────────────── */
export function HeroSection() {
  const { supports3D } = useDeviceCapability()
  const reducedMotion  = useReducedMotion()
  const show3D         = supports3D && !reducedMotion

  // ── scrollYProgress dari section hero ──────────────────
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // ── Bridge: MotionValue → plain MutableRef untuk Three.js ──
  // Three.js useFrame tidak bisa subscribe ke MotionValue secara langsung,
  // tapi bisa membaca nilai dari ref setiap frame tanpa menyebabkan re-render.
  const scrollProgressRef = useRef<number>(0)

  useEffect(() => {
    // Setiap kali scrollYProgress berubah, update ref
    const unsubscribe = scrollYProgress.on('change', (v) => {
      scrollProgressRef.current = v
    })
    return unsubscribe
  }, [scrollYProgress])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden stars-bg"
      style={{ background: '#0D1B3E' }}
    >
      {/* ── 3D Canvas — kapal berlayar mengikuti scroll ── */}
      {show3D ? (
        <Suspense fallback={<HeroFallback />}>
          <HeroCanvas scrollProgressRef={scrollProgressRef} />
        </Suspense>
      ) : (
        <HeroFallback />
      )}

      {/* ── Gold glow — naik saat scroll ─────────────── */}
      {!reducedMotion && (
        <ParallaxGlow scrollYProgress={scrollYProgress} />
      )}

      {/* ── Bubbles — parallax + autonomous float ───── */}
      {!reducedMotion && BUBBLES.map(b => (
        <ParallaxBubble key={b.id} bubble={b} scrollYProgress={scrollYProgress} />
      ))}

      {/* ── UI Content ───────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 max-w-5xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp}>
            <SectionLabel>⚓ Digital Treasure · Dies Natalis D3 SI</SectionLabel>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={fadeInUp}
            className="font-pirata text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #F0D080 0%, #D4A843 45%, #B8902E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 30px rgba(212,168,67,0.4))',
            }}
          >
            THE GROOVY 6.0
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={fadeInUp}
            className="font-jakarta text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            {EVENT_INFO.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center gap-3 mt-2"
          >
            <Link to="/register">
              <Button size="lg">Join the Crew ⚓</Button>
            </Link>
            <button onClick={scrollToAbout}>
              <Button variant="outline" size="lg">
                Lihat Acara
                <ChevronDown size={18} />
              </Button>
            </button>
          </motion.div>

          {/* Event meta */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center gap-4 mt-2 text-sm font-jakarta"
            style={{ color: 'rgba(255,255,255,0.45)' }}
          >
            <span className="h-px w-16 hidden sm:block" style={{ background: 'rgba(255,255,255,0.15)' }} />
            <div className="flex items-center gap-1.5">
              <Calendar size={14} style={{ color: '#D4A843' }} />
              <span>{EVENT_INFO.date} · {EVENT_INFO.time}</span>
            </div>
            <span className="hidden sm:block" style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <div className="flex items-center gap-1.5">
              <MapPin size={14} style={{ color: '#D4A843' }} />
              <span>{EVENT_INFO.venue}</span>
            </div>
            <span className="h-px w-16 hidden sm:block" style={{ background: 'rgba(255,255,255,0.15)' }} />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        aria-label="Scroll ke bawah"
      >
        <span className="text-xs font-mono tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} style={{ color: 'rgba(255,255,255,0.3)' }} />
        </motion.div>
      </motion.button>
    </section>
  )
}
