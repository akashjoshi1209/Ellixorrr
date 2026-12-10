"use client";

import { ArrowUpRight } from "lucide-react";
import { HeroEntrance } from "@/components/motion/HeroEntrance";
import { HeroBackground } from "@/components/three/animations/HeroBackground";
import { MagneticButton } from "@/components/animation/MagneticButton";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import type { Dictionary } from "@/i18n/types";

type HeroProps = {
  dict: Dictionary;
};

/**
 * Hero — business-outcome headline, supporting description and the two CTAs.
 * Features Three.js particle background and anime.js entrance animations.
 * Headline is visible immediately; animations respect prefers-reduced-motion.
 */
export function Hero({ dict }: HeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="home"
      aria-label={dict.hero.eyebrow}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #000001 20%, #04160F 65%, #A21C1F 100%)",
      }}
    >
      {/* Three.js animated background — disabled on mobile and when reduced motion */}
      {!prefersReducedMotion && (
        <>
          <HeroBackground />
          {/* Decorative layer: fine grid + forest atmosphere */}
          <div aria-hidden="true" className="absolute inset-0 grid-texture" />
          <div
            aria-hidden="true"
            className="absolute inset-0 forest-glow [--glow-x:78%] [--glow-y:8%]"
          />
        </>
      )}

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-gutter pb-16 pt-40 md:pb-24 md:pt-48">
        <h1 className="display-xl mt-8 max-w-5xl">
          {/* First line visible immediately */}
          <span className="block flex items-center gap-4">
            <span style={{ color: "#a31c1b" }}>Earn</span>
            <span>more.</span>
          </span>
          {/* Second line with subtle entrance */}
          <HeroEntrance delay={0.12}>
            <span className="mt-1 block flex items-center gap-4">
              <span>Run</span>
              <span style={{ color: "#2ecc71" }}>simpler.</span>
            </span>
          </HeroEntrance>
        </h1>

        <HeroEntrance delay={0.2}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/70 md:text-lg">
            {dict.hero.description}
          </p>
        </HeroEntrance>

        <HeroEntrance delay={0.28}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#contact"
              className="rounded-full bg-bone px-6 py-3 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-crimson hover:text-bone focus-visible:bg-crimson focus-visible:text-bone"
              strength={0.2}
            >
              {dict.hero.ctaPrimary}
              <ArrowUpRight className="h-4 w-4 ml-2" aria-hidden="true" />
            </MagneticButton>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-6 py-3 text-sm font-semibold text-bone transition-colors duration-200 hover:border-bone/50 focus-visible:border-bone/50"
            >
              {dict.hero.ctaSecondary}
            </a>
          </div>
        </HeroEntrance>
      </div>
    </section>
  );
}
