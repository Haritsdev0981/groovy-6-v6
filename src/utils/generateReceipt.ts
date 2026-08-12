/**
 * generateReceipt — render kartu undian ke Canvas, download sebagai PNG
 * Tidak butuh library eksternal — murni Canvas API browser.
 */
export function downloadReceipt(params: {
  nama        : string
  nim         : string
  programStudi: string
  angkatan    : string
  nomorUndian : string
  eventDate   : string
  venue       : string
}) {
  const { nama, nim, programStudi, angkatan, nomorUndian, eventDate, venue } = params

  const W = 800
  const H = 480
  const canvas  = document.createElement('canvas')
  canvas.width  = W * 2  // retina
  canvas.height = H * 2
  canvas.style.width  = `${W}px`
  canvas.style.height = `${H}px`

  const ctx = canvas.getContext('2d')!
  ctx.scale(2, 2) // retina scale

  // ── Background ─────────────────────────────────────────────
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0D1B3E')
  bg.addColorStop(0.5, '#1A2C5B')
  bg.addColorStop(1, '#0D1B3E')
  ctx.fillStyle = bg
  ctx.roundRect(0, 0, W, H, 20)
  ctx.fill()

  // ── Border gold ────────────────────────────────────────────
  ctx.strokeStyle = 'rgba(212,168,67,0.6)'
  ctx.lineWidth   = 2
  ctx.roundRect(8, 8, W - 16, H - 16, 16)
  ctx.stroke()

  // ── Decorative corner stars ────────────────────────────────
  ctx.fillStyle = 'rgba(212,168,67,0.25)'
  ;[[20, 20], [W - 20, 20], [20, H - 20], [W - 20, H - 20]].forEach(([x, y]) => {
    ctx.beginPath()
    ctx.arc(x, y, 3, 0, Math.PI * 2)
    ctx.fill()
  })

  // ── Anchor icon (text) ─────────────────────────────────────
  ctx.font      = '32px serif'
  ctx.fillStyle = 'rgba(212,168,67,0.5)'
  ctx.textAlign = 'center'
  ctx.fillText('⚓', W / 2, 52)

  // ── Title ──────────────────────────────────────────────────
  ctx.font      = 'bold 13px "Space Mono", monospace'
  ctx.fillStyle = 'rgba(212,168,67,0.7)'
  ctx.textAlign = 'center'
  ctx.letterSpacing = '3px'
  ctx.fillText('THE GROOVY 6.0 · DIGITAL TREASURE 2026', W / 2, 78)
  ctx.letterSpacing = '0px'

  // ── Divider ────────────────────────────────────────────────
  ctx.strokeStyle = 'rgba(212,168,67,0.25)'
  ctx.lineWidth   = 1
  ctx.beginPath(); ctx.moveTo(60, 90); ctx.lineTo(W - 60, 90); ctx.stroke()

  // ── Welcome text ───────────────────────────────────────────
  ctx.font      = 'bold 26px Georgia, serif'
  ctx.fillStyle = '#F0D080'
  ctx.textAlign = 'center'
  ctx.fillText(`Welcome Aboard, ${nama}!`, W / 2, 120)

  // ── Sub message ────────────────────────────────────────────
  ctx.font      = '13px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.fillText('Your spot has been secured! 🏴‍☠️', W / 2, 142)

  // ── Participant Info Box ────────────────────────────────────
  const boxX = 120
  const boxY = 158
  const boxW = 560
  const boxH = 72
  const boxRadius = 10

  // Draw background box
  ctx.fillStyle = 'rgba(255,255,255,0.02)'
  ctx.roundRect(boxX, boxY, boxW, boxH, boxRadius)
  ctx.fill()
  
  // Draw box border
  ctx.strokeStyle = 'rgba(212,168,67,0.15)'
  ctx.lineWidth   = 1
  ctx.roundRect(boxX, boxY, boxW, boxH, boxRadius)
  ctx.stroke()

  // Draw grid labels and values inside box
  ctx.font      = '10px "Space Mono", monospace'
  ctx.fillStyle = 'rgba(255,255,255,0.45)'
  ctx.textAlign = 'left'

  // Labels
  ctx.fillText('NIM', boxX + 24, boxY + 24)
  ctx.fillText('PROGRAM STUDI', boxX + 24, boxY + 48)
  ctx.fillText('ANGKATAN', boxX + 300, boxY + 24)
  ctx.fillText('STATUS', boxX + 300, boxY + 48)

  // Values
  ctx.font      = 'bold 11px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(nim || '-', boxX + 130, boxY + 24)
  
  const displayProdi = programStudi && programStudi.length > 25 
    ? programStudi.substring(0, 24) + '...'
    : programStudi || '-'
  ctx.fillText(displayProdi, boxX + 130, boxY + 48)
  ctx.fillText(angkatan || '-', boxX + 390, boxY + 24)

  ctx.fillStyle = '#D4A843' // Gold accent for registered
  ctx.fillText('Treasure Crew (Hadir)', boxX + 390, boxY + 48)

  // ── Divider ────────────────────────────────────────────────
  ctx.strokeStyle = 'rgba(212,168,67,0.2)'
  ctx.lineWidth   = 1
  ctx.beginPath(); ctx.moveTo(80, 248); ctx.lineTo(W - 80, 248); ctx.stroke()

  // ── Nomor Undian label ─────────────────────────────────────
  ctx.font      = '11px "Space Mono", monospace'
  ctx.fillStyle = 'rgba(255,255,255,0.4)'
  ctx.textAlign = 'center'
  ctx.letterSpacing = '4px'
  ctx.fillText('NOMOR UNDIAN', W / 2, 275)
  ctx.letterSpacing = '0px'

  // ── Nomor Undian value — big ───────────────────────────────
  ctx.font      = 'bold 64px "Space Mono", monospace'
  const numGrad = ctx.createLinearGradient(W / 2 - 80, 285, W / 2 + 80, 345)
  numGrad.addColorStop(0, '#F0D080')
  numGrad.addColorStop(0.5, '#D4A843')
  numGrad.addColorStop(1, '#B8902E')
  ctx.fillStyle = numGrad
  ctx.fillText(nomorUndian, W / 2, 342)

  // ── Glow behind number ─────────────────────────────────────
  ctx.shadowColor = 'rgba(212,168,67,0.4)'
  ctx.shadowBlur  = 20
  ctx.fillText(nomorUndian, W / 2, 342)
  ctx.shadowBlur  = 0

  // ── Divider ────────────────────────────────────────────────
  ctx.strokeStyle = 'rgba(212,168,67,0.2)'
  ctx.beginPath(); ctx.moveTo(80, 360); ctx.lineTo(W - 80, 360); ctx.stroke()

  // ── Lucky message ──────────────────────────────────────────
  ctx.font      = 'italic 12px Georgia, serif'
  ctx.fillStyle = 'rgba(212,168,67,0.75)'
  ctx.fillText('"Simpan nomor ini — siapa tahu kamu yang paling beruntung! 🍀"', W / 2, 385)

  // ── Event info ─────────────────────────────────────────────
  ctx.font      = '11px "Space Mono", monospace'
  ctx.fillStyle = 'rgba(255,255,255,0.3)'
  ctx.fillText(`📅 ${eventDate}  ·  📍 ${venue}`, W / 2, 410)

  // ── Footer ─────────────────────────────────────────────────
  ctx.strokeStyle = 'rgba(212,168,67,0.15)'
  ctx.beginPath(); ctx.moveTo(60, 430); ctx.lineTo(W - 60, 430); ctx.stroke()
  ctx.font      = '10px "Space Mono", monospace'
  ctx.fillStyle = 'rgba(255,255,255,0.2)'
  ctx.letterSpacing = '2px'
  ctx.fillText('D3 SISTEM INFORMASI · FAKULTAS ILMU TERAPAN · UNIVERSITAS TELKOM', W / 2, 450)
  ctx.letterSpacing = '0px'

  // ── Download ───────────────────────────────────────────────
  const link    = document.createElement('a')
  link.download = `receipt-groovy-${nomorUndian}.png`
  link.href     = canvas.toDataURL('image/png', 1.0)
  link.click()
}
