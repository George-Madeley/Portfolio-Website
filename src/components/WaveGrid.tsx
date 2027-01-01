"use client";

import { decomposeColor } from "@mui/material/styles";
import { useEffect, useRef } from "react";

import { Particle } from "~/classes/Particle";
import { createShapeMask } from "~/utils/shape";

interface WaveGridProps {
  particleSize?: number;
  particleDensity?: number;
  startColor?: string;
  endColor?: string;
  maxDistance?: number;
  gridSize?: number;
  strokeStyle?: string;
  /** Decides the shape of the grid: the same seed gives the same shape */
  seed: number;
}

// Particles closer than this (in CSS pixels) are joined by a line
const CONNECTION_DISTANCE = 30;

export default function WaveGrid(props: WaveGridProps) {
  const particleSize = props.particleSize ?? 5;
  const particleDensity = props.particleDensity ?? 30;
  const startColor = props.startColor ?? "#fff";
  const endColor = props.endColor ?? "#000";
  const maxDistance = props.maxDistance ?? 100;
  const gridSize = props.gridSize ?? 30;
  const strokeStyle = props.strokeStyle ?? "rgb(180, 120, 255)";

  const { seed } = props;

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Parse the stroke colour once rather than on every connection
    const [strokeR, strokeG, strokeB] = decomposeColor(strokeStyle).values;

    let devicePixelRatio = 1;
    let width = 0;
    let height = 0;

    // Park the mouse off-canvas so nothing moves before the first mousemove
    let mouseX = -9999;
    let mouseY = -9999;
    let targetX = -9999;
    let targetY = -9999;

    let frameId: number | null = null;
    let visible = true;

    const particlesArray: Particle[] = [];

    function init() {
      particlesArray.length = 0;

      const numX = Math.floor(width / gridSize);
      const numY = Math.floor(height / gridSize);

      const mask = createShapeMask(numX, numY, seed);

      for (let y = 0; y < numY; y++) {
        for (let x = 0; x < numX; x++) {
          if (!mask[y * numX + x]) continue;
          particlesArray.push(
            new Particle(
              x * gridSize + gridSize / 2,
              y * gridSize + gridSize / 2,
              {
                particleSize,
                particleDensity,
                startColor,
                endColor,
              }
            )
          );
        }
      }
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particlesArray.length; i++) {
        const a = particlesArray[i];
        a.draw(ctx);

        for (let j = i + 1; j < particlesArray.length; j++) {
          const b = particlesArray[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const squared = dx * dx + dy * dy;

          if (squared < CONNECTION_DISTANCE * CONNECTION_DISTANCE) {
            const distance = Math.sqrt(squared);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${strokeR}, ${strokeG}, ${strokeB}, ${
              0.2 - distance / 150
            })`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      frameId = null;

      // Smooth mouse following
      mouseX += (targetX - mouseX) * 0.1;
      mouseY += (targetY - mouseY) * 0.1;

      for (const particle of particlesArray) {
        particle.update(mouseX, mouseY, maxDistance);
      }
      draw();

      schedule();
    }

    function schedule() {
      if (
        frameId === null &&
        visible &&
        !document.hidden &&
        !reducedMotion &&
        particlesArray.length > 0
      ) {
        frameId = requestAnimationFrame(animate);
      }
    }

    function stop() {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    }

    // Set canvas dimensions and rebuild the grid
    function resize() {
      devicePixelRatio = window.devicePixelRatio || 1;
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      // Assigning width/height resets the transform, so scale exactly once
      canvas!.width = width * devicePixelRatio;
      canvas!.height = height * devicePixelRatio;
      ctx!.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

      init();
      if (width === 0 || height === 0) {
        // Hidden (e.g. display: none below the md breakpoint)
        stop();
      } else {
        draw();
        schedule();
      }
    }

    function handleMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    }

    function handleVisibilityChange() {
      if (document.hidden) stop();
      else schedule();
    }

    // Pause while the canvas is scrolled out of view
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else stop();
    });
    observer.observe(canvas);

    resize();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [
    endColor,
    gridSize,
    maxDistance,
    particleDensity,
    particleSize,
    seed,
    startColor,
    strokeStyle,
  ]);

  return (
    <canvas
      aria-hidden="true"
      className="w-full h-full"
      ref={canvasRef}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
      }}
    />
  );
}
