import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RefreshCw, Users, Trophy, Star, ChevronDown, ChevronUp } from 'lucide-react'
import { useDoorprizeStore } from '../store/doorprizeStore'
import { fetchHadirParticipants } from '../services/doorprizeService'
import type { ChestData } from '../types/doorprize'

/* ════════════════════════════════════════════════════════════════
   PASSWORD GATE
   ════════════════════════════════════════════════════════════════ */
function PasswordGate() {
  const authenticate = useDoorprizeStore(s => s.authenticate)
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!authenticate(input)) {
      setError(true); setShake(true)
      setTimeout(() => setShake(false), 500)
      setInput('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#0D1B3E' }}>
      <div className="absolute inset-0 stars-bg pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,168,67,0.07) 0%, transparent 70%)', filter: 'blur(40px)', animation: 'glowPulse 4s ease-in-out infinite' }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, x: shake ? [-10, 10, -7, 7, 0] : 0 }}
        transition={{ duration: shake ? 0.4 : 0.6 }}
        className="relative z-10 flex flex-col items-center gap-6 w-full max-w-sm px-6"
      >
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
          style={{ background: 'linear-gradient(135deg, #D4A843, #B8902E)', boxShadow: '0 10px 40px rgba(212,168,67,0.35)' }}>
          🏴‍☠️
        </div>
        <div className="text-center">
          <h1 className="font-pirata text-4xl text-white mb-1">Treasure Doorprize</h1>
          <p className="font-jakarta text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Masukkan password untuk melanjutkan</p>
        </div>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3">
          <input type="password" value={input} onChange={e => { setInput(e.target.value); setError(false) }}
            placeholder="Password..." className="input-field text-center text-lg tracking-widest" autoFocus
            style={error ? { borderColor: '#ef4444', boxShadow: '0 0 0 3px rgba(239,68,68,0.15)' } : {}} />
          {error && <p className="text-center text-xs font-jakarta" style={{ color: '#f87171' }}>Password salah.</p>}
          <button type="submit" className="w-full py-3.5 rounded-xl font-jakarta font-semibold transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #F0D080, #D4A843)', color: '#0D1B3E' }}>
            Masuk
          </button>
        </form>
      </motion.div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════
   SLOT MACHINE NUMBER ROLLER
   Shows rolling characters then lands on the winner's nomorUndian
   ════════════════════════════════════════════════════════════════ */
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function SlotRoller({ targetCode, isSpinning, onDone }: {
  targetCode: string
  isSpinning: boolean
  onDone: () => void
}) {
  const [displayed, setDisplayed] = useState('????')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const frameRef    = useRef(0)

  useEffect(() => {
    if (!isSpinning) return
    frameRef.current = 0

    intervalRef.current = setInterval(() => {
      frameRef.current++
      const total = 55  // total frames before landing

      // Generate rolling display — lock chars from left as we approach end
      const locked = Math.max(0, Math.floor((frameRef.current - 30) * (targetCode.length / 25)))
      const result = targetCode.split('').map((ch, i) =>
        i < locked ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]
      ).join('')

      setDisplayed(result)

      // Slow down near end
      if (frameRef.current >= total) {
        clearInterval(intervalRef.current!)
        setDisplayed(targetCode)
        setTimeout(onDone, 200)
      }
    }, frameRef.current > 40 ? 120 : 60)

    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isSpinning, targetCode, onDone])

  return (
    <div className="flex gap-2 justify-center">
      {displayed.split('').map((ch, i) => (
        <motion.div
          key={i}
          className="w-14 h-16 sm:w-16 sm:h-20 rounded-xl flex items-center justify-center font-mono font-bold text-2xl sm:text-3xl"
          style={{
            background: isSpinning && ch !== targetCode[i]
              ? 'rgba(212,168,67,0.15)'
              : 'linear-gradient(135deg, rgba(212,168,67,0.2), rgba(212,168,67,0.08))',
            border: `2px solid ${isSpinning && ch !== targetCode[i] ? 'rgba(212,168,67,0.3)' : 'rgba(212,168,67,0.6)'}`,
            color: '#F0D080',
            boxShadow: ch === targetCode[i] ? '0 0 20px rgba(212,168,67,0.4)' : 'none',
            transition: 'all 0.1s',
          }}
          animate={isSpinning ? { y: [0, -3, 0] } : {}}
          transition={{ duration: 0.08, repeat: isSpinning ? Infinity : 0 }}
        >
          {ch}
        </motion.div>
      ))}
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════
   SINGLE TREASURE CHEST CARD
   ════════════════════════════════════════════════════════════════ */
interface ChestCardProps {
  chest      : ChestData
  spawnDelay : number
  canOpen    : boolean
  onOpen     : (id: number) => void
}

function ChestCard({ chest, spawnDelay, canOpen, onOpen }: ChestCardProps) {
  const isLocked   = chest.state === 'locked'
  const isSpinning = chest.state === 'spinning'
  const isRevealed = chest.state === 'revealed'
  const setChestState = useDoorprizeStore(s => s.setChestState)

  const handleSpinDone = useCallback(() => {
    setChestState(chest.id, 'revealed')
  }, [chest.id, setChestState])

  return (
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ scale: 0, opacity: 0, y: -60 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: spawnDelay, ease: [0.34, 1.56, 0.64, 1] }}
    >
      {/* Chest button */}
      <motion.button
        onClick={() => isLocked && canOpen && onOpen(chest.id)}
        disabled={!isLocked || !canOpen}
        className="relative focus:outline-none"
        whileHover={isLocked && canOpen ? { scale: 1.05, y: -4 } : {}}
        whileTap={isLocked && canOpen ? { scale: 0.97 } : {}}
        animate={isLocked ? { y: [0, -8, 0] } : {}}
        transition={isLocked ? { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: spawnDelay * 0.5 } : {}}
      >
        {/* Pulse ring — only when clickable */}
        {isLocked && canOpen && (
          <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
            animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ boxShadow: '0 0 35px rgba(212,168,67,0.55)', border: '2px solid rgba(212,168,67,0.45)', borderRadius: 16 }} />
        )}

        {/* Chest container */}
        <div
          className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl flex items-center justify-center overflow-hidden"
          style={{
            background: isRevealed
              ? 'linear-gradient(135deg, rgba(212,168,67,0.14), rgba(212,168,67,0.04))'
              : 'rgba(255,255,255,0.04)',
            border: `2px solid ${isRevealed ? 'rgba(212,168,67,0.5)' : 'rgba(255,255,255,0.08)'}`,
            boxShadow: isRevealed ? '0 0 40px rgba(212,168,67,0.25)' : 'none',
            transition: 'all 0.5s',
          }}
        >
          {/* Chest number badge */}
          <span className="absolute top-3 left-1/2 -translate-x-1/2 font-mono text-xs font-bold px-2.5 py-0.5 rounded-full"
            style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.35)' }}>
            #{chest.id}
          </span>

          {/* Gold burst particles on opening */}
          <AnimatePresence>
            {isSpinning && Array.from({ length: 14 }, (_, i) => {
              const a = (i / 14) * Math.PI * 2
              const d = 55 + (i % 3) * 20
              return (
                <motion.span key={i} className="absolute rounded-full pointer-events-none"
                  style={{ width: i % 2 === 0 ? 7 : 4, height: i % 2 === 0 ? 7 : 4,
                    background: i % 3 === 0 ? '#F0D080' : '#D4A843', top: '50%', left: '50%' }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d - 15, opacity: 0, scale: 0.2 }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.02 }} />
              )
            })}
          </AnimatePresence>

          {/* SVG */}
          <AnimatePresence mode="wait">
            {isLocked ? (
              <motion.div key="locked" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                className="flex flex-col items-center gap-2">
                <ChestLockedSvg />
                {canOpen && <p className="text-xs font-jakarta" style={{ color: 'rgba(212,168,67,0.7)' }}>Klik untuk buka</p>}
              </motion.div>
            ) : (
              <motion.div key="open" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ ease: [0.34, 1.56, 0.64, 1] }}>
                <ChestOpenSvg />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.button>

      {/* Slot machine roller */}
      <AnimatePresence>
        {(isSpinning || isRevealed) && chest.winner && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <SlotRoller
              targetCode={chest.winner.nomorUndian}
              isSpinning={isSpinning}
              onDone={handleSpinDone}
            />

            {/* Winner info — only after revealed */}
            <AnimatePresence>
              {isRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center gap-1 px-5 py-3 rounded-2xl border text-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(212,168,67,0.1), rgba(155,35,53,0.06))',
                    borderColor: 'rgba(212,168,67,0.35)',
                    boxShadow: '0 4px 20px rgba(212,168,67,0.15)',
                  }}
                >
                  <Trophy size={14} style={{ color: '#D4A843' }} />
                  <p className="font-jakarta font-semibold text-sm text-white">{chest.winner.nama}</p>
                  <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{chest.winner.nim}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Chest SVGs ─────────────────────────────────────────────── */
