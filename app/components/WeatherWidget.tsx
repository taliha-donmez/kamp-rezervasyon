"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

type WeatherData = {
  main: { temp: number };
  weather: [{ description: string; icon: string }];
};

export default function WeatherWidget({ lang = "tr" }: { lang?: Lang }) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchWeather = async () => {
      try {
        const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
        const lat = "36.0899";
        const lon = "32.9221";

        if (!apiKey) {
          if (active) {
            setError(true);
            setLoading(false);
          }
          return;
        }

        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=${lang}&appid=${apiKey}`
        );

        if (!res.ok) throw new Error("Hava durumu çekilemedi");
        const data = await res.json();
        if (active) {
          setWeather(data);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchWeather();
    return () => {
      active = false;
    };
  }, [lang]);

  if (loading) {
    return (
      <div className="h-11 w-52 animate-pulse rounded-full bg-emerald-100/70" />
    );
  }
  if (error || !weather) return null;

  const desc = weather.weather[0].description;
  const capitalizedDesc = desc.charAt(0).toUpperCase() + desc.slice(1);
  const temp = Math.round(weather.main.temp);

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200/80 bg-white/90 py-1.5 pl-2.5 pr-4 shadow-sm backdrop-blur-md">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={capitalizedDesc}
        className="h-8 w-8 shrink-0"
      />
      <div className="flex items-center gap-2 text-xs sm:text-sm">
        <span className="font-bold text-slate-900">{temp}°C</span>
        <span className="text-slate-300">|</span>
        <span className="font-medium text-slate-600">{capitalizedDesc}</span>
        <span className="hidden text-emerald-700/80 sm:inline">• Bozyazı</span>
      </div>
    </div>
  );
}
