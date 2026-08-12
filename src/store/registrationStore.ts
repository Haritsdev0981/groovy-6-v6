import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface RegistrationStore {
  submittedName   : string | null
  nim             : string | null
  programStudi    : string | null
  angkatan        : string | null
  nomorWhatsapp   : string | null
  email           : string | null
  akanHadir       : 'ya' | 'tidak' | null
  nomorUndian     : string | null   // hanya ada jika akanHadir === 'ya'
  setSubmission   : (
    data: {
      namaLengkap  : string
      nim          : string
      programStudi : string
      angkatan     : string
      nomorWhatsapp: string
      email        : string
      akanHadir    : 'ya' | 'tidak'
    },
    nomorUndian?: string
  ) => void
  setSubmittedName: (name: string) => void
  clearSubmittedName: () => void
}

export const useRegistrationStore = create<RegistrationStore>()(
  persist(
    (set) => ({
      submittedName   : null,
      nim             : null,
      programStudi    : null,
      angkatan        : null,
      nomorWhatsapp   : null,
      email           : null,
      akanHadir       : null,
      nomorUndian     : null,
      setSubmission   : (data, nomorUndian) =>
        set({
          submittedName: data.namaLengkap,
          nim          : data.nim,
          programStudi : data.programStudi,
          angkatan     : data.angkatan,
          nomorWhatsapp: data.nomorWhatsapp,
          email        : data.email,
          akanHadir    : data.akanHadir,
          nomorUndian  : nomorUndian ?? null,
        }),
      setSubmittedName: (name) => set({ submittedName: name }),
      clearSubmittedName: () =>
        set({
          submittedName: null,
          nim          : null,
          programStudi : null,
          angkatan     : null,
          nomorWhatsapp: null,
          email        : null,
          akanHadir    : null,
          nomorUndian  : null,
        }),
    }),
    {
      name: 'registration-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
)
