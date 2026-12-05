// PANTAIgo — Data layer
// Production: Prisma + PostgreSQL. Demo: seeded in-memory store (no DB needed).
// All business logic lives here so swapping the storage backend later is trivial.
import crypto from "node:crypto";
import {
  DEMO_USERS, DEMO_PARTNERS, DEMO_DESTINATIONS, DEMO_ACTIVITIES, DEMO_REVIEWS,
  DEMO_BOOKINGS, DEMO_REFUNDS, SLOT_TIMES, ADMIN_FEE, INSURANCE_FEE_PER_PAX,
} from "./seed";

/* ---------------- types ---------------- */
export type Role = "CUSTOMER" | "PARTNER" | "ADMIN";
export type BookingStatus = "PENDING_PAYMENT" | "PAID" | "COMPLETED" | "CANCELLED" | "REFUNDED";
export type SlotStatus = "AVAILABLE" | "LIMITED" | "FULL";
export type RefundStatus = "PENDING" | "APPROVED" | "REJECTED" | "REFUNDED";
export type PaymentMethod = "QRIS" | "VA_BCA" | "VA_MANDIRI" | "VA_BNI" | "VA_BRI";
export type TicketStatus = "ACTIVE" | "CHECKED_IN" | "EXPIRED";

export interface UserRec {
  id: string; name: string; email: string; phone?: string; passwordHash: string;
  role: Role; avatarColor: string; createdAt: string;
}
export interface PartnerRec {
  id: string; slug: string; name: string; ownerName: string; email: string; phone: string;
  location: string; description: string; status: "PENDING" | "VERIFIED" | "REJECTED";
  rating: number; documentUrl: string; logoColor: string; joinedAt: string;
}
export interface DestinationRec {
  id: string; slug: string; name: string; city: string; province: string; island: string;
  description: string; image: string; rating: number; reviewCount: number; lat: number; lng: number;
}
export interface ActivityRec {
  id: string; slug: string; name: string; category: string; description: string;
  price: number; durationMin: number; capacityPerSlot: number; minParticipants: number;
  rating: number; reviewCount: number; images: string[]; includes: string[]; safety: string[];
  badge: string | null; isFeatured: boolean; createdAt: string;
  partnerId: string; destinationId: string;
}
export interface ScheduleRec {
  id: string; activityId: string; date: string; time: string;
  capacity: number; booked: number; price: number | null; status: SlotStatus;
}
export interface BookingRec {
  id: string; code: string; userId: string; activityId: string; date: string; time: string;
  participants: number; contactName: string; contactPhone: string; contactEmail: string;
  notes?: string; insurance: boolean; amount: number; adminFee: number; insuranceFee: number;
  total: number; status: BookingStatus; createdAt: string; checkedInAt?: string | null;
}
export interface ParticipantRec { id: string; bookingId: string; name: string; phone?: string }
export interface PaymentRec {
  id: string; bookingId: string; method: PaymentMethod; vaNumber?: string | null;
  qrPayload?: string | null; amount: number; status: "PENDING" | "SUCCESS" | "FAILED";
  reference: string; expiresAt: string; paidAt?: string | null; createdAt: string;
}
export interface TicketRec {
  id: string; bookingId: string; ticketCode: string; qrPayload: string;
  status: TicketStatus; issuedAt: string;
}
export interface ReviewRec {
  id: string; activityId: string; userId: string; bookingId?: string;
  rating: number; comment: string; photos: string[]; createdAt: string;
}
export interface RefundRec {
  id: string; bookingId: string; userId: string; reason: string; detail: string;
  amount: number; status: RefundStatus; createdAt: string; resolvedAt?: string | null;
}
export interface FavoriteRec { userId: string; activityId: string; createdAt: string }
export interface NotificationRec {
  id: string; userId: string; title: string; body: string;
  type: string; read: boolean; createdAt: string;
}

