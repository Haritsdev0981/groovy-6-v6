export interface DoorprizeParticipant {
  nama        : string
  nim         : string
  nomorUndian : string
}

export interface DoorprizeWinner {
  chest       : number
  participant : DoorprizeParticipant
  revealedAt  : number
}

export type ChestState = 'locked' | 'spinning' | 'revealed'

export interface ChestData {
  id     : number
  state  : ChestState
  winner : DoorprizeParticipant | null
}
