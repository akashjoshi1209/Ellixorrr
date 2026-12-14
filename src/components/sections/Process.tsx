"use client";

import { EyebrowRule, SectionShell } from "@/components/sections/SectionShell";
import { ScrollReveal, StaggerContainer } from "@/components/animation/ScrollReveal";
import type { Dictionary } from "@/i18n/types";

type ProcessProps = {
  dict: Dictionary;
};

/** Five-step working process as a numbered editorial timeline. */
export function Process({ dict }: ProcessProps) {
  return (
    <SectionShell id="process" aria-label={dict.process.eyebrow}>
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <ScrollReveal delay={100} translateY={40}>
            <EyebrowRule eyebrow={dict.process.eyebrow} showRule={false} />
            <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mt-6">
              {dict.process.title}
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer staggerDelay={150} startDelay={200} direction="vertical" className="md:col-span-8 space-y-6">
          {dict.process.steps.map((step, index) => (
            <div key={step.title} className="flex gap-6 border-t border-bone/10 py-8 last:border-b md:gap-10 md:py-10">
              <span
                aria-hidden="true"
                className="ghost-numeral shrink-0 text-[clamp(2.5rem,5vw,4.5rem)]"
                style={{ color: "var(--color-bone)", WebkitTextStroke: "2px #000000" }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-display font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-bone/70">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </SectionShell>
  );
}