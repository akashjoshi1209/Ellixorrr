"use client";

import { useEffect, useRef, useState } from "react";
import * as anime from "animejs";

const { animate, stagger } = anime;

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  translateY?: number;
  opacity?: number;
  duration?: number;
  easing?: string;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  translateY = 40,
  opacity = 0,
  duration = 800,
  easing = "easeOutExpo",
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const animatedRef = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && (!animatedRef.current || !once)) {
            animatedRef.current = true;
            setIsVisible(true);

            animate(entry.target, {
              translateY: [translateY, 0],
              opacity: [opacity, 1],
              duration,
              easing,
              delay,
            });

            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once && !entry.isIntersecting && animatedRef.current) {
            // Reset for re-animation
            animate(entry.target, {
              translateY: [0, translateY],
              opacity: [1, opacity],
              duration: 300,
              easing: "easeInExpo",
            });
            animatedRef.current = false;
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [delay, translateY, opacity, duration, easing, threshold, rootMargin, once]);

  return (
    <div
      ref={ref}
      className={`motion-reveal ${className}`}
      style={{
        opacity: isVisible || !once ? 1 : opacity,
        transform: isVisible || !once ? "translateY(0)" : `translateY(${translateY}px)`,
      }}
    >
      {children}
    </div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  startDelay?: number;
  direction?: "vertical" | "horizontal";
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 100,
  startDelay = 0,
  direction = "vertical",
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);

            const childElements = Array.from(element.children);
            animate(childElements, {
              translateY: direction === "vertical" ? [40, 0] : 0,
              translateX: direction === "horizontal" ? [40, 0] : 0,
              opacity: [0, 1],
              duration: 700,
              easing: "easeOutExpo",
              delay: stagger(staggerDelay, { start: startDelay }),
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [isVisible, staggerDelay, startDelay, direction]);

  return (
    <div ref={ref} className={`motion-reveal ${className}`} style={{ opacity: isVisible ? 1 : 0 }}>
      {children}
    </div>
  );
}