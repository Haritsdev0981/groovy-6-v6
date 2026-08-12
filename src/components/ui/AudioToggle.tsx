import { Volume2, VolumeX } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAudioStore } from '../../store/audioStore'
import { audioGenerator } from '../../services/audioService'

export function AudioToggle() {
  const { isMuted, setMuted, hasInteracted } = useAudioStore()

  if (!hasInteracted) return null

  const toggleMute = () => {
    const newMutedState = !isMuted
    setMuted(newMutedState)
    audioGenerator.setMute(newMutedState)
  }

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg backdrop-blur-md transition-colors"
      style={{
        background: 'rgba(13,27,62,0.6)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.7)',
      }}
      onClick={toggleMute}
      whileHover={{ scale: 1.1, color: '#fff' }}
      whileTap={{ scale: 0.9 }}
      aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
    >
      {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
    </motion.button>
  )
}
