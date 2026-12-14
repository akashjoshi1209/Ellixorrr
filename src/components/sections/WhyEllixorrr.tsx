"use client";

import { EyebrowRule, SectionShell } from "@/components/sections/SectionShell";
import { ScrollReveal, StaggerContainer } from "@/components/animation/ScrollReveal";
import type { Dictionary } from "@/i18n/types";

type WhyEllixorrrProps = {
  dict: Dictionary;
};

/** Four differentiators in a restrained 2×2 hairline grid. */
export function WhyEllixorrr({ dict }: WhyEllixorrrProps) {
  return (
    <SectionShell id="why" surface="forest" aria-label={dict.why.eyebrow}>
      <ScrollReveal delay={100} translateY={40}>
        <EyebrowRule eyebrow={dict.why.eyebrow} showRule={false} />
        <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mt-6 max-w-3xl">
          {dict.why.title}
        </h2>
      </ScrollReveal>

      <StaggerContainer staggerDelay={200} startDelay={200} direction="vertical" className="mt-14 grid divide-x divide-y divide-bone/10 overflow-hidden border border-bone/10 bg-bone/10 sm:grid-cols-2">
        {dict.why.items.map((item, index) => (
          <div key={item.title} className="bg-forest">
            <div className="flex h-full flex-col gap-3 p-8 transition-colors duration-300 hover:bg-bone/[0.03] md:p-10 text-center">
              <span
                aria-hidden="true"
                className="font-display text-sm font-semibold text-crimson-bright"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-display font-semibold tracking-tight max-w-xs text-center mx-auto">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-bone/70 text-center">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </StaggerContainer>
    </SectionShell>
  );
}