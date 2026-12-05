import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { feedbackPath } from "@/lib/feedback";
import { resolveOAuthDestination } from "@/lib/oauth";
import { createServerClient } from "@/lib/supabase/server";
import type { Role } from "@/lib/supabase/types";

type CallbackContext = {
  params: Promise<{ locale: string }>;
};

/** All callback failures collapse onto allowlisted feedback codes. */
function loginWithError(
  request: NextRequest,
  locale: Locale,
  error: "oauth_failed" | "oauth_cancelled"
) {
  const target = feedbackPath(locale, "/auth/login", { error });
  return NextResponse.redirect(new URL(target, request.url));
}

/**
 * Completes a Supabase Google OAuth exchange.
 *
 * The incoming `code` is exchanged server-side so no token appears in the
 * browser history. Identity comes from verified JWT claims, the application
 * role comes from the authenticated profile query, and `next` is validated
 * before it is used. Raw provider/query values are never echoed back.
 */
export async function GET(request: NextRequest, { params }: CallbackContext) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  const providerError = request.nextUrl.searchParams.get("error");
  if (providerError) {
    return loginWithError(
      request,
      locale,
      providerError === "access_denied" ? "oauth_cancelled" : "oauth_failed"
    );
  }

  const code = request.nextUrl.searchParams.get("code");
  if (!code) return loginWithError(request, locale, "oauth_failed");

  const supabase = await createServerClient();

  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(
    code
  );
  if (exchangeError) return loginWithError(request, locale, "oauth_failed");

  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;
  if (claimsError || !userId) {
    return loginWithError(request, locale, "oauth_failed");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  if (profileError || !profile) {
    return loginWithError(request, locale, "oauth_failed");
  }

  const destination = resolveOAuthDestination(
    request.nextUrl.searchParams.get("next"),
    locale,
    profile.role as Role
  );
  return NextResponse.redirect(new URL(destination, request.url));
}
