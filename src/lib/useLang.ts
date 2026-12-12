"use client";

import { useSyncExternalStore } from "react";
import { dict, type Dict } from "@/data/dict";
import { LANG_EVENT, LANG_KEY, type Lang } from "@/lib/lang";

// Repli si le stockage du navigateur est indisponible (navigation privée…)
let memoryLang: Lang | null = null;

function read(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    // On utilise la valeur en mémoire
  }
  return memoryLang ?? "fr";
}

function subscribe(callback: () => void) {
  window.addEventListener(LANG_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LANG_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const getServerLang = (): Lang => "fr";

export function setLang(lang: Lang) {
  memoryLang = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Valable pour cette visite seulement
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, getServerLang);
}

export function useT(): Dict {
  return dict[useLang()];
}
