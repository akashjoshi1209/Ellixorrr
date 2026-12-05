/**
 * OAuth destination resolution.
 *
 * The `next` value that reaches the callback comes from a URL query string,
 * so it is untrusted. It is validated with the same allowlist used by the
 * password-login flow, then checked against the authenticated profile's role.
 * An admin is never sent into the customer portal and a customer is never
 * sent into the admin portal, even if the callback URL was tampered with.
 */
import type { Locale } from "@/i18n/config";
import {
  isAdminPath,
  isCustomerPath,
  localizedPath,
  safeRedirectPath,
  stripLocalePrefix,
} from "@/lib/navigation";
import type { Role } from "@/lib/supabase/types";

/**
 * Returns the safe post-OAuth destination for an authenticated profile.
 * A missing or unrecognised profile is treated as a customer, matching the
 * default role assigned by the database trigger.
 */
export function resolveOAuthDestination(
  next: unknown,
  locale: Locale,
  role: Role | null | undefined
): string {
  const requested = safeRedirectPath(next);
  const barePath = requested ? stripLocalePrefix(requested) : null;
  const isAdmin = role === "admin";

  const roleMismatch =
    barePath !== null &&
    ((isAdmin && isCustomerPath(barePath)) ||
      (!isAdmin && isAdminPath(barePath)));

  if (requested && !roleMismatch) return requested;

  return localizedPath(locale, isAdmin ? "/admin" : "/dashboard");
}
