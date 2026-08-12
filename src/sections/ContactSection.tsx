import { motion } from 'framer-motion'
import { Globe, AtSign, Link as LinkIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Button } from '../components/ui/Button'
import { ContactCard } from '../components/ContactCard'
import { CountdownTimer } from '../components/CountdownTimer'
import { CONTACT_DATA } from '../constants/contacts'
import { EVENT_INFO } from '../constants/event'
import { fadeInUp, staggerContainer, staggerFast, viewportOnce } from '../animations/variants'

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 px-5"
      style={{ background: '#0D1B3E' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-20">

        {/* Countdown Block */}
        <motion.div
          className="flex flex-col items-center text-center gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel>⏳ Hari-H Mendekat</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-pirata text-4xl sm:text-5xl text-white"
          >
            Groovy Dimulai Dalam
          </motion.h2>
          <motion.div variants={fadeInUp}>
            <CountdownTimer size="lg" />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Link to="/register">
              <Button size="lg">
                Claim Your Ticket 🏴‍☠️
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div
          className="h-px w-full"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        />

        {/* Contact Persons */}
        <div>
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Hubungi Kami</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-pirata text-4xl sm:text-5xl text-white"
            >
              Contact Person
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-jakarta text-sm"
              style={{ color: 'rgba(255,255,255,0.45)' }}
            >
              Ada pertanyaan atau butuh info lebih? Langsung chat kru kami!
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {CONTACT_DATA.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </motion.div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        />

        {/* Brand footer block */}
        <motion.div
          className="flex flex-col items-center gap-6 text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeInUp}>
            <h3
              className="font-pirata text-4xl"
              style={{
                background: 'linear-gradient(135deg, #F0D080, #D4A843)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              THE GROOVY 6.0
            </h3>
            <p className="font-jakarta text-sm mt-2" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {EVENT_INFO.prodi} · {EVENT_INFO.fakultas} · {EVENT_INFO.universitas}
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-3"
          >
            {[
              { icon: <AtSign size={18} />, href: EVENT_INFO.instagramUrl, label: 'Instagram' },
              { icon: <Globe size={18} />, href: EVENT_INFO.youtubeUrl, label: 'YouTube' },
              { icon: <LinkIcon size={18} />, href: EVENT_INFO.twitterUrl, label: 'Twitter' },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-full transition-all duration-200 hover:scale-110 hover:bg-white/10"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                {icon}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
