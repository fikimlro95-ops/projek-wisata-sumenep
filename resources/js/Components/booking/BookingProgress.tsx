"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Aktivitas", "Jadwal", "Informasi", "Pembayaran", "Tiket"];

export function BookingProgress({ current }: { current: number }) {
  return (
    <nav aria-label="Progres booking" className="no-scrollbar overflow-x-auto">
      <ol className="flex items-center gap-1.5">
        {STEPS.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s} className="flex items-center gap-1.5">
              <div
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap transition",
                  done && "bg-accent/15 text-[#0a9d78] dark:text-accent",
                  active && "bg-secondary text-white shadow-md shadow-secondary/30",
                  !done && !active && "bg-muted text-muted-foreground",
                )}
                aria-current={active ? "step" : undefined}
              >
                <span className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full text-[10px]",
                  done ? "bg-accent text-white" : active ? "bg-white/25" : "bg-card",
                )}>
                  {done ? <Check size={11} strokeWidth={3.5} /> : i + 1}
                </span>
                {s}
              </div>
              {i < STEPS.length - 1 && <span className={cn("h-0.5 w-4 rounded-full sm:w-6", done ? "bg-accent" : "bg-border")} aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
