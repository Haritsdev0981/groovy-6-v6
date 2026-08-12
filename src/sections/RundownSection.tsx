import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { SectionLabel } from '../components/ui/SectionLabel'
import { WaveDivider } from '../components/ui/WaveDivider'
import { RUNDOWN_DATA } from '../constants/rundown'
import { fadeInUp, staggerContainer, staggerFast, viewportOnce } from '../animations/variants'
import { EVENT_INFO } from '../constants/event'

export function RundownSection() {
  return (
    <>
      <section
        id="rundown"
        className="py-24 px-5"
        style={{ background: '#F5EDD6' }}
      >
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Jadwal Hari-H</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-pirata text-5xl sm:text-6xl"
              style={{ color: '#1A2C5B' }}
            >
              Rundown Acara
            </motion.h2>
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-2 text-sm font-mono"
              style={{ color: '#9B2335' }}
            >
              <Clock size={15} />
              <span>{EVENT_INFO.date} · {EVENT_INFO.venue}</span>
            </motion.div>
          </motion.div>

          {/* Rundown Table */}
          <motion.div
            className="rounded-2xl overflow-hidden border"
            style={{
              background: 'white',
              borderColor: 'rgba(26,44,91,0.1)',
              boxShadow: '0 8px 40px rgba(26,44,91,0.1)',
            }}
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {RUNDOWN_DATA.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group flex items-center gap-5 px-6 py-4 transition-all duration-200 hover:bg-sand/50"
                style={{
                  borderBottom:
                    i < RUNDOWN_DATA.length - 1
                      ? '1px solid rgba(26,44,91,0.07)'
                      : 'none',
                  background: item.highlight
                    ? 'linear-gradient(90deg, rgba(26,44,91,0.04), rgba(155,35,53,0.04))'
                    : undefined,
                }}
              >
                {/* Time */}
                <div className="flex-shrink-0 w-14 text-right">
                  <span
                    className="font-mono font-bold text-sm"
                    style={{ color: item.highlight ? '#9B2335' : '#D4A843' }}
                  >
                    {item.time}
                  </span>
                </div>

                {/* Divider dot */}
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{
                    background: item.highlight ? '#9B2335' : '#D4A843',
                  }}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p
                      className="font-jakarta font-semibold text-sm"
                      style={{ color: item.highlight ? '#9B2335' : '#1A2C5B' }}
                    >
                      {item.title}
                    </p>
                    {item.highlight && (
                      <span
                        className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'rgba(155,35,53,0.1)',
                          color: '#9B2335',
                          border: '1px solid rgba(155,35,53,0.3)',
                        }}
                      >
                        ✨ Highlight
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p
                      className="font-jakarta text-xs mt-0.5"
                      style={{ color: '#9CA3AF' }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Note */}
          <motion.p
            className="text-center text-xs font-jakarta mt-4"
            style={{ color: '#9CA3AF' }}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            * Rundown dapat berubah sewaktu-waktu. Update terbaru akan diinformasikan via media sosial.
          </motion.p>
        </div>
      </section>

      <WaveDivider fromColor="#F5EDD6" toColor="#0D1B3E" />
    </>
  )
}
