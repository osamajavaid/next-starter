import { defineRouting } from "next-intl/routing";

// Single source of truth for supported locales. proxy.ts, the
// [locale] segment, and lib/i18n/navigation.ts all read from this.
// See ARCHITECTURE.md.
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
});

export type AppLocale = (typeof routing.locales)[number];
