"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { useMediaQuery } from "@/lib/hooks";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";

type HeroProps = {
  dict: Dictionary;
  locale: Locale;
};

const HeroBackground = dynamic(
  () => import("@/components/three/animations/HeroBackground").then((mod) => mod.HeroBackground),
  { ssr: false }
);

export function Hero({ dict, locale }: HeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");

  return (
    <section
      id="home"
      aria-label={dict.hero.eyebrow}
      className="hero-section hero-gradient relative"
      suppressHydrationWarning
    >
      {/* Background decorative layers */}
      <div aria-hidden="true" className="absolute inset-0 grid-texture" />
      <div
        aria-hidden="true"
        className="absolute inset-0 forest-glow"
        style={{ "--glow-x": "78%", "--glow-y": "8%" } as React.CSSProperties}
      />
      <div aria-hidden="true" className="absolute inset-0 crimson-glow" />

      {/* Three.js animated background — disabled on mobile and when reduced motion */}
      {!prefersReducedMotion && !isMobile && (
        <HeroBackground particleCount={200} />
      )}

      {/* Content */}
      <div className="hero-container">
        <div className="hero-content-wrapper">
          <h1 className="hero-headline">
            <span className="block flex items-center gap-4">
              <span className="crimson">Earn</span>
              <span>more.</span>
            </span>
            <span className="mt-1 block flex items-center gap-4">
              <span>Run</span>
              <span className="green">simpler.</span>
            </span>
          </h1>

          <p className="hero-description">
            {dict.hero.description}
          </p>

          <div className="hero-cta-group">
            <Link
              href={`/${locale}/contact`}
              className="btn btn-primary"
            >
              {dict.hero.ctaPrimary}
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/${locale}/services`}
              className="btn btn-secondary"
            >
              {dict.hero.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-bone/40">
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}