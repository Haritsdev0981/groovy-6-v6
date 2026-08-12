import { motion } from 'framer-motion'
import { SectionLabel } from '../components/ui/SectionLabel'
import { WaveDivider } from '../components/ui/WaveDivider'
import { GalleryGrid } from '../components/GalleryGrid'
import { GALLERY_DATA } from '../constants/gallery'
import { fadeInUp, staggerContainer, viewportOnce } from '../animations/variants'

export function GallerySection() {
  return (
    <>
      <section
        id="gallery"
        className="py-24 px-5"
        style={{ background: '#0D1B3E' }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Gallery</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-pirata text-5xl sm:text-6xl text-white"
            >
              Momen Groovy
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-jakarta text-base max-w-md"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              Kenangan dari petualangan Groovy sebelumnya — yang mendorong kita untuk membuat Groovy 6.0 lebih epik lagi.
            </motion.p>
          </motion.div>

          <GalleryGrid items={GALLERY_DATA} />
        </div>
      </section>

      <WaveDivider fromColor="#0D1B3E" toColor="#1A2C5B" />
    </>
  )
}
