"use client";

import { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell, PieChart, Pie, Legend } from "recharts";
import { Card, Skeleton } from "@/components/ui/primitives";
import { formatCompactIDR } from "@/lib/utils";

const COLORS = ["#087E8B", "#20C997", "#FF8A3D", "#063B4C", "#5B7A85"];

interface Analytics {
  stats: { totalUsers: number; totalPartners: number; totalBookings: number; gtv: number };
  days: { date: string; bookings: number; revenue: number }[];
  popular: { name: string; count: number }[];
  usersByRole: { CUSTOMER: number; PARTNER: number; ADMIN: number };
}

export function AdminCharts() {
  const [data, setData] = useState<Analytics | null>(null);
  useEffect(() => {
    fetch("/api/admin/analytics").then((r) => r.json()).then(setData).catch(() => {});
  }, []);

  if (!data) return <div className="grid gap-5 lg:grid-cols-2">{[0, 1].map((i) => <Skeleton key={i} className="h-64" />)}</div>;

  const label = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("id-ID", { weekday: "short" });
  const roleData = [
    { name: "Customer", value: data.usersByRole.CUSTOMER },
    { name: "Partner", value: data.usersByRole.PARTNER },
    { name: "Admin", value: data.usersByRole.ADMIN },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-5">
        <h3 className="font-display text-sm font-extrabold">Revenue 7 Hari</h3>
        <div className="mt-4 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.days} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
              <defs>
                <linearGradient id="agRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#20C997" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#20C997" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tickFormatter={label} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <YAxis tickFormatter={(v) => formatCompactIDR(Number(v))} width={72} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{ borderRadius: 14, border: "1px solid var(--border)", background: "var(--card)" }}
                formatter={(v) => [formatCompactIDR(Number(v)), "Revenue"]}
                labelFormatter={(l) => new Date(l + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
              />
              <Area type="monotone" dataKey="revenue" stroke="#20C997" strokeWidth={2.5} fill="url(#agRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-display text-sm font-extrabold">Bookings 7 Hari</h3>
        <div className="mt-4 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.days} margin={{ top: 4, right: 8, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tickFormatter={label} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Bar dataKey="bookings" name="Booking" radius={[8, 8, 0, 0]}>
                {data.days.map((_, i) => <Cell key={i} fill={i === data.days.length - 1 ? "#FF8A3D" : "#087E8B"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-display text-sm font-extrabold">Aktivitas Terpopuler</h3>
        <div className="mt-4 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.popular} layout="vertical" margin={{ top: 0, right: 16, left: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid var(--border)", background: "var(--card)" }} />
              <Bar dataKey="count" name="Booking" radius={[0, 10, 10, 0]}>
                {data.popular.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-display text-sm font-extrabold">Komposisi Users</h3>
        <div className="mt-4 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={roleData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={4} strokeWidth={0}>
                {roleData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend iconType="circle" iconSize={9} />
              <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid var(--border)", background: "var(--card)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
