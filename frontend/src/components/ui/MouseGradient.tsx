"use client";

import { useEffect, useState } from "react";

interface MouseGradientProps {
  size?: number;
  color?: string;
  className?: string;
}

export function MouseGradient({
  size = 600,
  color = "rgba(120, 80, 255, 0.15)",
  className = "",
}: MouseGradientProps) {
  const [mousePosition, setMousePosition] = useState({ x: 500, y: 300 });

  useEffect(() => {
    setMousePosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 ${className}`}
      style={{
        background: `radial-gradient(${size}px circle at ${mousePosition.x}px ${mousePosition.y}px, ${color}, transparent 80%)`,
      }}
    />
  );
}
