"use client";

import { useEffect, useState } from "react";
import { OrbitalSphereBackground } from "./shaders/orbital-sphere/OrbitalSphereBackground";
import styles from "./LoadingScreen.module.css";

export function LoadingScreen() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const checkLoaded = () => {
      const mainContent = document.getElementById("main-content");
      if (mainContent) {
        setIsLoaded(true);
      }
    };

    checkLoaded();
    window.addEventListener("load", checkLoaded);

    const timeout = setTimeout(() => setIsLoaded(true), 10000);

    return () => {
      window.removeEventListener("load", checkLoaded);
      clearTimeout(timeout);
    };
  }, []);

  if (isLoaded) return null;

  return (
    <div
      id="loading-screen"
      className={styles.loadingScreen}
      role="status"
      aria-label="Loading Ellixorrr website"
    >
      <div className={styles.loadingContainer}>
        <OrbitalSphereBackground
          className="absolute inset-0 -z-10"
          speed={1.0}
          particleSize={0.015}
          particleOpacity={0.8}
          orbitOpacity={0.25}
          scale={1.0}
          haloOpacity={0.2}
          hue={0}
        />
        <div className={styles.loadingContent}>
          <div className={styles.logo}>
            <img
              src="/brand/ellixorrr-logo.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className={styles.logoMark}
            />
            <span className={styles.logoText}>ELLIXORRR</span>
          </div>
          <p className={styles.tagline}>Loading...</p>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} />
          </div>
        </div>
      </div>
    </div>
  );
}
