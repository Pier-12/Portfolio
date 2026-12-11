"use client";

import { openCommandPalette } from "@/lib/events";

export default function PaletteTrigger() {
  return (
    <button
      type="button"
      onClick={openCommandPalette}
      aria-label="Ouvrir la palette de commandes"
      className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-white/70 backdrop-blur-md transition-colors hover:border-accent/60 hover:text-white"
    >
      <span className="sm:hidden">Menu</span>
      <kbd className="hidden rounded border border-white/20 px-1.5 py-0.5 text-[10px] sm:inline">
        Ctrl K
      </kbd>
    </button>
  );
}
