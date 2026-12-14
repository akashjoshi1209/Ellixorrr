"use client";

import { EyebrowRule, SectionShell } from "@/components/sections/SectionShell";
import { ScrollReveal, StaggerContainer } from "@/components/animation/ScrollReveal";
import type { Dictionary } from "@/i18n/types";

type BrandIntroProps = {
  dict: Dictionary;
};

/** Brand introduction on the forest surface — what Ellixorrr does and why. */
export function BrandIntro({ dict }: BrandIntroProps) {
  return (
    <SectionShell id="about" surface="forest" aria-label={dict.intro.eyebrow}>
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <ScrollReveal delay={100} translateY={40}>
            <EyebrowRule eyebrow={dict.intro.eyebrow} showRule={false} />
            <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mt-6 max-w-3xl">
              {dict.intro.title}
            </h2>
          </ScrollReveal>
        </div>
        <div className="md:col-span-5 md:pt-2">
          <StaggerContainer staggerDelay={150} startDelay={200} direction="vertical">
            {dict.intro.paragraphs.map((paragraph, index) => (
              <p key={index} className="mb-6 text-base leading-relaxed text-bone/70">
                {paragraph}
              </p>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </SectionShell>
  );
}