function ChestLockedSvg() {
  return (
    <svg width="90" height="82" viewBox="0 0 120 110" fill="none" aria-hidden="true">
      <rect x="15" y="54" width="90" height="50" rx="6" fill="#6B4C2A" />
      <path d="M15 54 Q15 24 60 24 Q105 24 105 54 Z" fill="#5C3A1E" />
      <rect x="33" y="54" width="6" height="50" fill="#D4A843" />
      <rect x="81" y="54" width="6" height="50" fill="#D4A843" />
      <path d="M15 52 Q15 26 60 26 Q105 26 105 52" stroke="#B8902E" strokeWidth="2.5" fill="none" />
      <rect x="52" y="66" width="16" height="14" rx="2" fill="#D4A843" stroke="#B8902E" strokeWidth="1.5" />
      <circle cx="60" cy="73" r="3" fill="#0D1B3E" />
      <rect x="15" y="98" width="90" height="6" rx="3" fill="#B8902E" />
    </svg>
  )
}

function ChestOpenSvg() {
  return (
    <svg width="100" height="90" viewBox="0 0 130 116" fill="none" aria-hidden="true">
      <ellipse cx="65" cy="60" rx="38" ry="14" fill="#F0D080" opacity="0.5">
        <animate attributeName="opacity" values="0.35;0.65;0.35" dur="1.2s" repeatCount="indefinite" />
      </ellipse>
      <rect x="15" y="60" width="100" height="50" rx="6" fill="#6B4C2A" />
      <circle cx="45" cy="62" r="7" fill="#F0D080" stroke="#B8902E" strokeWidth="1.5" />
      <circle cx="65" cy="58" r="8" fill="#F0D080" stroke="#B8902E" strokeWidth="1.5" />
      <circle cx="85" cy="62" r="6" fill="#D4A843" stroke="#B8902E" strokeWidth="1.5" />
      <circle cx="55" cy="65" r="5" fill="#D4A843" stroke="#B8902E" strokeWidth="1.5" />
      <circle cx="75" cy="66" r="5" fill="#F0D080" stroke="#B8902E" strokeWidth="1.5" />
      <rect x="33" y="60" width="6" height="50" fill="#D4A843" />
      <rect x="91" y="60" width="6" height="50" fill="#D4A843" />
      <rect x="15" y="104" width="100" height="6" rx="3" fill="#B8902E" />
      <path d="M15 60 Q15 20 65 18 Q115 20 115 60 Z" fill="#5C3A1E"
        transform="rotate(-112, 65, 60)" style={{ transformOrigin: '65px 60px' }} />
      <path d="M15 58 Q15 22 65 20 Q115 22 115 58" stroke="#B8902E" strokeWidth="2.5" fill="none"
        transform="rotate(-112, 65, 60)" style={{ transformOrigin: '65px 60px' }} />
    </svg>
  )
}

