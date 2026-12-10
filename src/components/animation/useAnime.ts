"use client";

import * as anime from "animejs";
import { useEffect, useRef, useCallback } from "react";

const { animate, stagger } = anime;

type AnimeInstance = ReturnType<typeof animate>;
type AnimateParams = Parameters<typeof animate>[1];
type StaggerParams = Parameters<typeof stagger>[1];

export function useAnime() {
  const animationsRef = useRef<ReturnType<typeof animate>[]>([]);

  const createAnimation = useCallback(
    (targets: Parameters<typeof animate>[0], params: Parameters<typeof animate>[1]) => {
      const anim = animate(targets, params);
      animationsRef.current.push(anim);
      return anim;
    },
    []
  );

  const createStagger = useCallback(
    (
      targets: Parameters<typeof animate>[0],
      params: Parameters<typeof animate>[1],
      staggerParams: Parameters<typeof stagger>[1] = { start: 0, from: "first" }
    ) => {
      const anim = animate(targets, {
        ...params,
        delay: stagger(100, staggerParams),
      });
      animationsRef.current.push(anim);
      return anim;
    },
    []
  );

  const killAll = useCallback(() => {
    animationsRef.current.forEach((anim) => anim.pause());
    animationsRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      killAll();
    };
  }, [killAll]);

  return { createAnimation, createStagger, killAll };
}

export function useStaggeredEntrance(
  selector: string,
  delay: number = 0,
  options: {
    translateY?: number;
    opacity?: number;
    duration?: number;
    easing?: string;
  } = {}
) {
  const { translateY = 30, opacity = 0, duration = 800, easing = "easeOutExpo" } =
    options;

  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    animate(elements, {
      translateY: [translateY, 0],
      opacity: [opacity, 1],
      duration,
      easing,
      delay: stagger(120, { start: delay }),
    });
  }, [selector, delay, translateY, opacity, duration, easing]);
}

export function useHoverAnimation(
  element: HTMLElement | null,
  enterParams: Parameters<typeof animate>[1],
  leaveParams: Parameters<typeof animate>[1]
) {
  useEffect(() => {
    if (!element) return;

    let enterAnim: ReturnType<typeof animate>;
    let leaveAnim: ReturnType<typeof animate>;

    const handleEnter = () => {
      leaveAnim?.pause();
      enterAnim = animate(element, enterParams);
    };

    const handleLeave = () => {
      enterAnim?.pause();
      leaveAnim = animate(element, leaveParams);
    };

    element.addEventListener("mouseenter", handleEnter);
    element.addEventListener("mouseleave", handleLeave);

    return () => {
      element.removeEventListener("mouseenter", handleEnter);
      element.removeEventListener("mouseleave", handleLeave);
      enterAnim?.pause();
      leaveAnim?.pause();
    };
  }, [element, enterParams, leaveParams]);
}

export function useScrollReveal(
  selector: string,
  options: {
    translateY?: number;
    opacity?: number;
    duration?: number;
    easing?: string;
    threshold?: number;
    rootMargin?: string;
  } = {}
) {
  const {
    translateY = 40,
    opacity = 0,
    duration = 800,
    easing = "easeOutExpo",
    threshold = 0.1,
    rootMargin = "0px 0px -50px 0px",
  } = options;

  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            animate(entry.target, {
              translateY: [translateY, 0],
              opacity: [opacity, 1],
              duration,
              easing,
              delay: index * 100,
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selector, translateY, opacity, duration, easing, threshold, rootMargin]);
}