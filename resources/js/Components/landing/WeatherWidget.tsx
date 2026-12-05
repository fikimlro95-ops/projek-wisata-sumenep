"use client";

import { useEffect, useState } from "react";
import { Wind, Waves, Droplets, Sunrise, Sunset, Thermometer, RefreshCw, MapPin, ShieldCheck, AlertTriangle } from "lucide-react";
import { WEATHER_EMOJI, WEATHER_LABEL, type WeatherData } from "@/lib/weather";
import { formatDateID } from "@/lib/utils";

interface DestinationSpot {
  name: string;
  city?: string;
  lat: number;
  lng: number;
}

export function WeatherWidget({
  lat: initialLat,
  lng: initialLng,
  label: initialLabel,
  destinations = [],
}: {
  lat: number;
  lng: number;
  label: string;
  destinations?: DestinationSpot[];
}) {
  const [selectedSpot, setSelectedSpot] = useState<DestinationSpot>({
    name: initialLabel,
    lat: initialLat,
    lng: initialLng,
  });

  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  // Sync if initial props change
  useEffect(() => {
    setSelectedSpot({
      name: initialLabel,
      lat: initialLat,
      lng: initialLng,
    });
  }, [initialLat, initialLng, initialLabel]);

  const load = () => {
    setLoading(true);
    fetch(`/api/weather?lat=${selectedSpot.lat}&lng=${selectedSpot.lng}`)
      .then((r) => r.json())
      .then((d) => setData(d.weather))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, [selectedSpot.lat, selectedSpot.lng]);

  const todayStr = new Date().toISOString().slice(0, 10);
  const formattedToday = formatDateID(todayStr, { withDay: true });

  if (loading && !data) {
    return (
      <div className="glass-dark rounded-3xl p-6 shadow-[var(--shadow-float)]">
        <div className="flex items-center justify-between">
          <div className="skeleton h-4 w-32 rounded bg-white/20" />
          <div className="skeleton h-8 w-24 rounded-full bg-white/10" />
        </div>
        <div className="mt-4 flex items-center gap-4 rounded-2xl bg-white/8 p-4">
          <div className="skeleton h-14 w-14 rounded-2xl bg-white/20" />
          <div className="space-y-2">
            <div className="skeleton h-8 w-24 rounded bg-white/20" />
            <div className="skeleton h-4 w-32 rounded bg-white/10" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton h-16 rounded-2xl bg-white/10" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const isSafe = data.waveM <= 1.25 && data.windKmh <= 20;
  const isModerate = data.waveM <= 2.0 && data.windKmh <= 28;

  const items = [
    { icon: <Wind size={16} />, label: "Angin", value: `${data.windKmh} km/h` },
    { icon: <Waves size={16} />, label: "Gelombang", value: `${data.waveM} m` },
    { icon: <Droplets size={16} />, label: "Kelembapan", value: `${data.humidity}%` },
    { icon: <Sunrise size={16} />, label: "Pasang", value: `${data.tide.high} WIB` },
    { icon: <Sunset size={16} />, label: "Surut", value: `${data.tide.low} WIB` },
    { icon: <Thermometer size={16} />, label: "Kondisi", value: WEATHER_LABEL[data.condition] || "Cerah" },
  ];

  return (
    <div className="glass-dark rounded-3xl p-6 shadow-[var(--shadow-float)] transition hover:border-white/25">
      {/* Header dengan Tanggal Hari Ini & Tombol Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Kondisi Bahari Hari Ini
            </p>
          </div>
          <p className="mt-0.5 text-xs font-semibold text-white/70">
            {formattedToday}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Pilihan Destinasi jika ada */}
          {destinations && destinations.length > 1 && (
            <div className="relative">
              <select
                value={selectedSpot.name}
                onChange={(e) => {
                  const found = destinations.find((d) => d.name === e.target.value);
                  if (found) setSelectedSpot(found);
                }}
                className="cursor-pointer appearance-none rounded-xl border border-white/20 bg-white/10 py-1.5 pl-7 pr-4 text-xs font-bold text-white outline-none backdrop-blur transition hover:bg-white/20 focus:border-accent"
              >
                {destinations.map((d) => (
                  <option key={d.name} value={d.name} className="bg-neutral-900 text-white">
                    {d.name} {d.city ? `(${d.city})` : ""}
                  </option>
                ))}
              </select>
              <MapPin size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-accent" />
            </div>
          )}

          <button
            onClick={load}
            aria-label="Muat ulang cuaca"
            title="Perbarui data cuaca"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            <RefreshCw size={14} className={loading ? "animate-spin text-accent" : ""} />
          </button>
        </div>
      </div>

      {/* Spot Name & Main Temperature */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/8 p-4">
        <div className="flex items-center gap-3.5">
          <span className="text-5xl leading-none drop-shadow" role="img" aria-label={WEATHER_LABEL[data.condition]}>
            {WEATHER_EMOJI[data.condition] || "☀️"}
          </span>
          <div>
            <div className="flex items-baseline gap-2">
              <p className="font-display text-4xl font-black text-white">{data.temperature}°C</p>
              <span className="rounded-lg bg-white/15 px-2 py-0.5 text-xs font-bold text-accent">
                {WEATHER_LABEL[data.condition] || "Cerah"}
              </span>
            </div>
            <p className="mt-1 font-display text-sm font-extrabold text-white/90">
              {selectedSpot.name}
            </p>
          </div>
        </div>

        {/* Safety Badge */}
        <div
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
            isSafe
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
              : isModerate
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
          }`}
        >
          {isSafe ? <ShieldCheck size={15} /> : <AlertTriangle size={15} />}
          <span>{isSafe ? "Aman untuk Berlayar" : isModerate ? "Ombak Sedang · Siaga" : "Gelombang Tinggi"}</span>
        </div>
      </div>

      {/* Grid parameter bahari */}
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.label} className="rounded-2xl bg-white/8 p-3 transition hover:bg-white/12">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white/60">
              <span className="text-accent">{it.icon}</span> {it.label}
            </span>
            <p className="mt-1 font-display text-sm font-extrabold text-white">{it.value}</p>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/50 border-t border-white/10 pt-3">
        <span>
          Pasang berikutnya: <strong className="text-white/80">{data.tide.nextHigh}</strong> · Surut:{" "}
          <strong className="text-white/80">{data.tide.nextLow}</strong>
        </span>
        <span className="text-accent/90 font-medium">
          {data.source} {data.updatedAt ? `• ${data.updatedAt}` : ""}
        </span>
      </div>
    </div>
  );
}
