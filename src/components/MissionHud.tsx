"use client";

import { useSyncExternalStore } from "react";
import { useT } from "@/lib/useLang";

const formatter = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: "Europe/Paris",
});

function subscribe(callback: () => void) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

const getSnapshot = () => formatter.format(new Date());
const getServerSnapshot = () => null;

export default function MissionHud() {
  const t = useT();
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white/60 backdrop-blur-md">
      <span className="hidden md:inline">48.85°N · 2.35°E</span>
      <span className="hidden h-3 w-px bg-white/20 md:inline-block" />

      <span className="hidden tabular-nums sm:inline">
        {t.hud.city} {time ?? "--:--:--"}
      </span>
      <span className="hidden h-3 w-px bg-white/20 sm:inline-block" />

      <span className="flex items-center gap-2 text-white">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
        {t.hud.status}
      </span>
    </div>
  );
}
