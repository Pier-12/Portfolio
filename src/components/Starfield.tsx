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

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

// 3 couches : lointaine, intermédiaire, proche
const LAYERS = [
  { depth: 0.05, share: 0.55, minSize: 0.2, maxSize: 0.7 },
  { depth: 0.15, share: 0.3, minSize: 0.5, maxSize: 1.1 },
  { depth: 0.35, share: 0.15, minSize: 0.9, maxSize: 1.6 },
];

const METEOR_TAIL = 140;

function random(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function readThemeColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    color: styles.getPropertyValue("--star-color").trim() || "#ffffff",
    intensity: parseFloat(styles.getPropertyValue("--star-intensity")) || 1,
  };
}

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
    let meteors: Meteor[] = [];
    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastTime = 0;
    let nextMeteorAt = 0;
    let theme = readThemeColors();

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
          radius: random(layer.minSize, layer.maxSize),
          alpha: Math.random() * 0.7 + 0.3,
          depth: layer.depth,
          phase: Math.random() * Math.PI * 2,
        })),
      );
    };

    // Étoile filante en haut de l'écran, de gauche à droite ou l'inverse
    const createMeteor = (): Meteor => {
      const fromLeft = Math.random() < 0.5;
      const angle = (random(20, 40) * Math.PI) / 180;
      const speed = random(0.7, 1.1);
      return {
        x: fromLeft ? random(0.05, 0.5) * width : random(0.5, 0.95) * width,
        y: random(0, 0.35) * height,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: random(900, 1400),
      };
    };

    const drawMeteors = (dt: number) => {
      for (const meteor of meteors) {
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;
        meteor.life += dt;

        const progress = meteor.life / meteor.maxLife;
        const fade = Math.sin(Math.PI * Math.min(progress, 1));
        const speed = Math.hypot(meteor.vx, meteor.vy);
        const tailX = meteor.x - (meteor.vx / speed) * METEOR_TAIL;
        const tailY = meteor.y - (meteor.vy / speed) * METEOR_TAIL;

        const gradient = ctx.createLinearGradient(
          meteor.x,
          meteor.y,
          tailX,
          tailY,
        );
        gradient.addColorStop(0, theme.color);
        gradient.addColorStop(1, "transparent");

        ctx.globalAlpha = fade * theme.intensity;
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
      meteors = meteors.filter((meteor) => meteor.life < meteor.maxLife);
    };

    const draw = (time: number) => {
      const dt = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;

      ctx.clearRect(0, 0, width, height);
      const scroll = reduceMotion ? 0 : window.scrollY;
      ctx.fillStyle = theme.color;

      for (const star of stars) {
        // Parallaxe : les étoiles proches défilent plus vite
        const y = (((star.y - scroll * star.depth) % height) + height) % height;

        const twinkle = reduceMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * 0.0015 + star.phase);

        ctx.globalAlpha = star.alpha * twinkle * theme.intensity;
        ctx.beginPath();
        ctx.arc(star.x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Dérive très lente
        if (!reduceMotion) star.y -= star.depth * 0.3;
      }

      if (!reduceMotion) {
        // Une étoile filante toutes les 8 à 15 secondes
        if (!nextMeteorAt) nextMeteorAt = time + random(4000, 8000);
        if (time >= nextMeteorAt) {
          meteors.push(createMeteor());
          nextMeteorAt = time + random(8000, 15000);
        }
        drawMeteors(dt);
      }

      ctx.globalAlpha = 1;
      if (!reduceMotion) rafId = requestAnimationFrame(draw);
    };

    // Met à jour les couleurs quand le thème change
    const themeObserver = new MutationObserver(() => {
      theme = readThemeColors();
      if (reduceMotion) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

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
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
}
