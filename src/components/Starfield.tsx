"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  depth: number;
  phase: number;
};

// 3 couches : lointaine, intermédiaire, proche
const LAYERS = [
  { depth: 0.05, share: 0.55, minSize: 0.2, maxSize: 0.7 },
  { depth: 0.15, share: 0.3, minSize: 0.5, maxSize: 1.1 },
  { depth: 0.35, share: 0.15, minSize: 0.9, maxSize: 1.6 },
];

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const total = Math.floor((width * height) / 5000);
      stars = LAYERS.flatMap((layer) =>
        Array.from({ length: Math.floor(total * layer.share) }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius:
            layer.minSize + Math.random() * (layer.maxSize - layer.minSize),
          alpha: Math.random() * 0.7 + 0.3,
          depth: layer.depth,
          phase: Math.random() * Math.PI * 2,
        })),
      );
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const scroll = reduceMotion ? 0 : window.scrollY;

      for (const star of stars) {
        // Parallaxe : les étoiles proches défilent plus vite
        const y = (((star.y - scroll * star.depth) % height) + height) % height;

        const twinkle = reduceMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * 0.0015 + star.phase);

        ctx.globalAlpha = star.alpha * twinkle;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(star.x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Dérive très lente
        if (!reduceMotion) star.y -= star.depth * 0.3;
      }

      ctx.globalAlpha = 1;
      if (!reduceMotion) rafId = requestAnimationFrame(draw);
    };

    resize();
    if (reduceMotion) draw(0);
    else rafId = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      if (reduceMotion) draw(0);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
}
