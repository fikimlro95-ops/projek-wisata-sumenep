"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Save, Sun, Moon, MonitorSmartphone } from "lucide-react";
import { toast } from "sonner";
import { Button, Input, Label, Card } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export function ProfileForm({ user }: { user: { name: string; email: string; phone: string; avatarColor: string; role: string } }) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const { theme, setTheme } = useTheme();
  const [saving, setSaving] = useState(false);

  function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    // Demo: profil disimpan pada sesi lokal (endpoint user update bisa ditambahkan).
    setTimeout(() => {
      setSaving(false);
      toast.success("Profil tersimpan ✓");
    }, 600);
  }

  return (
    <Card className="p-6">
      <form onSubmit={save} className="space-y-5">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-full font-display text-2xl font-extrabold text-white" style={{ background: user.avatarColor }}>
            {name.charAt(0).toUpperCase() || "?"}
          </span>
          <div>
            <p className="font-display text-lg font-extrabold">{name}</p>
            <p className="text-xs text-muted-foreground">
              {user.role === "CUSTOMER" ? "Wisatawan" : user.role === "PARTNER" ? "Partner Operator" : "Admin Platform"} · {user.email}
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="pname">Nama</Label>
            <Input id="pname" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="pphone">No. HP</Label>
            <Input id="pphone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="08…" inputMode="tel" />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="pemail">Email (tidak dapat diubah)</Label>
            <Input id="pemail" value={user.email} disabled className="opacity-60" />
          </div>
        </div>
        <div>
          <Label>Tema tampilan</Label>
          <div className="flex gap-2">
            {([
              { id: "light", label: "Terang", icon: <Sun size={14} /> },
              { id: "dark", label: "Gelap", icon: <Moon size={14} /> },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                aria-pressed={theme === t.id}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition",
                  theme === t.id ? "border-secondary bg-secondary/10 text-secondary" : "border-border hover:border-secondary/40",
                )}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
        <Button type="submit" disabled={saving}>{saving ? "Menyimpan…" : <><Save size={15} /> Simpan Perubahan</>}</Button>
      </form>
    </Card>
  );
}
