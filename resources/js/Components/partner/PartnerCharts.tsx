"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, Cell,
} from "recharts";
import { Card } from "@/components/ui/primitives";
import { formatCompactIDR } from "@/lib/utils";

interface DayPoint { date: string; bookings: number; revenue: number }
interface PopPoint { name: string; count: number }

const COLORS = ["#087E8B", "#20C997", "#FF8A3D", "#063B4C", "#5B7A85"];

export function PartnerCharts({ partnerId }: { partnerId: string }) {
  const [days, setDays] = useState<DayPoint[]>([]);
  const [popular, setPopular] = useState<PopPoint[]>([]);

  useEffect(() => {
    fetch("/api/partner/bookings")
      .then((r) => r.json())
      .then((d) => {
        if (!d || !Array.isArray(d.bookings)) return;
        // build series client-side from bookings for accuracy
        const byDay = new Map<string, { bookings: number; revenue: number }>();
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
          const dStr = new Date(today.getTime() - i * 86400000).toISOString().slice(0, 10);
          byDay.set(dStr, { bookings: 0, revenue: 0 });
        }
        for (const b of d.bookings) {
          const day = (b.date ?? "").slice(0, 10);
          if (byDay.has(day) && (b.status === "PAID" || b.status === "COMPLETED")) {
            const cur = byDay.get(day)!;
            cur.bookings += 1;
            cur.revenue += Math.round((b.amount ?? 0) * 0.88);
          }
        }
        setDays(Array.from(byDay, ([date, v]) => ({ date, ...v })));
        const byAct = new Map<string, number>();
        for (const b of d.bookings) byAct.set(b.activity?.name ?? "?", (byAct.get(b.activity?.name ?? "?") ?? 0) + 1);
        setPopular(Array.from(byAct, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 5));
      })
      .catch(() => {});
  }, [partnerId]);

  const label = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("id-ID", { weekday: "short" });

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-5">
        <h3 className="font-display text-sm font-extrabold">Booking per Hari (7 hari)</h3>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={days} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gBook" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#087E8B" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#087E8B" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tickFormatter={label} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{ borderRadius: 14, border: "1px solid var(--border)", background: "var(--card)" }}
                labelFormatter={(l) => new Date(l + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
              />
              <Area type="monotone" dataKey="bookings" name="Booking" stroke="#087E8B" strokeWidth={2.5} fill="url(#gBook)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-display text-sm font-extrabold">Pendapatan per Hari (setelah komisi)</h3>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={days} margin={{ top: 4, right: 8, left: -6, bottom: 0 }}>
              <defs>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#20C997" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#20C997" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tickFormatter={label} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <YAxis tickFormatter={(v) => formatCompactIDR(Number(v))} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" width={70} />
              <Tooltip
                contentStyle={{ borderRadius: 14, border: "1px solid var(--border)", background: "var(--card)" }}
                formatter={(v) => [formatCompactIDR(Number(v)), "Pendapatan"]}
                labelFormatter={(l) => new Date(l + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
              />
              <Area type="monotone" dataKey="revenue" name="Pendapatan" stroke="#20C997" strokeWidth={2.5} fill="url(#gRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5 lg:col-span-2">
        <h3 className="font-display text-sm font-extrabold">Aktivitas Terpopuler</h3>
        <div className="mt-4 h-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={popular} layout="vertical" margin={{ top: 0, right: 16, left: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Bar dataKey="count" name="Booking" radius={[0, 10, 10, 0]}>
                {popular.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
