import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Anchor } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useNavbar } from '../../hooks/useNavbar'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

const NAV_LINKS = [
  { label: 'Tentang', id: 'about' },
  { label: 'Timeline', id: 'timeline' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Kontak', id: 'contact' },
]

export function Navbar() {
  const { scrolled, menuOpen, toggleMenu, closeMenu, scrollToSection } = useNavbar()
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const handleNavClick = (id: string) => {
    if (!isHome) {
      navigate('/')
      // slight delay to let page mount before scroll
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      scrollToSection(id)
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'py-3 backdrop-blur-xl border-b'
            : 'py-5',
        )}
        style={{
          background: scrolled ? 'rgba(13,27,62,0.92)' : 'transparent',
          borderColor: scrolled ? 'rgba(255,255,255,0.06)' : 'transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={closeMenu}
          >
            <Anchor
              size={20}
              className="transition-transform duration-300 group-hover:rotate-12"
              style={{ color: '#D4A843' }}
            />
            <span
              className="font-pirata text-2xl tracking-wide text-white group-hover:text-gold-300 transition-colors duration-200"
            >
              GROOVY 6.0
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="relative px-4 py-2 text-sm font-jakarta font-medium group transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.65)' }}
              >
                <span className="group-hover:text-white transition-colors duration-200">
                  {link.label}
                </span>
                <span
                  className="absolute bottom-0 left-4 right-4 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ background: '#D4A843' }}
                />
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/register">
              <Button size="sm">Join the Crew ⚓</Button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-white/70 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
            style={{ background: 'rgba(13,27,62,0.97)' }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
                className="font-jakarta font-semibold text-2xl text-white/80 hover:text-white transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.07, duration: 0.3 }}
            >
              <Link to="/register" onClick={closeMenu}>
                <Button size="lg">Join the Crew ⚓</Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
