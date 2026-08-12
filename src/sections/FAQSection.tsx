import { motion } from 'framer-motion'
import { SectionLabel } from '../components/ui/SectionLabel'
import { WaveDivider } from '../components/ui/WaveDivider'
import { FAQAccordion } from '../components/FAQAccordion'
import { FAQ_DATA } from '../constants/faq'
import { fadeInUp, staggerContainer, viewportOnce } from '../animations/variants'

export function FAQSection() {
  return (
    <>
      <section
        id="faq"
        className="py-24 px-5"
        style={{ background: '#1A2C5B' }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>FAQ</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-pirata text-5xl sm:text-6xl text-white"
            >
              Ada Pertanyaan?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-jakarta text-base"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              Kami jawab semua yang kamu penasaran tentang Groovy 6.0.
            </motion.p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <FAQAccordion items={FAQ_DATA} />
          </motion.div>
        </div>
      </section>

      <WaveDivider fromColor="#1A2C5B" toColor="#F5EDD6" />
    </>
  )
}
