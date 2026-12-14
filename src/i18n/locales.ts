/**
 * Locale configuration - Devanagari strings handled client-side to avoid Turbopack encoding issues
 */

// Server-safe locale data (ASCII only)
export const locales = ["en", "hi", "mr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "ellixorrr-locale";

// Only ASCII-safe strings for server-side use
export const localeNamesServer: Record<Locale, string> = {
  en: "English",
  hi: "Hindi",
  mr: "Marathi",
};

export const localeShortServer: Record<Locale, string> = {
  en: "EN",
  hi: "HI",
  mr: "MR",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const candidates = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of candidates) {
    if (tag.startsWith("mr")) return "mr";
    if (tag.startsWith("hi")) return "hi";
    if (tag.startsWith("en")) return "en";
  }
  return defaultLocale;
}

// Client-side only: Devanagari strings
export const localeNamesClient: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
  mr: "मराठी",
};

export const localeShortClient: Record<Locale, string> = {
  en: "EN",
  hi: "हिं",
  mr: "मर",
};