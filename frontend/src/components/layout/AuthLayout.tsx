"use client";

import { useState, useEffect, ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const [mousePosition, setMousePosition] = useState({ x: 500, y: 300 });

  useEffect(() => {
    setMousePosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);

    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] flex items-center justify-center">
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(120, 80, 255, 0.15), transparent 80%)`,
        }}
      />

      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-200 h-75 md:h-100 bg-purple-600/30 blur-[100px] md:blur-[120px] rounded-full z-0" />

      <div className="relative z-10 w-full max-w-md p-4 sm:p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}
