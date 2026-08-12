import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Anchor, ChevronDown, Heart } from 'lucide-react'
import { ShipSvg } from '../../assets/success/ShipSvg'
import { TreasureChestSvg } from '../../assets/success/TreasureChestSvg'
import { WavesSvg } from '../../assets/success/WavesSvg'
import {
  overlayVariants,
  verifyingVariants,
  shipCenterVariants,
  welcomeTextVariants,
  messageVariants,
  stampVariants,
  contentStagger,
} from '../../animations/successVariants'

/* ════════════════════════════════════════════════════════
   Types
   ════════════════════════════════════════════════════════ */
type Scene = 'verifying' | 'ship-center' | 'ship-to-side' | 'chest' | 'reveal' | 'redirect'

interface Props {
  name: string
  akanHadir: 'ya' | 'tidak'
}

const firstNameOf = (full: string) => full.trim().split(/\s+/)[0] || full

/* ════════════════════════════════════════════════════════
   Main Component
   ════════════════════════════════════════════════════════ */
export function RegistrationSuccessAnimation({ name, akanHadir }: Props) {
  const navigate = useNavigate()
  const [scene, setScene] = useState<Scene>('verifying')
  const [lidOpen, setLidOpen] = useState(false)
  const firstName = firstNameOf(name)
  const isHadir = akanHadir === 'ya'

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ── Scene scheduler ──────────────────────────────── */
  useEffect(() => {
    if (prefersReduced) {
      navigate('/success', { replace: true })
      return
    }

    const T: ReturnType<typeof setTimeout>[] = []
    //  0ms  → verifying
    T.push(setTimeout(() => setScene('ship-center'), 800))    // ship pops up center
    T.push(setTimeout(() => setScene('ship-to-side'), 1700))  // ship slides left
    T.push(setTimeout(() => setScene('chest'), 2500))         // chest appears (only hadir)
    T.push(setTimeout(() => setLidOpen(true), 3000))
    T.push(setTimeout(() => setScene('reveal'), 3400))        // reveal text
    T.push(setTimeout(() => setScene('redirect'), 5000))      // show redirect button
    T.push(setTimeout(() => {
      navigate('/success', { replace: true })
    }, 8500))                                                 // auto-redirect to success

    return () => T.forEach(clearTimeout)
  }, [prefersReduced, navigate])

  const showShipCenter = scene === 'ship-center'
  const showShipSide   = scene === 'ship-to-side' || scene === 'chest' || scene === 'reveal' || scene === 'redirect'
  const showChest      = isHadir && (scene === 'chest' || scene === 'reveal' || scene === 'redirect')
  const showReveal     = scene === 'reveal' || scene === 'redirect'

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      aria-live="polite"
      aria-label="Pendaftaran berhasil"
      style={{ background: '#0D1B3E' }}
    >
      {/* ── Atmosphere ─────────────────────────────────── */}
      <Backdrop isHadir={isHadir} />

      {/* ── Confetti (reveal+, only hadir) ─────────────── */}
      <AnimatePresence>{showReveal && isHadir && <Confetti />}</AnimatePresence>

      {/* ── Waves ──────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
        <WavesSvg className="w-full h-full" />
      </div>

      {/* ══════ SCENE 1 — Verifying ══════ */}
      <AnimatePresence mode="wait">
        {scene === 'verifying' && (
          <motion.div
            key="verifying"
            className="relative z-10 flex flex-col items-center gap-5"
            variants={verifyingVariants}
            initial="hidden" animate="visible" exit="exit"
          >
            <div
              className="w-12 h-12 rounded-full border-2 animate-spin"
              style={{ borderColor: '#D4A843', borderTopColor: 'transparent' }}
            />
            <p className="font-mono text-sm tracking-widest uppercase"
               style={{ color: 'rgba(255,255,255,0.55)' }}>
              Verifying your registration...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════ SCENE 2a — Ship appears CENTER ══════ */}
      <AnimatePresence>
        {showShipCenter && (
          <motion.div
            key="ship-center"
            className="absolute z-20 flex flex-col items-center pointer-events-none"
            variants={shipCenterVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.18 } }}
          >
            <ShipSvg width={190} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════ SCENE 2b–end — Ship slides to LEFT ══════ */}
      <AnimatePresence>
        {showShipSide && (
          <div
            key="ship-side"
            className="absolute left-4 bottom-8 z-20 flex flex-col items-start pointer-events-none sm:left-8 sm:bottom-16 lg:left-[6vw] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2"
          >
            <motion.div
              initial={{ opacity: 1, x: '34vw', scale: 0.38 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                x: { duration: 1.35, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 1.35, ease: [0.16, 1, 0.3, 1] },
              }}
            >
              <motion.div
                animate={{
                  y: [0, -10, 0, -10, 0],
                  rotate: [0, 1.2, 0, -1.2, 0],
                }}
                transition={{
                  y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.3 },
                  rotate: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.3 },
                }}
              >
                <ShipSvg
                  width={520}
                  className="h-auto w-[min(62vw,300px)] sm:w-[min(58vw,390px)] lg:w-[min(49vw,620px)]"
                />
              </motion.div>

            {/* Chest below ship (hadir only) */}
            <AnimatePresence>
              {showChest && (
                <motion.div
                  key="chest"
                  className="relative -mt-5 ml-[18%] lg:-mt-9 lg:ml-[22%]"
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  {lidOpen && <GoldBurst />}
                  <TreasureChestSvg
                    width={180}
                    lidOpen={lidOpen}
                    className="h-auto w-[min(32vw,145px)] lg:w-[min(18vw,210px)]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════ SCENE 4–7 — Reveal (RIGHT SIDE content) ══════ */}
      <AnimatePresence>
        {showReveal && (
          <motion.div
            key="reveal"
            className="absolute left-1/2 top-10 z-30 flex w-full max-w-[min(92vw,430px)] -translate-x-1/2 flex-col items-center px-5 text-center sm:top-14 lg:left-auto lg:right-[7vw] lg:top-1/2 lg:max-w-lg lg:-translate-x-0 lg:-translate-y-1/2"
            variants={contentStagger}
            initial="hidden"
            animate="visible"
          >
            {/* Stamp */}
            <motion.div
              variants={stampVariants}
              initial="hidden"
              animate={['visible', 'shake']}
              className="mb-4 sm:mb-6"
            >
              <StampBadge isHadir={isHadir} />
            </motion.div>

            {/* Scene 4: Name */}
            <motion.h1
              variants={welcomeTextVariants}
              className="font-pirata text-3xl sm:text-5xl leading-tight"
              style={{
                background: 'linear-gradient(135deg, #F0D080 0%, #D4A843 50%, #B8902E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 24px rgba(212,168,67,0.5))',
              }}
            >
              {isHadir ? (
                <>Welcome Aboard,<br />{firstName}!</>
              ) : (
                <>We'll Miss You,<br />{firstName}!</>
              )}
            </motion.h1>

            {/* Scene 5: Message */}
            <motion.div variants={messageVariants} className="mt-5 flex flex-col gap-2">
              {isHadir ? (
                <>
                  <p className="font-jakarta text-sm sm:text-base font-semibold"
                     style={{ color: '#D4A843' }}>
                    Your treasure has been secured! 🏴‍☠️
                  </p>
                  <p className="font-jakarta text-xs sm:text-sm leading-relaxed"
                     style={{ color: 'rgba(255,255,255,0.7)' }}>
                    You're officially registered as a member of the{' '}
                    <span className="font-semibold text-white">Treasure Crew</span>.
                    <br />See you at The Groovy 6.0! ⚓
                  </p>
                </>
              ) : (
                <>
                  <p className="font-jakarta text-sm sm:text-base font-semibold"
                     style={{ color: '#D4A843' }}>
                    Your spot is saved, no worries! 🌊
                  </p>
                  <p className="font-jakarta text-xs sm:text-sm leading-relaxed"
                     style={{ color: 'rgba(255,255,255,0.7)' }}>
                    Pendaftaranmu sudah tercatat. Semoga lain kali bisa ikut berlayar
                    bersama <span className="font-semibold text-white">Treasure Crew</span>!
                    <br />Tetap semangat, ya! 🗺️
                  </p>
                </>
              )}
            </motion.div>

            {scene === 'redirect' && (
              <motion.div variants={messageVariants} className="mt-8">
                <button
                  onClick={() => navigate('/success', { replace: true })}
                  className="group flex flex-col items-center gap-2 border-0 bg-transparent cursor-pointer outline-none"
                >
                  <motion.span
                    className="font-mono text-[11px] uppercase tracking-[0.25em] transition-colors group-hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    animate={{ opacity: [0.5, 0.9, 0.5] }}
                    transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    Lihat Bukti Pendaftaran & Nomor Undian
                  </motion.span>
                  <ChevronDown
                    size={20}
                    className="transition-colors group-hover:text-white animate-bounce"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                  />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ════════════════════════════════════════════════════════
   Sub-components
   ════════════════════════════════════════════════════════ */
function Backdrop({ isHadir }: { isHadir: boolean }) {
  return (
    <>
      <div className="absolute inset-0 stars-bg pointer-events-none" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${isHadir ? 'rgba(212,168,67,0.08)' : 'rgba(46,110,166,0.1)'} 0%, transparent 70%)`,
          filter: 'blur(40px)',
          animation: 'glowPulse 4s ease-in-out infinite',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 110%, rgba(46,110,166,0.2) 0%, transparent 55%)',
        }}
      />
    </>
  )
}

function GoldBurst() {
  return (
    <div className="absolute left-1/2 top-1/3 -translate-x-1/2 pointer-events-none">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const dist  = 50 + (i % 3) * 20
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              width: i % 2 === 0 ? 6 : 4,
              height: i % 2 === 0 ? 6 : 4,
              background: i % 3 === 0 ? '#F0D080' : '#D4A843',
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 25, opacity: 0, scale: 0.3 }}
            transition={{ duration: 1, ease: 'easeOut', delay: i * 0.025 }}
          />
        )
      })}
    </div>
  )
}

function StampBadge({ isHadir }: { isHadir: boolean }) {
  return (
    <div
      className="relative flex h-20 w-20 flex-col items-center justify-center rounded-full sm:h-28 sm:w-28"
      style={{
        border: `3px solid ${isHadir ? '#D4A843' : '#2E6EA6'}`,
        background: isHadir ? 'rgba(155,35,53,0.12)' : 'rgba(46,110,166,0.12)',
        boxShadow: isHadir
          ? '0 0 36px rgba(212,168,67,0.4), inset 0 0 18px rgba(212,168,67,0.15)'
          : '0 0 36px rgba(46,110,166,0.4), inset 0 0 18px rgba(46,110,166,0.15)',
      }}
    >
      {isHadir
        ? <Anchor size={20} style={{ color: '#D4A843' }} className="mb-1" />
        : <Heart  size={20} style={{ color: '#2E6EA6' }} className="mb-1" />
      }
      <span className="font-mono text-xs font-bold tracking-widest"
            style={{ color: isHadir ? '#D4A843' : '#2E6EA6' }}>
        {isHadir ? 'TREASURE' : 'GROOVY'}
      </span>
      <span className="font-mono text-xs font-bold tracking-widest"
            style={{ color: isHadir ? '#D4A843' : '#2E6EA6' }}>
        {isHadir ? 'CREW' : '6.0'}
      </span>
      <div
        className="absolute -bottom-2 px-3 py-0.5 rounded-full"
        style={{ background: isHadir ? '#D4A843' : '#2E6EA6' }}
      >
        <span className="font-mono text-[10px] font-bold" style={{ color: '#0D1B3E' }}>
          {isHadir ? '✓ REGISTERED' : '✓ NOTED'}
        </span>
      </div>
      {/* TODO: opsional — putar sound effect "stamp" saat dikembangkan */}
    </div>
  )
}

const CONFETTI_COLORS = ['#D4A843', '#9B2335', '#F0D080', '#ffffff']
function Confetti() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">
      {Array.from({ length: 24 }, (_, i) => {
        const color    = CONFETTI_COLORS[i % CONFETTI_COLORS.length]
        const left     = `${(i * 4.3 + 3) % 96}%`
        const delay    = (i % 6) * 0.15
        const duration = 2.4 + (i % 3) * 0.6
        const size     = i % 3 === 0 ? 8 : 6
        return (
          <motion.span
            key={i}
            className="absolute top-0 rounded-sm"
            style={{ left, width: size, height: size * 1.6, background: color }}
            initial={{ y: '-10vh', opacity: 0, rotate: 0 }}
            animate={{ y: '110vh', opacity: [0, 1, 1, 0], rotate: (i * 47) % 360 }}
            transition={{ duration, delay, ease: 'linear' }}
          />
        )
      })}
    </div>
  )
}
