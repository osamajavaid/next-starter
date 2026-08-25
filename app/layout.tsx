import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";
import "./globals.css";

// Bare root layout: only the required html/body shell (plus the
// `lang` attribute, resolved via next-intl's getLocale() since this
// layout sits above the [locale] segment and has no params of its
// own). Provider wiring (NextIntlClientProvider, QueryProvider) lives
// one level down in app/[locale]/layout.tsx.
// See ARCHITECTURE.md — "Locale detection" for why this split exists.
export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
