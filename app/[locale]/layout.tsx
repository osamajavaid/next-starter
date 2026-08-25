import { routing } from "@/lib/i18n/routing";
import { QueryProvider } from "@/lib/query/provider";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

// Locale-aware shell: validates the segment, then wraps children in
// the i18n and data-fetching providers. The html/body tags themselves
// live in the bare root layout above this one.
// See ARCHITECTURE.md for the full layering diagram
// (Presentation -> Feature Components -> ... -> Domain).
export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <NextIntlClientProvider>
      <QueryProvider>{children}</QueryProvider>
    </NextIntlClientProvider>
  );
}
