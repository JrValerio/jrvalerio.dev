"use client";

import { useEffect, useRef } from "react";
import { mountParticleField } from "./background/particle-field.mjs";

type BackgroundCanvasProps = {
  isDark?: boolean;
};

export default function BackgroundCanvas({ isDark = false }: BackgroundCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return mountParticleField(canvas, { isDark });
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      data-particle-field="v3"
      aria-hidden="true"
      className="absolute inset-0 block h-full w-full pointer-events-none"
    />
  );
}
