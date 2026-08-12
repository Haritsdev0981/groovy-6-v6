/**
 * ================================================================
 * Google Apps Script — Groovy 6.0 Registration + Doorprize Handler
 * ================================================================
 * KOLOM SPREADSHEET (sheet "Pendaftar"):
 *   A: Timestamp          B: Nama Lengkap       C: NIM
 *   D: Program Studi      E: Angkatan           F: No. WhatsApp
 *   G: Email              H: Akan Hadir         I: Alasan/Pesan
 *   J: User Agent         K: Hadir di Tempat    L: Nomor Undian
 * ================================================================
 */

const SHEET_NAME = 'Pendaftar'

const COL = {
  TIMESTAMP    : 1,
  NAMA         : 2,
  NIM          : 3,
  PRODI        : 4,
  ANGKATAN     : 5,
  WA           : 6,
  EMAIL        : 7,
  AKAN_HADIR   : 8,
  ALASAN       : 9,
  USER_AGENT   : 10,
  HADIR_TEMPAT : 11,
  NOMOR_UNDIAN : 12,
}

// ── Generate nomor undian 4 karakter acak (huruf kapital + angka) ──
function generateNomorUndian(sheet) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // hapus karakter ambigu (0,O,1,I)
  const existing = new Set()

  // Kumpulkan nomor yang sudah ada agar tidak duplikat
  const lastRow = sheet.getLastRow()
  if (lastRow >= 2) {
    const col = sheet.getRange(2, COL.NOMOR_UNDIAN, lastRow - 1, 1).getValues()
    col.forEach(r => { if (r[0]) existing.add(String(r[0]).trim()) })
  }

  let code, attempts = 0
  do {
    code = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    attempts++
  } while (existing.has(code) && attempts < 1000)

  return code
}

// ── Handle GET ─────────────────────────────────────────────────────
function doGet(e) {
  const action = e.parameter ? e.parameter.action : null
  const key    = e.parameter ? e.parameter.key    : null

  if (action === 'doorprize') return handleDoorprize(key)

  if (action === 'getNomorUndian') {
    const nim = e.parameter ? e.parameter.nim : null
    if (!nim) return errResponse('NIM required')
    return handleGetNomorUndian(nim)
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Groovy 6.0 API running' }))
    .setMimeType(ContentService.MimeType.JSON)
}

// ── Get Nomor Undian by NIM ─────────────────────────────────────────
function handleGetNomorUndian(nim) {
  try {
    const ss    = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = ss.getSheetByName(SHEET_NAME)
    if (!sheet) return errResponse('Sheet tidak ditemukan')

    const lastRow = sheet.getLastRow()
    if (lastRow < 2) return errResponse('Data tidak ditemukan')

    const range = sheet.getRange(2, 1, lastRow - 1, COL.NOMOR_UNDIAN)
    const rows  = range.getValues()

    const normalizedNim = String(nim).trim().toLowerCase()

    // Cari dari baris terakhir (paling baru)
    for (let i = rows.length - 1; i >= 0; i--) {
      const rowNim = String(rows[i][COL.NIM - 1] || '').trim().toLowerCase()
      if (rowNim === normalizedNim) {
        return ContentService
          .createTextOutput(JSON.stringify({
            success: true,
            nomorUndian: String(rows[i][COL.NOMOR_UNDIAN - 1] || '').trim()
          }))
          .setMimeType(ContentService.MimeType.JSON)
      }
    }

    return errResponse('NIM tidak terdaftar')
  } catch (err) {
    return errResponse(err.message)
  }
}

// ── Doorprize endpoint ─────────────────────────────────────────────
function handleDoorprize(key) {
  const DOORPRIZE_SECRET = 'groovy6-doorprize-2026'
  if (key !== DOORPRIZE_SECRET) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: 'Unauthorized' }))
      .setMimeType(ContentService.MimeType.JSON)
  }

  try {
    const ss    = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = ss.getSheetByName(SHEET_NAME)
    if (!sheet) return errResponse('Sheet tidak ditemukan')

    const lastRow = sheet.getLastRow()
    if (lastRow < 2) return ContentService
      .createTextOutput(JSON.stringify({ success: true, data: [], total: 0 }))
      .setMimeType(ContentService.MimeType.JSON)

    const range = sheet.getRange(2, 1, lastRow - 1, COL.NOMOR_UNDIAN)
    const rows  = range.getValues()

    // Filter: Hadir di Tempat = "Hadir" AND punya nomor undian
    const hadir = rows
      .filter(r => String(r[COL.HADIR_TEMPAT - 1] || '').trim().toLowerCase() === 'hadir')
      .map(r => ({
        nama        : String(r[COL.NAMA - 1] || '').trim(),
        nim         : String(r[COL.NIM  - 1] || '').trim(),
        nomorUndian : String(r[COL.NOMOR_UNDIAN - 1] || '').trim(),
      }))
      .filter(p => p.nim !== '' && p.nomorUndian !== '')

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, data: hadir, total: hadir.length }))
      .setMimeType(ContentService.MimeType.JSON)

  } catch (err) {
    return errResponse(err.message)
  }
}