/* ---------------- password hashing (scrypt) ---------------- */
function hashPassword(pw: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(pw, salt, 32).toString("hex");
  return `scrypt:${salt}:${hash}`;
}
function verifyPassword(pw: string, stored: string): boolean {
  try {
    const [, salt, hash] = stored.split(":");
    const test = crypto.scryptSync(pw, salt, 32);
    return crypto.timingSafeEqual(Buffer.from(hash, "hex"), test);
  } catch { return false; }
}
export { verifyPassword };

/* ---------------- database (with demo fallback) ---------------- */
type DB = {
  users: UserRec[]; partners: PartnerRec[]; destinations: DestinationRec[];
  activities: ActivityRec[]; schedules: ScheduleRec[]; bookings: BookingRec[];
  participants: ParticipantRec[]; payments: PaymentRec[]; tickets: TicketRec[];
  reviews: ReviewRec[]; refunds: RefundRec[]; favorites: FavoriteRec[];
  notifications: NotificationRec[];
};

declare global {
  // eslint-disable-next-line no-var
  var __PANTAIGO_DB__: DB | undefined;
}

function createDemoDB(): DB {
  const db: DB = {
    users: [], partners: [], destinations: [], activities: [], schedules: [],
    bookings: [], participants: [], payments: [], tickets: [], reviews: [],
    refunds: [], favorites: [], notifications: [],
  };
  // users
  for (const u of DEMO_USERS) {
    db.users.push({
      id: u.id, name: u.name, email: u.email, phone: u.phone,
      passwordHash: hashPassword(u.password), role: u.role,
      avatarColor: u.avatarColor, createdAt: "2026-01-15T08:00:00Z",
    });
  }
  db.partners.push(...DEMO_PARTNERS.map((p) => ({ ...p, joinedAt: "2026-02-01T08:00:00Z" })));
  db.destinations.push(...DEMO_DESTINATIONS);
  db.activities.push(...DEMO_ACTIVITIES.map((a) => ({ ...a, createdAt: "2026-02-10T08:00:00Z" })));

  // schedules for the next 21 days per activity
  for (const act of db.activities) {
    for (let d = 0; d < 21; d++) {
      const date = new Date(Date.now() + d * 86400000).toISOString().slice(0, 10);
      for (const time of SLOT_TIMES) {
        const seedNum = (act.id.length * 31 + date.length * 17 + parseInt(time) * 7 + d) % 10;
        let booked = seedNum === 0 ? Math.min(act.capacityPerSlot, 2 + (d % 3)) : seedNum <= 2 ? Math.min(act.capacityPerSlot, 1 + (d % 2)) : 0;
        if (d === 0 && time <= "10:00") booked = act.capacityPerSlot; // today's early slots full
        const remaining = act.capacityPerSlot - booked;
        db.schedules.push({
          id: `s-${act.id}-${date}-${time}`, activityId: act.id, date, time,
          capacity: act.capacityPerSlot, booked, price: null,
          status: remaining === 0 ? "FULL" : remaining <= Math.ceil(act.capacityPerSlot * 0.3) ? "LIMITED" : "AVAILABLE",
        });
      }
    }
  }

  db.bookings.push(...DEMO_BOOKINGS.map((b) => ({
    ...b, createdAt: `${b.date}T04:00:00Z`, checkedInAt: b.status === "COMPLETED" ? `${b.date}T01:30:00Z` : null,
  })) as BookingRec[]);
  db.payments.push({
    id: "pay-1", bookingId: "b-upcoming", method: "QRIS", qrPayload: "PGQR|PG-2026-KX7TQP|163000",
    amount: 163000, status: "SUCCESS", reference: "PAY-2026-000001",
    expiresAt: "2026-12-31T00:00:00Z", paidAt: "2026-12-31T00:05:00Z", createdAt: "2026-12-31T00:00:00Z",
  });
  db.tickets.push({
    id: "t-1", bookingId: "b-upcoming", ticketCode: "PG-2026-KX7TQP",
    qrPayload: "PANTAIGO:PG-2026-KX7TQP:u-cust:a-paddle-pandawa", status: "ACTIVE", issuedAt: "2026-01-01T00:00:00Z",
  });
  db.tickets.push({
    id: "t-2", bookingId: "b-completed", ticketCode: "PG-2026-JJ3NBW",
    qrPayload: "PANTAIGO:PG-2026-JJ3NBW:u-cust:a-jetski-pandawa", status: "CHECKED_IN", issuedAt: "2026-08-12T02:00:00Z",
  });
  db.tickets.push({
    id: "t-3", bookingId: "b-completed2", ticketCode: "PG-2026-GG8HNC",
    qrPayload: "PANTAIGO:PG-2026-GG8HNC:u-cust:a-snorkel-aan", status: "CHECKED_IN", issuedAt: "2026-08-02T05:00:00Z",
  });
  db.reviews.push(...DEMO_REVIEWS.map((r) => ({ ...r })) as ReviewRec[]);
  db.refunds.push(...DEMO_REFUNDS.map((r) => ({ ...r })) as RefundRec[]);
  db.favorites.push({ userId: "u-cust", activityId: "a-snorkel-aan", createdAt: "2026-08-01T00:00:00Z" });
  db.notifications.push(
    { id: "n-1", userId: "u-cust", title: "Booking dikonfirmasi", body: "E-ticket kamu untuk Paddle Board Sunrise sudah aktif.", type: "success", read: false, createdAt: "2026-09-01T08:00:00Z" },
    { id: "n-2", userId: "u-cust", title: "Refund diproses", body: "Refund PG-2026-DD5RTM sebesar Rp403.000 telah dikembalikan.", type: "info", read: true, createdAt: "2026-07-29T10:00:00Z" },
  );
  return db;
}

