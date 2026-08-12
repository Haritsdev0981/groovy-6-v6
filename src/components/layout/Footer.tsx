import { Anchor, Globe, AtSign, Link as LinkIcon } from 'lucide-react'
import { EVENT_INFO } from '../../constants/event'

export function Footer() {
  return (
    <footer
      className="relative py-10 px-5 border-t"
      style={{
        background: '#070f24',
        borderColor: 'rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center sm:items-start gap-1.5">
          <div className="flex items-center gap-2">
            <Anchor size={16} style={{ color: '#D4A843' }} />
            <span className="font-pirata text-xl text-white">GROOVY 6.0</span>
          </div>
          <p className="text-xs font-jakarta text-center sm:text-left" style={{ color: 'rgba(255,255,255,0.35)' }}>
            {EVENT_INFO.prodi} · {EVENT_INFO.fakultas}
            <br />
            {EVENT_INFO.universitas}
          </p>
        </div>

        {/* Center */}
        <p className="text-xs font-jakarta text-center" style={{ color: 'rgba(255,255,255,0.25)' }}>
          © 2026 The Groovy 6.0. All rights reserved.
        </p>

        {/* Social */}
        <div className="flex items-center gap-3">
          <a
            href={EVENT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}
            aria-label="Instagram"
          >
            <AtSign size={16} />
          </a>
          <a
            href={EVENT_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}
            aria-label="YouTube"
          >
            <Globe size={16} />
          </a>
          <a
            href={EVENT_INFO.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}
            aria-label="Twitter / X"
          >
            <LinkIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
