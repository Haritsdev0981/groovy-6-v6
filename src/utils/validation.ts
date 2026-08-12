import { z } from 'zod'

export const registrationSchema = z.object({
  namaLengkap: z
    .string()
    .min(2, 'Nama lengkap minimal 2 karakter')
    .max(100, 'Nama terlalu panjang'),

  nim: z
    .string()
    .min(8, 'NIM minimal 8 karakter')
    .max(20, 'NIM terlalu panjang')
    .regex(/^[0-9]+$/, 'NIM hanya boleh berisi angka'),

  programStudi: z
    .string()
    .min(1, 'Pilih program studi'),

  angkatan: z
    .string()
    .min(1, 'Pilih angkatan'),

  nomorWhatsapp: z
    .string()
    .min(10, 'Nomor WhatsApp minimal 10 digit')
    .max(15, 'Nomor WhatsApp terlalu panjang')
    .regex(/^(\+62|62|0)8[0-9]{8,11}$/, 'Format nomor WhatsApp tidak valid (contoh: 08123456789)'),

  email: z
    .string()
    .email('Format email tidak valid')
    .min(1, 'Email wajib diisi'),

  akanHadir: z
    .enum(['ya', 'tidak'] as const, {
      error: 'Pilih apakah kamu akan hadir',
    }),

  alasan: z.string().max(500, 'Alasan maksimal 500 karakter').optional(),

  // Honeypot — harus kosong
  _honeypot: z.string().max(0).optional(),
})

export type RegistrationFormData = z.infer<typeof registrationSchema>
