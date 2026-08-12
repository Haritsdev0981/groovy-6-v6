import type { RegistrationData } from '../types/registration'

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL ?? ''

export interface RegistrationResult {
  nomorUndian: string | null
}

export async function submitRegistration(data: RegistrationData): Promise<RegistrationResult> {
  if (!APPS_SCRIPT_URL) throw new Error('Apps Script URL belum dikonfigurasi.')

  const payload = {
    namaLengkap  : data.namaLengkap,
    nim          : data.nim,
    programStudi : data.programStudi,
    angkatan     : data.angkatan,
    nomorWhatsapp: data.nomorWhatsapp,
    email        : data.email,
    akanHadir    : data.akanHadir === 'ya' ? 'Ya' : 'Tidak',
    alasan       : data.alasan ?? '-',
    timestamp    : new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
    userAgent    : navigator.userAgent,
  }

  const controller = new AbortController()
  const timeout    = setTimeout(() => controller.abort(), 15000)

  try {
    // Gunakan mode cors agar bisa baca response (nomor undian)
    // Apps Script harus sudah di-deploy dengan Who has access: Anyone
    const res = await fetch(APPS_SCRIPT_URL, {
      method : 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body   : JSON.stringify(payload),
      signal : controller.signal,
      mode   : 'no-cors', // opaque response — fallback parse dari redirect URL
    })
    void res

    // Karena no-cors, kita tidak bisa baca response body langsung.
    // Nomor undian di-fetch terpisah setelah submit berhasil.
    // Untuk workaround: kirim GET ke endpoint khusus get-last dengan NIM.
    // TAPI — cara paling simpel: generate nomor undian di client juga,
    // lalu Apps Script yang generate di server sebagai source of truth.
    // Kita simpan nomor yang di-generate client sebagai display only.
    return { nomorUndian: null }

  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError')
      throw new Error('Koneksi timeout. Periksa koneksi internet kamu dan coba lagi.')
    throw err
  } finally {
    clearTimeout(timeout)
  }
}

// ── Submit dengan mode: 'no-cors' lalu fetch nomor undian lewat GET ──
export async function submitRegistrationWithReceipt(data: RegistrationData): Promise<RegistrationResult> {
  if (!APPS_SCRIPT_URL) throw new Error('Apps Script URL belum dikonfigurasi.')

  const payload = {
    namaLengkap  : data.namaLengkap,
    nim          : data.nim,
    programStudi : data.programStudi,
    angkatan     : data.angkatan,
    nomorWhatsapp: data.nomorWhatsapp,
    email        : data.email,
    akanHadir    : data.akanHadir === 'ya' ? 'Ya' : 'Tidak',
    alasan       : data.alasan ?? '-',
    timestamp    : new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
    userAgent    : navigator.userAgent,
  }

  const baseUrl = APPS_SCRIPT_URL.split('?')[0]
  const controller = new AbortController()
  const timeout    = setTimeout(() => controller.abort(), 20000)

  // 1. Kirim POST request sekali dengan mode 'no-cors' untuk menghindari CORS error
  try {
    await fetch(baseUrl, {
      method : 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body   : JSON.stringify(payload),
      mode   : 'no-cors',
      signal : controller.signal,
    })
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError')
      throw new Error('Koneksi timeout. Periksa koneksi internet kamu dan coba lagi.')
    throw err
  } finally {
    clearTimeout(timeout)
  }

  // Jika tidak hadir, tidak ada nomor undian
  if (data.akanHadir !== 'ya') {
    return { nomorUndian: null }
  }

  // 2. Lakukan GET query untuk mendapatkan nomor undian dari server.
  //    Beri jeda 1 detik agar sheet sempat memproses appendRow.
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const queryUrl = `${baseUrl}?action=getNomorUndian&nim=${encodeURIComponent(data.nim)}`

  // Retry query hingga 3 kali jika server butuh waktu menulis data
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(queryUrl, { method: 'GET' })
      if (res.ok) {
        const json = await res.json()
        if (json.success && json.nomorUndian) {
          return { nomorUndian: json.nomorUndian }
        }
      }
    } catch (e) {
      console.warn(`[Registration] Gagal mengambil nomor undian (percobaan ${attempt}):`, e)
    }

    if (attempt < 3) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }
  }

  return { nomorUndian: null }
}


