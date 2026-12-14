type LogoMarkProps = {
  className?: string;
  style?: React.CSSProperties;
};

/**
 * ELLIXORRR logo mark (shared by header/footer).
 */
export function LogoMark({ className, style }: LogoMarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static brand asset
    <img
      src="/brand/ellixorrr-logo.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      width={1168}
      height={1347}
      className={className}
      style={style}
    />
  );
}

type LogoProps = {
  href: string;
  linkLabel: string;
  className?: string;
};

/** Emblem-only logo lockup (header). Links to the localized homepage. */
export function Logo({ href, linkLabel, className }: LogoProps) {
  return (
    <a
      href={href}
      className={`group inline-flex h-10 items-center sm:h-12 ${className || ""}`}
      aria-label={`ELLIXORRR — ${linkLabel}`}
    >
      <LogoMark className="block h-full w-auto shrink-0 transition-opacity duration-300 group-hover:opacity-80" />
    </a>
  );
}