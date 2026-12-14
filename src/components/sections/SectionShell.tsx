import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  surface?: "charcoal" | "forest";
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

/**
 * Consistent section container: rhythm, hairline transitions and the
 * charcoal/forest layered-surface system.
 */
export function SectionShell({
  id,
  surface = "charcoal",
  className = "",
  children,
  "aria-label": ariaLabel,
}: SectionShellProps) {
  const background = surface === "forest" ? "bg-forest border-y border-bone/[0.06]" : "bg-charcoal";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative overflow-hidden ${background} ${className}`}
    >
      <div className="relative mx-auto max-w-7xl px-gutter py-24 md:py-32">{children}</div>
    </section>
  );
}

type EyebrowRuleProps = {
  eyebrow: string;
  className?: string;
  /** Show the crimson hairline before the label. Defaults to true. */
  showRule?: boolean;
};

/** Crimson hairline + uppercase label; the section title renders separately. */
export function EyebrowRule({ eyebrow, className = "", showRule = true }: EyebrowRuleProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {showRule ? <span aria-hidden="true" className="h-px w-10 bg-crimson" /> : null}
      <p className="eyebrow">{eyebrow}</p>
    </div>
  );
}

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

/** Section label — sentence case, muted, no hairline by default. */
export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}