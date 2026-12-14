import { getErrorMessage, getSuccessMessage } from "@/lib/feedback";
import type { Dictionary } from "@/i18n/types";

type FeedbackBannerProps = {
  dict: Dictionary;
  error?: string | null;
  success?: string | null;
};

export function FeedbackBanner({ dict, error, success }: FeedbackBannerProps) {
  const errorMessage = getErrorMessage(dict, error);
  const successMessage = getSuccessMessage(dict, success);

  if (!errorMessage && !successMessage) return null;

  return (
    <>
      {errorMessage ? (
        <div
          role="alert"
          className="mb-6 p-4 rounded border border-negative/30 bg-negative/10 text-sm text-negative"
        >
          {errorMessage}
        </div>
      ) : null}
      {successMessage ? (
        <div
          role="status"
          className="mb-6 p-4 rounded border border-[var(--color-hairline)] bg-[var(--color-bg-raised)] text-sm text-secondary"
        >
          {successMessage}
        </div>
      ) : null}
    </>
  );
}