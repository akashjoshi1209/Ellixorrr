"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { createBrowserClient } from "@/lib/supabase/client";
import {
  localizedPath,
  resolveLocale,
  safeRedirectPath,
} from "@/lib/navigation";

type GoogleSignInButtonProps = {
  locale: string;
  redirectTo?: string | null;
  label: string;
  orLabel: string;
  pendingLabel: string;
  errorMessage: string;
};

/** Compact four-colour Google mark, drawn inline so there is no asset load. */
function GoogleMark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.37Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.96-.9 6.62-2.4l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.59A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.93a6 6 0 0 1 0-3.86V7.48H3.06a10 10 0 0 0 0 9.04l3.35-2.59Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.95c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.48l3.35 2.59C7.2 7.71 9.4 5.95 12 5.95Z"
      />
    </svg>
  );
}

/**
 * Starts the Supabase-hosted Google OAuth flow from the browser.
 *
 * Only the public publishable key is used. The callback URL is always built
 * from the current origin and a validated, locale-prefixed destination, so a
 * crafted query string cannot turn it into an off-site redirect.
 */
export function GoogleSignInButton({
  locale,
  redirectTo,
  label,
  orLabel,
  pendingLabel,
  errorMessage,
}: GoogleSignInButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleSignIn() {
    if (pending) return;
    setPending(true);
    setError(null);

    try {
      const safeLocale = resolveLocale(locale);
      const destination =
        safeRedirectPath(redirectTo) ??
        localizedPath(safeLocale, "/dashboard");
      // Always use the English callback. The validated `next` value still
      // sends the user to their own locale afterwards, and this keeps the
      // Supabase redirect allowlist to two URLs.
      const callbackUrl = new URL("/en/auth/callback", window.location.origin);
      callbackUrl.searchParams.set("next", destination);

      const { error: oauthError } = await createBrowserClient().auth.signInWithOAuth(
        {
          provider: "google",
          options: { redirectTo: callbackUrl.toString() },
        }
      );

      // The SDK navigates the browser to Google on success. If it ever
      // returns without navigating, show only the allowlisted message.
      if (oauthError) {
        setError(errorMessage);
        setPending(false);
      }
    } catch {
      setError(errorMessage);
      setPending(false);
    }
  }

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-rule" />
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {orLabel}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-rule" />
      </div>

      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={pending}
        aria-busy={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-rule-strong bg-forest/30 px-6 py-3 text-sm font-semibold text-bone transition-colors duration-200 hover:border-crimson-bright hover:bg-forest/60 focus-visible:border-crimson-bright focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
        ) : (
          <GoogleMark />
        )}
        <span>{pending ? pendingLabel : label}</span>
      </button>

      {error ? (
        <p role="alert" className="mt-3 text-sm text-crimson-bright">
          {error}
        </p>
      ) : null}
    </div>
  );
}
