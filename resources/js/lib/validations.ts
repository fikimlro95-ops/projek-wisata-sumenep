import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter").max(80),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter").max(72),
  phone: z.string().max(20).optional(),
  role: z.enum(["CUSTOMER", "PARTNER"]).optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(1, "Password wajib diisi"),
});

export const bookingSchema = z.object({
  activityId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal tidak valid"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Jam tidak valid"),
  participants: z.number().int().min(1, "Minimal 1 peserta").max(20),
  contactName: z.string().min(2, "Nama kontak wajib diisi").max(80),
  contactPhone: z.string().min(9, "Nomor telepon tidak valid").max(20),
  contactEmail: z.string().email("Email tidak valid"),
  notes: z.string().max(300).optional(),
  insurance: z.boolean(),
});

export const paymentSchema = z.object({
  bookingId: z.string().min(1),
  method: z.enum(["QRIS", "VA_BCA", "VA_MANDIRI", "VA_BNI", "VA_BRI"]),
});

export const reviewSchema = z.object({
  activityId: z.string().min(1),
  bookingId: z.string().optional(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(4, "Review minimal 4 karakter").max(600),
  photos: z.array(z.string().url()).max(4).optional(),
});

export const refundSchema = z.object({
  bookingId: z.string().min(1),
  reason: z.enum(["cuaca_buruk", "dibatalkan_operator", "masalah_teknis", "lainnya"]),
  detail: z.string().min(10, "Jelaskan minimal 10 karakter").max(500),
});

export const partnerActivitySchema = z.object({
  name: z.string().min(3).max(100),
  category: z.enum(["JETSKI", "BANANA_BOAT", "PADDLE_BOARD", "ATV", "SNORKELING"]),
  description: z.string().min(20, "Deskripsi minimal 20 karakter").max(1200),
  price: z.number().int().min(10000).max(5_000_000),
  durationMin: z.number().int().min(10).max(480),
  capacityPerSlot: z.number().int().min(1).max(60),
  destinationId: z.string().min(1),
  images: z.array(z.string().url()).max(6).optional(),
  safety: z.array(z.string().max(120)).max(8).optional(),
});
