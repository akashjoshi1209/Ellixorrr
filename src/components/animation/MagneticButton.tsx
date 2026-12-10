"use client";

import { useRef, useEffect } from "react";
import * as anime from "animejs";
const { animate } = anime;

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
  href?: string;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  strength = 0.3,
  href,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const boundsRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    const element = buttonRef.current;
    if (!element) return;

    const handleMouseMove = (e: Event) => {
      const mouseEvent = e as MouseEvent;
      boundsRef.current = element.getBoundingClientRect();
      const { left, top, width, height } = boundsRef.current;

      const x = mouseEvent.clientX - left - width / 2;
      const y = mouseEvent.clientY - top - height / 2;

      animate(element, {
        translateX: x * strength,
        translateY: y * strength,
        duration: 150,
        easing: "easeOutQuad",
      });
    };

    const handleMouseLeave = () => {
      animate(element, {
        translateX: 0,
        translateY: 0,
        duration: 500,
        easing: "easeOutElastic",
        elasticity: 300,
      });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [strength]);

  const handleClick = (e: React.MouseEvent) => {
    if (href) return; // Let anchor handle navigation
    onClick?.();
  };

  const buttonRefCallback = (instance: HTMLButtonElement | HTMLAnchorElement | null) => {
    buttonRef.current = instance;
  };

  return (
    <a
      ref={buttonRefCallback}
      href={href ?? undefined}
      onClick={handleClick}
      className={`inline-flex items-center justify-center ${className}`}
      style={{
        willChange: "transform",
        cursor: "pointer",
      }}
    >
      {children}
    </a>
  );
}

interface RippleButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  color?: string;
}

export function RippleButton({
  children,
  className = "",
  onClick,
  color = "rgba(255,255,255,0.4)",
}: RippleButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const ripplesRef = useRef<HTMLSpanElement[]>([]);

  const createRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement("span");
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: ${color};
      border-radius: 50%;
      transform: scale(0);
      pointer-events: none;
      z-index: 0;
    `;

    button.style.position = "relative";
    button.style.overflow = "hidden";
    button.appendChild(ripple);
    ripplesRef.current.push(ripple);

    animate(ripple, {
      scale: [0, 2.5],
      opacity: [1, 0],
      duration: 600,
      easing: "easeOutExpo",
      complete: () => {
        ripple.remove();
        ripplesRef.current = ripplesRef.current.filter((r) => r !== ripple);
      },
    });
  };

  return (
    <button
      ref={buttonRef}
      onClick={(e) => {
        createRipple(e);
        onClick?.();
      }}
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ overflow: "hidden" }}
    >
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </button>
  );
}