"use client";

import * as THREE from "three";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { useMediaQuery } from "@/lib/hooks";

interface HeroBackgroundProps {
  /** Disable the Three.js background (e.g., on mobile or reduced motion) */
  disabled?: boolean;
  /** Override particle count (default: 300 desktop) */
  particleCount?: number;
}

export function HeroBackground({ disabled = false, particleCount = 300 }: HeroBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const threeObjectsRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    particles: THREE.Points;
    lines: THREE.LineSegments;
  } | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const shouldDisable = disabled || isMobile || prefersReducedMotion;

  // Initialize Three.js objects after mount to avoid Math.random during render
  useEffect(() => {
    if (typeof window === "undefined" || shouldDisable) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 50;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particles - reduced count (300 desktop)
    const count = particleCount;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const color1 = new THREE.Color(0xa31c1b); // crimson
    const color2 = new THREE.Color(0x06110c); // forest

    for (let i = 0; i < count; i++) {
      const radius = 15 + Math.random() * 35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      sizes[i] = 0.5 + Math.random() * 1.5;

      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        colors[i * 3] = color1.r;
        colors[i * 3 + 1] = color1.g;
        colors[i * 3 + 2] = color1.b;
      } else {
        colors[i * 3] = color2.r;
        colors[i * 3 + 1] = color2.g;
        colors[i * 3 + 2] = color2.b;
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 1,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, particleMaterial);
    scene.add(particles);

    // Connection lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions: number[] = [];
    const maxDistance = 8;

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDistance) {
          linePositions.push(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            positions[j * 3],
            positions[j * 3 + 1],
            positions[j * 3 + 2]
          );
        }
      }
    }

    lineGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.03,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    const mount = mountRef.current;
    if (mount) {
      mount.appendChild(renderer.domElement);
    }

    threeObjectsRef.current = { scene, camera, renderer, particles, lines };

    let frame = 0;
    let time = 0;

    const animate = () => {
      frame = requestAnimationFrame(animate);
      time += 0.003;

      if (particles) {
        particles.rotation.y = time * 0.1;
        particles.rotation.x = Math.sin(time * 0.3) * 0.1;

        const positions = particles.geometry.attributes
          .position as THREE.BufferAttribute;
        const count = positions.count;

        for (let i = 0; i < count; i++) {
          const y = positions.getY(i);
          positions.setY(i, y + Math.sin(time * 2 + i * 0.1) * 0.01);
        }
        positions.needsUpdate = true;
      }

      if (lines) {
        lines.rotation.y = -time * 0.05;
        const lineMaterial = Array.isArray(lines.material) ? lines.material[0] : lines.material;
        lineMaterial.opacity = 0.02 + Math.sin(time) * 0.01;
      }

      if (camera) {
        camera.position.x = Math.sin(time * 0.2) * 5;
        camera.position.y = Math.cos(time * 0.15) * 3;
        camera.lookAt(0, 0, 0);
        renderer?.render(scene, camera);
      }
    };

    frame = requestAnimationFrame(animate);

    const handleResize = () => {
      if (camera) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
      }
      renderer?.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // Handle reduced motion changes
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleReducedMotionChange = () => {
      if (mediaQuery.matches) {
        if (frame) cancelAnimationFrame(frame);
      } else if (!shouldDisable) {
        frame = requestAnimationFrame(animate);
      }
    };

    mediaQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      mediaQuery.removeEventListener("change", handleReducedMotionChange);
      const mount = mountRef.current;
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      particles?.geometry.dispose();
      (particles?.material as THREE.Material)?.dispose();
      lines?.geometry.dispose();
      (lines?.material as THREE.Material)?.dispose();
    };
  }, [shouldDisable, particleCount]);

  return <div ref={mountRef} className="absolute inset-0 -z-10" />;
}