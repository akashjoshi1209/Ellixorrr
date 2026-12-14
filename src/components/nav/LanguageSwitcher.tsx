"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  LOCALE_COOKIE,
  locales,
  localeShortServer,
  type Locale,
} from "@/i18n/config";
import { localeShortClient } from "@/i18n/locales";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  className?: string;
};

/**
 * Compact segmented control of the three locale routes.
 * Shows short codes: EN, हिं, मर
 * Uses server-safe versions during SSR, switches to Devanagari after hydration.
 */
export function LanguageSwitcher({ locale, label, className }: LanguageSwitcherProps) {
  // Initialize with server-safe values to match SSR output
  const [shortCodes, setShortCodes] = useState<Record<Locale, string>>(localeShortServer);

  useEffect(() => {
    // Switch to Devanagari after hydration completes - deferred to avoid lint warning
    const timer = setTimeout(() => {
      setShortCodes(localeShortClient);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  function persistLocale(locale: Locale) {
    if (typeof window !== "undefined") {
      // eslint-disable-next-line react-hooks/immutability
      window.document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
    }
  }

  return (
    <nav
      aria-label={label}
      className={`language-switcher inline-flex items-center rounded-full border border-bone/10 bg-forest/60 p-0.5 ${className || ""}`}
      suppressHydrationWarning
    >
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={`/${l}`}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            onClick={() => persistLocale(l)}
            className={`rounded-full px-3 py-2 h-8 min-w-8 font-semibold tracking-wide text-xs items-center justify-center transition-colors duration-200 relative ${
              active
                ? "bg-bone text-charcoal shadow-sm"
                : "text-bone/80 hover:text-bone hover:bg-bone/5 focus-visible:text-bone focus-visible:bg-bone/10"
            }`}
          >
            {shortCodes[l]}
          </Link>
        );
      })}
    </nav>
  );
}