import type { DoorprizeParticipant } from '../types/doorprize'

const APPS_SCRIPT_URL    = import.meta.env.VITE_APPS_SCRIPT_URL ?? ''
const DOORPRIZE_SECRET   = import.meta.env.VITE_DOORPRIZE_SECRET ?? 'groovy6-doorprize-2026'

interface DoorprizeResponse {
  success: boolean
  data?: DoorprizeParticipant[]
  total?: number
  error?: string
}

/**
 * Ambil daftar peserta yang hadir di tempat dari Google Spreadsheet.
 * Hanya NIM dan Nama yang dikembalikan — tidak ada data sensitif lain.
 */
export async function fetchHadirParticipants(): Promise<DoorprizeParticipant[]> {
  if (!APPS_SCRIPT_URL) {
    throw new Error('VITE_APPS_SCRIPT_URL belum dikonfigurasi di .env')
  }

  const baseUrl = APPS_SCRIPT_URL.split('?')[0]
  const url = `${baseUrl}?action=doorprize&key=${encodeURIComponent(DOORPRIZE_SECRET)}`

  const controller = new AbortController()
  const timeout    = setTimeout(() => controller.abort(), 15000)

  try {
    const res = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
    })

    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`)
    }

    const json: DoorprizeResponse = await res.json()

    if (!json.success) {
      throw new Error(json.error ?? 'Gagal mengambil data peserta')
    }

    return json.data ?? []

  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Koneksi timeout. Periksa koneksi internet dan coba lagi.')
    }
    throw err
  } finally {
    clearTimeout(timeout)
  }
}
