"use client";

import { useEffect } from "react";
import { setLang, useLang, useT } from "@/lib/useLang";

export default function LangToggle() {
  const lang = useLang();
  const t = useT();

  // Garde l'attribut lang de la page à jour (lecteurs d'écran, traduction auto)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <button
      type="button"
      onClick={() => setLang(lang === "fr" ? "en" : "fr")}
      aria-label={t.header.langAria}
      title={t.header.langTitle}
      className="flex h-8.5 min-w-8.5 items-center justify-center rounded-xl border border-white/10 bg-black/40 px-2 font-mono text-[11px] uppercase tracking-wider text-white/70 backdrop-blur-md transition-colors hover:border-accent/60 hover:text-white"
    >
      {t.header.langButton}
    </button>
  );
}
