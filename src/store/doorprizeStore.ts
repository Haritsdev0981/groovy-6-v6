import { create } from 'zustand'
import type { DoorprizeParticipant, DoorprizeWinner, ChestData, ChestState } from '../types/doorprize'

const TOTAL_CHESTS = 3

function makeChests(): ChestData[] {
  return Array.from({ length: TOTAL_CHESTS }, (_, i) => ({
    id: i + 1, state: 'locked' as ChestState, winner: null,
  }))
}

interface DoorprizeStore {
  isAuthenticated  : boolean
  authenticate     : (password: string) => boolean
  participants     : DoorprizeParticipant[]
  remainingPool    : DoorprizeParticipant[]
  isLoading        : boolean
  loadError        : string | null
  setParticipants  : (data: DoorprizeParticipant[]) => void
  setLoading       : (v: boolean) => void
  setLoadError     : (e: string | null) => void
  // Spawn state
  spawned          : boolean
  setSpawned       : (v: boolean) => void
  // Chest state
  chests           : ChestData[]
  winners          : DoorprizeWinner[]
  openChest        : (chestId: number) => DoorprizeParticipant | null
  setChestState    : (chestId: number, state: ChestState) => void
  resetAll         : () => void
  // Winners panel
  winnersExpanded  : boolean
  toggleWinners    : () => void
  allRevealed      : () => boolean
}

const PAGE_PASSWORD = 'groovy2026'

export const useDoorprizeStore = create<DoorprizeStore>((set, get) => ({
  isAuthenticated : false,
  authenticate    : (pw) => { const ok = pw === PAGE_PASSWORD; if (ok) set({ isAuthenticated: true }); return ok },

  participants  : [],
  remainingPool : [],
  isLoading     : false,
  loadError     : null,
  setParticipants: (data) => set({ participants: data, remainingPool: [...data] }),
  setLoading    : (v) => set({ isLoading: v }),
  setLoadError  : (e) => set({ loadError: e }),

  spawned   : false,
  setSpawned: (v) => set({ spawned: v }),

  chests  : makeChests(),
  winners : [],

  openChest: (chestId) => {
    const { remainingPool, chests } = get()
    const chest = chests.find(c => c.id === chestId)
    if (!chest || chest.state !== 'locked') return null
    if (remainingPool.length === 0) return null

    const idx    = Math.floor(Math.random() * remainingPool.length)
    const winner = remainingPool[idx]
    const newPool = remainingPool.filter((_, i) => i !== idx)
    const newChests = chests.map(c =>
      c.id === chestId ? { ...c, winner, state: 'spinning' as ChestState } : c
    )
    set({
      remainingPool: newPool,
      chests: newChests,
      winners: [...get().winners, { chest: chestId, participant: winner, revealedAt: Date.now() }],
    })
    return winner
  },

  setChestState: (chestId, state) =>
    set({ chests: get().chests.map(c => c.id === chestId ? { ...c, state } : c) }),

  resetAll: () => set({
    chests: makeChests(), winners: [], spawned: false,
    remainingPool: [...get().participants], winnersExpanded: true,
  }),

  winnersExpanded: true,
  toggleWinners  : () => set({ winnersExpanded: !get().winnersExpanded }),
  allRevealed    : () => get().chests.every(c => c.state === 'revealed'),
}))