/* ════════════════════════════════════════════════════════════════
   WINNERS LIST — collapsible
   ════════════════════════════════════════════════════════════════ */
function WinnersList() {
  const winners  = useDoorprizeStore(s => s.winners)
  const expanded = useDoorprizeStore(s => s.winnersExpanded)
  const toggle   = useDoorprizeStore(s => s.toggleWinners)
  const resetAll = useDoorprizeStore(s => s.resetAll)

  return (
    <motion.div
      className="w-full max-w-3xl mx-auto mt-12 flex flex-col gap-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header bar — click to toggle */}
      <button
        onClick={toggle}
        className="flex items-center justify-between w-full px-6 py-4 rounded-2xl border transition-all hover:opacity-80"
        style={{ background: 'rgba(212,168,67,0.07)', borderColor: 'rgba(212,168,67,0.25)' }}
      >
        <div className="flex items-center gap-3">
          <Trophy size={18} style={{ color: '#D4A843' }} />
          <span className="font-pirata text-xl" style={{ color: '#D4A843' }}>
            Pemenang Doorprize
          </span>
          <span className="font-mono text-xs px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(212,168,67,0.15)', color: '#D4A843' }}>
            {winners.length} pemenang
          </span>
        </div>
        <div style={{ color: 'rgba(212,168,67,0.7)' }}>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {/* Collapsible content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="winners-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'rgba(212,168,67,0.2)', background: 'rgba(255,255,255,0.03)' }}>
              {/* Table header */}
              <div className="grid grid-cols-4 px-6 py-3 font-mono text-xs font-bold tracking-widest uppercase"
                style={{ background: 'rgba(212,168,67,0.08)', color: 'rgba(212,168,67,0.7)', borderBottom: '1px solid rgba(212,168,67,0.15)' }}>
                <span>Harta Karun</span>
                <span>Nomor Undian</span>
                <span>NIM</span>
                <span>Nama</span>
              </div>

              {winners.map((w, i) => (
                <motion.div key={w.chest}
                  className="grid grid-cols-4 px-6 py-4 items-center"
                  style={{ borderBottom: i < winners.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">💎</span>
                    <span className="font-mono font-bold text-sm" style={{ color: '#D4A843' }}>#{w.chest}</span>
                  </div>
                  <span className="font-mono font-bold text-base" style={{ color: '#F0D080' }}>{w.participant.nomorUndian}</span>
                  <span className="font-mono text-sm text-white">{w.participant.nim}</span>
                  <span className="font-jakarta text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>{w.participant.nama}</span>
                </motion.div>
              ))}
            </div>

            {/* Reset */}
            <div className="flex justify-center mt-4">
              <button onClick={resetAll}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-jakarta font-medium transition-all hover:opacity-70"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.45)' }}>
                <RefreshCw size={13} />
                Ulang Undian
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ════════════════════════════════════════════════════════════════
   MAIN DOORPRIZE PAGE
   ════════════════════════════════════════════════════════════════ */
export function DoorprizePage() {
  const isAuthenticated = useDoorprizeStore(s => s.isAuthenticated)
  const setParticipants = useDoorprizeStore(s => s.setParticipants)
  const setLoading      = useDoorprizeStore(s => s.setLoading)
  const setLoadError    = useDoorprizeStore(s => s.setLoadError)
  const isLoading       = useDoorprizeStore(s => s.isLoading)
  const loadError       = useDoorprizeStore(s => s.loadError)
  const participants    = useDoorprizeStore(s => s.participants)
  const chests          = useDoorprizeStore(s => s.chests)
  const openChest       = useDoorprizeStore(s => s.openChest)
  const allRevealed     = useDoorprizeStore(s => s.allRevealed)
  const remainingPool   = useDoorprizeStore(s => s.remainingPool)
  const spawned         = useDoorprizeStore(s => s.spawned)
  const setSpawned      = useDoorprizeStore(s => s.setSpawned)

  const loadData = useCallback(async () => {
    setLoading(true); setLoadError(null)
    try {
      const data = await fetchHadirParticipants()
      setParticipants(data)
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Gagal memuat data.')
    } finally { setLoading(false) }
  }, [setLoading, setLoadError, setParticipants])

  useEffect(() => {
    if (isAuthenticated && participants.length === 0 && !isLoading) loadData()
  }, [isAuthenticated, participants.length, isLoading, loadData])

  const handleOpenChest = useCallback((chestId: number) => {
    openChest(chestId)
    // spinning → revealed handled inside ChestCard via SlotRoller.onDone
  }, [openChest])

  if (!isAuthenticated) return <PasswordGate />

  if (isLoading) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{ background: '#0D1B3E' }}>
      <div className="absolute inset-0 stars-bg pointer-events-none" />
      <div className="w-12 h-12 rounded-full border-2 animate-spin relative z-10"
        style={{ borderColor: '#D4A843', borderTopColor: 'transparent' }} />
      <p className="font-mono text-sm tracking-widest relative z-10" style={{ color: 'rgba(255,255,255,0.45)' }}>
        Memuat data peserta...
      </p>
    </div>
  )

  if (loadError) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5 px-6" style={{ background: '#0D1B3E' }}>
      <div className="absolute inset-0 stars-bg pointer-events-none" />
      <span className="text-5xl relative z-10">⚠️</span>
      <p className="font-jakarta text-base text-center relative z-10" style={{ color: '#f87171' }}>{loadError}</p>
      <button onClick={loadData}
        className="flex items-center gap-2 px-6 py-3 rounded-full font-jakarta text-sm font-medium relative z-10 transition-all hover:opacity-80"
        style={{ background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.4)', color: '#D4A843' }}>
        <RefreshCw size={15} /> Coba Lagi
      </button>
    </div>
  )

  const canOpenNext = chests.some(c => c.state === 'locked') && participants.length > 0

  return (
    <div className="min-h-screen relative overflow-x-hidden pb-24" style={{ background: '#0D1B3E' }}>
      <div className="absolute inset-0 stars-bg pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,168,67,0.07) 0%, transparent 65%)', filter: 'blur(40px)' }} />
      <div className="fixed top-0 left-0 right-0 h-1 z-50"
        style={{ background: 'linear-gradient(90deg, #9B2335, #D4A843, #2E6EA6, #D4A843, #9B2335)' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-5 pt-16">

        {/* ── Header ───────────────────────────────────── */}
        <motion.div className="flex flex-col items-center text-center gap-4 pt-8 pb-10"
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>

          <div className="flex items-center gap-2">
            {[0, 1, 2].map(i => (
              <motion.div key={i}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}>
                <Star size={16} fill="#D4A843" style={{ color: '#D4A843' }} />
              </motion.div>
            ))}
          </div>

          <h1 className="font-pirata text-5xl sm:text-7xl"
            style={{
              background: 'linear-gradient(135deg, #F0D080, #D4A843, #B8902E)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              filter: 'drop-shadow(0 0 30px rgba(212,168,67,0.4))',
            }}>
            Treasure Doorprize
          </h1>
          <p className="font-jakarta text-base" style={{ color: 'rgba(255,255,255,0.5)' }}>
            The Groovy 6.0 · Digital Treasure 2026
          </p>

          {/* Stats */}
          <div className="flex items-center gap-3 flex-wrap justify-center mt-1">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-mono"
              style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>
              <Users size={13} style={{ color: '#D4A843' }} />
              {participants.length} peserta hadir
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-mono"
              style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>
              🎟 {remainingPool.length} dalam pool
            </div>
            <button onClick={loadData}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-mono transition-all hover:opacity-70"
              style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}>
              <RefreshCw size={13} /> Refresh
            </button>
          </div>
        </motion.div>

        {/* ── No participants warning ───────────────────── */}
        {participants.length === 0 && !isLoading && (
          <motion.div className="flex flex-col items-center gap-3 py-12 text-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="text-4xl">⚓</span>
            <p className="font-jakarta text-base" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Belum ada peserta yang ditandai hadir di tempat.
            </p>
            <p className="font-jakarta text-sm" style={{ color: 'rgba(255,255,255,0.25)' }}>
              Isi kolom "Hadir di Tempat" = "Hadir" di Spreadsheet, lalu klik Refresh.
            </p>
          </motion.div>
        )}

        {/* ── SHOW TREASURE button ─────────────────────── */}
        {participants.length > 0 && !spawned && (
          <motion.div className="flex justify-center py-10"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}>
            <motion.button
              onClick={() => setSpawned(true)}
              className="relative flex items-center gap-3 px-10 py-5 rounded-2xl font-jakarta font-bold text-lg"
              style={{
                background: 'linear-gradient(135deg, #D4A843, #B8902E)',
                color: '#0D1B3E',
                boxShadow: '0 8px 40px rgba(212,168,67,0.45)',
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 12px 50px rgba(212,168,67,0.6)' }}
              whileTap={{ scale: 0.97 }}
              animate={{ boxShadow: ['0 8px 40px rgba(212,168,67,0.4)', '0 8px 60px rgba(212,168,67,0.65)', '0 8px 40px rgba(212,168,67,0.4)'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="text-2xl">🏴‍☠️</span>
              Show Treasure
              <span className="text-2xl">🏴‍☠️</span>
            </motion.button>
          </motion.div>
        )}

        {/* ── Three Chests — #1 kiri, #2 tengah, #3 kanan ── */}
        {spawned && (
          <div className="flex flex-col sm:flex-row items-start justify-center gap-8 sm:gap-12 flex-wrap">
            {chests.map((chest) => (
              <ChestCard
                key={chest.id}
                chest={chest}
                spawnDelay={(chest.id - 1) * 0.3}
                canOpen={canOpenNext && chest.state === 'locked'}
                onOpen={handleOpenChest}
              />
            ))}
          </div>
        )}

        {/* ── Winners list ─────────────────────────────── */}
        <AnimatePresence>
          {allRevealed() && <WinnersList />}
        </AnimatePresence>

      </div>
    </div>
  )
}
