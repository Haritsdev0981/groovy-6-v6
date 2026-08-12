import { create } from 'zustand'

interface AudioState {
  isMuted: boolean
  hasInteracted: boolean
  setMuted: (muted: boolean) => void
  setHasInteracted: (interacted: boolean) => void
}

export const useAudioStore = create<AudioState>((set) => ({
  isMuted: false, // Default to not muted
  hasInteracted: false,
  setMuted: (muted) => set({ isMuted: muted }),
  setHasInteracted: (interacted) => set({ hasInteracted: interacted }),
}))
