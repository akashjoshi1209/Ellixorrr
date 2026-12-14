"use client";

import React, { useEffect, useRef, useState } from "react";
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
          if (entry.isIntersecting && (
            !animatedRef.current || !once
          )) {
            animatedRef.current = true;
            setIsVisible(true);
            if (once) observer.unobserve(element);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible || !once ? 1 : opacity,
        transform: isVisible || !once ? "translateY(0)" : `translateY(${translateY}px)`,
        transition: isVisible
          ? `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`
          : "none",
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
  staggerDelay = 150,
  startDelay = 0,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), startDelay);
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [startDelay]);

  return (
    <div ref={ref} className={className} style={{ opacity: isVisible ? 1 : 0 }}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;
        const typedChild = child as React.ReactElement<{ className?: string; style?: React.CSSProperties }>;
        return React.cloneElement(typedChild, {
          className: `${(typedChild.props.className || "")} stagger-item`,
          style: {
            ...typedChild.props.style,
            transitionDelay: `${startDelay + index * staggerDelay}ms`,
          },
        });
      })}
    </div>
  );
}

export function Reveal({ children, className = "", delay = 0, translateY = 20 }: ScrollRevealProps) {
  return <ScrollReveal delay={delay} translateY={translateY} className={className}>{children}</ScrollReveal>;
}

export function RevealStagger({ children, className = "", staggerDelay = 60, startDelay = 0 }: StaggerContainerProps) {
  return <StaggerContainer staggerDelay={staggerDelay} startDelay={startDelay} className={className}>{children}</StaggerContainer>;
}