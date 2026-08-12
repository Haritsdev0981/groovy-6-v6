import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import type { ContactPerson } from '../types/event'
import { cardHover } from '../animations/variants'

interface ContactCardProps {
  contact: ContactPerson
}

export function ContactCard({ contact }: ContactCardProps) {
  const waUrl = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp.replace(/^0/, '62').replace(/\D/g, '')}`
    : undefined

  return (
    <motion.div
      className="relative flex flex-col items-center gap-4 p-6 rounded-2xl border text-center"
      style={{
        background: 'rgba(255,255,255,0.04)',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
      variants={cardHover}
      initial="rest"
      whileHover="hover"
    >
      {/* Avatar */}
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-pirata font-bold border-2"
        style={{
          background: 'linear-gradient(135deg, #1F3470, #2E6EA6)',
          borderColor: 'rgba(212,168,67,0.4)',
          color: '#D4A843',
        }}
      >
        {contact.avatar ? (
          <img
            src={contact.avatar}
            alt={contact.name}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          contact.name.charAt(0)
        )}
      </div>

      {/* Info */}
      <div>
        <p className="font-jakarta font-bold text-white text-lg leading-tight">
          {contact.name}
        </p>
        <p
          className="font-jakarta text-sm mt-0.5"
          style={{ color: '#D4A843' }}
        >
          {contact.role}
        </p>
      </div>

      {/* WhatsApp button */}
      {waUrl ? (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-jakarta font-semibold transition-all duration-200 hover:scale-105"
          style={{
            background: 'rgba(37,211,102,0.15)',
            border: '1px solid rgba(37,211,102,0.4)',
            color: '#25D366',
          }}
        >
          <MessageCircle size={15} />
          WhatsApp
        </a>
      ) : (
        <span
          className="text-xs font-mono"
          style={{ color: 'rgba(255,255,255,0.3)' }}
        >
          Nomor coming soon
        </span>
      )}
    </motion.div>
  )
}
