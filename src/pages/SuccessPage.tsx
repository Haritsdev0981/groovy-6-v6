import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, PartyPopper, Heart, MapPin, Calendar, Anchor, Download } from 'lucide-react'
import { CountdownTimer } from '../components/CountdownTimer'
import { Button } from '../components/ui/Button'
import { useRegistrationStore } from '../store/registrationStore'
import { SailingSvg } from '../assets/success/SailingSvg'
import { IslandShipSvg } from '../assets/success/IslandShipSvg'
import { fadeInUp, staggerContainer } from '../animations/variants'
import { EVENT_INFO } from '../constants/event'
import { audioGenerator } from '../services/audioService'
import { downloadReceipt } from '../utils/generateReceipt'

/* ════════════════════════════════════════════════════════
   Confetti — only for hadir
   ════════════════════════════════════════════════════════ */
const CC = ['#D4A843', '#9B2335', '#2E6EA6', '#F0D080', '#fff']
function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute top-0 rounded-sm"
          style={{
            left: `${(i * 3.4 + 2) % 97}%`,
            width: i % 3 === 0 ? 9 : 6,
            height: i % 3 === 0 ? 14 : 10,
            background: CC[i % CC.length],
          }}
          animate={{ y: ['0vh', '110vh'], opacity: [0, 1, 1, 0], rotate: [(i * 41) % 360, (i * 41 + 400) % 720] }}
          transition={{ duration: 2.5 + (i % 4) * 0.6, delay: (i * 0.13) % 2.8, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   Ambient background glow
   ════════════════════════════════════════════════════════ */
function BgGlow({ isHadir }: { isHadir: boolean }) {
  return (
    <>
      {/* Main center glow */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: 800, height: 600,
          background: isHadir
            ? 'radial-gradient(ellipse, rgba(212,168,67,0.07) 0%, transparent 65%)'
            : 'radial-gradient(ellipse, rgba(46,110,166,0.09) 0%, transparent 65%)',
          filter: 'blur(50px)',
          animation: 'glowPulse 5s ease-in-out infinite',
        }}
        aria-hidden="true"
      />
      {/* Secondary accent glow */}
      <div
        className="fixed pointer-events-none"
        style={{
          bottom: '10%', right: '10%',
          width: 400, height: 400,
          background: isHadir
            ? 'radial-gradient(circle, rgba(155,35,53,0.06) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(212,168,67,0.05) 0%, transparent 70%)',
          filter: 'blur(35px)',
        }}
        aria-hidden="true"
      />
    </>
  )
}

/* ════════════════════════════════════════════════════════
   Left illustration panel — used on both desktop & mobile
   ════════════════════════════════════════════════════════ */
function IllustrationPanel({
  isHadir,
  mobile = false,
}: {
  isHadir: boolean
  mobile?: boolean
}) {
  return (
    <motion.div
      className={`relative flex flex-col justify-center ${
        mobile
          // Mobile: placed below the text, anchored toward the left.
          ? 'w-full items-start px-4 pt-2 pb-16'
          // Desktop: dominant left side, full height.
          : 'w-3/5 min-h-screen items-center'
      }`}
      initial={{ opacity: 0, x: mobile ? 0 : -60, y: mobile ? 40 : 0 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Decorative radial behind illustration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isHadir
            ? 'radial-gradient(ellipse at 50% 60%, rgba(212,168,67,0.07) 0%, transparent 65%)'
            : 'radial-gradient(ellipse at 50% 60%, rgba(46,110,166,0.09) 0%, transparent 65%)',
        }}
      />

      {isHadir ? (
        /* ── HADIR: Kapal berlayar penuh ── */
        <div className={`relative flex w-full flex-col ${mobile ? 'items-start' : 'items-center'}`}>
          {/* Decorative wave rings */}
          {[mobile ? 260 : 420, mobile ? 340 : 540, mobile ? 420 : 660].map((s, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: s, height: s,
                left: mobile ? '34%' : '50%', top: mobile ? '48%' : '52%',
                transform: 'translate(-50%,-50%)',
                border: `1px solid rgba(212,168,67,${0.06 - i * 0.015})`,
              }}
              animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
            />
          ))}

          {/* Ship — large & centered */}
          <motion.div
            animate={{ y: [0, -16, 0], rotate: [0, 1.8, 0, -1.8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SailingSvg
              width={mobile ? 340 : 600}
              className={mobile ? 'h-auto w-[min(88vw,340px)]' : undefined}
            />
          </motion.div>

          {/* Gold reflection under ship */}
          <div
            className="relative -mt-6 pointer-events-none"
            style={{
              width: mobile ? 240 : 420,
              height: 30,
              background: 'radial-gradient(ellipse, rgba(212,168,67,0.22) 0%, transparent 70%)',
              filter: 'blur(8px)',
            }}
          />

          {/* Caption */}
          <motion.p
            className="font-mono text-xs tracking-widest mt-3 text-center"
            style={{ color: 'rgba(255,255,255,0.22)' }}
            animate={{ opacity: [0.22, 0.5, 0.22] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            ⚓ Full sails ahead!
          </motion.p>
        </div>
      ) : (
        /* ── TIDAK HADIR: Kapal berlabuh di pulau ── */
        <div className={`relative flex w-full flex-col ${mobile ? 'items-start' : 'items-center'}`}>
          {/* Soft moon / star accents */}
          <div className={`absolute top-8 pointer-events-none ${mobile ? 'right-8' : 'right-12'}`}>
            <motion.div
              className="w-14 h-14 rounded-full"
              style={{
                background: 'radial-gradient(circle at 40% 40%, rgba(255,255,255,0.15), rgba(255,255,255,0.03))',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          {[
            { top: '12%', left: '10%', s: 4 },
            { top: '20%', left: '78%', s: 3 },
            { top: '5%',  left: '55%', s: 5 },
            { top: '30%', left: '20%', s: 3 },
          ].map((star, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                top: star.top, left: star.left,
                width: star.s, height: star.s,
                background: '#fff',
              }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
            />
          ))}

          {/* Ship — large */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <IslandShipSvg
              width={mobile ? 340 : 600}
              className={mobile ? 'h-auto w-[min(88vw,340px)]' : undefined}
            />
          </motion.div>

          {/* Blue reflection */}
          <div
            className="relative -mt-4 pointer-events-none"
            style={{
              width: mobile ? 230 : 400,
              height: 24,
              background: 'radial-gradient(ellipse, rgba(46,110,166,0.25) 0%, transparent 70%)',
              filter: 'blur(8px)',
            }}
          />

          {/* Caption */}
          <motion.p
            className="font-mono text-xs tracking-widest mt-3 text-center"
            style={{ color: 'rgba(255,255,255,0.22)' }}
            animate={{ opacity: [0.22, 0.5, 0.22] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            🌴 The ship awaits your return
          </motion.p>
        </div>
      )}
    </motion.div>
  )
}

/* ════════════════════════════════════════════════════════
   Right / top content panel
   ════════════════════════════════════════════════════════ */
function ContentPanel({
  isHadir,
  firstName,
  fullName,
  nim,
  programStudi,
  angkatan,
  nomorUndian,
}: {
  isHadir: boolean
  firstName: string
  fullName: string
  nim: string | null
  programStudi: string | null
  angkatan: string | null
  nomorUndian: string | null
}) {
  const accentColor  = isHadir ? '#D4A843'  : '#2E6EA6'
  const accentColor2 = isHadir ? '#9B2335'  : '#1A2C5B'
  const gradientText = isHadir
    ? 'linear-gradient(135deg, #F0D080, #D4A843)'
    : 'linear-gradient(135deg, #a8d8f0, #5bb8e8)'

  return (
    <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-10 py-10 lg:py-16 w-full lg:w-2/5">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-jakarta mb-8 w-fit transition-colors hover:text-white"
        style={{ color: 'rgba(255,255,255,0.35)' }}
      >
        <ArrowLeft size={15} />
        Kembali ke beranda
      </Link>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6 max-w-lg"
      >
        {/* Icon + status chip */}
        <motion.div variants={fadeInUp} className="flex items-center gap-3">
          <motion.div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${accentColor}, ${accentColor2})`,
              boxShadow: `0 10px 32px ${accentColor}55`,
            }}
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {isHadir ? '🎉' : '🌊'}
          </motion.div>
          <div className="flex flex-col gap-1">
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest"
              style={{
                background: `${accentColor}18`,
                border: `1px solid ${accentColor}44`,
                color: accentColor,
              }}
            >
              {isHadir
                ? <><Anchor size={10} /> TREASURE CREW · REGISTERED</>
                : <><Heart  size={10} /> GROOVY 6.0 · NOTED</>
              }
            </div>
            <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
              {EVENT_INFO.date}
            </p>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeInUp}
          className="font-pirata text-4xl sm:text-5xl lg:text-[3.25rem] leading-tight"
          style={{
            background: gradientText,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: `drop-shadow(0 0 20px ${accentColor}44)`,
          }}
        >
          {isHadir
            ? <>Halo, {firstName}! 👋<br /><span style={{ fontSize: '0.65em', opacity: 0.85 }}>You're officially on board.</span></>
            : <>Noted, {firstName}! 🗺️<br /><span style={{ fontSize: '0.65em', opacity: 0.85 }}>We'll remember you.</span></>
          }
        </motion.h1>

        {/* Message card */}
        <motion.div
          variants={fadeInUp}
          className="p-5 rounded-2xl border text-left"
          style={{
            background: 'rgba(31,52,112,0.35)',
            borderColor: `${accentColor}33`,
            backdropFilter: 'blur(16px)',
          }}
        >
          {isHadir ? (
            <div className="flex flex-col gap-3">
              <p className="font-jakarta text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)' }}>
                Terima kasih sudah bergabung di{' '}
                <strong className="text-white">Groovy 6.0!</strong>
                {' '}Kamu resmi jadi bagian dari{' '}
                <span style={{ color: '#D4A843' }} className="font-semibold">Treasure Crew</span> kami.
                Bersiaplah untuk petualangan digital yang tidak terlupakan — dari drama musikal,
                kompetisi seru, hingga puncaknya: Treasure Celebration Night! ⚓
              </p>
              
              {/* Participant Profile Grid */}
              <div className="mt-2 pt-4 border-t border-white/10 grid grid-cols-2 gap-3 text-xs font-jakarta">
                <div>
                  <p className="text-white/40 font-mono uppercase tracking-wider text-[9px]">Nama Lengkap</p>
                  <p className="text-white font-medium mt-0.5">{fullName}</p>
                </div>
                {nim && (
                  <div>
                    <p className="text-white/40 font-mono uppercase tracking-wider text-[9px]">NIM</p>
                    <p className="text-white font-medium mt-0.5">{nim}</p>
                  </div>
                )}
                {programStudi && (
                  <div>
                    <p className="text-white/40 font-mono uppercase tracking-wider text-[9px]">Program Studi</p>
                    <p className="text-white font-medium mt-0.5">{programStudi}</p>
                  </div>
                )}
                {angkatan && (
                  <div>
                    <p className="text-white/40 font-mono uppercase tracking-wider text-[9px]">Angkatan</p>
                    <p className="text-white font-medium mt-0.5">{angkatan}</p>
                  </div>
                )}
              </div>
              
              <span className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.38)' }}>
                Sampai bertemu di hari-H, {firstName}!
              </span>
            </div>
          ) : (
            <p className="font-jakarta text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)' }}>
              Pendaftaranmu sudah kami catat dengan baik. 🙏
              <br /><br />
              Sayang banget kamu nggak bisa hadir, tapi{' '}
              <span style={{ color: '#5bb8e8' }} className="font-semibold">no worries!</span>{' '}
              Dukungan kamu sangat berarti buat kami. Mungkin tahun depan
              kita bisa berlayar bersama di petualangan Groovy berikutnya.
              <br /><br />
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.38)' }}>
                Stay groovy, {firstName}! 🌊
              </span>
            </p>
          )}
        </motion.div>

        {/* Event info pills */}
        <motion.div variants={fadeInUp} className="flex flex-wrap gap-2">
          {[
            { icon: <Calendar size={11} style={{ color: accentColor }} />, text: EVENT_INFO.date },
            { icon: <MapPin   size={11} style={{ color: accentColor }} />, text: EVENT_INFO.venue },
          ].map(({ icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border"
              style={{
                background: 'rgba(255,255,255,0.04)',
                borderColor: 'rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              {icon}
              {text}
            </div>
          ))}
        </motion.div>

        {/* Nomor Undian — hadir only */}
        {isHadir && (
          <motion.div variants={fadeInUp} className="flex flex-col gap-3">
            {/* Card */}
            <div
              className="relative flex flex-col items-center gap-2 p-5 rounded-2xl border overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(212,168,67,0.1), rgba(212,168,67,0.04))',
                borderColor: 'rgba(212,168,67,0.35)',
                boxShadow: '0 0 40px rgba(212,168,67,0.12)',
              }}
            >
              {/* Glow */}
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,168,67,0.12) 0%, transparent 70%)' }} />

              {nomorUndian ? (
                <>
                  <p className="font-mono text-xs font-bold tracking-widest uppercase"
                     style={{ color: 'rgba(212,168,67,0.6)' }}>
                    🎟 Nomor Undian Kamu
                  </p>

                  {/* Nomor besar */}
                  <motion.p
                    className="font-mono font-bold text-5xl sm:text-6xl tracking-[0.15em] relative z-10"
                    style={{
                      background: 'linear-gradient(135deg, #F0D080, #D4A843, #B8902E)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      filter: 'drop-shadow(0 0 20px rgba(212,168,67,0.5))',
                    }}
                    animate={{ filter: ['drop-shadow(0 0 16px rgba(212,168,67,0.4))', 'drop-shadow(0 0 28px rgba(212,168,67,0.7))', 'drop-shadow(0 0 16px rgba(212,168,67,0.4))'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {nomorUndian}
                  </motion.p>

                  {/* Alert message */}
                  <p className="font-jakarta text-xs text-center"
                     style={{ color: 'rgba(255,255,255,0.5)' }}>
                    Simpan nomor ini baik-baik — siapa tahu kamu yang paling beruntung! 🍀
                  </p>

                  {/* Download receipt button */}
                  <button
                    onClick={() => downloadReceipt({
                      nama       : fullName,
                      nim        : nim || '',
                      programStudi: programStudi || '',
                      angkatan   : angkatan || '',
                      nomorUndian: nomorUndian,
                      eventDate  : EVENT_INFO.date,
                      venue      : EVENT_INFO.venue,
                    })}
                    className="mt-1 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-jakarta font-semibold transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #F0D080, #D4A843)',
                      color: '#0D1B3E',
                      boxShadow: '0 4px 16px rgba(212,168,67,0.35)',
                    }}
                  >
                    <Download size={15} />
                    Download Receipt
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center py-4 gap-2">
                  <div
                    className="w-8 h-8 rounded-full border-2 animate-spin"
                    style={{ borderColor: '#D4A843', borderTopColor: 'transparent' }}
                  />
                  <p className="font-mono text-xs text-white/50 animate-pulse mt-2 text-center">
                    Menghubungi server untuk mengambil nomor undian...
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Countdown — hadir only */}
        {isHadir && (
          <motion.div variants={fadeInUp} className="flex flex-col gap-3">
            <p className="font-mono text-xs font-bold tracking-widest uppercase"
               style={{ color: 'rgba(255,255,255,0.28)' }}>
              ⏳ Menuju Hari-H
            </p>
            <CountdownTimer size="lg" />
          </motion.div>
        )}

        {/* CTAs */}
        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3">
          <Link to="/" className="flex-1">
            <Button variant="outline" size="lg" className="w-full">
              <ArrowLeft size={15} />
              Kembali ke Beranda
            </Button>
          </Link>

          {isHadir ? (
            <Button
              size="lg"
              className="flex-1"
              onClick={() => {
                const t = `Aku baru aja daftar Groovy 6.0! 🏴‍☠️🎉 "Digital Treasure: Navigating the Future of Information Systems" — 7 November 2026, Gedung Manterawu. Yuk gabung! ⚓`
                window.open(`https://wa.me/?text=${encodeURIComponent(t)}`, '_blank', 'noopener,noreferrer')
              }}
            >
              💬 Ajak Teman via WA
            </Button>
          ) : (
            <Link to="/" className="flex-1">
              <Button
                size="lg"
                className="w-full"
                style={{ background: 'linear-gradient(135deg, #2E6EA6, #1a3a6b)' }}
              >
                <Heart size={15} />
                Lihat Info Acara
              </Button>
            </Link>
          )}
        </motion.div>

        {/* Footer badge */}
        <motion.div
          variants={fadeInUp}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border w-fit"
          style={{
            background: `${accentColor2}14`,
            borderColor: `${accentColor2}30`,
          }}
        >
          {isHadir
            ? <PartyPopper size={13} style={{ color: '#9B2335' }} />
            : <Heart       size={13} style={{ color: '#2E6EA6' }} />
          }
          <span className="font-mono text-[10px] font-bold tracking-widest"
                style={{ color: isHadir ? '#9B2335' : '#2E6EA6' }}>
            GROOVY 6.0 — DIGITAL TREASURE 2026
          </span>
        </motion.div>
      </motion.div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   Main SuccessPage
   ════════════════════════════════════════════════════════ */
export function SuccessPage() {
  const navigate           = useNavigate()
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    if (useRegistrationStore.persist.hasHydrated()) {
      setIsHydrated(true)
      return
    }
    const unsub = useRegistrationStore.persist.onFinishHydration(() => {
      setIsHydrated(true)
    })
    return () => unsub()
  }, [])

  const submittedName      = useRegistrationStore(s => s.submittedName)
  const nim                = useRegistrationStore(s => s.nim)
  const programStudi       = useRegistrationStore(s => s.programStudi)
  const angkatan           = useRegistrationStore(s => s.angkatan)
  const nomorWhatsapp      = useRegistrationStore(s => s.nomorWhatsapp)
  const email              = useRegistrationStore(s => s.email)
  const akanHadir          = useRegistrationStore(s => s.akanHadir)
  const nomorUndian        = useRegistrationStore(s => s.nomorUndian)
  const setSubmission      = useRegistrationStore(s => s.setSubmission)

  useEffect(() => {
    if (isHydrated && !submittedName) {
      navigate('/', { replace: true })
    }
  }, [isHydrated, submittedName, navigate])

  const isHadir   = akanHadir !== 'tidak'

  // Fetch nomor undian jika isHadir tapi nomorUndian kosong (misal karena timeout sebelumnya)
  useEffect(() => {
    if (!isHydrated || !submittedName || !isHadir || nomorUndian) return

    const fetchNomorUndian = async () => {
      try {
        const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL ?? ''
        if (!APPS_SCRIPT_URL || !nim) return

        const baseUrl = APPS_SCRIPT_URL.split('?')[0]
        const queryUrl = `${baseUrl}?action=getNomorUndian&nim=${encodeURIComponent(nim)}`
        
        const res = await fetch(queryUrl, { method: 'GET' })
        if (res.ok) {
          const json = await res.json()
          if (json.success && json.nomorUndian) {
            setSubmission({
              namaLengkap: submittedName,
              nim: nim || '',
              programStudi: programStudi || '',
              angkatan: angkatan || '',
              nomorWhatsapp: nomorWhatsapp || '',
              email: email || '',
              akanHadir: 'ya',
            }, json.nomorUndian)
          }
        }
      } catch (e) {
        console.error("Gagal memuat ulang nomor undian:", e)
      }
    }

    fetchNomorUndian()
  }, [isHydrated, submittedName, isHadir, nomorUndian, nim, programStudi, angkatan, nomorWhatsapp, email, setSubmission])

  useEffect(() => {
    if (!isHydrated || !submittedName) return

    // Make sure context is initialized (submitting the form counts as interaction)
    audioGenerator.init()
    if (isHadir) {
      audioGenerator.playTriumphFanfare()
    } else {
      audioGenerator.playFarewellSound()
    }
  }, [isHydrated, submittedName, isHadir])

  if (!isHydrated || !submittedName) return null

  const firstName = submittedName.trim().split(/\s+/)[0] || submittedName

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: '#0D1B3E' }}
    >
      {/* Stars */}
      <div className="absolute inset-0 stars-bg pointer-events-none" aria-hidden="true" />

      <BgGlow isHadir={isHadir} />
      {isHadir && <Confetti />}

      {/* Top accent bar */}
      <div
        className="fixed top-0 left-0 right-0 h-1 z-50"
        style={{
          background: isHadir
            ? 'linear-gradient(90deg, #9B2335, #D4A843, #2E6EA6, #D4A843, #9B2335)'
            : 'linear-gradient(90deg, #1A2C5B, #2E6EA6, #1A2C5B)',
        }}
      />

      {/* ══════════════════════════════════════════════
          DESKTOP layout: side-by-side (lg+)
          LEFT = illustration (dominant, 50%)
          RIGHT = content (50%)
          ══════════════════════════════════════════════ */}
      <div className="hidden lg:flex min-h-screen">
        <IllustrationPanel isHadir={isHadir} />
        <ContentPanel
          isHadir={isHadir}
          firstName={firstName}
          fullName={submittedName}
          nim={nim}
          programStudi={programStudi}
          angkatan={angkatan}
          nomorUndian={nomorUndian}
        />
      </div>

      {/* Mobile */}
      <div className="flex flex-col lg:hidden min-h-screen">
        <ContentPanel
          isHadir={isHadir}
          firstName={firstName}
          fullName={submittedName}
          nim={nim}
          programStudi={programStudi}
          angkatan={angkatan}
          nomorUndian={nomorUndian}
        />
        <IllustrationPanel isHadir={isHadir} mobile />
      </div>
    </div>
  )
}
