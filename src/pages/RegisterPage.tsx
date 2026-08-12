import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, AlertCircle, Compass } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { RegistrationSuccessAnimation } from '../components/feedback/RegistrationSuccessAnimation'
import { registrationSchema, type RegistrationFormData } from '../utils/validation'
import { submitRegistrationWithReceipt } from '../services/registrationService'
import { useRegistrationStore } from '../store/registrationStore'
import { PROGRAM_STUDI_OPTIONS, ANGKATAN_OPTIONS } from '../constants/event'
import { fadeInUp, staggerContainer } from '../animations/variants'
import { cn } from '../utils/cn'

/* ── Small helpers ─────────────────────────────────────── */
function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-jakarta font-medium mb-1.5" style={{ color: 'rgba(255,255,255,0.7)' }}>
      {children}
      {required && <span className="ml-1" style={{ color: '#D4A843' }}>*</span>}
    </label>
  )
}

function ErrorMsg({ msg }: { msg?: string }) {
  if (!msg) return null
  return (
    <AnimatePresence>
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="flex items-center gap-1.5 mt-1.5 text-xs font-jakarta"
        style={{ color: '#f87171' }}
      >
        <AlertCircle size={12} />
        {msg}
      </motion.p>
    </AnimatePresence>
  )
}

/* ── Main Component ─────────────────────────────────────── */
export function RegisterPage() {
  const { setSubmission } = useRegistrationStore()
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false)
  const [registeredName, setRegisteredName] = useState('')
  const [registeredHadir, setRegisteredHadir] = useState<'ya' | 'tidak'>('ya')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { akanHadir: undefined },
  })

  const akanHadir = watch('akanHadir')

  const onSubmit = async (data: RegistrationFormData) => {
    // Block honeypot
    if (data._honeypot) return

    setSubmitError(null)
    try {
      const result = await submitRegistrationWithReceipt(data)
      setSubmission(data, result.nomorUndian ?? undefined)
      setRegisteredName(data.namaLengkap)
      setRegisteredHadir(data.akanHadir)
      setShowSuccessAnimation(true)
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan. Coba lagi atau hubungi contact person kami.'
      )
    }
  }

  return (
    <>
      {/* Cinematic success animation overlay */}
      <AnimatePresence>
        {showSuccessAnimation && (
          <RegistrationSuccessAnimation
            name={registeredName}
            akanHadir={registeredHadir}
          />
        )}
      </AnimatePresence>

      <div
        className="min-h-screen relative overflow-hidden"
        style={{ background: '#0D1B3E' }}
      >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(212,168,67,0.06) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(46,110,166,0.08) 0%, transparent 50%)
          `,
        }}
      />

      {/* Wave pattern top */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #9B2335, #D4A843, #2E6EA6, #9B2335)' }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-5 pt-28 pb-20">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-jakarta mb-8 transition-colors duration-200 hover:text-white"
          style={{ color: 'rgba(255,255,255,0.45)' }}
        >
          <ArrowLeft size={16} />
          Kembali ke beranda
        </Link>

        {/* Header */}
        <motion.div
          className="text-center mb-10"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeInUp} className="flex justify-center mb-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #D4A843, #B8902E)',
                boxShadow: '0 8px 24px rgba(212,168,67,0.3)',
              }}
            >
              <Compass size={28} style={{ color: '#0D1B3E' }} />
            </div>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-pirata text-4xl sm:text-5xl text-white mb-2"
          >
            Claim Your Ticket
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="font-jakarta text-sm"
            style={{ color: 'rgba(255,255,255,0.45)' }}
          >
            Isi data kamu untuk bergabung di Groovy 6.0 — gratis!
          </motion.p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          className="rounded-2xl p-7 sm:p-8 border"
          style={{
            background: 'rgba(31,52,112,0.4)',
            borderColor: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Honeypot — hidden from users */}
            <input
              type="text"
              tabIndex={-1}
              aria-hidden="true"
              className="absolute opacity-0 pointer-events-none"
              {...register('_honeypot')}
            />

            <div className="flex flex-col gap-5">
              {/* Nama Lengkap */}
              <div>
                <Label required>Nama Lengkap</Label>
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap kamu"
                  className={cn('input-field', errors.namaLengkap && 'error')}
                  {...register('namaLengkap')}
                />
                <ErrorMsg msg={errors.namaLengkap?.message} />
              </div>

              {/* NIM + Prodi */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label required>NIM</Label>
                  <input
                    type="text"
                    placeholder="Contoh: 1234567890"
                    className={cn('input-field', errors.nim && 'error')}
                    {...register('nim')}
                  />
                  <ErrorMsg msg={errors.nim?.message} />
                </div>
                <div>
                  <Label required>Program Studi</Label>
                  <select
                    className={cn('input-field', errors.programStudi && 'error')}
                    {...register('programStudi')}
                  >
                    <option value="" disabled>Pilih prodi</option>
                    {PROGRAM_STUDI_OPTIONS.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <ErrorMsg msg={errors.programStudi?.message} />
                </div>
              </div>

              {/* Angkatan + WhatsApp */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label required>Angkatan</Label>
                  <select
                    className={cn('input-field', errors.angkatan && 'error')}
                    {...register('angkatan')}
                  >
                    <option value="" disabled>Pilih angkatan</option>
                    {ANGKATAN_OPTIONS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                  <ErrorMsg msg={errors.angkatan?.message} />
                </div>
                <div>
                  <Label required>Nomor WhatsApp</Label>
                  <input
                    type="tel"
                    placeholder="Contoh: 08123456789"
                    className={cn('input-field', errors.nomorWhatsapp && 'error')}
                    {...register('nomorWhatsapp')}
                  />
                  <ErrorMsg msg={errors.nomorWhatsapp?.message} />
                </div>
              </div>

              {/* Email */}
              <div>
                <Label required>Email</Label>
                <input
                  type="email"
                  placeholder="nama@student.telkomuniversity.ac.id"
                  className={cn('input-field', errors.email && 'error')}
                  {...register('email')}
                />
                <ErrorMsg msg={errors.email?.message} />
              </div>

              {/* Akan Hadir */}
              <div>
                <Label required>Apakah kamu akan hadir?</Label>
                <div className="flex gap-3 mt-1">
                  {[
                    { value: 'ya', label: '⛵ Ya, siap berlayar!' },
                    { value: 'tidak', label: '😔 Tidak bisa hadir' },
                  ].map(({ value, label }) => (
                    <label
                      key={value}
                      className={cn(
                        'flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border cursor-pointer font-jakarta text-sm font-medium transition-all duration-200',
                        akanHadir === value
                          ? 'text-white'
                          : 'text-white/50 hover:text-white/70'
                      )}
                      style={{
                        background:
                          akanHadir === value
                            ? value === 'ya'
                              ? 'rgba(212,168,67,0.15)'
                              : 'rgba(155,35,53,0.15)'
                            : 'rgba(255,255,255,0.03)',
                        borderColor:
                          akanHadir === value
                            ? value === 'ya'
                              ? 'rgba(212,168,67,0.5)'
                              : 'rgba(155,35,53,0.5)'
                            : 'rgba(255,255,255,0.08)',
                      }}
                    >
                      <input
                        type="radio"
                        value={value}
                        className="sr-only"
                        {...register('akanHadir')}
                      />
                      {label}
                    </label>
                  ))}
                </div>
                <ErrorMsg msg={errors.akanHadir?.message} />
              </div>

              {/* Alasan (opsional) */}
              <div>
                <Label>Alasan / Pesan <span className="text-xs font-normal opacity-40">(opsional)</span></Label>
                <textarea
                  rows={3}
                  placeholder="Ada pesan untuk panitia? Tulis di sini..."
                  className="input-field resize-none"
                  {...register('alasan')}
                />
                <ErrorMsg msg={errors.alasan?.message} />
              </div>

              {/* Submit Error */}
              <AnimatePresence>
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-3 p-4 rounded-xl border"
                    style={{
                      background: 'rgba(239,68,68,0.08)',
                      borderColor: 'rgba(239,68,68,0.3)',
                    }}
                  >
                    <AlertCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#f87171' }} />
                    <p className="text-sm font-jakarta" style={{ color: '#fca5a5' }}>
                      {submitError}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                loading={isSubmitting}
                disabled={isSubmitting || showSuccessAnimation}
                className="w-full mt-2"
              >
                🏴‍☠️ Set Sail — Daftar Sekarang
              </Button>

              <p className="text-center text-xs font-jakarta" style={{ color: 'rgba(255,255,255,0.25)' }}>
                Data kamu aman dan hanya digunakan untuk keperluan acara Groovy 6.0.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
    </>
  )
}
