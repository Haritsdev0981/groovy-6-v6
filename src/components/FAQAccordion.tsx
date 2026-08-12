import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import type { FAQItem } from '../types/event'
import { cn } from '../utils/cn'

interface FAQAccordionProps {
  items: FAQItem[]
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggle = (id: number) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div
            key={item.id}
            className={cn(
              'rounded-2xl overflow-hidden transition-all duration-300',
              'border',
            )}
            style={{
              background: 'rgba(255,255,255,0.03)',
              borderColor: isOpen
                ? 'rgba(212,168,67,0.4)'
                : 'rgba(255,255,255,0.08)',
            }}
          >
            <button
              onClick={() => toggle(item.id)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span
                className="font-jakarta font-semibold text-base leading-snug"
                style={{ color: isOpen ? '#D4A843' : 'rgba(255,255,255,0.9)' }}
              >
                {item.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex-shrink-0"
                style={{ color: isOpen ? '#D4A843' : 'rgba(255,255,255,0.4)' }}
              >
                <Plus size={20} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className="px-6 pb-5 font-jakarta text-sm leading-relaxed"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
