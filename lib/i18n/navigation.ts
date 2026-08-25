import { createNavigation } from "next-intl/navigation";
import { routing } from "@/lib/i18n/routing";

// Locale-aware Link, redirect, usePathname, useRouter.
// Feature components/hooks should import navigation from here instead
// of next/link or next/navigation directly, so locale prefixes are
// handled consistently. See ARCHITECTURE.md.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
