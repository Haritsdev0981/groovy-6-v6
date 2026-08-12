import { motion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import type { GalleryItem } from '../types/event'
import { scaleIn, staggerContainer, viewportOnce } from '../animations/variants'

const PLACEHOLDER_GRADIENTS = [
  'from-navy-800 to-wave',
  'from-navy-900 to-navy-800',
  'from-wave to-navy-800',
  'from-navy-800 to-navy-900',
  'from-navy-900 to-wave',
  'from-wave to-navy-900',
  'from-navy-800 to-wave',
  'from-navy-900 to-navy-800',
]

// Bento grid: spans mapped by size
const spanMap = {
  sm: 'col-span-1 row-span-1',
  md: 'col-span-1 row-span-2',
  lg: 'col-span-2 row-span-1',
  xl: 'col-span-2 row-span-2',
}

interface GalleryGridProps {
  items: GalleryItem[]
}

export function GalleryGrid({ items }: GalleryGridProps) {
  return (
    <motion.div
      className="grid grid-cols-3 md:grid-cols-4 auto-rows-[160px] gap-3"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          className={`${spanMap[item.size]} group relative rounded-2xl overflow-hidden cursor-pointer`}
          variants={scaleIn}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {/* Placeholder or real image */}
          {item.src ? (
            <img
              src={item.src}
              alt={item.alt}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          ) : (
            <div
              className={`absolute inset-0 bg-gradient-to-br ${PLACEHOLDER_GRADIENTS[i % PLACEHOLDER_GRADIENTS.length]}`}
            >
              {/* Noise texture overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/20 text-4xl select-none">📸</span>
              </div>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-navy-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <ZoomIn className="text-white" size={28} />
          </div>

          {/* Alt text label */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-navy-950/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-white text-xs font-jakarta font-medium truncate">{item.alt}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
