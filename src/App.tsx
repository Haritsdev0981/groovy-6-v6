import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PageWrapper } from './components/layout/PageWrapper'
import { LandingPage } from './pages/LandingPage'
import { AudioToggle } from './components/ui/AudioToggle'
import { useAudioStore } from './store/audioStore'
import { audioGenerator } from './services/audioService'
import { useEffect } from 'react'

// Lazy-load non-critical pages (code splitting)
const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage }))
)
const SuccessPage = lazy(() =>
  import('./pages/SuccessPage').then((m) => ({ default: m.SuccessPage }))
)
const DoorprizePage = lazy(() =>
  import('./pages/DoorprizePage').then((m) => ({ default: m.DoorprizePage }))
)

// Minimal fallback spinner
function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: '#0D1B3E' }}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: '#D4A843', borderTopColor: 'transparent' }}
        />
        <p className="font-mono text-xs tracking-widest" style={{ color: 'rgba(255,255,255,0.3)' }}>
          LOADING...
        </p>
      </div>
    </div>
  )
}

function AudioInitializer() {
  const setHasInteracted = useAudioStore((s) => s.setHasInteracted)
  const hasInteracted = useAudioStore((s) => s.hasInteracted)

  useEffect(() => {
    if (hasInteracted) return

    const handleInteraction = () => {
      audioGenerator.init()
      setHasInteracted(true)
      
      // Only play ambient if we are on landing page
      if (window.location.pathname === '/') {
        audioGenerator.playAmbientOcean()
      }
      
      // Cleanup listeners
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('scroll', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
    }

    window.addEventListener('click', handleInteraction, { once: true })
    window.addEventListener('scroll', handleInteraction, { once: true })
    window.addEventListener('keydown', handleInteraction, { once: true })

    return () => {
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('scroll', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
    }
  }, [hasInteracted, setHasInteracted])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <AudioInitializer />
      <AudioToggle />
      <Routes>
        {/* Landing: wrapped in PageWrapper (Navbar + Footer + Lenis) */}
        <Route
          path="/"
          element={
            <PageWrapper>
              <LandingPage />
            </PageWrapper>
          }
        />

        {/* Register: no footer, still has Navbar */}
        <Route
          path="/register"
          element={
            <Suspense fallback={<PageLoader />}>
              <PageWrapper showFooter={false}>
                <RegisterPage />
              </PageWrapper>
            </Suspense>
          }
        />

        {/* Success: no Navbar/Footer — clean focused experience */}
        <Route
          path="/success"
          element={
            <Suspense fallback={<PageLoader />}>
              <SuccessPage />
            </Suspense>
          }
        />

        {/* Doorprize: password-protected, no Navbar/Footer — hari-H only */}
        <Route
          path="/doorprize"
          element={
            <Suspense fallback={<PageLoader />}>
              <DoorprizePage />
            </Suspense>
          }
        />

        {/* 404 fallback */}
        <Route
          path="*"
          element={
            <div
              className="min-h-screen flex flex-col items-center justify-center gap-6"
              style={{ background: '#0D1B3E' }}
            >
              <span className="text-6xl">🗺️</span>
              <h1 className="font-pirata text-4xl text-white">Halaman Tidak Ditemukan</h1>
              <p className="font-jakarta text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Sepertinya kamu tersesat di lautan...
              </p>
              <a
                href="/"
                className="font-jakarta text-sm underline"
                style={{ color: '#D4A843' }}
              >
                Kembali ke beranda
              </a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
