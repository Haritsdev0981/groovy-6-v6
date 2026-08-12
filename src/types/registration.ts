export interface RegistrationData {
  namaLengkap: string
  nim: string
  programStudi: string
  angkatan: string
  nomorWhatsapp: string
  email: string
  akanHadir: 'ya' | 'tidak'
  alasan?: string
}

export type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'
