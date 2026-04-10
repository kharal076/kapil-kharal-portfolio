"use client";
import { useEffect, useRef } from "react";

export function CursorFollower() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let outerX = 0, outerY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
      }
    };

    const animate = () => {
      outerX += (mouseX - outerX) * 0.12;
      outerY += (mouseY - outerY) * 0.12;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${outerX - 20}px, ${outerY - 20}px)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    animate();

    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div
        ref={outerRef}
// outer ring - change border-cyan-400 to border-amber-400
       className="pointer-events-none fixed top-0 left-0 z-[9999] w-10 h-10 rounded-full border-2 border-amber-400"
        style={{ willChange: "transform" }}
      />
      <div
        ref={innerRef}
className="pointer-events-none fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full bg-amber-400"
        style={{ willChange: "transform" }}
      />
    </>
  );
}