import createMiddleware from "next-intl/middleware";
import { routing } from "@/lib/i18n/routing";

// Next.js 16 renamed middleware.ts -> proxy.ts and the exported
// function `middleware` -> `proxy` (next-intl's helper itself is
// unchanged — only the file/export convention that wraps it moved).
// This file is intentionally limited to locale detection/redirect
// only — see ARCHITECTURE.md, "Locale detection" section, for why
// auth/DB logic must NOT live here.
export const proxy = createMiddleware(routing);

export const config = {
  // Skip API routes, static files, and Next internals.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
