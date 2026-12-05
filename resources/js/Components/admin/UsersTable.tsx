"use client";

import { useMemo, useState } from "react";
import { Search, Mail, Calendar, Ticket, UserCircle, Star } from "lucide-react";
import { Card, Badge, Input, Button } from "@/components/ui/primitives";
import { formatCompactIDR } from "@/lib/utils";

const ROLE_VARIANT: Record<string, "info" | "warning" | "default"> = { CUSTOMER: "info", PARTNER: "warning", ADMIN: "default" };
const ROLE_LABEL: Record<string, string> = { CUSTOMER: "Customer", PARTNER: "Partner", ADMIN: "Admin" };

const FILTERS = [
  { id: "all", label: "Semua" },
  { id: "CUSTOMER", label: "Customer" },
  { id: "PARTNER", label: "Partner" },
  { id: "ADMIN", label: "Admin" },
] as const;

export function UsersTable({ users }: {
  users: { id: string; name: string; email: string; phone: string; role: string; created_at: string; bookings: { id: number; code: string; status: string; activityName: string; total: number; date: string; created_at: string }[] }[];
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [q, setQ] = useState("");
  const [selectedUserHistory, setSelectedUserHistory] = useState<typeof users[0] | null>(null);
  
  const filtered = useMemo(() => {
    const ql = q.toLowerCase();
    return users.filter((u) => 
      (filter === "all" || u.role === filter) &&
      (!q || u.name.toLowerCase().includes(ql) || u.email.toLowerCase().includes(ql))
    );
  }, [users, q, filter]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5 rounded-2xl bg-muted p-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${filter === f.id ? "bg-card shadow-md" : "text-muted-foreground hover:text-foreground"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative ml-auto max-w-xs flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama atau email…" className="pl-10" aria-label="Cari user" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((u) => (
          <Card key={u.id} className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-extrabold text-white shadow-sm" style={{ backgroundColor: u.role === 'ADMIN' ? '#063B4C' : u.role === 'PARTNER' ? '#FF8A3D' : '#087E8B' }}>
                    {u.name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="font-display font-extrabold text-base">{u.name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><Mail size={12} /> {u.email}</p>
                  </div>
                </div>
                <Badge variant={ROLE_VARIANT[u.role]}>{ROLE_LABEL[u.role]}</Badge>
              </div>
              
              <div className="mt-4 grid gap-2 text-xs sm:grid-cols-2">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar size={13} className="text-secondary" /> Gabung: {new Date(u.created_at).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})}
                </span>
                <span className="flex items-center gap-1.5 font-bold text-foreground">
                  <Ticket size={13} className="text-secondary" /> {u.bookings?.length || 0} Total Pesanan
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-2 border-t border-border pt-4">
              <Button size="sm" variant="outline" className="w-full" onClick={() => setSelectedUserHistory(u)}>
                Lihat Riwayat Pesanan
              </Button>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            Tidak ada pengguna pada filter ini.
          </div>
        )}
      </div>

      {selectedUserHistory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h3 className="font-display text-lg font-bold">Riwayat Pesanan: {selectedUserHistory.name}</h3>
                <p className="text-xs text-muted-foreground">Menampilkan semua riwayat tiket yang dipesan pengguna ini.</p>
              </div>
              <button onClick={() => setSelectedUserHistory(null)} className="rounded-full p-2 hover:bg-muted transition text-muted-foreground hover:text-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 bg-muted/30">
              {!selectedUserHistory.bookings || selectedUserHistory.bookings.length === 0 ? (
                <div className="text-center p-8 text-sm text-muted-foreground">Belum ada pesanan untuk pengguna ini.</div>
              ) : (
                <div className="space-y-3">
                  {selectedUserHistory.bookings.map((b) => (
                    <div key={b.id} className="bg-card border rounded-xl p-4 shadow-sm flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded-md">{b.code}</span>
                          <span className="text-xs text-muted-foreground">{new Date(b.created_at).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})}</span>
                        </div>
                        <p className="font-bold text-sm">{b.activityName}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={b.status === "COMPLETED" ? "default" : b.status === "PAID" ? "success" : "warning"}>{b.status}</Badge>
                        <p className="mt-1 font-bold text-sm text-secondary">Rp {b.total.toLocaleString('id-ID')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
