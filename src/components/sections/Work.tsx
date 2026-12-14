"use client";

import { Plus, ExternalLink, Lock } from "lucide-react";
import { EyebrowRule, SectionShell } from "@/components/sections/SectionShell";
import { ScrollReveal, StaggerContainer } from "@/components/animation/ScrollReveal";
import { getPortfolioItems, getPortfolioItemsDemo, type PortfolioItem } from "@/lib/portfolio";
import type { Dictionary } from "@/i18n/types";

type WorkProps = {
  dict: Dictionary;
};

function ProjectCard({ project, isDemo, dict }: { project: PortfolioItem; isDemo: boolean; dict: Dictionary }) {
  const labels = project.localizedLabels.en; // Use English for now, can be enhanced with locale
  const statusColor = project.permission ? "text-crimson" : "text-bone/40";
  const statusText = project.permission ? "Live" : "Awaiting approval";

  return (
    <article className="group flex h-full flex-col border border-bone/10 bg-charcoal/40 transition-colors duration-300 hover:border-bone/25">
      {/* Project preview */}
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-bone/10 bg-forest">
        <div aria-hidden="true" className="absolute inset-0 grid-texture" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgb(10_34_24/0.45)_0%,transparent_70%)]"
        />
        <div className="relative z-10 flex flex-col items-center justify-center gap-4 p-8 text-center">
          {project.evidence.length > 0 && project.permission && (
            <a
              href={project.evidence[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-crimson hover:text-crimson-bright transition-colors"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              View live
            </a>
          )}
          {!project.permission && (
            <div className="flex items-center gap-2 text-sm text-bone/50">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Awaiting client approval</span>
            </div>
          )}
        </div>
        {/* Corner marker: demo tiles are visually distinct from client work. */}
        <span
          aria-hidden="true"
          className={`absolute left-4 top-4 h-2 w-2 rounded-full ${isDemo ? "bg-crimson" : "bg-forest"}`}
        />
        {isDemo && (
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 px-2 py-0.5 rounded text-[0.55rem] font-semibold tracking-wider text-crimson/60 bg-crimson/10 border border-crimson/20"
          >
            Demo
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bone/50">
          {project.localizedLabels.en.category}
        </p>
        <p className={`text-xs ${project.permission ? "text-crimson" : "text-bone/40"}`}>
          {project.permission ? "Live" : "Awaiting approval"}
        </p>
        <h3 className="text-xl font-display font-semibold tracking-tight">
          {project.localizedLabels.en.title}
        </h3>
        <p className="text-sm leading-relaxed text-bone/60">
          {project.localizedLabels.en.summary}
        </p>
        <div className="mt-auto pt-3 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 rounded bg-bone/10 text-bone/60 border border-bone/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Work({ dict }: { dict: Dictionary }) {
  // Use real portfolio items when available, fallback to demo
  const items = getPortfolioItems("en").length > 0
    ? getPortfolioItems("en")
    : getPortfolioItemsDemo("en");

  return (
    <SectionShell id="work" surface="forest" aria-label={dict.work.eyebrow}>
      <ScrollReveal delay={100} translateY={40}>
        <EyebrowRule eyebrow={dict.work.eyebrow} showRule={false} />
        <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mt-6 max-w-3xl">
          {dict.work.title}
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-bone/60">
          {dict.work.notice}
        </p>
      </ScrollReveal>

      <StaggerContainer staggerDelay={200} startDelay={200} direction="vertical" className="mt-14 grid gap-6 md:grid-cols-3">
        {items.map((project, index) => {
          const isDemo = project.category === "demo";
          return (
            <ScrollReveal key={project.id} delay={index * 100} translateY={20}>
              <ProjectCard project={project} isDemo={isDemo} dict={dict} />
            </ScrollReveal>
          );
        })}
      </StaggerContainer>
    </SectionShell>
  );
}