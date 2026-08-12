import { motion } from 'framer-motion'
import { SectionLabel } from '../components/ui/SectionLabel'
import { WaveDivider } from '../components/ui/WaveDivider'
import { SPONSOR_DATA } from '../constants/sponsors'
import { fadeInUp, staggerContainer, staggerFast, viewportOnce } from '../animations/variants'

const TIER_SIZES: Record<string, string> = {
  platinum: 'w-44 h-20',
  gold: 'w-36 h-16',
  silver: 'w-28 h-14',
  bronze: 'w-24 h-12',
}

const TIER_LABELS: Record<string, string> = {
  platinum: 'Platinum Sponsor',
  gold: 'Gold Sponsor',
  silver: 'Silver Sponsor',
  bronze: 'Bronze Sponsor',
}

const TIERS = ['platinum', 'gold', 'silver', 'bronze'] as const

export function SponsorSection() {
  return (
    <>
      <section
        id="sponsor"
        className="py-24 px-5"
        style={{ background: '#F5EDD6' }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-16"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Sponsor</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-pirata text-5xl sm:text-6xl"
              style={{ color: '#1A2C5B' }}
            >
              Didukung Oleh
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-jakarta text-base"
              style={{ color: '#6B7280' }}
            >
              Terima kasih kepada seluruh sponsor yang telah mendukung Groovy 6.0.
            </motion.p>
          </motion.div>

          {TIERS.map((tier) => {
            const items = SPONSOR_DATA.filter((s) => s.tier === tier)
            if (!items.length) return null
            return (
              <div key={tier} className="mb-10 last:mb-0">
                {/* Tier label */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="h-px flex-1"
                    style={{ background: 'rgba(26,44,91,0.1)' }}
                  />
                  <span
                    className="font-mono text-xs font-bold tracking-widest uppercase"
                    style={{ color: tier === 'platinum' ? '#B8902E' : '#9CA3AF' }}
                  >
                    {TIER_LABELS[tier]}
                  </span>
                  <div
                    className="h-px flex-1"
                    style={{ background: 'rgba(26,44,91,0.1)' }}
                  />
                </div>

                {/* Logos row */}
                <motion.div
                  className="flex flex-wrap justify-center items-center gap-5"
                  variants={staggerFast}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  {items.map((sponsor) => (
                    <motion.div
                      key={sponsor.id}
                      variants={fadeInUp}
                      className={`${TIER_SIZES[tier]} group relative flex items-center justify-center rounded-xl border transition-all duration-300 cursor-pointer hover:-translate-y-1`}
                      style={{
                        background: 'white',
                        borderColor: 'rgba(26,44,91,0.1)',
                        boxShadow: '0 2px 12px rgba(26,44,91,0.06)',
                        filter: 'grayscale(100%)',
                      }}
                      whileHover={{ filter: 'grayscale(0%)', boxShadow: '0 8px 24px rgba(26,44,91,0.15)' }}
                    >
                      {sponsor.logo ? (
                        <img
                          src={sponsor.logo}
                          alt={sponsor.name}
                          className="max-w-[80%] max-h-[70%] object-contain"
                        />
                      ) : (
                        <span
                          className="font-jakarta font-bold text-xs text-center px-3"
                          style={{ color: '#9CA3AF' }}
                        >
                          {sponsor.name}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            )
          })}
        </div>
      </section>

      <WaveDivider fromColor="#F5EDD6" toColor="#0D1B3E" />
    </>
  )
}
