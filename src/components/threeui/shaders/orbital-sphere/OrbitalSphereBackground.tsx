"use client";

import { useEffect, useRef, useMemo } from "react";
import {
  createOrbitalSphereRenderer,
  ORBITAL_SPHERE_DEFAULTS,
  type OrbitalSphereOptions,
} from "./orbitalSphereRenderer";

export type OrbitalSphereBackgroundProps = Partial<OrbitalSphereOptions> & {
  className?: string;
};

export function OrbitalSphereBackground({
  className = "",
  ...props
}: OrbitalSphereBackgroundProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const optionsRef = useRef({ ...ORBITAL_SPHERE_DEFAULTS, ...props });

  // Update optionsRef when props change
  useEffect(() => {
    optionsRef.current = { ...ORBITAL_SPHERE_DEFAULTS, ...props };
  }, [props]);

  // Use the hue from props directly, with fallback to default
  const hue = useMemo(
    () => props.hue ?? ORBITAL_SPHERE_DEFAULTS.hue,
    [props.hue]
  );

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    const renderer = createOrbitalSphereRenderer(canvas, () => optionsRef.current);
    let frame = 0;
    let visible = true;

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      renderer.resize(bounds.width, bounds.height);
      renderer.render();
    };

    const tick = () => {
      renderer.render();
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible && !frame) frame = requestAnimationFrame(tick);
      if (!visible && frame) cancelAnimationFrame(frame), (frame = 0);
    });

    resizeObserver.observe(host);
    intersection.observe(host);
    resize();
    frame = requestAnimationFrame(tick);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={`threeui-background orbital-sphere${className ? ` ${className}` : ""}`}
    >
      <canvas
        ref={canvasRef}
        style={{ filter: `hue-rotate(${hue}deg)` }}
      />
    </div>
  );
}