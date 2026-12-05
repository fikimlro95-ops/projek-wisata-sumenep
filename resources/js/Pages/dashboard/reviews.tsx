import { useState } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import { Star, LayoutDashboard, Ticket, History, Settings, CheckCircle2, MessageSquareHeart, Sparkles } from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { ReviewForm, MyReviewItem } from "@/components/dashboard/ReviewForm";
import { Card, Badge, EmptyState, ButtonLink } from "@/components/ui/primitives";
import { formatDateID, formatIDR } from "@/lib/utils";

const customerNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
  { href: "/dashboard/bookings", label: "E-Ticket", icon: <Ticket size={20} /> },
  { href: "/dashboard/history", label: "Riwayat", icon: <History size={20} /> },
  { href: "/dashboard/reviews", label: "Ulasan Saya", icon: <Star size={20} /> },
  { href: "/profile", label: "Pengaturan", icon: <Settings size={20} /> },
];

export default function ReviewsPage({
  completedBookings = [],
  myReviews = [],
  selectedBookingCode = null,
}: {
  completedBookings: any[];
  myReviews: any[];
  selectedBookingCode?: string | null;
}) {
  const { auth } = usePage().props as any;
  const user = auth.user;

  // Bookings without a review yet
  const pendingReviews = completedBookings.filter((b) => !b.review);
  const [activeBookingId, setActiveBookingId] = useState<string | null>(() => {
    if (selectedBookingCode) {
      const match = pendingReviews.find((b) => b.code === selectedBookingCode);
      if (match) return match.id;
    }
    return pendingReviews[0]?.id || null;
  });

  const selectedBooking = pendingReviews.find((b) => b.id === activeBookingId);

  return (
    <DashboardShell user={user} items={customerNav} title="Ulasan Saya">
      <Head title="Ulasan Aktivitas Bahari - PantaiGo" />
      <DashHeader
        title="Ulasan & Testimoni Saya"
        subtitle="Bagikan pengalaman bermain baharimu dan bantu calon wisatawan lain menemukan wahana terbaik!"
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        {/* Section 1: Pending Reviews Form */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg font-extrabold flex items-center gap-2">
                <Sparkles size={18} className="text-secondary" />
                Aktivitas Menunggu Ulasan
              </h2>
              <Badge variant="warning">{pendingReviews.length} Perlu Diulas</Badge>
            </div>

            {pendingReviews.length === 0 ? (
              <Card className="p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 mb-3">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="font-extrabold text-sm">Semua Aktivitas Selesai Telah Diulas!</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Terima kasih sudah memberikan kontribusi ulasan pengalamanmu di PantaiGo.
                </p>
                <div className="mt-4">
                  <ButtonLink href="/explore" size="sm">Jelajahi Wahana Lain</ButtonLink>
                </div>
              </Card>
            ) : (
              <div className="space-y-4">
                {/* Selector for which booking to review */}
                {pendingReviews.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {pendingReviews.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setActiveBookingId(b.id)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold transition border ${
                          activeBookingId === b.id
                            ? "bg-secondary text-white border-secondary shadow-sm"
                            : "bg-card text-muted-foreground border-border hover:border-foreground/30"
                        }`}
                      >
                        {b.activity?.name} ({b.code})
                      </button>
                    ))}
                  </div>
                )}

                {selectedBooking && (
                  <div className="space-y-3">
                    <Card className="p-4 bg-muted/30 border-dashed">
                      <div className="flex items-center gap-3">
                        {selectedBooking.activity?.images?.[0] && (
                          <img
                            src={selectedBooking.activity.images[0]}
                            alt={selectedBooking.activity.name}
                            className="h-14 w-14 rounded-xl object-cover"
                          />
                        )}
                        <div className="min-w-0 flex-1 text-xs">
                          <p className="font-extrabold text-sm truncate">{selectedBooking.activity?.name}</p>
                          <p className="text-muted-foreground mt-0.5">
                            Dimainkan pada {formatDateID(selectedBooking.date)} · {selectedBooking.time} WIB
                          </p>
                          <p className="font-mono text-[11px] text-secondary font-semibold">
                            Kode: {selectedBooking.code}
                          </p>
                        </div>
                      </div>
                    </Card>

                    <ReviewForm
                      booking={{
                        id: selectedBooking.id,
                        code: selectedBooking.code,
                        activityId: selectedBooking.activityId,
                        activityName: selectedBooking.activity?.name || "Aktivitas Bahari",
                      }}
                      onSuccess={() => {
                        // After success, it will reload
                      }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Section 2: Published Reviews History */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg font-extrabold flex items-center gap-2">
                <MessageSquareHeart size={18} className="text-highlight" />
                Ulasan yang Sudah Kamu Terbitkan
              </h2>
              <Badge variant="info">{myReviews.length} Ulasan</Badge>
            </div>

            {myReviews.length === 0 ? (
              <EmptyState
                icon={<Star size={28} />}
                title="Belum ada ulasan terbit"
                description="Ulasan yang kamu kirimkan akan tampil di sini dan di halaman utama PantaiGo."
              />
            ) : (
              <div className="space-y-3">
                {myReviews.map((r) => (
                  <MyReviewItem
                    key={r.id}
                    review={{
                      id: r.id,
                      rating: r.rating,
                      comment: r.comment,
                      createdAt: r.created_at,
                      activityName: r.activity?.name || "Aktivitas Bahari",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
