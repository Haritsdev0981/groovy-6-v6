import { motion } from 'framer-motion'
import { SectionLabel } from '../components/ui/SectionLabel'
import { WaveDivider } from '../components/ui/WaveDivider'
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, viewportOnce } from '../animations/variants'

const HIGHLIGHTS = [
  {
    icon: '🎭',
    title: 'Drama Musical',
    desc: 'Pertunjukan drama musikal bertema Digital Treasure yang menampilkan kreativitas mahasiswa D3 SI.',
  },
  {
    icon: '🏆',
    title: 'Championship',
    desc: 'Kompetisi seru sebagai wadah semangat kompetitif dan kreativitas seluruh peserta.',
  },
  {
    icon: '🎵',
    title: 'Treasure Night',
    desc: 'Mini concert sebagai puncak perayaan Dies Natalis yang tidak akan terlupakan.',
  },
]

export function AboutSection() {
  return (
    <>
      <WaveDivider fromColor="#0D1B3E" toColor="#F5EDD6" />

      <section
        id="about"
        className="py-24 px-5"
        style={{ background: '#F5EDD6' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <motion.div
              className="flex flex-col gap-6"
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <SectionLabel>Tentang Acara</SectionLabel>

              <h2
                className="font-pirata text-5xl sm:text-6xl leading-tight"
                style={{ color: '#1A2C5B' }}
              >
                Digital Treasure
              </h2>

              <p
                className="font-jakarta text-base leading-relaxed"
                style={{ color: '#374151' }}
              >
                Groovy 6.0 hadir dengan tema{' '}
                <strong className="font-semibold" style={{ color: '#9B2335' }}>
                  "Digital Treasure: Navigating the Future of Information Systems"
                </strong>{' '}
                — merepresentasikan semangat inovasi, kreativitas, dan kebersamaan
                dalam dunia Sistem Informasi.
              </p>

              <p
                className="font-jakarta text-base leading-relaxed"
                style={{ color: '#374151' }}
              >
                Ini bukan sekadar acara ulang tahun biasa. Groovy 6.0 adalah
                petualangan penuh kenangan — dari pembukaan yang epik, pertunjukan
                drama musikal, kompetisi sengit, hingga puncaknya: malam perayaan
                yang akan jadi cerita yang terus kamu ingat.
              </p>

              <div className="flex items-center gap-3">
                <div
                  className="h-1 w-12 rounded-full"
                  style={{ background: '#D4A843' }}
                />
                <span
                  className="font-mono text-sm"
                  style={{ color: '#9B2335' }}
                >
                  D3 Sistem Informasi · FIT · Universitas Telkom
                </span>
              </div>
            </motion.div>

            {/* Visual: compass & decorative element */}
            <motion.div
              className="relative flex items-center justify-center"
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <div
                className="relative w-72 h-72 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #1A2C5B, #2E6EA6)',
                  boxShadow: '0 20px 60px rgba(26,44,91,0.3)',
                }}
              >
                {/* Outer ring */}
                <div
                  className="absolute inset-0 rounded-full border-4 animate-spin-slow"
                  style={{ borderColor: 'rgba(212,168,67,0.3)', borderTopColor: '#D4A843' }}
                />

                {/* Compass face */}
                <div className="relative z-10 text-center">
                  <div className="text-7xl mb-2">🧭</div>
                  <p
                    className="font-mono text-sm tracking-widest"
                    style={{ color: '#D4A843' }}
                  >
                    NAVIGATE
                  </p>
                  <p className="font-mono text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    THE FUTURE
                  </p>
                </div>

                {/* Cardinal points */}
                {['N', 'E', 'S', 'W'].map((dir, i) => (
                  <span
                    key={dir}
                    className="absolute font-mono font-bold text-sm"
                    style={{
                      color: dir === 'N' ? '#9B2335' : 'rgba(255,255,255,0.5)',
                      top: i === 0 ? '8px' : i === 2 ? 'auto' : '50%',
                      bottom: i === 2 ? '8px' : 'auto',
                      left: i === 3 ? '8px' : i === 1 ? 'auto' : '50%',
                      right: i === 1 ? '8px' : 'auto',
                      transform: i === 0 || i === 2 ? 'translateX(-50%)' : 'translateY(-50%)',
                    }}
                  >
                    {dir}
                  </span>
                ))}
              </div>

              {/* Decorative floating elements */}
              <div
                className="absolute -top-4 -right-4 w-16 h-16 rounded-full flex items-center justify-center text-2xl animate-float"
                style={{ background: '#9B2335', boxShadow: '0 8px 20px rgba(155,35,53,0.4)' }}
              >
                ⚓
              </div>
              <div
                className="absolute -bottom-2 -left-6 w-12 h-12 rounded-full flex items-center justify-center text-xl animate-float-slow"
                style={{ background: '#D4A843', boxShadow: '0 8px 20px rgba(212,168,67,0.4)' }}
              >
                🗺️
              </div>
            </motion.div>
          </div>

          {/* Highlight Cards */}
          <motion.div
            className="grid sm:grid-cols-3 gap-5 mt-16"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {HIGHLIGHTS.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="group flex flex-col gap-3 p-6 rounded-2xl bg-white border border-sand-dark shadow-sm hover:shadow-navy transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-3xl">{item.icon}</span>
                <h3
                  className="font-jakarta font-bold text-lg"
                  style={{ color: '#1A2C5B' }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-jakarta text-sm leading-relaxed"
                  style={{ color: '#6B7280' }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <WaveDivider fromColor="#F5EDD6" toColor="#1A2C5B" />
    </>
  )
}
