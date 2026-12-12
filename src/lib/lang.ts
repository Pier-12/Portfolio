export type Lang = "fr" | "en";

// Un texte disponible dans les deux langues
export type L<T = string> = { fr: T; en: T };

export function pick<T>(value: L<T>, lang: Lang): T {
  return value[lang];
}

export const LANG_KEY = "lang";
export const LANG_EVENT = "lang-change";
