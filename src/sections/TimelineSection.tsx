import { motion } from 'framer-motion'
import { SectionLabel } from '../components/ui/SectionLabel'
import { WaveDivider } from '../components/ui/WaveDivider'
import { TIMELINE_DATA } from '../constants/timeline'
import { fadeInUp, staggerContainer, viewportOnce } from '../animations/variants'

export function TimelineSection() {
  return (
    <>
      <section
        id="timeline"
        className="py-24 px-5"
        style={{ background: '#1A2C5B' }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-16"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Rangkaian Acara</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-pirata text-5xl sm:text-6xl text-white"
            >
              Timeline Groovy
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-jakarta text-base max-w-md"
              style={{ color: 'rgba(255,255,255,0.55)' }}
            >
              Dari pembukaan hingga puncak perayaan — petualangan menanti di setiap chapter.
            </motion.p>
          </motion.div>

          {/* Desktop: Horizontal Timeline */}
          <div className="hidden lg:block relative">
            {/* Connector line */}
            <motion.div
              className="absolute top-10 left-0 right-0 h-px"
              style={{ background: 'rgba(212,168,67,0.2)' }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="h-full origin-left"
                style={{ background: 'linear-gradient(90deg, #D4A843, #9B2335)' }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.div>

            <motion.div
              className="grid grid-cols-5 gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {TIMELINE_DATA.map((item, i) => (
                <motion.div
                  key={item.id}
                  variants={fadeInUp}
                  className="flex flex-col items-center gap-4"
                >
                  {/* Node */}
                  <div
                    className="relative w-20 h-20 rounded-full flex items-center justify-center text-2xl z-10 border-2 transition-all duration-300 hover:scale-110"
                    style={{
                      background: i % 2 === 0
                        ? 'linear-gradient(135deg, #D4A843, #B8902E)'
                        : 'linear-gradient(135deg, #9B2335, #7a1a28)',
                      borderColor: 'rgba(255,255,255,0.15)',
                      boxShadow: `0 4px 20px ${i % 2 === 0 ? 'rgba(212,168,67,0.4)' : 'rgba(155,35,53,0.4)'}`,
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <p
                      className="font-mono text-xs font-bold tracking-widest mb-2"
                      style={{ color: '#D4A843' }}
                    >
                      0{item.id}
                    </p>
                    <h3 className="font-jakarta font-bold text-white text-sm leading-tight mb-2">
                      {item.title}
                    </h3>
                    <p
                      className="font-jakarta text-xs leading-relaxed"
                      style={{ color: 'rgba(255,255,255,0.5)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Mobile: Vertical Timeline */}
          <div className="lg:hidden flex flex-col gap-0">
            {TIMELINE_DATA.map((item, i) => (
              <motion.div
                key={item.id}
                className="flex gap-5"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                {/* Left: connector */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0 z-10"
                    style={{
                      background: i % 2 === 0
                        ? 'linear-gradient(135deg, #D4A843, #B8902E)'
                        : 'linear-gradient(135deg, #9B2335, #7a1a28)',
                    }}
                  >
                    {item.icon}
                  </div>
                  {i < TIMELINE_DATA.length - 1 && (
                    <div
                      className="w-px flex-1 mt-2"
                      style={{ background: 'rgba(212,168,67,0.2)', minHeight: 40 }}
                    />
                  )}
                </div>

                {/* Right: content */}
                <div className="pb-10 pt-1">
                  <p className="font-mono text-xs font-bold" style={{ color: '#D4A843' }}>
                    Chapter {String(item.id).padStart(2, '0')}
                  </p>
                  <h3 className="font-jakarta font-bold text-white text-lg mt-1">
                    {item.title}
                  </h3>
                  <p
                    className="font-jakarta text-sm leading-relaxed mt-1.5"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider fromColor="#1A2C5B" toColor="#F5EDD6" />
    </>
  )
}