export function db(): DB {
  if (!globalThis.__PANTAIGO_DB__) {
    globalThis.__PANTAIGO_DB__ = createDemoDB();
    console.info("[PANTAIgo] Demo in-memory store aktif (tanpa DATABASE_URL). Jalankan `npm run db:push && npm run db:seed` untuk PostgreSQL.");
  }
  return globalThis.__PANTAIGO_DB__;
}

/* ---------------- helpers ---------------- */
const rid = (p: string) => `${p}-${crypto.randomBytes(6).toString("hex")}`;
export function newBookingCode(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += alphabet[crypto.randomInt(alphabet.length)];
  return `PG-${new Date().getFullYear()}-${s}`;
}
export function formatIDR(n: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

/* ---------------- lookups ---------------- */
export const getUserByEmail = (email: string) => db().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
export const getUserById = (id: string) => db().users.find((u) => u.id === id);

/**
 * Petakan akun login ke record partner: cocokkan by id, lalu by email.
 * (Demo: user "partner@pantaigo.id" terhubung ke partner record id berbeda.)
 */
export function resolvePartnerId(userId: string): string {
  if (db().partners.some((p) => p.id === userId)) return userId;
  const user = getUserById(userId);
  if (user) {
    const byEmail = db().partners.find((p) => p.email.toLowerCase() === user.email.toLowerCase());
    if (byEmail) return byEmail.id;
  }
  return userId;
}

export type ActivityWithMeta = ActivityRec & {
  partner: PartnerRec; destination: DestinationRec;
};

export function enrichActivity(a: ActivityRec): ActivityWithMeta {
  const partner = db().partners.find((p) => p.id === a.partnerId)!;
  const destination = db().destinations.find((d) => d.id === a.destinationId)!;
  return { ...a, partner, destination };
}

export function listActivities(opts: {
  q?: string; destination?: string; category?: string; minPrice?: number; maxPrice?: number;
  minRating?: number; sort?: string; limit?: number; featured?: boolean;
} = {}): ActivityWithMeta[] {
  let items = db().activities.map(enrichActivity);
  if (opts.q) {
    const q = opts.q.toLowerCase();
    items = items.filter((a) =>
      a.name.toLowerCase().includes(q) ||
      a.category.toLowerCase().replace("_", " ").includes(q) ||
      a.destination.name.toLowerCase().includes(q) ||
      a.destination.city.toLowerCase().includes(q));
  }
  if (opts.destination) items = items.filter((a) => a.destination.slug === opts.destination);
  if (opts.category) items = items.filter((a) => a.category === opts.category);
  if (opts.featured) items = items.filter((a) => a.isFeatured);
  if (opts.minPrice != null) items = items.filter((a) => a.price >= opts.minPrice!);
  if (opts.maxPrice != null) items = items.filter((a) => a.price <= opts.maxPrice!);
  if (opts.minRating != null) items = items.filter((a) => a.rating >= opts.minRating!);
  switch (opts.sort) {
    case "price_asc": items.sort((a, b) => a.price - b.price); break;
    case "price_desc": items.sort((a, b) => b.price - a.price); break;
    case "rating": items.sort((a, b) => b.rating - a.rating); break;
    case "newest": items.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
    default: items.sort((a, b) => (b.reviewCount * b.rating) - (a.reviewCount * a.rating));
  }
  return opts.limit ? items.slice(0, opts.limit) : items;
}

export const getActivityBySlug = (slug: string) => {
  const a = db().activities.find((x) => x.slug === slug);
  return a ? enrichActivity(a) : undefined;
};
export const getActivityById = (id: string) => {
  const a = db().activities.find((x) => x.id === id);
  return a ? enrichActivity(a) : undefined;
};
export const listDestinations = () => db().destinations;
export const getDestinationBySlug = (slug: string) => db().destinations.find((d) => d.slug === slug);
export const listPartners = () => db().partners;

export function listSchedules(activityId: string, date?: string): ScheduleRec[] {
  const all = db().schedules.filter((s) => s.activityId === activityId);
  return date ? all.filter((s) => s.date === date) : all;
}

export function activityReviews(activityId: string) {
  return db().reviews
    .filter((r) => r.activityId === activityId)
    .map((r) => ({ ...r, user: db().users.find((u) => u.id === r.userId) }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function userBookings(userId: string) {
  return db().bookings
    .filter((b) => b.userId === userId)
    .map((b) => ({
      ...b,
      activity: getActivityById(b.activityId)!,
      ticket: db().tickets.find((t) => t.bookingId === b.id),
      payment: db().payments.find((p) => p.bookingId === b.id),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export type BookingWithMeta = ReturnType<typeof userBookings>[number];

export function getBooking(idOrCode: string): BookingWithMeta | undefined {
  const b = db().bookings.find((x) => x.id === idOrCode || x.code === idOrCode);
  if (!b) return undefined;
  return { ...b, activity: getActivityById(b.activityId)!, ticket: db().tickets.find((t) => t.bookingId === b.id), payment: db().payments.find((p) => p.bookingId === b.id) };
}

export function isTicketValid(code: string) {
  const t = db().tickets.find((x) => x.ticketCode === code);
  if (!t) return { ok: false as const, reason: "not_found" };
  const b = getBooking(t.bookingId)!;
  if (t.status === "CHECKED_IN") return { ok: false as const, reason: "already_used", booking: b, ticket: t };
  if (b.status === "CANCELLED" || b.status === "REFUNDED") return { ok: false as const, reason: "cancelled", booking: b, ticket: t };
  if (t.status === "EXPIRED") return { ok: false as const, reason: "expired", booking: b, ticket: t };
  return { ok: true as const, booking: b, ticket: t };
}

export function checkInTicket(code: string) {
  const v = isTicketValid(code);
  if (!v.ok) return v;
  v.ticket.status = "CHECKED_IN";
  v.booking.status = "COMPLETED";
  v.booking.checkedInAt = new Date().toISOString();
  return v;
}

/* ---------------- mutations ---------------- */
export function createUser(input: { name: string; email: string; password: string; phone?: string; role?: Role }): UserRec {
  const user: UserRec = {
    id: rid("u"), name: input.name, email: input.email.toLowerCase(),
    passwordHash: hashPassword(input.password), phone: input.phone,
    role: input.role ?? "CUSTOMER",
    avatarColor: ["#087E8B", "#20C997", "#FF8A3D", "#063B4C"][Math.floor(Math.random() * 4)],
    createdAt: new Date().toISOString(),
  };
  db().users.push(user);
  return user;
}

export function bookActivity(input: {
  userId: string; activityId: string; date: string; time: string; participants: number;
  contactName: string; contactPhone: string; contactEmail: string; notes?: string; insurance: boolean;
}): { ok: true; booking: BookingRec } | { ok: false; error: string } {
  const act = db().activities.find((a) => a.id === input.activityId);
  if (!act) return { ok: false, error: "Aktivitas tidak ditemukan" };
  const slot = db().schedules.find((s) => s.activityId === input.activityId && s.date === input.date && s.time === input.time);
  if (!slot) return { ok: false, error: "Slot tidak tersedia" };
  if (slot.capacity - slot.booked < input.participants) return { ok: false, error: "Kapasitas slot tidak cukup" };

  const insuranceFee = input.insurance ? INSURANCE_FEE_PER_PAX * input.participants : 0;
  const booking: BookingRec = {
    id: rid("b"), code: newBookingCode(), userId: input.userId, activityId: act.id,
    date: input.date, time: input.time, participants: input.participants,
    contactName: input.contactName, contactPhone: input.contactPhone, contactEmail: input.contactEmail,
    notes: input.notes, insurance: input.insurance,
    amount: act.price * input.participants, adminFee: ADMIN_FEE, insuranceFee,
    total: act.price * input.participants + ADMIN_FEE + insuranceFee,
    status: "PENDING_PAYMENT", createdAt: new Date().toISOString(), checkedInAt: null,
  };
  db().bookings.push(booking);
  db().participants.push({ id: rid("bp"), bookingId: booking.id, name: input.contactName, phone: input.contactPhone });
  slot.booked += input.participants;
  slot.status = slot.booked >= slot.capacity ? "FULL" : slot.capacity - slot.booked <= Math.ceil(slot.capacity * 0.3) ? "LIMITED" : "AVAILABLE";
  return { ok: true, booking };
}

export function createPayment(bookingId: string, method: PaymentMethod): PaymentRec {
  const booking = db().bookings.find((b) => b.id === bookingId)!;
  const payment: PaymentRec = {
    id: rid("pay"), bookingId, method,
    vaNumber: method !== "QRIS" ? `88${String(Math.floor(Math.random() * 1e10)).padStart(10, "0")}` : null,
    qrPayload: method === "QRIS" ? `PANTAIGOQR|${booking.code}|${booking.total}` : null,
    amount: booking.total, status: "PENDING",
    reference: `PAY-${new Date().getFullYear()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
    expiresAt: new Date(Date.now() + 30 * 60000).toISOString(),
    paidAt: null, createdAt: new Date().toISOString(),
  };
  db().payments.push(payment);
  return payment;
}

export function confirmPayment(paymentId: string) {
  const p = db().payments.find((x) => x.id === paymentId);
  if (!p) return undefined;
  p.status = "SUCCESS";
  p.paidAt = new Date().toISOString();
  const booking = db().bookings.find((b) => b.id === p.bookingId)!;
  booking.status = "PAID";
  const ticket: TicketRec = {
    id: rid("t"), bookingId: booking.id, ticketCode: booking.code,
    qrPayload: `PANTAIGO:${booking.code}:${booking.userId}:${booking.activityId}`,
    status: "ACTIVE", issuedAt: new Date().toISOString(),
  };
  db().tickets.push(ticket);
  db().notifications.push({
    id: rid("n"), userId: booking.userId, title: "Pembayaran berhasil 🎉",
    body: `E-ticket ${booking.code} sudah aktif. Tunjukkan QR di loket operator.`,
    type: "success", read: false, createdAt: new Date().toISOString(),
  });
  return { payment: p, booking, ticket };
}

export function cancelBooking(bookingId: string, userId?: string) {
  const b = db().bookings.find((x) => x.id === bookingId);
  if (!b) return { ok: false as const, error: "Booking tidak ditemukan" };
  if (userId && b.userId !== userId) return { ok: false as const, error: "Bukan milikmu" };
  if (b.status !== "PAID" && b.status !== "PENDING_PAYMENT") return { ok: false as const, error: "Booking tidak dapat dibatalkan" };
  b.status = "CANCELLED";
  const slot = db().schedules.find((s) => s.activityId === b.activityId && s.date === b.date && s.time === b.time);
  if (slot) {
    slot.booked = Math.max(0, slot.booked - b.participants);
    slot.status = slot.booked === 0 ? "AVAILABLE" : slot.capacity - slot.booked <= Math.ceil(slot.capacity * 0.3) ? "LIMITED" : "AVAILABLE";
  }
  const t = db().tickets.find((x) => x.bookingId === bookingId);
  if (t) t.status = "EXPIRED";
  return { ok: true as const };
}

export function createRefund(input: { bookingId: string; userId: string; reason: string; detail: string }) {
  const b = db().bookings.find((x) => x.id === input.bookingId || x.code === input.bookingId);
  if (!b) return { ok: false as const, error: "Booking tidak ditemukan" };
  if (db().refunds.some((r) => r.bookingId === b.id && r.status !== "REJECTED")) return { ok: false as const, error: "Refund sudah pernah diajukan" };
  const refund: RefundRec = {
    id: rid("rf"), bookingId: b.id, userId: b.userId, reason: input.reason, detail: input.detail,
    amount: b.total, status: "PENDING", createdAt: new Date().toISOString(), resolvedAt: null,
  };
  db().refunds.push(refund);
  b.status = "REFUNDED";
  return { ok: true as const, refund };
}

export function setRefundStatus(id: string, status: RefundStatus) {
  const r = db().refunds.find((x) => x.id === id);
  if (!r) return undefined;
  r.status = status;
  r.resolvedAt = new Date().toISOString();
  return r;
}

export function setPartnerStatus(id: string, status: PartnerRec["status"]) {
  const p = db().partners.find((x) => x.id === id);
  if (!p) return undefined;
  p.status = status;
  return p;
}

export function toggleFavorite(userId: string, activityId: string) {
  const store = db();
  const idx = store.favorites.findIndex((f) => f.userId === userId && f.activityId === activityId);
  if (idx >= 0) { store.favorites.splice(idx, 1); return false; }
  store.favorites.push({ userId, activityId, createdAt: new Date().toISOString() });
  return true;
}
export const isFavorite = (userId: string, activityId: string) =>
  db().favorites.some((f) => f.userId === userId && f.activityId === activityId);

export function addReview(input: { activityId: string; userId: string; bookingId?: string; rating: number; comment: string; photos?: string[] }) {
  const review: ReviewRec = {
    id: rid("r"), activityId: input.activityId, userId: input.userId,
    bookingId: input.bookingId, rating: input.rating, comment: input.comment,
    photos: input.photos ?? [], createdAt: new Date().toISOString(),
  };
  db().reviews.push(review);
  const act = db().activities.find((a) => a.id === input.activityId);
  if (act) {
    const ratings = db().reviews.filter((r) => r.activityId === act.id);
    act.rating = Math.round((ratings.reduce((s, r) => s + r.rating, 0) / ratings.length) * 10) / 10;
    act.reviewCount = ratings.length;
  }
  return review;
}

/* Partner activity CRUD */
export function createPartnerActivity(partnerId: string, input: {
  name: string; category: string; description: string; price: number; durationMin: number;
  capacityPerSlot: number; destinationId: string; images?: string[]; safety?: string[];
}) {
  const act: ActivityRec = {
    id: rid("a"), slug: input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + crypto.randomBytes(2).toString("hex"),
    name: input.name, category: input.category, description: input.description,
    price: input.price, durationMin: input.durationMin, capacityPerSlot: input.capacityPerSlot,
    minParticipants: 1, rating: 0, reviewCount: 0,
    images: input.images && input.images.length ? input.images : ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Alat keselamatan", "Briefing instruktur"], safety: input.safety ?? ["Wajib life vest", "Ikuti instruksi instruktur"],
    badge: null, isFeatured: false, createdAt: new Date().toISOString(),
    partnerId, destinationId: input.destinationId,
  };
  db().activities.push(act);
  for (let d = 0; d < 14; d++) {
    const date = new Date(Date.now() + d * 86400000).toISOString().slice(0, 10);
    for (const time of SLOT_TIMES) {
      db().schedules.push({ id: `s-${act.id}-${date}-${time}`, activityId: act.id, date, time, capacity: input.capacityPerSlot, booked: 0, price: null, status: "AVAILABLE" });
    }
  }
  return act;
}
export function updatePartnerActivity(partnerId: string, id: string, patch: Partial<Pick<ActivityRec, "name" | "description" | "price" | "durationMin" | "capacityPerSlot">>) {
  const act = db().activities.find((a) => a.id === id && a.partnerId === partnerId);
  if (!act) return undefined;
  Object.assign(act, patch);
  return act;
}
export function deletePartnerActivity(partnerId: string, id: string) {
  const store = db();
  const idx = store.activities.findIndex((a) => a.id === id && a.partnerId === partnerId);
  if (idx < 0) return false;
  store.activities.splice(idx, 1);
  store.schedules = store.schedules.filter((s) => s.activityId !== id);
  return true;
}

/* Partner slot management */
export function setSlotCapacity(scheduleId: string, partnerId: string, capacity: number) {
  const s = db().schedules.find((x) => x.id === scheduleId);
  if (!s) return undefined;
  const act = db().activities.find((a) => a.id === s.activityId);
  if (!act || act.partnerId !== partnerId) return undefined;
  s.capacity = Math.max(s.booked, capacity);
  s.status = s.booked >= s.capacity ? "FULL" : s.capacity - s.booked <= Math.ceil(s.capacity * 0.3) ? "LIMITED" : "AVAILABLE";
  return s;
}

/* Partner bookings */
export function partnerBookings(partnerId: string) {
  const actIds = db().activities.filter((a) => a.partnerId === partnerId).map((a) => a.id);
  return db().bookings
    .filter((b) => actIds.includes(b.activityId))
    .map((b) => ({
      ...b,
      activity: getActivityById(b.activityId)!,
      user: getUserById(b.userId),
      ticket: db().tickets.find((t) => t.bookingId === b.id),
      payment: db().payments.find((p) => p.bookingId === b.id),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/* Notifications */
export function userNotifications(userId: string) {
  return db().notifications.filter((n) => n.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/* Partner stats */
export function partnerStats(partnerId: string) {
  const bookings = partnerBookings(partnerId);
  const today = new Date().toISOString().slice(0, 10);
  const paid = bookings.filter((b) => b.status === "PAID" || b.status === "COMPLETED");
  const todayPaid = paid.filter((b) => b.date === today);
  const revenue = paid.reduce((s, b) => s + Math.round(b.amount * 0.88), 0); // setelah komisi platform
  const activities = db().activities.filter((a) => a.partnerId === partnerId);
  const rating = activities.length ? activities.reduce((s, a) => s + a.rating, 0) / activities.length : 0;
  return {
    todayBookings: todayPaid.length,
    todayRevenue: todayPaid.reduce((s, b) => s + Math.round(b.amount * 0.88), 0),
    activeSlots: db().schedules.filter((s) => {
      const act = activities.find((a) => a.id === s.activityId);
      return act && s.date >= today && s.status !== "FULL";
    }).length,
    rating: Math.round(rating * 10) / 10,
    revenue,
    totalBookings: paid.length,
  };
}

/* Admin stats */
export function adminStats() {
  const store = db();
  const paidBookings = store.bookings.filter((b) => b.status === "PAID" || b.status === "COMPLETED");
  const gtv = paidBookings.reduce((s, b) => s + b.total, 0);
  return {
    totalUsers: store.users.length,
    totalPartners: store.partners.length,
    pendingPartners: store.partners.filter((p) => p.status === "PENDING").length,
    totalBookings: store.bookings.length,
    gtv,
    commission: paidBookings.reduce((s, b) => s + b.adminFee + Math.round(b.amount * 0.1), 0),
    pendingRefunds: store.refunds.filter((r) => r.status === "PENDING").length,
  };
}