// ── Handle POST (form submission) ──────────────────────────────────
function doPost(e) {
  try {
    const raw  = e.postData ? e.postData.contents : '{}'
    const data = JSON.parse(raw)

    const required = ['namaLengkap', 'nim', 'programStudi', 'angkatan', 'nomorWhatsapp', 'email', 'akanHadir']
    for (const field of required) {
      if (!data[field] || String(data[field]).trim() === '') {
        return errResponse('Field wajib kosong: ' + field)
      }
    }

    const sanitize = (val) => String(val || '').trim().replace(/[<>]/g, '')
    const akanHadir = sanitize(data.akanHadir)

    const ss    = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = ss.getSheetByName(SHEET_NAME)
    if (!sheet) return errResponse('Sheet tidak ditemukan')

    // Generate nomor undian hanya untuk yang hadir
    const nomorUndian = (akanHadir === 'Ya') ? generateNomorUndian(sheet) : ''

    const row = [
      data.timestamp || new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
      sanitize(data.namaLengkap),
      sanitize(data.nim),
      sanitize(data.programStudi),
      sanitize(data.angkatan),
      sanitize(data.nomorWhatsapp),
      sanitize(data.email).toLowerCase(),
      akanHadir,
      sanitize(data.alasan) || '-',
      data.userAgent || '-',
      '',           // K: Hadir di Tempat — diisi panitia hari-H
      nomorUndian,  // L: Nomor Undian
    ]

    sheet.appendRow(row)

    return ContentService
      .createTextOutput(JSON.stringify({
        success     : true,
        message     : 'Pendaftaran berhasil',
        name        : sanitize(data.namaLengkap),
        nomorUndian : nomorUndian, // dikirim ke client untuk ditampilkan di /success
      }))
      .setMimeType(ContentService.MimeType.JSON)

  } catch (err) {
    return errResponse(err.message)
  }
}

function errResponse(msg) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: false, error: msg }))
    .setMimeType(ContentService.MimeType.JSON)
}

// ── Test functions ──────────────────────────────────────────────────
function testDoorprize() {
  const result = doGet({ parameter: { action: 'doorprize', key: 'groovy6-doorprize-2026' } })
  Logger.log('Doorprize: ' + result.getContent())
}

function testDoPost() {
  const result = doPost({
    postData: {
      contents: JSON.stringify({
        namaLengkap: 'Test Hadir', nim: '1234567890',
        programStudi: 'D3 Sistem Informasi', angkatan: '2024',
        nomorWhatsapp: '081234567890', email: 'test@test.com',
        akanHadir: 'Ya', alasan: 'test',
        timestamp: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
      })
    }
  })
  Logger.log('Post result: ' + result.getContent())
}
