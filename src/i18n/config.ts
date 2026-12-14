import {
  locales,
  defaultLocale,
  LOCALE_COOKIE,
  localeNamesServer as localeNames,
  localeShortServer as localeShort,
  localeShortServer,
  localeShortClient,
  isLocale,
  negotiateLocale,
} from "./locales";

export {
  locales,
  defaultLocale,
  LOCALE_COOKIE,
  localeNames,
  localeShort,
  localeShortServer,
  localeShortClient,
  isLocale,
  negotiateLocale,
};

export type Locale = typeof locales[number];