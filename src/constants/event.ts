// Tanggal acara: Sabtu, 7 November 2026, jam 08.00 WIB (UTC+7)
export const EVENT_DATE = new Date('2026-11-07T08:00:00+07:00')

export const EVENT_INFO = {
  name: 'The Groovy 6.0',
  tagline: 'Digital Treasure: Navigating the Future of Information Systems',
  shortTagline: 'Digital Treasure',
  date: 'Sabtu, 7 November 2026',
  time: '08.00 WIB',
  venue: 'Gedung Manterawu',
  venueDetail: 'Universitas Telkom, Bandung',
  prodi: 'D3 Sistem Informasi',
  fakultas: 'Fakultas Ilmu Terapan',
  universitas: 'Universitas Telkom',
  instagramUrl: 'https://instagram.com/groovy.dst',
  youtubeUrl: '#',
  twitterUrl: '#',
} as const

export const PROGRAM_STUDI_OPTIONS = [
  'D3 Sistem Informasi',
  'D3 Teknik Informatika',
  'D3 Teknik Komputer',
  'S1 Sistem Informasi',
  'S1 Informatika',
  'S1 Teknik Komputer',
  'S1 Ilmu Komputasi',
  'Lainnya',
] as const

export const ANGKATAN_OPTIONS = ['2024', '2023', '2022', '2021', '2020', 'Lainnya'] as const
