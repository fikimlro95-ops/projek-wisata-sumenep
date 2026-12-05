// Weather & Tide service abstraction.
// Swap `MockWeatherProvider` with a BMKG/OpenWeather implementation by setting
// WEATHER_API_KEY and registering the provider below — no UI changes needed.

export interface WeatherProvider {
  getForecast(lat: number, lng: number, date: string): Promise<WeatherData>;
}

export interface WeatherData {
  condition: "cerah" | "berawan" | "hujan_ringan" | "hujan_badai";
  temperature: number;
  humidity: number;
  windKmh: number;
  waveM: number;
  tide: { high: string; low: string; nextHigh: string; nextLow: string };
  updatedAt: string;
  source: string;
}

class MockWeatherProvider implements WeatherProvider {
  async getForecast(lat: number, lng: number, date: string): Promise<WeatherData> {
    // deterministic pseudo-random from coordinates + date so SSR/CSR match
    const seed = Math.abs(Math.round(lat * 100) + Math.round(lng * 100) + date.split("-").join("").length * 7);
    const conditions: WeatherData["condition"][] = ["cerah", "cerah", "berawan", "cerah", "hujan_ringan"];
    const condition = conditions[seed % conditions.length];
    const temp = 27 + (seed % 4);
    const wind = 8 + (seed % 9);
    const wave = condition === "cerah" ? 0.4 + (seed % 5) / 10 : condition === "berawan" ? 0.9 : 1.4;
    return {
      condition,
      temperature: temp,
      humidity: 62 + (seed % 20),
      windKmh: wind,
      waveM: Math.round(wave * 10) / 10,
      tide: { high: "10:30", low: "16:40", nextHigh: "22:45", nextLow: "04:10" },
      updatedAt: new Date().toISOString(),
      source: "Mock Provider (siap dihubungkan ke BMKG/OpenWeather)",
    };
  }
}

// Example of a real provider integration (inactive without API key):
// class OpenWeatherProvider implements WeatherProvider { ... fetch(api.openweathermap.org) ... }

function getProvider(): WeatherProvider {
  // if (process.env.WEATHER_API_KEY) return new OpenWeatherProvider();
  return new MockWeatherProvider();
}

export async function getWeather(lat: number, lng: number, date?: string): Promise<WeatherData> {
  return getProvider().getForecast(lat, lng, date ?? new Date().toISOString().slice(0, 10));
}

export const WEATHER_EMOJI: Record<WeatherData["condition"], string> = {
  cerah: "☀️",
  berawan: "⛅",
  hujan_ringan: "🌦️",
  hujan_badai: "⛈️",
};

export const WEATHER_LABEL: Record<WeatherData["condition"], string> = {
  cerah: "Cerah",
  berawan: "Berawan",
  hujan_ringan: "Hujan Ringan",
  hujan_badai: "Hujan Badai",
};
